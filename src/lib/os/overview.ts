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

/**
 * Indicateurs du tableau de bord exécutif. Les sections sont calculées en parallèle et les comptages identiques ne
 * sont exécutés qu'une fois par requête (environ 40 requêtes SQL courtes, au lieu d'une exécution en série).
 */
export async function executiveOverview(req: PayloadRequest, can: Can, period: Period) {
  const { payload } = req
  const now = Date.now()
  const DAY = 86400_000
  const since = new Date(now - period * DAY).toISOString()
  const before = new Date(now - 2 * period * DAY).toISOString()
  const memo = new Map<string, Promise<number>>()
  const cnt = (collection: CollectionSlug, where?: Where) => {
    const key = `${collection}:${JSON.stringify(where ?? {})}`
    if (!memo.has(key)) memo.set(key, payload.count({ collection, where, overrideAccess: true }).then((r) => r.totalDocs))
    return memo.get(key)!
  }
  const inPeriod = (field = 'createdAt'): Where => ({ [field]: { greater_than: since } })
  const inPrev = (field = 'createdAt'): Where => ({ and: [{ [field]: { greater_than: before } }, { [field]: { less_than_equal: since } }] })
  const roles = ((req.user as { roles?: string[] } | null)?.roles ?? []) as string[]
  const superAdmin = roles.includes('super-admin')
  const m = (x: Metric) => x
  const activeUrls: Where = { active: { equals: true } }

  // --- Acquisition et visibilité
  const gscMetrics = async (): Promise<Metric[]> => {
    if (!can('search-performance')) return []
    const [rows, bingRows] = await Promise.all([
      payload.find({ collection: 'search-performance', where: { and: [{ source: { equals: 'gsc' } }, { periodEnd: { greater_than: since } }] }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { impressions: true, clicks: true } }),
      cnt('search-performance', { source: { equals: 'bing' } }),
    ])
    const docs = rows.docs as { impressions?: number; clicks?: number }[]
    const state: MetricState = docs.length ? 'measured' : gscConfigured() ? 'unavailable' : 'not-connected'
    const sum = (k: 'impressions' | 'clicks') => (docs.length ? docs.reduce((a, d) => a + (d[k] ?? 0), 0) : null)
    return [
      m({ id: 'impressions', label: 'Impressions Google', value: sum('impressions'), state, source: 'Search Console', href: '/admin/collections/search-performance?where[source][equals]=gsc', note: state === 'not-connected' ? 'Search Console non connectée ; import CSV possible.' : undefined }),
      m({ id: 'clicks', label: 'Clics Google', value: sum('clicks'), state, source: 'Search Console', href: '/admin/collections/search-performance?where[source][equals]=gsc' }),
      m({ id: 'bing', label: 'Lignes Bing importées', value: bingRows || null, state: bingRows ? 'measured' : bingConfigured() ? 'unavailable' : 'not-connected', source: 'Bing Webmaster', href: '/admin/collections/search-performance?where[source][equals]=bing' }),
    ]
  }
  const rankMetrics = async (): Promise<Metric[]> => {
    if (!can('keywords')) return []
    const [tracked, total] = await Promise.all([cnt('keywords', { position: { greater_than: 0 } }), cnt('keywords')])
    let avg: number | null = null
    let top10: number | null = null
    if (tracked) {
      const r = await payload.find({ collection: 'keywords', where: { position: { greater_than: 0 } }, limit: 5000, pagination: false, depth: 0, overrideAccess: true, select: { position: true } })
      const pos = (r.docs as { position?: number }[]).map((d) => d.position ?? 0).filter((p) => p > 0)
      avg = pos.length ? Math.round((pos.reduce((a, b) => a + b, 0) / pos.length) * 10) / 10 : null
      top10 = pos.filter((p) => p <= 10).length
    }
    return [m({ id: 'rankings', label: 'Mots-clés dans le top 10', value: top10, state: tracked ? 'measured' : 'unavailable', source: 'Mots-clés (positions saisies)', href: '/admin/collections/keywords?where[position][less_than_equal]=10&sort=position', note: tracked ? `Position moyenne ${avg} sur ${tracked} mots-clés suivis` : `Aucune position mesurée sur ${total.toLocaleString('fr-FR')} mots-clés (suivi de positions non connecté).` })]
  }

  // --- SEO, GEO, indexation
  const oppMetrics = async (): Promise<Metric[]> => {
    if (!can('seo-opportunities')) return []
    const [open, p1] = await Promise.all([cnt('seo-opportunities', { status: { in: ['proposed', 'validated'] } }), cnt('seo-opportunities', { and: [{ status: { in: ['proposed', 'validated'] } }, { priority: { equals: '1' } }] })])
    return [m({ id: 'seo-opps', label: 'Opportunités SEO ouvertes', value: open, state: 'measured', source: 'Moteur d’opportunités', href: '/admin/collections/seo-opportunities?where[status][in]=proposed,validated', note: `${p1} en priorité 1`, tone: 'accent' })]
  }
  const geoMetrics = async (): Promise<Metric[]> => {
    if (!can('ai-observations')) return []
    const [total, missing] = await Promise.all([cnt('ai-observations'), cnt('ai-observations', { hookedMentioned: { not_equals: true } })])
    const mentioned = total ? total - missing : null
    return [m({ id: 'geo-opps', label: 'Opportunités GEO (réponses IA sans Hooked)', value: total ? missing : null, state: total ? 'measured' : 'unavailable', source: 'Relevés des moteurs IA', href: '/admin/collections/ai-observations?where[hookedMentioned][not_equals]=true', note: total ? `Hooked cité dans ${mentioned} relevé(s) sur ${total}` : 'Aucun relevé IA enregistré (protocole manuel, API payantes non autorisées).' })]
  }
  const indexMetrics = async (): Promise<Metric[]> => {
    if (!can('index-urls')) return []
    const [active, indexed, notIndexed, known] = await Promise.all([
      cnt('index-urls', activeUrls),
      cnt('index-urls', { and: [activeUrls, { googleStatus: { equals: 'indexed' } }] }),
      cnt('index-urls', { and: [activeUrls, { googleStatus: { in: ['not-indexed', 'crawled', 'discovered', 'error'] } }] }),
      cnt('index-urls', { and: [activeUrls, { googleStatus: { not_equals: 'pending' } }] }),
    ])
    const gsc = gscConfigured()
    return [
      m({ id: 'urls', label: 'URL suivies (sitemaps)', value: active || null, state: active ? 'measured' : 'unavailable', source: 'Indexation Manager', href: '/admin/indexation', note: active ? undefined : 'Premier passage de l’inventaire pas encore effectué.' }),
      // État Google connu (inspections, relevés manuels) : compté même sans connexion API ; jamais « 0 » pour « inconnu »
      m({ id: 'indexed', label: 'Pages indexées par Google (état connu)', value: known ? indexed : null, state: known ? 'measured' : gsc ? 'unavailable' : 'not-connected', source: gsc ? 'Inspection d’URL Search Console' : 'Inspections et relevés manuels', href: '/admin/collections/index-urls?where[googleStatus][equals]=indexed', tone: 'success', note: known ? `État connu pour ${known} URL sur ${active} ; ${active - known} non inspectée(s), état inconnu (≠ non indexée).` : undefined }),
      m({ id: 'not-indexed', label: 'Pages non indexées (état connu)', value: known ? notIndexed : null, state: known ? 'measured' : gsc ? 'unavailable' : 'not-connected', source: gsc ? 'Inspection d’URL Search Console' : 'Inspections et relevés manuels', href: '/admin/collections/index-urls?where[googleStatus][in]=not-indexed,crawled,discovered,error', tone: 'warning', note: known ? 'Diagnostic URL par URL : Indexation → Audit du rapport Search Console.' : undefined }),
    ]
  }

  // --- Couverture commerciale
  const pub: Where = { _status: { equals: 'published' } }
  const coverageMetrics = async (): Promise<Metric[]> => {
    const [services, sectors, cities, local, built] = await Promise.all([
      can('services') ? Promise.all([cnt('services', pub), cnt('services')]) : null,
      can('sectors') ? Promise.all([cnt('sectors', { and: [pub, { pageEnabled: { equals: true } }] }), cnt('sectors')]) : null,
      can('cities') ? cnt('cities', pub) : null,
      can('local-services') ? Promise.all([cnt('local-services', pub), cnt('local-services', { qualityChecked: { equals: true } })]) : null,
      can('pages') ? Promise.all([cnt('pages', pub), cnt('pages')]) : null,
    ])
    const out: Metric[] = []
    if (services) out.push(m({ id: 'services', label: 'Services publiés', value: services[0], state: 'measured', source: 'CMS', href: '/admin/collections/services?where[_status][equals]=published', note: `${services[1]} au total` }))
    if (sectors) out.push(m({ id: 'sectors', label: 'Secteurs avec page publiée', value: sectors[0], state: 'measured', source: 'CMS', href: '/admin/collections/sectors', note: `${sectors[1]} secteurs au total` }))
    if (cities !== null) out.push(m({ id: 'cities', label: 'Villes publiées', value: cities, state: 'measured', source: 'CMS', href: '/admin/collections/cities' }))
    if (built) out.push(m({ id: 'built', label: 'Pages Page Builder publiées', value: built[0], state: 'measured', source: 'CMS', href: '/admin/pages?type=page', note: `${built[1]} fiches au total (brouillons, modèles et pages légales compris) ; inventaire complet dans « Toutes les pages »` }))
    if (local) out.push(m({ id: 'local', label: 'Pages service × ville publiées', value: local[0], state: 'measured', source: 'CMS', href: '/admin/coverage', note: `${local[1]} contrôlées qualité` }))
    return out
  }

  // --- Maillage interne
  const linkingMetrics = async (): Promise<Metric[]> => {
    const [links, pages] = await Promise.all([
      can('internal-links') ? Promise.all([cnt('internal-links', { status: { in: ['auto', 'manual'] } }), cnt('internal-links', { status: { equals: 'suggested' } })]) : null,
      can('index-urls')
        ? Promise.all([
            cnt('index-urls', activeUrls),
            cnt('index-urls', { and: [activeUrls, { internalLinksIn: { equals: 0 } }, { path: { not_in: ['/fr', '/en', '/ar'] } }] }),
            cnt('index-urls', { and: [activeUrls, { internalLinksIn: { greater_than: 0 } }, { internalLinksIn: { less_than: 3 } }] }),
          ])
        : null,
    ])
    const out: Metric[] = []
    if (links) out.push(m({ id: 'links', label: 'Liens internes actifs (registre)', value: links[0], state: 'measured', source: 'Moteur de maillage', href: '/admin/linking', note: `${links[1]} suggestion(s) en attente` }))
    if (pages) {
      const [active, o, w] = pages
      const orphans = active ? o : null
      const weak = active ? w : null
      out.push(m({ id: 'orphans', label: 'Pages sans lien entrant', value: orphans, state: active ? 'measured' : 'unavailable', source: 'Analyse des pages (Indexation Manager)', href: '/admin/linking#faibles', tone: orphans ? 'danger' : 'success' }))
      out.push(m({ id: 'weak', label: 'Pages faiblement liées (1 à 2 liens)', value: weak, state: active ? 'measured' : 'unavailable', source: 'Analyse des pages (Indexation Manager)', href: '/admin/linking#faibles', tone: weak ? 'warning' : 'success' }))
    }
    return out
  }

  // --- Business
  const leadMetrics = async (): Promise<Metric[]> => {
    if (!can('leads')) return []
    const real: Where = { status: { not_equals: 'spam' } }
    const [leads, prevLeads, qualified, prevQualified, open] = await Promise.all([
      cnt('leads', { and: [real, inPeriod()] }),
      cnt('leads', { and: [real, inPrev()] }),
      cnt('leads', { and: [{ status: { in: QUALIFIED_STAGES } }, inPeriod()] }),
      cnt('leads', { and: [{ status: { in: QUALIFIED_STAGES } }, inPrev()] }),
      payload.find({ collection: 'leads', where: { status: { in: OPEN_STAGES } }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { dealValue: true } }),
    ])
    const openLeads = open.docs as { dealValue?: number }[]
    const valued = openLeads.filter((l) => typeof l.dealValue === 'number')
    return [
      m({ id: 'leads', label: 'Leads reçus', value: leads, previous: prevLeads, state: 'measured', source: 'CRM', href: '/admin/collections/leads?where[status][not_equals]=spam&sort=-createdAt' }),
      m({ id: 'qualified', label: 'Leads qualifiés', value: qualified, previous: prevQualified, state: 'measured', source: 'CRM (étapes qualifiées)', href: '/admin/pipeline', tone: 'success' }),
      m({ id: 'pipeline', label: 'Pipeline ouvert', value: openLeads.length, state: 'measured', source: 'CRM', href: '/admin/pipeline', note: valued.length ? `${valued.reduce((a, l) => a + (l.dealValue ?? 0), 0).toLocaleString('fr-FR')} MAD HT estimés sur ${valued.length} lead(s) chiffré(s)` : 'Aucun montant estimé saisi' }),
    ]
  }
  const spendMetrics = async (): Promise<Metric[]> => {
    if (!can('ad-spend')) return []
    const month = new Date(now - period * DAY).toISOString().slice(0, 7)
    const spend = (await payload.find({ collection: 'ad-spend', where: { month: { greater_than_equal: month } }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { amount: true } })).docs as { amount?: number }[]
    return [m({ id: 'ad-spend', label: 'Dépenses publicitaires saisies', value: spend.length ? spend.reduce((a, s) => a + (s.amount ?? 0), 0) : null, unit: 'MAD', state: spend.length ? 'measured' : 'unavailable', source: 'Saisie manuelle (CRM)', href: '/admin/collections/ad-spend', note: spend.length ? `Depuis ${month}` : 'Aucune dépense saisie ; les plateformes publicitaires ne sont pas connectées.' })]
  }

  // --- Suivi des conversions
  const trackingStatus = async () => {
    if (!can('tracking-integrations')) return null
    const [ctl, total, enabled, errors] = await Promise.all([
      payload.findGlobal({ slug: 'tracking-control', overrideAccess: true }) as Promise<{ killSwitch?: boolean }>,
      cnt('tracking-integrations'),
      cnt('tracking-integrations', { enabled: { equals: true } }),
      cnt('tracking-integrations', { and: [{ enabled: { equals: true } }, { status: { equals: 'error' } }] }),
    ])
    return { total, enabled, errors, killSwitch: Boolean(ctl?.killSwitch) }
  }

  // --- Santé du système
  const systemStatus = async () => {
    const jobs = can('payload-jobs')
    const [jobsPending, jobsFailed, jobsStuck, automationErrors, backup] = await Promise.all([
      jobs ? cnt('payload-jobs', { and: [{ completedAt: { exists: false } }, { hasError: { not_equals: true } }] }) : null,
      jobs ? cnt('payload-jobs', { and: [{ hasError: { equals: true } }, inPeriod('updatedAt')] }) : null,
      jobs ? cnt('payload-jobs', { and: [{ processing: { equals: true } }, { updatedAt: { less_than: new Date(now - STALE_JOB_MS).toISOString() } }] }) : null,
      can('automation-logs') ? cnt('automation-logs', { and: [{ status: { equals: 'error' } }, inPeriod()] }) : null,
      superAdmin ? readBackupStatus() : null,
    ])
    return { jobsPending, jobsFailed, jobsStuck, automationErrors, backup, memoryMb: Math.round(process.memoryUsage().rss / 1048576), uptimeHours: Math.round(process.uptime() / 360) / 10 }
  }

  // --- Sécurité (super-administrateur)
  const failed: Where = { type: { in: ['login-failed', 'login-locked', 'login-rate-limited', '2fa-failed'] } }
  const securityStatus = async () => {
    if (!superAdmin) return null
    const [failedLogins, previousFailed, critical, warnings] = await Promise.all([
      cnt('security-events', { and: [failed, inPeriod()] }),
      cnt('security-events', { and: [failed, inPrev()] }),
      cnt('security-events', { and: [{ severity: { equals: 'critical' } }, inPeriod()] }),
      cnt('security-events', { and: [{ severity: { equals: 'warning' } }, inPeriod()] }),
    ])
    return { failedLogins, previousFailed, critical, warnings }
  }

  // --- Actions prioritaires : opportunités P1
  const topOpps = async () =>
    can('seo-opportunities')
      ? ((await payload.find({ collection: 'seo-opportunities', where: { and: [{ status: { in: ['proposed', 'validated'] } }, { priority: { equals: '1' } }] }, sort: '-score', limit: 5, depth: 0, overrideAccess: true, select: { primaryKeywordText: true, kind: true, score: true, recommendedUrl: true, status: true } })).docs as { id: number; primaryKeywordText?: string; kind?: string; score?: number; recommendedUrl?: string; status?: string }[])
      : []

  const [gsc, ranks, opps, geo, idx, coverage, linking, leadsM, spend, tracking, system, security, alerts, topOpportunities] = await Promise.all([
    gscMetrics(), rankMetrics(), oppMetrics(), geoMetrics(), indexMetrics(), coverageMetrics(), linkingMetrics(), leadMetrics(), spendMetrics(),
    trackingStatus(), systemStatus(), securityStatus(), notificationsFor(req) as Promise<OsNotification[]>, topOpps(),
  ])

  const acquisition: Metric[] = [
    m({ id: 'traffic', label: 'Trafic du site', value: null, state: 'not-connected', source: 'GA4', note: 'Les données GA4 ne sont pas importées dans Hooked OS (API Data GA4 non connectée).', href: '/admin/collections/tracking-integrations?where[key][equals]=ga4' }),
    ...gsc,
    ...ranks,
  ]
  const seo: Metric[] = [...opps, ...geo, ...idx]
  const business: Metric[] = [
    ...leadsM,
    ...spend,
    m({ id: 'ads', label: 'Performance publicitaire', value: null, state: 'not-connected', source: 'Google Ads, Meta, TikTok, LinkedIn', href: '/admin/tracking', note: 'Aucune plateforme publicitaire connectée en lecture.' }),
  ]

  // --- Agents IA (registre versionné ; les exécutions ont lieu dans Claude Code, hors du serveur)
  type Agent = { id: string; name: string; role: string; status?: string; blockedBy?: string[]; frequency?: string }
  const agents = (registry as { agents: Agent[] }).agents
  const agentsSummary = { total: agents.length, blocked: agents.filter((a) => (a.blockedBy ?? []).length).length, updated: (registry as { updated?: string }).updated ?? null }

  return { generatedAt: new Date(now).toISOString(), period, acquisition, seo, coverage, linking, business, tracking, agents: agentsSummary, system, security, alerts, topOpportunities }
}

export type ExecutiveOverview = Awaited<ReturnType<typeof executiveOverview>>

/** Heure courante (les composants serveur l'obtiennent par cette fonction : rendu déterministe pour le linter React). */
export const nowMs = () => Date.now()
