import type { CollectionSlug, PayloadRequest, Where } from 'payload'
import registry from '../../../.claude/agents/registry.json'
import { QUALIFIED_STAGES, OPEN_STAGES } from '../crm/pipeline'
import { bingConfigured, gscConfigured } from '../indexation/config'
import { STALE_JOB_MS } from '../jobs/recover'
import { notificationsFor, readBackupStatus, type OsNotification } from './endpoints'

/**
 * Données du tableau de bord exécutif de Hooked OS. Règle : aucune valeur inventée. Chaque indicateur porte son état :
 * - measured : valeur réelle lue dans la base (0 compris : un zéro mesuré est affiché comme tel) ;
 * - unavailable : la mesure n'existe pas encore (aucun relevé, aucune donnée importée) ;
 * - not-connected : la source externe n'est pas connectée (accès ou clé manquants).
 */
export type MetricState = 'measured' | 'unavailable' | 'not-connected'
export type Metric = {
  id: string
  label: string
  value: number | null
  unit?: string
  state: MetricState
  source: string
  href?: string
  /** Valeur de la période précédente de même durée (comparaison), si mesurable */
  previous?: number | null
  note?: string
  tone?: 'success' | 'warning' | 'danger' | 'accent'
}

export const PERIODS = [7, 30, 90] as const
export type Period = (typeof PERIODS)[number]
export const parsePeriod = (v: unknown): Period => (PERIODS.includes(Number(v) as Period) ? (Number(v) as Period) : 30)

type Can = (slug: string) => boolean

export async function executiveOverview(req: PayloadRequest, can: Can, period: Period) {
  const { payload } = req
  const now = Date.now()
  const DAY = 86400_000
  const since = new Date(now - period * DAY).toISOString()
  const before = new Date(now - 2 * period * DAY).toISOString()
  const cnt = (collection: CollectionSlug, where?: Where) =>
    payload.count({ collection, where, overrideAccess: true }).then((r) => r.totalDocs)
  const inPeriod = (field = 'createdAt'): Where => ({ [field]: { greater_than: since } })
  const inPrev = (field = 'createdAt'): Where => ({ and: [{ [field]: { greater_than: before } }, { [field]: { less_than_equal: since } }] })
  const roles = ((req.user as { roles?: string[] } | null)?.roles ?? []) as string[]
  const superAdmin = roles.includes('super-admin')
  const m = (x: Metric) => x

  // --- Acquisition et visibilité
  const acquisition: Metric[] = []
  acquisition.push(m({ id: 'traffic', label: 'Trafic du site', value: null, state: 'not-connected', source: 'GA4', note: 'Les données GA4 ne sont pas importées dans Hooked OS (API Data GA4 non connectée).', href: '/admin/collections/tracking-integrations?where[key][equals]=ga4' }))
  if (can('search-performance')) {
    const rows = await payload.find({ collection: 'search-performance', where: { and: [{ source: { equals: 'gsc' } }, { periodEnd: { greater_than: since } }] }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { impressions: true, clicks: true } })
    const docs = rows.docs as { impressions?: number; clicks?: number }[]
    const state: MetricState = docs.length ? 'measured' : gscConfigured() ? 'unavailable' : 'not-connected'
    const sum = (k: 'impressions' | 'clicks') => (docs.length ? docs.reduce((a, d) => a + (d[k] ?? 0), 0) : null)
    acquisition.push(m({ id: 'impressions', label: 'Impressions Google', value: sum('impressions'), state, source: 'Search Console', href: '/admin/collections/search-performance?where[source][equals]=gsc', note: state === 'not-connected' ? 'Search Console non connectée ; import CSV possible.' : undefined }))
    acquisition.push(m({ id: 'clicks', label: 'Clics Google', value: sum('clicks'), state, source: 'Search Console', href: '/admin/collections/search-performance?where[source][equals]=gsc' }))
    const bingRows = await cnt('search-performance', { source: { equals: 'bing' } })
    acquisition.push(m({ id: 'bing', label: 'Lignes Bing importées', value: bingRows || null, state: bingRows ? 'measured' : bingConfigured() ? 'unavailable' : 'not-connected', source: 'Bing Webmaster', href: '/admin/collections/search-performance?where[source][equals]=bing' }))
  }
  if (can('keywords')) {
    const tracked = await cnt('keywords', { position: { greater_than: 0 } })
    let avg: number | null = null
    let top10: number | null = null
    if (tracked) {
      const r = await payload.find({ collection: 'keywords', where: { position: { greater_than: 0 } }, limit: 5000, pagination: false, depth: 0, overrideAccess: true, select: { position: true } })
      const pos = (r.docs as { position?: number }[]).map((d) => d.position ?? 0).filter((p) => p > 0)
      avg = pos.length ? Math.round((pos.reduce((a, b) => a + b, 0) / pos.length) * 10) / 10 : null
      top10 = pos.filter((p) => p <= 10).length
    }
    const total = await cnt('keywords')
    acquisition.push(m({ id: 'rankings', label: 'Mots-clés dans le top 10', value: top10, state: tracked ? 'measured' : 'unavailable', source: 'Mots-clés (positions saisies)', href: '/admin/collections/keywords?where[position][less_than_equal]=10&sort=position', note: tracked ? `Position moyenne ${avg} sur ${tracked} mots-clés suivis` : `Aucune position mesurée sur ${total.toLocaleString('fr-FR')} mots-clés (suivi de positions non connecté).` }))
  }

  // --- SEO, GEO, indexation, couverture
  const seo: Metric[] = []
  if (can('seo-opportunities')) {
    const open = await cnt('seo-opportunities', { status: { in: ['proposed', 'validated'] } })
    const p1 = await cnt('seo-opportunities', { and: [{ status: { in: ['proposed', 'validated'] } }, { priority: { equals: '1' } }] })
    seo.push(m({ id: 'seo-opps', label: 'Opportunités SEO ouvertes', value: open, state: 'measured', source: 'Moteur d’opportunités', href: '/admin/collections/seo-opportunities?where[status][in]=proposed,validated', note: `${p1} en priorité 1`, tone: 'accent' }))
  }
  if (can('ai-observations')) {
    const total = await cnt('ai-observations')
    const missing = total ? await cnt('ai-observations', { hookedMentioned: { not_equals: true } }) : 0
    const mentioned = total ? total - missing : null
    seo.push(m({ id: 'geo-opps', label: 'Opportunités GEO (réponses IA sans Hooked)', value: total ? missing : null, state: total ? 'measured' : 'unavailable', source: 'Relevés des moteurs IA', href: '/admin/collections/ai-observations?where[hookedMentioned][not_equals]=true', note: total ? `Hooked cité dans ${mentioned} relevé(s) sur ${total}` : 'Aucun relevé IA enregistré (protocole manuel, API payantes non autorisées).' }))
  }
  if (can('index-urls')) {
    const active = await cnt('index-urls', { active: { equals: true } })
    const indexed = await cnt('index-urls', { and: [{ active: { equals: true } }, { googleStatus: { equals: 'indexed' } }] })
    const notIndexed = await cnt('index-urls', { and: [{ active: { equals: true } }, { googleStatus: { in: ['not-indexed', 'crawled', 'discovered', 'error'] } }] })
    const gsc = gscConfigured()
    seo.push(m({ id: 'urls', label: 'URL suivies (sitemaps)', value: active || null, state: active ? 'measured' : 'unavailable', source: 'Indexation Manager', href: '/admin/indexation', note: active ? undefined : 'Premier passage de l’inventaire pas encore effectué.' }))
    seo.push(m({ id: 'indexed', label: 'Pages indexées par Google', value: gsc && active ? indexed : null, state: gsc ? (active ? 'measured' : 'unavailable') : 'not-connected', source: 'Inspection d’URL Search Console', href: '/admin/collections/index-urls?where[googleStatus][equals]=indexed', tone: 'success' }))
    seo.push(m({ id: 'not-indexed', label: 'Pages non indexées', value: gsc && active ? notIndexed : null, state: gsc ? (active ? 'measured' : 'unavailable') : 'not-connected', source: 'Inspection d’URL Search Console', href: '/admin/collections/index-urls?where[googleStatus][not_equals]=indexed', tone: 'warning' }))
  }

  const coverage: Metric[] = []
  const pub: Where = { _status: { equals: 'published' } }
  if (can('services')) coverage.push(m({ id: 'services', label: 'Services publiés', value: await cnt('services', pub), state: 'measured', source: 'CMS', href: '/admin/collections/services?where[_status][equals]=published', note: `${await cnt('services')} au total` }))
  if (can('sectors')) coverage.push(m({ id: 'sectors', label: 'Secteurs avec page publiée', value: await cnt('sectors', { and: [pub, { pageEnabled: { equals: true } }] }), state: 'measured', source: 'CMS', href: '/admin/collections/sectors', note: `${await cnt('sectors')} secteurs au total` }))
  if (can('cities')) coverage.push(m({ id: 'cities', label: 'Villes publiées', value: await cnt('cities', pub), state: 'measured', source: 'CMS', href: '/admin/collections/cities' }))
  if (can('local-services')) coverage.push(m({ id: 'local', label: 'Pages service × ville publiées', value: await cnt('local-services', pub), state: 'measured', source: 'CMS', href: '/admin/coverage', note: `${await cnt('local-services', { qualityChecked: { equals: true } })} contrôlées qualité` }))

  const linking: Metric[] = []
  if (can('internal-links')) {
    const total = await cnt('internal-links', { status: { in: ['auto', 'manual'] } })
    const suggested = await cnt('internal-links', { status: { equals: 'suggested' } })
    linking.push(m({ id: 'links', label: 'Liens internes actifs (registre)', value: total, state: 'measured', source: 'Moteur de maillage', href: '/admin/linking', note: `${suggested} suggestion(s) en attente` }))
  }
  if (can('index-urls')) {
    const active = await cnt('index-urls', { active: { equals: true } })
    const orphans = active ? await cnt('index-urls', { and: [{ active: { equals: true } }, { internalLinksIn: { equals: 0 } }, { path: { not_in: ['/fr', '/en', '/ar'] } }] }) : null
    const weak = active ? await cnt('index-urls', { and: [{ active: { equals: true } }, { internalLinksIn: { greater_than: 0 } }, { internalLinksIn: { less_than: 3 } }] }) : null
    linking.push(m({ id: 'orphans', label: 'Pages sans lien entrant', value: orphans, state: active ? 'measured' : 'unavailable', source: 'Analyse des pages (Indexation Manager)', href: '/admin/linking#faibles', tone: orphans ? 'danger' : 'success' }))
    linking.push(m({ id: 'weak', label: 'Pages faiblement liées (1 à 2 liens)', value: weak, state: active ? 'measured' : 'unavailable', source: 'Analyse des pages (Indexation Manager)', href: '/admin/linking#faibles', tone: weak ? 'warning' : 'success' }))
  }

  // --- Business
  const business: Metric[] = []
  if (can('leads')) {
    const real: Where = { status: { not_equals: 'spam' } }
    const leads = await cnt('leads', { and: [real, inPeriod()] })
    const prevLeads = await cnt('leads', { and: [real, inPrev()] })
    const qualified = await cnt('leads', { and: [{ status: { in: QUALIFIED_STAGES } }, inPeriod()] })
    const prevQualified = await cnt('leads', { and: [{ status: { in: QUALIFIED_STAGES } }, inPrev()] })
    const openLeads = (await payload.find({ collection: 'leads', where: { status: { in: OPEN_STAGES } }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { dealValue: true } })).docs as { dealValue?: number }[]
    const valued = openLeads.filter((l) => typeof l.dealValue === 'number')
    business.push(m({ id: 'leads', label: 'Leads reçus', value: leads, previous: prevLeads, state: 'measured', source: 'CRM', href: '/admin/collections/leads?where[status][not_equals]=spam&sort=-createdAt' }))
    business.push(m({ id: 'qualified', label: 'Leads qualifiés', value: qualified, previous: prevQualified, state: 'measured', source: 'CRM (étapes qualifiées)', href: '/admin/pipeline', tone: 'success' }))
    business.push(m({ id: 'pipeline', label: 'Pipeline ouvert', value: openLeads.length, state: 'measured', source: 'CRM', href: '/admin/pipeline', note: valued.length ? `${valued.reduce((a, l) => a + (l.dealValue ?? 0), 0).toLocaleString('fr-FR')} MAD HT estimés sur ${valued.length} lead(s) chiffré(s)` : 'Aucun montant estimé saisi' }))
  }
  if (can('ad-spend')) {
    const month = new Date(now - period * DAY).toISOString().slice(0, 7)
    const spend = (await payload.find({ collection: 'ad-spend', where: { month: { greater_than_equal: month } }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { amount: true } })).docs as { amount?: number }[]
    business.push(m({ id: 'ad-spend', label: 'Dépenses publicitaires saisies', value: spend.length ? spend.reduce((a, s) => a + (s.amount ?? 0), 0) : null, unit: 'MAD', state: spend.length ? 'measured' : 'unavailable', source: 'Saisie manuelle (CRM)', href: '/admin/collections/ad-spend', note: spend.length ? `Depuis ${month}` : 'Aucune dépense saisie ; les plateformes publicitaires ne sont pas connectées.' }))
  }
  business.push(m({ id: 'ads', label: 'Performance publicitaire', value: null, state: 'not-connected', source: 'Google Ads, Meta, TikTok, LinkedIn', href: '/admin/tracking', note: 'Aucune plateforme publicitaire connectée en lecture.' }))

  // --- Suivi des conversions
  let tracking: { enabled: number; errors: number; total: number; killSwitch: boolean } | null = null
  if (can('tracking-integrations')) {
    const ctl = (await payload.findGlobal({ slug: 'tracking-control', overrideAccess: true })) as { killSwitch?: boolean }
    tracking = {
      total: await cnt('tracking-integrations'),
      enabled: await cnt('tracking-integrations', { enabled: { equals: true } }),
      errors: await cnt('tracking-integrations', { and: [{ enabled: { equals: true } }, { status: { equals: 'error' } }] }),
      killSwitch: Boolean(ctl?.killSwitch),
    }
  }

  // --- Agents IA (registre versionné ; les exécutions ont lieu dans Claude Code, hors du serveur)
  type Agent = { id: string; name: string; role: string; status?: string; blockedBy?: string[]; frequency?: string }
  const agents = (registry as { agents: Agent[] }).agents
  const agentsSummary = { total: agents.length, blocked: agents.filter((a) => (a.blockedBy ?? []).length).length, updated: (registry as { updated?: string }).updated ?? null }

  // --- Santé du système
  const system = {
    jobsPending: can('payload-jobs') ? await cnt('payload-jobs', { and: [{ completedAt: { exists: false } }, { hasError: { not_equals: true } }] }) : null,
    jobsFailed: can('payload-jobs') ? await cnt('payload-jobs', { and: [{ hasError: { equals: true } }, inPeriod('updatedAt')] }) : null,
    jobsStuck: can('payload-jobs') ? await cnt('payload-jobs', { and: [{ processing: { equals: true } }, { updatedAt: { less_than: new Date(now - STALE_JOB_MS).toISOString() } }] }) : null,
    automationErrors: can('automation-logs') ? await cnt('automation-logs', { and: [{ status: { equals: 'error' } }, inPeriod()] }) : null,
    backup: superAdmin ? await readBackupStatus() : null,
    memoryMb: Math.round(process.memoryUsage().rss / 1048576),
    uptimeHours: Math.round(process.uptime() / 360) / 10,
  }

  // --- Sécurité (super-administrateur)
  const security = superAdmin
    ? {
        failedLogins: await cnt('security-events', { and: [{ type: { in: ['login-failed', 'login-locked', 'login-rate-limited', '2fa-failed'] } }, inPeriod()] }),
        previousFailed: await cnt('security-events', { and: [{ type: { in: ['login-failed', 'login-locked', 'login-rate-limited', '2fa-failed'] } }, inPrev()] }),
        critical: await cnt('security-events', { and: [{ severity: { equals: 'critical' } }, inPeriod()] }),
        warnings: await cnt('security-events', { and: [{ severity: { equals: 'warning' } }, inPeriod()] }),
      }
    : null

  // --- Actions prioritaires : alertes ouvertes + opportunités P1
  const alerts: OsNotification[] = await notificationsFor(req)
  const topOpportunities = can('seo-opportunities')
    ? ((await payload.find({ collection: 'seo-opportunities', where: { and: [{ status: { in: ['proposed', 'validated'] } }, { priority: { equals: '1' } }] }, sort: '-score', limit: 5, depth: 0, overrideAccess: true, select: { primaryKeywordText: true, kind: true, score: true, recommendedUrl: true, status: true } })).docs as { id: number; primaryKeywordText?: string; kind?: string; score?: number; recommendedUrl?: string; status?: string }[])
    : []

  return { generatedAt: new Date(now).toISOString(), period, acquisition, seo, coverage, linking, business, tracking, agents: agentsSummary, system, security, alerts, topOpportunities }
}

export type ExecutiveOverview = Awaited<ReturnType<typeof executiveOverview>>

/** Heure courante (les composants serveur l'obtiennent par cette fonction : rendu déterministe pour le linter React). */
export const nowMs = () => Date.now()
