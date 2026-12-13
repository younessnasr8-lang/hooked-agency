/**
 * API de sécurité : double authentification (TOTP + codes de secours), sessions (liste, révocation à distance),
 * Security Center (vue d'ensemble, super-admin), rapports CSP, incidents.
 * Les routes /api/security/2fa/{status,setup,verify,recovery} restent accessibles avant validation du second facteur
 * (voir src/proxy.ts) ; toutes les autres exigent un second facteur validé pour les comptes concernés.
 */
import tls from 'node:tls'
import type { Endpoint, Payload, PayloadRequest } from 'payload'
import QRCode from 'qrcode'
import {
  TFA_COOKIE,
  TFA_TTL_S,
  decryptSecret,
  encryptSecret,
  hashRecovery,
  count,
  hit,
  newRecoveryCodes,
  newTotpSecret,
  otpauthUri,
  reset,
  signTfa,
  tfaEnforced,
  TFA_REQUIRED_ROLES,
  verifyTfa,
  verifyTotp,
} from './core'
import { isSuperAdmin, logSecurityEvent, reqIp } from './events'

type U = { id: number; email: string; roles?: string[]; _sid?: string; twoFactorEnabled?: boolean }
const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } })
const userOf = (req: PayloadRequest) => req.user as unknown as U | null
const readBody = async (req: PayloadRequest, max = 4096) => {
  const t = (await req.text?.()) ?? ''
  if (t.length > max) throw new Error('Requête trop volumineuse')
  try {
    return JSON.parse(t || '{}') as Record<string, unknown>
  } catch {
    return {}
  }
}
async function full(payload: Payload, id: number) {
  return (await payload.db.findOne({ collection: 'users', where: { id: { equals: id } } })) as unknown as U & {
    twoFactorSecret?: string | null
    twoFactorPending?: string | null
    twoFactorRecovery?: string[] | null
    twoFactorLastStep?: number | null
    sessions?: { id: string; createdAt?: string; expiresAt?: string }[]
  }
}
const setUser = (payload: Payload, id: number, data: Record<string, unknown>) =>
  payload.update({ collection: 'users', id, data: data as never, overrideAccess: true, context: { securityInternal: true } })

function tfaCookie(req: PayloadRequest, u: U) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  return `${TFA_COOKIE}=${signTfa(u.id, u._sid ?? '')}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${TFA_TTL_S}${secure}`
}
const tfaVerified = (req: PayloadRequest, u: U) => {
  const c = req.headers.get('cookie')?.match(new RegExp(`${TFA_COOKIE}=([^;]+)`))?.[1]
  return verifyTfa(c, u.id, u._sid ?? '')
}
const required = (u: U) => tfaEnforced() && (u.twoFactorEnabled === true || (u.roles ?? []).some((r) => TFA_REQUIRED_ROLES.includes(r)))

async function revokeSessions(payload: Payload, userId: number, sessionId?: string) {
  const u = await full(payload, userId)
  if (!u) return 0
  const before = u.sessions?.length ?? 0
  const sessions = sessionId ? (u.sessions ?? []).filter((s) => s.id !== sessionId) : []
  await payload.db.updateOne({ collection: 'users', id: userId, data: { ...u, sessions, updatedAt: null } as never, returning: false })
  return before - sessions.length
}

async function certificateStatus(): Promise<{ status: string; validTo?: string; daysLeft?: number }> {
  const url = process.env.NEXT_PUBLIC_SITE_URL || ''
  if (!url.startsWith('https://')) return { status: 'non applicable (site non servi en HTTPS ici)' }
  const host = new URL(url).hostname
  return new Promise((resolve) => {
    const s = tls.connect({ host, port: 443, servername: host, timeout: 5000 }, () => {
      const c = s.getPeerCertificate()
      s.end()
      const validTo = c?.valid_to
      const days = validTo ? Math.floor((new Date(validTo).getTime() - Date.now()) / 86_400_000) : undefined
      resolve({ status: s.authorized ? 'valide' : `non valide (${s.authorizationError})`, validTo, daysLeft: days })
    })
    s.on('error', (e) => resolve({ status: `injoignable : ${e.message}` }))
    s.on('timeout', () => {
      s.destroy()
      resolve({ status: 'délai dépassé' })
    })
  })
}

export const securityEndpoints: Endpoint[] = [
  {
    path: '/security/2fa/status',
    method: 'get',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ authenticated: false }, 401)
      return json({ authenticated: true, email: u.email, enabled: !!u.twoFactorEnabled, required: required(u), verified: tfaVerified(req, u) })
    },
  },
  {
    path: '/security/2fa/setup',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ error: 'Non authentifié' }, 401)
      if (u.twoFactorEnabled) return json({ error: 'La double authentification est déjà active. Réinitialisation : super-administrateur.' }, 409)
      if (hit(`2fa-setup:${u.id}`, 15 * 60_000) > 5) return json({ error: 'Trop de demandes, réessayez plus tard.' }, 429)
      const secret = newTotpSecret()
      await setUser(req.payload, u.id, { twoFactorPending: encryptSecret(secret) })
      const uri = otpauthUri(secret, u.email)
      return json({ secret, uri, qr: await QRCode.toDataURL(uri, { margin: 1, width: 220 }) })
    },
  },
  {
    path: '/security/2fa/verify',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ error: 'Non authentifié' }, 401)
      const key = `2fa-fail:${u.id}`
      // Seuls les ÉCHECS comptent : 10 codes refusés en 15 min bloquent le second facteur de ce compte.
      if (count(key, 15 * 60_000) >= 10) {
        await logSecurityEvent(req.payload, { type: '2fa-failed', severity: 'critical', summary: `Trop d'essais de second facteur pour ${u.email}`, user: u.id, email: u.email, req })
        return json({ error: 'Trop d\'essais. Réessayez dans 15 minutes.' }, 429)
      }
      const b = await readBody(req)
      const f = await full(req.payload, u.id)
      const blob = f.twoFactorSecret || f.twoFactorPending
      const secret = blob ? decryptSecret(blob) : null
      if (!secret) {
        if (blob) {
          // Secret présent mais indéchiffrable : clé de chiffrement (PAYLOAD_SECRET) différente de celle de l'enrôlement
          // (ex. base copiée depuis un autre environnement). Aucun code ne peut passer : signaler clairement.
          await logSecurityEvent(req.payload, { type: '2fa-failed', severity: 'critical', summary: `Secret 2FA illisible pour ${u.email} (clé de chiffrement différente de celle de l'enrôlement)`, user: u.id, email: u.email, req })
          return json({ error: 'Votre configuration de double authentification est illisible sur ce serveur. Contactez le super-administrateur (aucun code ne peut être accepté).' }, 409)
        }
        return json({ error: 'Aucune double authentification en cours de configuration.' }, 400)
      }
      const step = verifyTotp(secret, String(b.code ?? ''))
      if (step === null || (f.twoFactorLastStep && step <= f.twoFactorLastStep)) {
        hit(key, 15 * 60_000)
        await logSecurityEvent(req.payload, { type: '2fa-failed', severity: 'warning', summary: `Code de second facteur refusé pour ${u.email}`, user: u.id, email: u.email, req })
        return json({ error: 'Code invalide ou déjà utilisé.' }, 401)
      }
      let recoveryCodes: string[] | undefined
      if (!f.twoFactorSecret) {
        recoveryCodes = newRecoveryCodes()
        await setUser(req.payload, u.id, { twoFactorSecret: f.twoFactorPending, twoFactorPending: null, twoFactorEnabled: true, twoFactorRecovery: recoveryCodes.map(hashRecovery), twoFactorLastStep: step })
        await logSecurityEvent(req.payload, { type: '2fa-enrolled', severity: 'warning', summary: `Double authentification activée pour ${u.email}`, user: u.id, email: u.email, req })
      } else {
        await setUser(req.payload, u.id, { twoFactorLastStep: step })
        await logSecurityEvent(req.payload, { type: '2fa-success', summary: `Second facteur validé pour ${u.email}`, user: u.id, email: u.email, req })
      }
      reset(key)
      return json({ ok: true, recoveryCodes, note: recoveryCodes ? 'Conservez ces codes de secours hors ligne : ils ne seront plus affichés.' : undefined }, 200, { 'set-cookie': tfaCookie(req, u) })
    },
  },
  {
    // Nouveaux codes de secours : session déjà validée par le second facteur (proxy) ET code TOTP courant exigé.
    // Les anciens codes sont tous invalidés. Les codes en clair ne sont affichés qu'une fois.
    path: '/security/2fa/recovery-codes',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ error: 'Non authentifié' }, 401)
      if (!u.twoFactorEnabled || !tfaVerified(req, u)) return json({ error: 'Second facteur non validé pour cette session.' }, 403)
      const key = `2fa-fail:${u.id}`
      if (count(key, 15 * 60_000) >= 10) return json({ error: 'Trop d\'essais. Réessayez dans 15 minutes.' }, 429)
      const b = await readBody(req)
      const f = await full(req.payload, u.id)
      const secret = f.twoFactorSecret ? decryptSecret(f.twoFactorSecret) : null
      const step = secret ? verifyTotp(secret, String(b.code ?? '')) : null
      if (step === null || (f.twoFactorLastStep && step <= f.twoFactorLastStep)) {
        hit(key, 15 * 60_000)
        await logSecurityEvent(req.payload, { type: '2fa-failed', severity: 'warning', summary: `Code refusé lors de la régénération des codes de secours pour ${u.email}`, user: u.id, email: u.email, req })
        return json({ error: 'Code invalide ou déjà utilisé.' }, 401)
      }
      const recoveryCodes = newRecoveryCodes()
      await setUser(req.payload, u.id, { twoFactorRecovery: recoveryCodes.map(hashRecovery), twoFactorLastStep: step })
      await logSecurityEvent(req.payload, { type: '2fa-enrolled', severity: 'warning', summary: `Codes de secours régénérés par ${u.email} (anciens codes invalidés)`, user: u.id, email: u.email, req })
      reset(key)
      return json({ ok: true, recoveryCodes })
    },
  },
  {
    path: '/security/2fa/recovery',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ error: 'Non authentifié' }, 401)
      if (count(`2fa-fail:${u.id}`, 15 * 60_000) >= 10) return json({ error: 'Trop d\'essais. Réessayez dans 15 minutes.' }, 429)
      const b = await readBody(req)
      const f = await full(req.payload, u.id)
      const h = hashRecovery(String(b.code ?? ''))
      const list = f.twoFactorRecovery ?? []
      if (!f.twoFactorSecret || !list.includes(h)) {
        hit(`2fa-fail:${u.id}`, 15 * 60_000)
        await logSecurityEvent(req.payload, { type: '2fa-failed', severity: 'warning', summary: `Code de secours refusé pour ${u.email}`, user: u.id, email: u.email, req })
        return json({ error: 'Code de secours invalide.' }, 401)
      }
      await setUser(req.payload, u.id, { twoFactorRecovery: list.filter((x) => x !== h) })
      await logSecurityEvent(req.payload, { type: '2fa-recovery-used', severity: 'critical', summary: `Code de secours utilisé par ${u.email} (${list.length - 1} restant(s))`, user: u.id, email: u.email, req })
      return json({ ok: true, remaining: list.length - 1 }, 200, { 'set-cookie': tfaCookie(req, u) })
    },
  },
  {
    path: '/security/2fa/reset',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u || !isSuperAdmin(u)) return json({ error: 'Réservé au super-administrateur' }, 403)
      const b = await readBody(req)
      const id = Number(b.userId)
      if (!id) return json({ error: 'userId requis' }, 400)
      const target = await full(req.payload, id)
      await setUser(req.payload, id, { twoFactorEnabled: false, twoFactorSecret: null, twoFactorPending: null, twoFactorRecovery: null, twoFactorLastStep: null })
      const n = await revokeSessions(req.payload, id)
      await logSecurityEvent(req.payload, { type: '2fa-reset', severity: 'critical', summary: `Double authentification réinitialisée pour ${target?.email} par ${u.email} (${n} session(s) révoquée(s))`, user: u.id, email: target?.email ?? null, req })
      return json({ ok: true, revokedSessions: n })
    },
  },
  {
    path: '/security/sessions',
    method: 'get',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ error: 'Non authentifié' }, 401)
      const all = isSuperAdmin(u)
      const res = await req.payload.db.find({ collection: 'users', limit: 500, pagination: false, where: all ? {} : { id: { equals: u.id } } })
      const now = Date.now()
      const out = (res.docs as unknown as (U & { sessions?: { id: string; createdAt?: string; expiresAt?: string }[] })[]).flatMap((x) =>
        (x.sessions ?? [])
          .filter((s) => !s.expiresAt || new Date(s.expiresAt).getTime() > now)
          .map((s) => ({ userId: x.id, email: x.email, roles: x.roles, sessionId: s.id, createdAt: s.createdAt, expiresAt: s.expiresAt, current: s.id === u._sid })),
      )
      return json({ sessions: out })
    },
  },
  {
    path: '/security/sessions/revoke',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u) return json({ error: 'Non authentifié' }, 401)
      const b = await readBody(req)
      const id = Number(b.userId ?? u.id)
      if (id !== u.id && !isSuperAdmin(u)) return json({ error: 'Réservé au super-administrateur' }, 403)
      const sid = b.sessionId ? String(b.sessionId) : undefined
      const n = await revokeSessions(req.payload, id, sid)
      const target = id === u.id ? u : await full(req.payload, id)
      await logSecurityEvent(req.payload, { type: 'session-revoked', severity: 'warning', summary: `${n} session(s) révoquée(s) pour ${target?.email} par ${u.email}`, user: u.id, email: target?.email ?? null, req })
      return json({ ok: true, revoked: n })
    },
  },
  {
    path: '/security/overview',
    method: 'get',
    handler: async (req) => {
      const u = userOf(req)
      if (!u || !isSuperAdmin(u)) return json({ error: 'Réservé au super-administrateur' }, 403)
      const p = req.payload
      const since24 = new Date(Date.now() - 86_400_000).toISOString()
      const since7 = new Date(Date.now() - 7 * 86_400_000).toISOString()
      const users = (await p.db.find({ collection: 'users', limit: 500, pagination: false })).docs as unknown as (U & { lockUntil?: string | null; loginAttempts?: number; sessions?: { expiresAt?: string }[] })[]
      const ev = async (where: Record<string, unknown>, limit = 20) =>
        (await p.find({ collection: 'security-events' as never, where: where as never, limit, sort: '-createdAt', depth: 0, overrideAccess: true })).docs as unknown as Record<string, unknown>[]
      const cnt = async (where: Record<string, unknown>) => (await p.count({ collection: 'security-events' as never, where: where as never, overrideAccess: true })).totalDocs
      const lastScan = (await ev({ type: { equals: 'scan' } }, 1))[0] ?? null
      const lastAudit = (await ev({ and: [{ type: { equals: 'scan' } }, { 'details.kind': { equals: 'audit' } }] }, 1))[0] ?? null
      const privileged = users.filter((x) => (x.roles ?? []).some((r) => TFA_REQUIRED_ROLES.includes(r)))
      const now = Date.now()
      const alerts: { level: 'critique' | 'avertissement'; text: string }[] = []
      if (!tfaEnforced()) alerts.push({ level: 'critique', text: 'Double authentification désactivée par la configuration (ADMIN_2FA_REQUIRED=false).' })
      for (const x of privileged) if (!x.twoFactorEnabled) alerts.push({ level: 'avertissement', text: `${x.email} : double authentification non encore activée (obligatoire à la prochaine connexion).` })
      if (process.env.NODE_ENV === 'production' && process.env.CONTENT_PREVIEW === 'true' && process.env.SITE_INDEXABLE === 'true') alerts.push({ level: 'critique', text: 'Aperçu des contenus non vérifiés actif sur un site indexable.' })
      const localAccounts = users.filter((x) => x.email.endsWith('@hooked.local'))
      if (process.env.SITE_INDEXABLE === 'true' && localAccounts.length) alerts.push({ level: 'critique', text: `${localAccounts.length} compte(s) de développement (@hooked.local) présents en production.` })
      const failed24 = await cnt({ and: [{ type: { in: ['login-failed', 'login-locked', 'login-rate-limited', '2fa-failed'] } }, { createdAt: { greater_than: since24 } }] })
      if (failed24 >= 20) alerts.push({ level: 'avertissement', text: `${failed24} échecs d'authentification en 24 h.` })
      const locked = users.filter((x) => x.lockUntil && new Date(x.lockUntil).getTime() > now)
      if (locked.length) alerts.push({ level: 'avertissement', text: `${locked.length} compte(s) verrouillé(s).` })
      const scanHigh = Number((lastScan?.details as { high?: number; critical?: number } | undefined)?.high ?? 0) + Number((lastScan?.details as { critical?: number } | undefined)?.critical ?? 0)
      if (scanHigh > 0) alerts.push({ level: 'critique', text: `${scanHigh} vulnérabilité(s) élevée(s) ou critique(s) dans la dernière analyse.` })
      if (!lastScan) alerts.push({ level: 'avertissement', text: 'Aucune analyse de dépendances enregistrée (npm run security:scan).' })
      const backupFile = process.env.BACKUP_STATUS_FILE
      let backup: Record<string, unknown> = { status: 'non configuré ici (sauvegardes gérées sur le serveur)' }
      if (backupFile) {
        try {
          const fs = await import('node:fs')
          backup = JSON.parse(fs.readFileSync(backupFile, 'utf8'))
        } catch {
          backup = { status: `fichier d'état illisible (${backupFile})` }
          alerts.push({ level: 'avertissement', text: 'État des sauvegardes illisible.' })
        }
      }
      return json({
        generatedAt: new Date().toISOString(),
        config: {
          twoFactorEnforced: tfaEnforced(),
          adminIpAllowlist: !!process.env.ADMIN_ALLOWED_IPS,
          loginFailsPerIp: Number(process.env.LOGIN_FAILS_PER_IP || 10),
          trustedIpHeader: process.env.TRUSTED_IP_HEADER || 'x-real-ip',
          securityWebhook: !!process.env.SECURITY_WEBHOOK_URL,
          webhookSigning: !!process.env.WEBHOOK_SIGNING_SECRET,
          turnstile: !!process.env.TURNSTILE_SECRET_KEY,
          sessionInactivityMinutes: 60,
          environment: process.env.NODE_ENV,
          indexable: process.env.SITE_INDEXABLE === 'true',
        },
        version: { app: process.env.APP_VERSION || 'dev', node: process.versions.node },
        alerts,
        users: users.map((x) => ({ id: x.id, email: x.email, roles: x.roles, twoFactorEnabled: !!x.twoFactorEnabled, locked: !!(x.lockUntil && new Date(x.lockUntil).getTime() > now), loginAttempts: x.loginAttempts ?? 0, activeSessions: (x.sessions ?? []).filter((s) => !s.expiresAt || new Date(s.expiresAt).getTime() > now).length })),
        stats: {
          loginSuccess7d: await cnt({ and: [{ type: { equals: 'login-success' } }, { createdAt: { greater_than: since7 } }] }),
          loginFailed24h: failed24,
          rateLimited24h: await cnt({ and: [{ type: { equals: 'login-rate-limited' } }, { createdAt: { greater_than: since24 } }] }),
          critical7d: await cnt({ and: [{ severity: { equals: 'critical' } }, { createdAt: { greater_than: since7 } }] }),
        },
        lastLogins: await ev({ type: { equals: 'login-success' } }, 10),
        lastFailures: await ev({ type: { in: ['login-failed', 'login-locked', 'login-rate-limited', '2fa-failed'] } }, 10),
        suspicious: await ev({ severity: { in: ['warning', 'critical'] } }, 15),
        incidents: await ev({ type: { equals: 'incident' } }, 10),
        lastScan,
        lastAudit,
        backup,
        certificate: await certificateStatus(),
      })
    },
  },
  {
    path: '/security/incidents',
    method: 'post',
    handler: async (req) => {
      const u = userOf(req)
      if (!u || !isSuperAdmin(u)) return json({ error: 'Réservé au super-administrateur' }, 403)
      const b = await readBody(req, 8000)
      const summary = String(b.summary ?? '').slice(0, 300)
      if (!summary) return json({ error: 'Résumé requis' }, 400)
      await logSecurityEvent(req.payload, { type: 'incident', severity: b.severity === 'critical' ? 'critical' : 'warning', summary, user: u.id, email: u.email, req, details: { description: String(b.description ?? '').slice(0, 4000) } })
      return json({ ok: true })
    },
  },
  {
    // Rapports CSP (navigateurs) : public, limité, dédoublonné par directive et ressource bloquée pendant 1 h.
    path: '/security/csp-report',
    method: 'post',
    handler: async (req) => {
      const ip = reqIp(req)
      if (hit(`csp:${ip}`, 60_000) > 20) return new Response(null, { status: 204 })
      let body: Record<string, unknown> = {}
      try {
        body = await readBody(req, 8192)
      } catch {
        return new Response(null, { status: 413 })
      }
      const r = (body['csp-report'] ?? (Array.isArray(body) ? (body as unknown[])[0] : body)) as Record<string, unknown>
      const rr = ((r as { body?: Record<string, unknown> }).body ?? r) as Record<string, unknown>
      const directive = String(rr['violated-directive'] ?? rr.effectiveDirective ?? rr['effective-directive'] ?? '?').slice(0, 80)
      const blocked = String(rr['blocked-uri'] ?? rr.blockedURL ?? '?').slice(0, 200)
      const page = String(rr['document-uri'] ?? rr.documentURL ?? '?').slice(0, 200)
      if (hit(`csp-seen:${directive}|${blocked}`, 3_600_000) === 1)
        await logSecurityEvent(req.payload, { type: 'csp-report', summary: `${directive} — ${blocked}`, req, details: { directive, blocked, page } })
      return new Response(null, { status: 204 })
    },
  },
]
