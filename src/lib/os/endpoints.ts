import { getAccessResults, type CollectionSlug, type Endpoint, type PayloadRequest, type Where } from 'payload'
import { hasRole, type Role } from '../../access/roles'
import { STALE_JOB_MS } from '../jobs/recover'
import { neutralizeFormula } from '../security/core'

/**
 * API internes de l'interface Hooked OS (session requise) : recherche globale (Ctrl+K) et centre de notifications.
 * Les droits sont ceux de l'utilisateur : chaque collection n'est interrogée que s'il peut la lire, avec ses règles
 * d'accès (overrideAccess: false). Aucune donnée n'est modifiée.
 */
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

/** Collections proposées dans la recherche globale (titre affiché = useAsTitle de la collection). */
export const SEARCHABLE: CollectionSlug[] = ['pages', 'services', 'local-services', 'cities', 'sectors', 'posts', 'case-studies', 'faqs', 'leads', 'keywords', 'seo-opportunities', 'competitors', 'ai-prompts', 'redirects', 'media', 'users']

async function readable(req: PayloadRequest) {
  const perms = await getAccessResults({ req })
  return (slug: string) => Boolean(perms.collections?.[slug]?.read)
}

const search: Endpoint = {
  path: '/os/search',
  method: 'get',
  handler: async (req) => {
    if (!req.user) return json({ error: 'Connexion requise' }, 401)
    const q = String(req.searchParams.get('q') ?? '').trim().slice(0, 80)
    if (q.length < 2) return json({ hits: [] })
    const can = await readable(req)
    const hits: { label: string; collection: string; collectionLabel: string; href: string }[] = []
    await Promise.all(
      SEARCHABLE.filter(can).map(async (slug) => {
        const col = req.payload.collections[slug]?.config
        if (!col) return
        const field = col.admin?.useAsTitle && col.admin.useAsTitle !== 'id' ? col.admin.useAsTitle : null
        if (!field) return
        const where: Where = { [field]: { like: q } }
        try {
          const r = await req.payload.find({ collection: slug, where, limit: 5, depth: 0, overrideAccess: false, user: req.user, req, select: { [field]: true } as never, draft: true, locale: 'fr' })
          const label = typeof col.labels?.plural === 'string' ? col.labels.plural : slug
          for (const d of r.docs as Record<string, unknown>[]) hits.push({ label: String(d[field] ?? `#${d.id}`), collection: slug, collectionLabel: label, href: `/admin/collections/${slug}/${d.id}` })
        } catch {
          /* collection non interrogeable pour cet utilisateur : ignorée */
        }
      }),
    )
    const order = new Map(SEARCHABLE.map((s, i) => [s, i]))
    hits.sort((a, b) => (order.get(a.collection as CollectionSlug) ?? 99) - (order.get(b.collection as CollectionSlug) ?? 99))
    return json({ hits: hits.slice(0, 30) })
  },
}

export type OsNotification = { id: string; tone: 'danger' | 'warning' | 'info'; text: string; href: string; meta?: string }

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`

/** Alertes ouvertes calculées à la demande à partir des données réelles (aucune notification stockée). */
export async function notificationsFor(req: PayloadRequest): Promise<OsNotification[]> {
  const can = await readable(req)
  const { payload } = req
  const now = Date.now()
  const iso = (ms: number) => new Date(now - ms).toISOString()
  const count = (collection: CollectionSlug, where: Where) => payload.count({ collection, where, overrideAccess: false, user: req.user, req }).then((r) => r.totalDocs).catch(() => 0)
  const out: OsNotification[] = []
  const roles = ((req.user as { roles?: string[] } | null)?.roles ?? []) as string[]
  const superAdmin = roles.includes('super-admin')

  if (can('lead-tasks')) {
    const overdue = await count('lead-tasks', { and: [{ done: { not_equals: true } }, { dueAt: { less_than: new Date(now).toISOString() } }] })
    if (overdue) out.push({ id: 'tasks-overdue', tone: 'warning', text: `${plural(overdue, 'relance commerciale en retard', 'relances commerciales en retard')}`, href: '/admin/collections/lead-tasks?where[done][not_equals]=true&sort=dueAt' })
  }
  if (can('leads')) {
    const fresh = await count('leads', { and: [{ status: { equals: 'new' } }, { createdAt: { less_than: iso(24 * 3600_000) } }] })
    if (fresh) out.push({ id: 'leads-untouched', tone: 'warning', text: `${plural(fresh, 'lead non traité', 'leads non traités')} depuis plus de 24 h`, href: '/admin/collections/leads?where[status][equals]=new' })
  }
  if (can('index-urls')) {
    const blocking = await count('index-urls', { and: [{ active: { equals: true } }, { blockingIssues: { greater_than: 0 } }] })
    if (blocking) out.push({ id: 'index-blocking', tone: 'warning', text: `${plural(blocking, 'page avec une anomalie bloquante', 'pages avec une anomalie bloquante')} pour l'indexation`, href: '/admin/collections/index-urls?where[blockingIssues][greater_than]=0' })
  }
  if (can('tracking-integrations')) {
    const errors = await count('tracking-integrations', { and: [{ enabled: { equals: true } }, { status: { equals: 'error' } }] })
    if (errors) out.push({ id: 'tracking-error', tone: 'danger', text: `${plural(errors, 'intégration de suivi en erreur', 'intégrations de suivi en erreur')}`, href: '/admin/tracking' })
  }
  if (can('payload-jobs')) {
    const failed = await count('payload-jobs', { and: [{ hasError: { equals: true } }, { updatedAt: { greater_than: iso(7 * 86400_000) } }] })
    if (failed) out.push({ id: 'jobs-failed', tone: 'warning', text: `${plural(failed, 'tâche planifiée en échec', 'tâches planifiées en échec')} (7 jours)`, href: '/admin/collections/payload-jobs?where[hasError][equals]=true' })
    const stuck = await count('payload-jobs', { and: [{ processing: { equals: true } }, { updatedAt: { less_than: iso(STALE_JOB_MS) } }] })
    if (stuck) out.push({ id: 'jobs-stuck', tone: 'danger', text: `${plural(stuck, 'tâche planifiée bloquée', 'tâches planifiées bloquées')} depuis plus de 2 h`, href: '/admin/system#taches' })
  }
  if (superAdmin) {
    const critical = await count('security-events', { and: [{ severity: { equals: 'critical' } }, { createdAt: { greater_than: iso(7 * 86400_000) } }] })
    if (critical) out.push({ id: 'security-critical', tone: 'danger', text: `${plural(critical, 'événement de sécurité critique', 'événements de sécurité critiques')} (7 jours)`, href: '/admin/collections/security-events?where[severity][equals]=critical' })
    const backup = await readBackupStatus()
    if (backup && (backup.status !== 'ok' || (backup.last && now - Date.parse(backup.last) > 36 * 3600_000)))
      out.push({ id: 'backup', tone: 'danger', text: backup.status !== 'ok' ? `Sauvegarde : statut « ${backup.status} »` : 'Dernière sauvegarde de plus de 36 h', href: '/admin/system#sauvegardes', meta: backup.last ?? undefined })
  }
  return out
}

export type BackupStatus = { status: string; last?: string; database?: string; size?: string; retentionDays?: number; offsite?: string }

/** État des sauvegardes écrit par le serveur (fichier monté en lecture seule). Null si non disponible ici. */
export async function readBackupStatus(): Promise<BackupStatus | null> {
  const file = process.env.BACKUP_STATUS_FILE
  if (!file) return null
  try {
    const fs = await import('node:fs/promises')
    return JSON.parse(await fs.readFile(file, 'utf8')) as BackupStatus
  } catch {
    return { status: 'illisible' }
  }
}

const notifications: Endpoint = {
  path: '/os/notifications',
  method: 'get',
  handler: async (req) => {
    if (!req.user) return json({ error: 'Connexion requise' }, 401)
    return json({ items: await notificationsFor(req) })
  },
}

const csvCell = (v: unknown) => {
  const s = String(neutralizeFormula(v ?? '') ?? '')
  return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
const csv = (rows: unknown[][]) => '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n')

/** Export CSV (compatible Excel) du maillage : registre des liens ou pages faiblement liées. Lecture seule. */
const linkingExport: Endpoint = {
  path: '/os/linking/export',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'analyst')) return json({ error: 'Accès refusé' }, 403)
    const kind = req.searchParams.get('kind') === 'registry' ? 'registry' : 'weak'
    let rows: unknown[][]
    if (kind === 'registry') {
      const r = await req.payload.find({ collection: 'internal-links', limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { sourceLabel: true, targetLabel: true, sourceKey: true, targetKey: true, language: true, anchor: true, rule: true, status: true, score: true } })
      rows = [['source', 'cle_source', 'cible', 'cle_cible', 'langue', 'ancre', 'regle', 'statut', 'score'], ...(r.docs as Record<string, unknown>[]).map((d) => [d.sourceLabel, d.sourceKey, d.targetLabel, d.targetKey, d.language, d.anchor, d.rule, d.status, d.score])]
    } else {
      const lang = req.searchParams.get('lang')
      const where: Where[] = [{ active: { equals: true } }, { internalLinksIn: { less_than: 3 } }]
      if (lang) where.push({ locale: { equals: lang } })
      const r = await req.payload.find({ collection: 'index-urls', where: { and: where }, sort: 'internalLinksIn', limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { url: true, locale: true, section: true, internalLinksIn: true, httpStatus: true, title: true } })
      rows = [['url', 'langue', 'section', 'liens_entrants', 'http', 'titre'], ...(r.docs as Record<string, unknown>[]).map((d) => [d.url, d.locale, d.section, d.internalLinksIn, d.httpStatus, d.title])]
    }
    const day = new Date().toISOString().slice(0, 10)
    return new Response(csv(rows), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="maillage-${kind}-${day}.csv"`, 'cache-control': 'no-store' } })
  },
}

/** Export CSV du Page Manager, avec les filtres de la vue. Lecture seule. */
const pagesExport: Endpoint = {
  path: '/os/pages/export',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor', 'analyst', 'translator')) return json({ error: 'Accès refusé' }, 403)
    const inv = await import('./pageInventory')
    const f = inv.readFilters(req.searchParams)
    const rows = inv.applyFilters(await inv.getInventory(req.payload), f)
    const out: unknown[][] = [['titre', 'url', 'type', 'langue', 'langues_disponibles', 'statut', 'seo_interne', 'geo_interne', 'mot_cle', 'etat_google', 'motif_search_console', 'decision_audit', 'priorite', 'modifiee', 'source']]
    for (const p of rows)
      for (const [l, x] of Object.entries(p.locales)) {
        if (!x || (f.lang && l !== f.lang)) continue
        const src = p.source.kind === 'collection' ? `${p.source.collection}#${p.source.id}` : p.source.kind === 'global' ? `global:${p.source.slug}` : 'code'
        out.push([x.title || p.label, x.path, inv.TYPE_LABEL[p.type], l, Object.keys(p.locales).join(' '), inv.STATUS_LABEL[p.status], x.seo?.score ?? '', x.geo?.score ?? '', x.keyword, x.noindex ? 'noindex' : (x.index?.googleStatus ?? ''), x.index?.gscReportReason ?? '', x.index?.auditAction ?? '', x.index?.enrichPriority ?? '', p.updatedAt?.slice(0, 10) ?? '', src])
      }
    const day = new Date().toISOString().slice(0, 10)
    return new Response(csv(out), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="pages-${day}.csv"`, 'cache-control': 'no-store' } })
  },
}

/**
 * Vérification après publication : lit le HTML public servi par l'application (hôte interne fixe, chemin du site
 * uniquement) et renvoie title, meta description, H1, canonical, robots. Prouve que la modification est en ligne.
 */
const pagesVerify: Endpoint = {
  path: '/os/pages/verify',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor', 'analyst', 'translator')) return json({ error: 'Accès refusé' }, 403)
    const path = String(req.searchParams.get('path') ?? '')
    if (!/^\/(fr|en|ar)(\/[^?#\s]{1,200}){0,2}$/u.test(path)) return json({ error: 'Chemin invalide' }, 400)
    const bases = [process.env.INTERNAL_APP_URL, `http://127.0.0.1:${process.env.PORT || 3000}`].filter(Boolean) as string[]
    // Premier rendu après invalidation du cache : peut être lent (page non encore régénérée) → délai large, 2 essais
    const attempts = bases.length > 1 ? bases : [...bases, ...bases]
    let last = ''
    for (const base of attempts) {
      try {
        const r = await fetch(base + encodeURI(decodeURI(path)), { redirect: 'manual', cache: 'no-store', headers: { 'user-agent': 'HookedOS-verify' }, signal: AbortSignal.timeout(45000) })
        const html = r.status === 200 ? await r.text() : ''
        const pick = (re: RegExp) => (html.match(re)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim()
        const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => m[1]!.replace(/<[^>]+>/g, '').trim())
        return json({
          status: r.status,
          title: pick(/<title[^>]*>([^<]*)<\/title>/i),
          description: pick(/<meta name="description" content="([^"]*)"/i),
          canonical: pick(/<link rel="canonical" href="([^"]*)"/i),
          robots: pick(/<meta name="robots" content="([^"]*)"/i),
          h1: h1s,
          checkedAt: new Date().toISOString(),
        })
      } catch (e) {
        last = (e as Error).name === 'TimeoutError' ? 'délai de 45 s dépassé' : (e as Error).message
      }
    }
    return json({ error: `Vérification impossible (${last || 'application injoignable'}) : relancer la vérification ou ouvrir la page publique.` }, 502)
  },
}

/** Avancement de l'enrichissement d'une URL du plan P1/P2/P3 (choix humain ; seul ce champ est écrit). */
const enrichStatus: Endpoint = {
  path: '/os/pages/enrich-status',
  method: 'post',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor')) return json({ error: 'Accès refusé' }, 403)
    const b = ((await req.json?.()) ?? {}) as { id?: unknown; status?: unknown }
    const id = Number(b.id)
    if (!Number.isInteger(id) || id <= 0 || !['todo', 'draft', 'done'].includes(String(b.status))) return json({ error: 'Requête invalide' }, 400)
    const doc = (await req.payload.findByID({ collection: 'index-urls', id, depth: 0, overrideAccess: true }).catch(() => null)) as { enrichPriority?: string | null } | null
    if (!doc?.enrichPriority) return json({ error: 'URL hors plan d’enrichissement' }, 404)
    await req.payload.update({ collection: 'index-urls', id, overrideAccess: true, data: { enrichStatus: String(b.status) } as never, context: { skipIndexation: true } })
    const inv = await import('./pageInventory')
    inv.invalidateInventory()
    return json({ ok: true })
  },
}

export const osEndpoints: Endpoint[] = [search, notifications, linkingExport, pagesExport, pagesVerify, enrichStatus]
