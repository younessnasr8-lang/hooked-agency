import { APIError, type CollectionConfig } from 'payload'
import { ROLES, hasRole, type Role } from '../access/roles'
import { ipBlocked, isSuperAdmin, logSecurityEvent, recordLoginFailure, reqIp, sendSecurityAlert } from '../lib/security/events'

const hidden = { read: () => false, create: () => false, update: () => false }

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  admin: {
    useAsTitle: 'email',
    group: 'Administration',
    defaultColumns: ['name', 'email', 'roles', 'twoFactorEnabled'],
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    // Inactivité : la session expire après 1 h sans activité (l'admin renouvelle le jeton tant que l'utilisateur est actif).
    tokenExpiration: 60 * 60,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    // Le premier utilisateur peut être créé via l'écran d'accueil de l'admin.
    create: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
    read: ({ req }) => {
      if (hasRole(req.user as { roles?: Role[] }, 'admin')) return true
      return req.user ? { id: { equals: req.user.id } } : false
    },
    update: ({ req }) => {
      if (hasRole(req.user as { roles?: Role[] }, 'admin')) return true
      return req.user ? { id: { equals: req.user.id } } : false
    },
    delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
  },
  hooks: {
    beforeOperation: [
      // Credential stuffing : au-delà de LOGIN_FAILS_PER_IP échecs en 15 min depuis une IP, toute connexion est refusée.
      async ({ operation, req }) => {
        if (operation !== 'login') return
        const ip = reqIp(req)
        if (ipBlocked(ip)) {
          await logSecurityEvent(req.payload, { type: 'login-rate-limited', severity: 'warning', summary: `Connexions bloquées pour ${ip}`, req })
          throw new APIError('Trop de tentatives de connexion. Réessayez dans 15 minutes.', 429)
        }
      },
    ],
    afterError: [
      async ({ error, req }) => {
        const url = req?.url || ''
        if (!/\/users\/login(\?|$)/.test(url)) return
        const name = (error as { name?: string }).name || ''
        const status = (error as { status?: number }).status
        if (status === 429) return
        const ip = reqIp(req)
        const n = recordLoginFailure(ip)
        const email = String((req.data as { email?: string } | undefined)?.email ?? '').slice(0, 120) || null
        const locked = name === 'LockedAuth'
        await logSecurityEvent(req.payload, {
          type: locked ? 'login-locked' : 'login-failed',
          severity: locked || n >= 10 ? 'critical' : n >= 5 ? 'warning' : 'info',
          summary: locked ? `Compte verrouillé (${email ?? '?'})` : `Échec de connexion (${email ?? '?'}) — ${n} échec(s) en 15 min depuis cette IP`,
          email,
          req,
        })
      },
    ],
    afterLogin: [
      async ({ req, user }) => {
        const u = user as { id: number; email: string; roles?: string[] }
        const ip = reqIp(req)
        const privileged = (u.roles ?? []).some((r) => r === 'admin' || r === 'super-admin')
        // Nouvelle IP pour un compte administrateur : avertissement + alerte
        let newIp = false
        if (privileged) {
          const seen = await req.payload.count({ collection: 'security-events' as never, overrideAccess: true, where: { and: [{ user: { equals: u.id } }, { type: { equals: 'login-success' } }, { ip: { equals: ip } }] } as never })
          newIp = seen.totalDocs === 0
        }
        await logSecurityEvent(req.payload, { type: 'login-success', severity: newIp ? 'warning' : 'info', summary: `Connexion de ${u.email}${newIp ? ' depuis une nouvelle adresse IP' : ''}`, user: u.id, email: u.email, req })
        if (newIp) await sendSecurityAlert('admin-new-ip', `Connexion administrateur depuis une nouvelle IP (${u.email})`, { ip })
      },
    ],
    afterLogout: [
      async ({ req }) => {
        const u = req.user as { id?: number; email?: string } | null
        await logSecurityEvent(req.payload, { type: 'logout', summary: `Déconnexion de ${u?.email ?? '?'}`, user: u?.id ?? null, email: u?.email ?? null, req })
      },
    ],
    beforeChange: [
      async ({ data, req, operation, originalDoc }) => {
        // Le tout premier compte devient super administrateur.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
          if (totalDocs === 0) {
            data.roles = ['super-admin']
            return data
          }
        }
        // Seul un super-administrateur peut attribuer ou retirer le rôle super-administrateur.
        if (req.user && Array.isArray(data.roles)) {
          const before: string[] = (originalDoc as { roles?: string[] } | undefined)?.roles ?? []
          const after: string[] = data.roles
          const touchesSuper = before.includes('super-admin') !== after.includes('super-admin')
          if (touchesSuper && !isSuperAdmin(req.user)) throw new APIError('Seul un super-administrateur peut attribuer ou retirer ce rôle.', 403)
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc, previousDoc, req, operation }) => {
        const by = req.user as { id?: number; email?: string } | null
        if (operation === 'create') {
          await logSecurityEvent(req.payload, { type: 'user-created', severity: 'warning', summary: `Compte créé : ${doc.email} (${(doc.roles ?? []).join(', ')}) par ${by?.email ?? 'système'}`, user: by?.id ?? null, email: doc.email, req })
          return doc
        }
        const a = JSON.stringify([...(previousDoc?.roles ?? [])].sort())
        const b = JSON.stringify([...(doc.roles ?? [])].sort())
        if (a !== b)
          await logSecurityEvent(req.payload, { type: 'role-changed', severity: 'critical', summary: `Rôles de ${doc.email} : ${a} → ${b} (par ${by?.email ?? 'système'})`, user: by?.id ?? null, email: doc.email, req })
        if ((req.data as { password?: string } | undefined)?.password)
          await logSecurityEvent(req.payload, { type: 'password-changed', severity: 'warning', summary: `Mot de passe modifié pour ${doc.email} (par ${by?.email ?? 'système'})`, user: by?.id ?? null, email: doc.email, req })
        return doc
      },
    ],
    afterDelete: [
      async ({ doc, req }) => {
        const by = req.user as { id?: number; email?: string } | null
        await logSecurityEvent(req.payload, { type: 'user-deleted', severity: 'critical', summary: `Compte supprimé : ${doc.email} (par ${by?.email ?? 'système'})`, user: by?.id ?? null, email: doc.email, req })
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', label: 'Nom' },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      saveToJWT: true,
      defaultValue: ['editor'],
      options: ROLES.map((r) => ({ label: r.label, value: r.value })),
      access: {
        update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
      },
    },
    {
      name: 'twoFactorEnabled',
      type: 'checkbox',
      label: 'Double authentification active',
      defaultValue: false,
      saveToJWT: true,
      admin: { readOnly: true, position: 'sidebar', description: 'Activée depuis l\'écran de double authentification. Réinitialisation : Security Center (super-admin).' },
      access: { create: () => false, update: () => false },
    },
    // Secrets du second facteur : jamais renvoyés par l'API ni modifiables par elle (accès local uniquement).
    { name: 'twoFactorSecret', type: 'text', hidden: true, access: hidden },
    { name: 'twoFactorPending', type: 'text', hidden: true, access: hidden },
    { name: 'twoFactorRecovery', type: 'json', hidden: true, access: hidden },
    { name: 'twoFactorLastStep', type: 'number', hidden: true, access: hidden },
    { name: 'jobTitle', type: 'text', label: 'Fonction (page auteur)', localized: true },
    { name: 'bio', type: 'textarea', label: 'Biographie', localized: true },
    { name: 'linkedin', type: 'text', label: 'Profil LinkedIn' },
  ],
}
