/**
 * Journal de sécurité (collection « security-events ») : connexions, échecs, verrouillages, double authentification,
 * sessions révoquées, changements de rôles, réglages sensibles (robots, tracking, navigation), redirections, exports,
 * consultations de leads, rapports CSP, incidents. Lecture : super-administrateur ; aucune modification ni suppression
 * via l'API (append-only). Alertes : SECURITY_WEBHOOK_URL (signé) si configuré, sinon Security Center seulement.
 */
import type { CollectionAfterChangeHook, CollectionAfterOperationHook, CollectionAfterReadHook, CollectionConfig, GlobalAfterChangeHook, GlobalConfig, Payload, PayloadRequest } from 'payload'
import { clientIp, count, hit, signWebhook } from './core'

export const SECURITY_EVENT_TYPES = [
  ['login-success', 'Connexion réussie'],
  ['login-failed', 'Connexion échouée'],
  ['login-locked', 'Compte verrouillé'],
  ['login-rate-limited', 'Connexions bloquées (trop de tentatives depuis une IP)'],
  ['logout', 'Déconnexion'],
  ['2fa-enrolled', 'Double authentification activée'],
  ['2fa-success', 'Second facteur validé'],
  ['2fa-failed', 'Second facteur refusé'],
  ['2fa-recovery-used', 'Code de secours utilisé'],
  ['2fa-reset', 'Double authentification réinitialisée'],
  ['session-revoked', 'Session révoquée'],
  ['role-changed', 'Rôles modifiés'],
  ['user-created', 'Utilisateur créé'],
  ['user-deleted', 'Utilisateur supprimé'],
  ['password-changed', 'Mot de passe modifié'],
  ['settings-changed', 'Réglages sensibles modifiés'],
  ['redirect-changed', 'Redirection modifiée'],
  ['export', 'Export de données'],
  ['lead-viewed', 'Fiche lead consultée'],
  ['lead-changed', 'Lead modifié'],
  ['bulk-publish', 'Publication en masse'],
  ['external-links', 'Liens externes ajoutés à un contenu publié'],
  ['csp-report', 'Violation CSP signalée'],
  ['scan', 'Analyse de sécurité'],
  ['incident', 'Incident'],
  ['alert', 'Alerte'],
] as const
export type SecurityEventType = (typeof SECURITY_EVENT_TYPES)[number][0]
type Sev = 'info' | 'warning' | 'critical'

export const isSuperAdmin = (user: unknown) => ((user as { roles?: string[] } | null)?.roles ?? []).includes('super-admin')
const superAdmin = ({ req }: { req: PayloadRequest }) => isSuperAdmin(req.user)

export const SecurityEvents: CollectionConfig = {
  slug: 'security-events',
  labels: { singular: 'Événement de sécurité', plural: 'Journal de sécurité' },
  admin: {
    group: 'Administration',
    useAsTitle: 'summary',
    defaultColumns: ['createdAt', 'type', 'severity', 'email', 'ip', 'summary'],
    description: 'Journal en ajout seul : aucune modification ni suppression possible depuis l\'administration.',
    hidden: ({ user }) => !(user as { roles?: string[] } | null)?.roles?.includes('super-admin'),
  },
  access: {
    read: superAdmin,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  timestamps: true,
  fields: [
    { name: 'type', type: 'select', required: true, index: true, options: SECURITY_EVENT_TYPES.map(([value, label]) => ({ value, label })) },
    { name: 'severity', type: 'select', defaultValue: 'info', index: true, options: [{ value: 'info', label: 'Information' }, { value: 'warning', label: 'Avertissement' }, { value: 'critical', label: 'Critique' }] },
    { name: 'summary', type: 'text' },
    { name: 'user', type: 'relationship', relationTo: 'users' },
    { name: 'email', type: 'text', index: true },
    { name: 'ip', type: 'text', index: true },
    { name: 'userAgent', type: 'text' },
    { name: 'details', type: 'json' },
  ],
}

export const reqIp = (req?: Partial<PayloadRequest> | null) =>
  req?.headers ? clientIp((n) => req.headers!.get(n)) : 'local'

/**
 * Écrit un événement (ne lève jamais d'erreur : la sécurité ne doit pas casser l'action métier).
 * Par défaut l'écriture est DIFFÉRÉE (setImmediate) : appelée depuis un hook, l'opération en cours tient souvent un verrou
 * sur la ligne utilisateur (connexion, modification) ; écrire tout de suite sur une autre connexion, avec une clé
 * étrangère vers cet utilisateur, attendrait la fin de la transaction — qui attend la fin du hook (interblocage).
 * `sync: true` pour les scripts hors transaction (l'événement est écrit avant de rendre la main).
 */
export function logSecurityEvent(
  payload: Payload,
  e: { type: SecurityEventType; severity?: Sev; summary?: string; user?: number | string | null; email?: string | null; req?: Partial<PayloadRequest> | null; details?: Record<string, unknown>; sync?: boolean },
): Promise<void> {
  // Valeurs lues tout de suite (la requête peut être terminée au moment de l'écriture)
  const ip = reqIp(e.req)
  const ua = e.req?.headers?.get('user-agent')?.slice(0, 200) ?? null
  const write = async () => {
    try {
      await payload.create({
        collection: 'security-events' as never,
        overrideAccess: true,
        data: {
          type: e.type,
          severity: e.severity ?? 'info',
          summary: (e.summary ?? '').slice(0, 300),
          user: e.user ?? null,
          email: e.email ?? null,
          ip,
          userAgent: ua,
          details: e.details ?? null,
        } as never,
      })
      if (e.severity === 'critical') await sendSecurityAlert(e.type, e.summary ?? '', { ip, email: e.email ?? null })
    } catch (err) {
      payload.logger?.error?.(`Journal de sécurité indisponible : ${(err as Error).message}`)
    }
  }
  if (e.sync) return write()
  setImmediate(() => void write())
  return Promise.resolve()
}

/** Alerte externe (n8n, Slack, WhatsApp…) : corps minimal, sans donnée personnelle de prospect, signé HMAC. */
export async function sendSecurityAlert(type: string, summary: string, ctx: Record<string, unknown>) {
  const url = process.env.SECURITY_WEBHOOK_URL
  if (!url) return
  // Pas plus d'une alerte du même type toutes les 10 minutes (anti-tempête)
  if (hit(`alert:${type}`, 10 * 60_000) > 1) return
  const body = JSON.stringify({ source: 'hooked-os', type, summary, at: new Date().toISOString(), ...ctx })
  try {
    await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...signWebhook(body) }, body, signal: AbortSignal.timeout(5000) })
  } catch {
    /* alerte best effort */
  }
}

// ---------- Limitation des connexions par IP (credential stuffing) ----------
export const LOGIN_FAIL_WINDOW = 15 * 60_000
export const loginFailLimit = () => Number(process.env.LOGIN_FAILS_PER_IP || 10)
export const recordLoginFailure = (ip: string) => hit(`login-fail:${ip}`, LOGIN_FAIL_WINDOW)
export const ipBlocked = (ip: string) => count(`login-fail:${ip}`, LOGIN_FAIL_WINDOW) >= loginFailLimit()

// ---------- Journalisation automatique des actions sensibles (collections et globals) ----------

const who = (req: PayloadRequest) => req.user as { id?: number; email?: string } | null

/** Consultation d'une fiche lead (lecture unitaire par un utilisateur, pas les listes). */
export const logLeadView: CollectionAfterReadHook = async ({ doc, req, findMany }) => {
  if (findMany || !req.user || req.payloadAPI !== 'REST' || req.method !== 'GET') return doc
  // Une trace par utilisateur et par lead toutes les 10 minutes
  if (hit(`lead-view:${who(req)?.id}:${doc.id}`, 10 * 60_000) === 1)
    await logSecurityEvent(req.payload, { type: 'lead-viewed', summary: `Lead #${doc.id} consulté par ${who(req)?.email}`, user: who(req)?.id ?? null, email: who(req)?.email ?? null, req, details: { leadId: doc.id } })
  return doc
}
export const logLeadChange: CollectionAfterChangeHook = async ({ doc, previousDoc, req, operation }) => {
  if (operation !== 'update' || !req.user) return doc
  const changed = Object.keys(req.data ?? {}).filter((k) => JSON.stringify((previousDoc as Record<string, unknown>)?.[k]) !== JSON.stringify((doc as Record<string, unknown>)[k]))
  if (changed.length)
    await logSecurityEvent(req.payload, { type: 'lead-changed', summary: `Lead #${doc.id} modifié par ${who(req)?.email} (${changed.slice(0, 8).join(', ')})`, user: who(req)?.id ?? null, email: who(req)?.email ?? null, req, details: { leadId: doc.id, fields: changed } })
  return doc
}
export const logRedirectChange: CollectionAfterChangeHook = async ({ doc, req, operation }) => {
  await logSecurityEvent(req.payload, { type: 'redirect-changed', severity: 'warning', summary: `Redirection ${operation === 'create' ? 'créée' : 'modifiée'} : ${doc.from} → ${doc.to} (${who(req)?.email ?? 'système'})`, user: who(req)?.id ?? null, email: who(req)?.email ?? null, req })
  return doc
}
/** Publication en masse (sélection dans une liste). */
export const logBulkPublish: CollectionAfterOperationHook = async ({ args, operation, req, result, collection }) => {
  const a = args as { data?: { _status?: string } }
  if (operation === 'update' && a.data?._status === 'published' && req.user) {
    const n = (result as { docs?: unknown[] })?.docs?.length ?? 0
    await logSecurityEvent(req.payload, { type: 'bulk-publish', severity: n >= 10 ? 'critical' : 'warning', summary: `${n} contenu(s) ${collection.slug} publiés en une fois par ${who(req)?.email}`, user: who(req)?.id ?? null, email: who(req)?.email ?? null, req })
  }
  return result
}
/** Liens externes ajoutés à un contenu publié (injection de liens / spam SEO) : journalisés, non bloqués. */
export const logExternalLinks: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if ((doc as { _status?: string })._status !== 'published' || !req.user) return doc
  const site = (() => { try { return new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://hookeddigitalagency.com').hostname.replace(/^www\./, '') } catch { return 'hookeddigitalagency.com' } })()
  const hosts = (o: unknown) => new Set([...JSON.stringify(o ?? '').matchAll(/https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)].map((m) => m[1].toLowerCase().replace(/^www\./, '')).filter((h) => h !== site && !h.endsWith(`.${site}`)))
  const before = hosts(previousDoc)
  const added = [...hosts(doc)].filter((h) => !before.has(h))
  if (added.length)
    await logSecurityEvent(req.payload, { type: 'external-links', severity: 'warning', summary: `Liens externes ajoutés (${added.slice(0, 5).join(', ')}) dans ${String((doc as { id?: number }).id)} par ${who(req)?.email}`, user: who(req)?.id ?? null, email: who(req)?.email ?? null, req, details: { hosts: added } })
  return doc
}
/** Réglages sensibles (robots IA, tracking, SEO global, navigation, textes du site). */
export const logGlobalChange: GlobalAfterChangeHook = async ({ doc, previousDoc, req, global }) => {
  if (!req.user) return doc
  const keys = Object.keys(req.data ?? {}).filter((k) => !['updatedAt', 'createdAt', 'globalType'].includes(k) && JSON.stringify((previousDoc as Record<string, unknown>)?.[k]) !== JSON.stringify((doc as Record<string, unknown>)[k]))
  if (!keys.length) return doc
  const sensitive = global.slug === 'site-settings'
  await logSecurityEvent(req.payload, { type: 'settings-changed', severity: sensitive ? 'warning' : 'info', summary: `${global.slug} modifié par ${who(req)?.email} (${keys.slice(0, 8).join(', ')})`, user: who(req)?.id ?? null, email: who(req)?.email ?? null, req, details: { global: global.slug, keys } })
  return doc
}
export const withGlobalLogging = (globals: GlobalConfig[]): GlobalConfig[] =>
  globals.map((g) => ({ ...g, hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange ?? []), logGlobalChange] } }))
