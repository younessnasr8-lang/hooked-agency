/**
 * Hooked AI OS — instantané de données pour les agents (lecture seule).
 *
 * Les agents Claude Code n'ont jamais accès à la base ni aux secrets : ils lisent uniquement les fichiers
 * produits ici, dans reports/agents/data/ (hors Git). Aucune donnée personnelle : le CRM est exporté
 * en agrégats (aucun nom, e-mail, téléphone, message, société). Aucune écriture en base.
 *
 *   set -a; . ./.env; set +a; JOBS_AUTORUN=false npx tsx scripts/agents/snapshot.ts
 *   AGENTS_DATA_LABEL=production … (par défaut « local-dev » : leads = données de test)
 */
import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { INTEGRATIONS, staticStatus } from '../../src/lib/intelligence/registry'
import { PROVIDERS } from '../../src/lib/tracking/catalog'

const OUT = path.resolve('reports/agents/data')
const LABEL = process.env.AGENTS_DATA_LABEL || 'local-dev'
fs.mkdirSync(OUT, { recursive: true, mode: 0o700 })

const payload = await getPayload({ config })
type Doc = Record<string, unknown>
const idOf = (v: unknown) => (v && typeof v === 'object' ? ((v as { id?: unknown }).id ?? null) : (v ?? null))

async function all(collection: string, opts: { locale?: string; where?: Doc; draft?: boolean } = {}) {
  const r = await payload.find({
    collection: collection as never,
    depth: 0,
    limit: 100000,
    pagination: false,
    overrideAccess: true,
    locale: (opts.locale ?? 'fr') as never,
    draft: opts.draft ?? true,
    where: opts.where as never,
  })
  return r.docs as unknown as Doc[]
}
function pick(d: Doc, keys: string[]) {
  const o: Doc = {}
  for (const k of keys) if (d[k] !== undefined && d[k] !== null && d[k] !== '') o[k] = typeof d[k] === 'object' && !Array.isArray(d[k]) && (d[k] as Doc).id ? idOf(d[k]) : d[k]
  return o
}
const counts: Record<string, number> = {}
function save(name: string, data: unknown, n?: number) {
  const file = path.join(OUT, name)
  if (name.endsWith('.jsonl')) fs.writeFileSync(file, (data as unknown[]).map((x) => JSON.stringify(x)).join('\n') + '\n', { mode: 0o600 })
  else fs.writeFileSync(file, JSON.stringify(data, null, 1), { mode: 0o600 })
  counts[name] = n ?? (Array.isArray(data) ? data.length : 1)
}
const tally = (rows: Doc[], key: (r: Doc) => unknown) =>
  rows.reduce<Record<string, number>>((a, r) => {
    const v = key(r)
    const k = v === undefined || v === null || v === '' ? 'non renseigné' : String(v)
    a[k] = (a[k] ?? 0) + 1
    return a
  }, {})

// ---------- Catalogue (services, villes, secteurs, pages locales, contenus) ----------
const services = await all('services', { locale: 'all' })
const cities = await all('cities', { locale: 'all' })
const sectors = await all('sectors', { locale: 'all' })
const localServices = await all('local-services', { locale: 'all' })
const pages = await all('pages', { locale: 'all' })
const posts = await all('posts', { locale: 'all' })
save('catalog.json', {
  services: services.map((d) => pick(d, ['id', 'title', 'slug', 'category', 'service_category', 'serviceCategory', '_status', 'featured', 'contentReviewedAt', 'pricing'])),
  cities: cities.map((d) => pick(d, ['id', 'name', 'slug', '_status', 'region', 'population', 'economy'])),
  sectors: sectors.map((d) => pick(d, ['id', 'name', 'slug', '_status'])),
  localServices: localServices.map((d) => pick(d, ['id', 'internalName', 'service', 'city', 'qualityChecked', 'review', '_status', 'slug'])),
  pages: pages.map((d) => pick(d, ['id', 'title', 'slug', '_status', 'template'])),
  posts: posts.map((d) => pick(d, ['id', 'title', 'slug', '_status', 'kind', 'category', 'publishedAt', 'updatedOn', 'reviewedBy'])),
}, services.length + cities.length + sectors.length + localServices.length + pages.length + posts.length)

// ---------- Preuves (jamais inventées : on n'exporte que le statut de vérification) ----------
const proof: Doc = {}
for (const c of ['case-studies', 'clients', 'testimonials', 'experts']) {
  const rows = await all(c)
  proof[c] = {
    total: rows.length,
    verified: rows.filter((r) => r.verified === true || r.consentConfirmed === true).length,
    published: rows.filter((r) => r._status === 'published').length,
    items: rows.map((r) => pick(r, ['id', 'title', 'name', 'verified', 'consentConfirmed', '_status', 'sector'])),
  }
}
save('proof.json', proof, 4)

// ---------- Mots-clés (22 954) et opportunités ----------
const keywords = await all('keywords', { draft: false })
save('keywords.jsonl', keywords.map((d) => pick(d, ['id', 'keyword', 'language', 'keywordType', 'dataStatus', 'volume', 'volumeRange', 'cpc', 'cpcLow', 'difficulty', 'adCompetition', 'intent', 'cluster', 'service', 'subService', 'city', 'sector', 'priority', 'relevance', 'targetUrl', 'mapping', 'source', 'collectedAt', 'trend3m', 'trendYoY'])))
const opportunities = await all('seo-opportunities', { draft: false })
save('opportunities.json', opportunities.map((d) => pick(d, ['id', 'key', 'kind', 'status', 'priority', 'score', 'language', 'intent', 'pageExists', 'service', 'city', 'sector', 'primaryKeywordText', 'primaryVolumeRange', 'demandIndex', 'keywordCount', 'measuredCount', 'cannibalisation', 'recommendedUrl', 'coverageScore', 'auditedAt', 'strategicRationale'])))

// ---------- Concurrence et GEO ----------
save('competitors.json', (await all('competitors')).map((d) => pick(d, ['id', 'name', 'domain', 'kind', 'cities', 'services', 'domainRating', 'domainRatingAt', 'observationCount', 'lastSeenAt', 'strengths', 'contentGaps', 'differentiation', 'actions'])))
save('competitor-observations.json', (await all('competitor-observations')).map((d) => pick(d, ['id', 'query', 'channel', 'method', 'engine', 'competitor', 'position', 'hookedPosition', 'language', 'observedAt', 'city', 'service', 'url', 'sourcesCited', 'evidence'])))
const prompts = await all('ai-prompts')
save('ai-prompts.json', prompts.map((d) => pick(d, ['id', 'prompt', 'intentType', 'language', 'city', 'service', 'sector', 'origin', 'evidence', 'engines', 'active'])))
save('ai-observations.json', (await all('ai-observations')).map((d) => pick(d, ['id', 'prompt', 'engine', 'observedAt', 'method', 'model', 'summary', 'hookedMentioned', 'hookedCited', 'rank', 'competitors', 'sources'])))

// ---------- Mesures (Search Console, Bing, PageSpeed) et intégrations ----------
save('search-performance.json', (await all('search-performance')).map((d) => pick(d, ['source', 'method', 'periodStart', 'periodEnd', 'query', 'page', 'clicks', 'impressions', 'ctr', 'position', 'country', 'device'])))
save('performance-audits.json', (await all('performance-audits')).map((d) => pick(d, ['url', 'strategy', 'score', 'lcpMs', 'cls', 'tbtMs', 'inpMs', 'fieldLcpMs', 'passes', 'createdAt'])))
// Indexation Manager (Technical SEO Agent) : état observé par URL + 30 derniers passages et soumissions
save('indexation.json', {
  urls: (await all('index-urls')).map((d) => pick(d, ['url', 'path', 'locale', 'section', 'active', 'httpStatus', 'googleStatus', 'googleCoverage', 'googleLastCrawl', 'inspectedAt', 'indexedConfirmedAt', 'indexNowAt', 'indexNowStatus', 'internalLinksIn', 'inLlms', 'techIssues', 'diagnosis', 'manualStatus', 'manualPriority', 'firstSeenAt', 'lastChangedAt'])),
  submissions: (await all('index-submissions')).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, 60).map((d) => pick(d, ['createdAt', 'engine', 'action', 'urlCount', 'httpStatus', 'ok', 'simulated', 'message', 'summary'])),
})
// Marketing, Tracking & Scripts (Analytics & BI, Technical SEO, CRO, Security & Developer) : configuration sans secret
// (présence des variables seulement), scripts sans leur code, événements et journal sans donnée personnelle.
{
  const ints = await all('tracking-integrations')
  const evs = await all('tracking-events')
  const scr = await all('tracking-scripts')
  const logs = (await all('tracking-logs')).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
  const control = await payload.findGlobal({ slug: 'tracking-control' as never, depth: 0, overrideAccess: true }).catch(() => null)
  save('tracking.json', {
    killSwitch: (control as Doc | null)?.killSwitch ?? false,
    gtmCentral: (control as Doc | null)?.gtmCentral ?? true,
    integrations: ints.map((d) => ({ ...pick(d, ['key', 'label', 'enabled', 'productionId', 'stagingId', 'loadVia', 'status', 'lastCheckAt', 'lastCheckMessage']), serverEnv: (PROVIDERS.find((p) => p.key === d.key)?.serverEnv ?? []).map((k) => ({ key: k, present: Boolean(process.env[k]) })) })),
    events: evs.map((d) => pick(d, ['key', 'label', 'enabled', 'source', 'trigger', 'triggerValue', 'isConversion', 'countsAsLead', 'destinations'])),
    scripts: scr.map((d) => ({ ...pick(d, ['id', 'name', 'kind', 'position', 'consentCategory', 'environments', 'languages', 'pageTypes', 'active', 'reviewStatus', 'validatedAt', 'updatedAt']), validated: Boolean(d.fingerprint && d.fingerprint === d.validatedFingerprint), codeLength: String(d.code ?? '').length })),
    logs: logs.slice(0, 200).map((d) => pick(d, ['createdAt', 'kind', 'provider', 'eventKey', 'ok', 'simulated', 'duplicate', 'env', 'message'])),
  })
}
const runs = (await all('integration-runs')).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
save('integrations.json', {
  // Seulement la présence des variables, jamais leur valeur
  status: INTEGRATIONS.map((d) => ({ key: d.key, name: d.name, category: d.category, pricing: d.pricing, status: staticStatus(d) })),
  lastRuns: runs.slice(0, 100).map((d) => pick(d, ['integration', 'status', 'imported', 'costUsd', 'message', 'createdAt'])),
})

// ---------- Maillage interne ----------
const links = await all('internal-links')
save('internal-links.json', links.map((d) => pick(d, ['sourceKey', 'sourceLabel', 'targetKey', 'targetLabel', 'language', 'anchor', 'status', 'rule', 'score'])))

// ---------- CRM : agrégats uniquement (loi 09-08, aucune donnée personnelle transmise à l'IA) ----------
const leads = await all('leads')
const month = (r: Doc) => String(r.createdAt ?? '').slice(0, 7)
save('crm-aggregate.json', {
  warning: LABEL === 'production' ? null : `Base « ${LABEL} » : les leads sont des leads de test. Ne pas les présenter comme des résultats commerciaux.`,
  total: leads.length,
  byStatus: tally(leads, (r) => r.status),
  byGrade: tally(leads, (r) => r.grade),
  byChannel: tally(leads, (r) => r.channel),
  byUtmSource: tally(leads, (r) => (r.attribution as Doc | undefined)?.utmSource),
  byService: tally(leads, (r) => (r.attribution as Doc | undefined)?.service ?? r.serviceWanted),
  byCity: tally(leads, (r) => (r.attribution as Doc | undefined)?.city ?? r.city),
  byPageType: tally(leads, (r) => (r.attribution as Doc | undefined)?.pageType),
  byMonth: tally(leads, month),
  won: leads.filter((r) => r.status === 'won').length,
  wonDealValueMad: leads.filter((r) => r.status === 'won').reduce((s, r) => s + (Number(r.dealValue) || 0), 0),
  withGclid: leads.filter((r) => (r.attribution as Doc | undefined)?.gclid).length,
})

// ---------- Sécurité : agrégats du journal (30 jours) ----------
const since = new Date(Date.now() - 30 * 864e5).toISOString()
const events = await all('security-events', { where: { createdAt: { greater_than: since } } })
save('security-aggregate.json', {
  since,
  total: events.length,
  byType: tally(events, (r) => r.type),
  bySeverity: tally(events, (r) => r.severity),
})

save('manifest.json', {
  generatedAt: new Date().toISOString(),
  label: LABEL,
  readOnly: true,
  personalData: false,
  files: counts,
  notes: [
    'Positions Google : uniquement search-performance (GSC/Bing) ou relevés manuels datés dans competitor-observations. Aucune estimation.',
    'Visibilité IA : uniquement ai-observations (relevés manuels ou API autorisée), jamais simulée.',
    'Volumes : fourchettes Keyword Planner importées ; ne pas convertir en volume exact.',
  ],
})
console.log(JSON.stringify({ out: path.relative(process.cwd(), OUT), label: LABEL, files: counts }, null, 1))
process.exit(0)
