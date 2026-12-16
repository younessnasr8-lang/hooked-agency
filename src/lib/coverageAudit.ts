import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import { coverageMatrix, type Coverage } from './coverage'
import { coverageEvidence } from './coverageEvidence'
import { AUTO_REASON, evaluateCell, HIGH_LEAD, loadRules, REMOTE, STRATEGIC, type DemandState } from './coverageRules'
import { baseTerm, CITY_VARIANTS, primaryKeywords, researchCandidates } from './keywordResearch'
import { pageTargets, targetingFrom, type PageTargets, type Targeting } from './keywordTargeting'

/**
 * Audit exhaustif des 693 combinaisons (77 services × 8 villes + 77 nationales). Pour chacune, avec la source de
 * chaque donnée : page et statut, URL FR/EN/AR vérifiées une par une, demande (mesurée, très faible, non mesurée,
 * manquante : jamais un zéro supposé), potentiel commercial estimé, performance SEO réelle (Search Console) et
 * opportunité SEO, concurrence locale, pertinence sectorielle, cannibalisation vérifiée ou suspectée (preuves),
 * qualité et différenciation du contenu local par langue, maillage entrant et sortant, visibilité IA réelle (relevés)
 * distincte de la préparation GEO, conversion, indexabilité, canonical, hreflang, sitemap, fraîcheur de la
 * vérification, préparation à la publication, puis une décision documentée.
 *
 * Données du HTML rendu : dernier crawl enregistré (journal des intégrations, « site-crawl »). « Publiée et optimisée »
 * exige un crawl de moins de 7 jours où les trois langues sont vérifiées ; sinon « à améliorer », jamais supposé conforme.
 */
type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
type L3 = Partial<Record<Loc, string | null>>
const relId = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
const FRESH_DAYS = 7

/** Page crawlée (format compact) : statut, indexable, canonical conforme, hreflang réciproques, sitemap, liens entrants
 * contextuels, liens entrants (tous), liens sortants contextuels, formulaire, WhatsApp, H1, profondeur. */
/** Élément 12 (crawls récents) : services et villes trouvés dans le title/H1 ou le texte rendu, sources des liens
 * contextuels entrants (25 au plus). Absent des crawls anciens : ciblage « non vérifié ». */
export type CrawlTargets = PageTargets & { f: string[] }
export type CrawlPage = [number, 0 | 1, 0 | 1, number, 0 | 1, number, number, number, 0 | 1, 0 | 1, number, number | null, CrawlTargets?]
/** site : environnement (NEXT_PUBLIC_SITE_URL) sur lequel le crawl a été fait et enregistré. */
export type CrawlSnapshot = { date: string; base: string; site?: string; pages: Record<string, CrawlPage> }

export const DECISIONS = {
  optimized: 'Publiée et optimisée',
  improve: 'Publiée mais à améliorer',
  create: 'Page dédiée à créer',
  consolidate: 'À consolider dans une page existante',
  defer: 'À différer',
  irrelevant: 'Non pertinente',
} as const
export type DecisionKey = keyof typeof DECISIONS

/** Couverture du mot-clé d'une combinaison (vue stratégique, indépendante de la publication). */
export const KW_COVERAGE = {
  targeted: 'Ciblage vérifié (page dédiée)',
  optimize: 'Page existante, ciblage à renforcer',
  covered: 'Couvert et vérifié par une autre page',
  dedicated: 'Page dédiée justifiée',
  measure: 'Mesure requise',
  gap: 'Couverture manquante',
} as const
/** Gravité pour résumer les trois langues : la langue la moins couverte l'emporte. */
const KW_SEVERITY: Record<string, number> = { targeted: 0, covered: 1, optimize: 2, measure: 3, dedicated: 4, gap: 5 }
export type KwCoverageKey = keyof typeof KW_COVERAGE

export type AuditRow = {
  service: string
  serviceTitle: string
  category: string
  inMenu: boolean
  strategic: boolean
  kwTargets: Record<Loc, string | null>
  kwSecondary3: Record<Loc, string[]>
  kwCoverage: KwCoverageKey
  kwCoverageByLang: Record<Loc, KwCoverageKey>
  /** URL cible par langue : page locale, page de consolidation, sinon page nationale PROPOSÉE (à vérifier) */
  targetUrl: Record<Loc, string | null>
  targetKind: 'page locale' | 'page nationale' | 'consolidation' | 'proposée : page nationale'
  targeting: Record<Loc, Targeting | 'non vérifié'>
  live: Record<Loc, boolean | null>
  indexable: Record<Loc, boolean | null>
  google: Record<Loc, string>
  links: Record<Loc, string>
  city: string
  cityName: string
  national: boolean
  status: 'published' | 'draft' | 'missing'
  urls: Record<Loc, string | null>
  kwMain: string | null
  kwMainVolume: string | null
  kwSecondary: number
  keywords: number
  measured: number
  demand: DemandState | 'nationale'
  commercialPotential: string
  seoPerformance: string
  seoOpportunity: string
  competition: string
  sectorFit: number
  cannibalSignals: string[]
  cannibalSuspected: string[]
  quality: string[]
  similarity: number | null
  inbound: number | null
  outbound: number | null
  depth: number | null
  aiVisibility: string
  geoReadiness: string
  cta: string
  verification: string
  indexing: string[]
  score: number | null
  max: number | null
  confidence: string
  readiness: string
  priority: 'P1' | 'P2' | 'P3'
  seoPotential: 'élevé' | 'moyen' | 'faible'
  decision: DecisionKey
  manual: boolean
  justification: string
}

const shingles = (t: string) => {
  const w = t.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean)
  const s = new Set<string>()
  for (let i = 0; i + 4 < w.length; i++) s.add(w.slice(i, i + 5).join(' '))
  return s
}
const jaccard = (a: Set<string>, b: Set<string>) => {
  if (!a.size || !b.size) return 0
  let n = 0
  for (const x of a) if (b.has(x)) n++
  return n / (a.size + b.size - n)
}

/** Un crawl est enregistré en parties (limite de 40 000 caractères par entrée du journal) : { crawlId, part, parts, date,
 * base, site, pages }. Le dernier crawl n'est utilisé que si toutes ses parties sont présentes et qu'il appartient à cet
 * environnement ; sinon les pages restent « non vérifiées ». */
export const CRAWL_PART_CHARS = 35000
export function splitCrawl(snap: CrawlSnapshot, crawlId: string): string[] {
  const parts: Record<string, CrawlPage>[] = [{}]
  let size = 0
  for (const [k, v] of Object.entries(snap.pages)) {
    const n = JSON.stringify([k, v]).length + 1
    if (size + n > CRAWL_PART_CHARS - 500 && Object.keys(parts[parts.length - 1]).length) {
      parts.push({})
      size = 0
    }
    parts[parts.length - 1][k] = v
    size += n
  }
  return parts.map((pages, i) => JSON.stringify({ crawlId, part: i + 1, parts: parts.length, date: snap.date, base: snap.base, site: snap.site, pages }))
}
export async function latestCrawl(payload: Payload): Promise<CrawlSnapshot | null> {
  const r = await payload.find({ collection: 'integration-runs', where: { integration: { equals: 'site-crawl' } }, sort: '-createdAt', limit: 60, overrideAccess: true, depth: 0 })
  type Part = CrawlSnapshot & { crawlId?: string; part?: number; parts?: number }
  const parsed: Part[] = []
  for (const d of r.docs as { message?: string }[]) {
    try {
      parsed.push(JSON.parse(d.message ?? '') as Part)
    } catch {
      /* entrée illisible : ignorée */
    }
  }
  const head = parsed[0]
  if (!head?.crawlId || !head.parts) return null
  const mine = parsed.filter((p) => p.crawlId === head.crawlId)
  const got = new Set(mine.map((p) => p.part))
  for (let i = 1; i <= head.parts; i++) if (!got.has(i)) return null // crawl incomplet : jamais utilisé
  // preuve d'un autre environnement (ou sans environnement déclaré) : ignorée, la page reste « non vérifiée »
  if (!head.site || head.site !== (process.env.NEXT_PUBLIC_SITE_URL ?? '')) return null
  return { date: head.date, base: head.base, site: head.site, pages: Object.assign({}, ...mine.map((p) => p.pages)) }
}

const AUTO = AUTO_REASON

export async function coverageAudit(payload: Payload, crawlOverride?: CrawlSnapshot | null, covIn?: Coverage) {
  const cov: Coverage = covIn ?? (await coverageMatrix(payload))
  const crawl = crawlOverride === undefined ? await latestCrawl(payload) : crawlOverride
  const { rules, source } = await loadRules(payload)
  const { evidence, gscRows } = await coverageEvidence(payload, cov, rules)
  const all = { overrideAccess: true, depth: 0, pagination: false, limit: 100000, locale: 'all' as never } as const
  const [svcRes, cityRes, catRes, localRes, kwRes, geoRes, gscRes, decRes, idxRes] = await Promise.all([
    payload.find({ collection: 'services', ...all, draft: true, select: { slug: true, title: true, seo: true, showInMenu: true, serviceCategory: true, directAnswer: true, faqs: true, updatedAt: true } as never }),
    payload.find({ collection: 'cities', ...all, select: { name: true, slug: true } as never }),
    payload.find({ collection: 'service-categories', ...all, select: { name: true } as never }),
    payload.find({ collection: 'local-services', ...all, draft: true, select: { service: true, city: true, slug: true, _status: true, qualityChecked: true, review: true, localContent: true, directAnswer: true, faqs: true, updatedAt: true } as never }),
    payload.db.drizzle.execute(sql`
      select distinct on (service_id, coalesce(city_id, 0)) service_id, coalesce(city_id, 0) as city_id, keyword, volume, volume_range, (source::text = 'generator') as candidate
      from keywords where service_id is not null
      order by service_id, coalesce(city_id, 0), (source::text = 'generator') nulls first, coalesce(volume, 0) desc, (volume_range is not null) desc, priority nulls last, id`),
    payload.db.drizzle.execute(sql`
      select p.service_id, coalesce(p.city_id, 0) as city_id, count(distinct p.id)::int as prompts, count(o.id)::int as observations,
        count(o.id) filter (where o.hooked_mentioned)::int as mentions
      from ai_prompts p left join ai_observations o on o.prompt_id = p.id where p.service_id is not null group by 1, 2`),
    payload.db.drizzle.execute(sql`select page, sum(clicks)::int as clicks, sum(impressions)::int as impressions, avg(position)::float as position from search_performance where page is not null group by page`),
    payload.find({ collection: 'coverage-decisions', overrideAccess: true, depth: 0, pagination: false, limit: 100000, locale: 'fr', select: { service: true, city: true, reason: true } as never }),
    payload.db.drizzle.execute(sql`select path, google_status from index_urls where path is not null`),
  ])
  const rows = <T,>(r: unknown) => ((r as { rows?: T[] }).rows ?? (r as T[])) as T[]
  type SDoc = { id: number; updatedAt?: string; slug: L3; title?: L3; seo?: unknown; showInMenu?: boolean; serviceCategory?: unknown; directAnswer?: L3; faqs?: Record<Loc, unknown[]> }
  const cityNames = new Map((cityRes.docs as unknown as { id: number; name?: L3 }[]).map((c) => [c.id, c.name ?? {}]))
  const catName = new Map((catRes.docs as unknown as { id: number; name?: L3 }[]).map((c) => [c.id, c.name?.fr ?? `#${c.id}`]))
  const pk = (d?: SDoc): L3 => primaryKeywords(d?.seo)
  const bases = (d?: SDoc) => Object.fromEntries(LOCS.map((l) => [l, baseTerm(pk(d)[l], d?.title?.[l])])) as Record<Loc, string>
  const target = (d: SDoc | undefined, cityId: number | null, citySlug: string): Record<Loc, string | null> => {
    const b = bases(d)
    if (cityId === null) return Object.fromEntries(LOCS.map((l) => [l, b[l] || null])) as Record<Loc, string | null>
    const cands = researchCandidates(b, (cityNames.get(cityId) ?? {}) as Partial<Record<Loc, string>>, citySlug)
    return Object.fromEntries(LOCS.map((l) => [l, cands.find((c) => c.language === l && c.keywordType === 'primary')?.keyword ?? null])) as Record<Loc, string | null>
  }
  const svcDoc = new Map((svcRes.docs as unknown as SDoc[]).map((s) => [s.id, s]))
  // ---- vérification du ciblage par langue (HTML rendu du crawl de cet environnement)
  const cityDocs = new Map((cityRes.docs as unknown as { id: number; slug?: L3 }[]).map((c) => [c.id, c]))
  const cityKeyOf = (id: number) => (cityDocs.get(id)?.slug?.fr ?? '').replace(/^agence-marketing-/, '')
  const hubUrl = (id: number, l: Loc) => { const s = cityDocs.get(id)?.slug?.[l]; return s ? `/${l}/${s}` : null }
  const google = new Map(rows<{ path: string; google_status: string }>(idxRes).map((r) => [r.path, r.google_status]))
  const GLABEL: Record<string, string> = { pending: 'non inspectée', indexed: 'indexée (observé)', discovered: 'découverte, non indexée', crawled: 'explorée, non indexée', 'not-indexed': 'non indexée', error: 'erreur d’inspection' }
  const intoUrl = (ref: { relationTo: string; id: number } | undefined, l: Loc): string | null => {
    if (!ref) return null
    const s = ref.relationTo === 'services' ? svcDoc.get(ref.id)?.slug?.[l] : ref.relationTo === 'cities' ? cityDocs.get(ref.id)?.slug?.[l] : localDocs.find((x) => x.id === ref.id)?.slug?.[l]
    return s ? `/${l}/${s}` : null
  }
  type V = Pick<AuditRow, 'targetUrl' | 'targeting' | 'live' | 'indexable' | 'google' | 'links' | 'kwCoverageByLang' | 'kwCoverage'>
  const verifyCell = (o: { urls: Record<Loc, string | null>; dedicatedPage: boolean; serviceId: number; city: number | null; updatedAt?: string; create: boolean; measure: boolean; svcUrls: Record<Loc, string | null> }): V => {
    const v = { targetUrl: o.urls, targeting: {}, live: {}, indexable: {}, google: {}, links: {}, kwCoverageByLang: {} } as V
    const stale = !!(o.updatedAt && crawl && new Date(o.updatedAt).getTime() > new Date(crawl.date).getTime())
    for (const l of LOCS) {
      const u = o.urls[l]
      const p = u && crawl ? crawl.pages[u] : undefined
      const t: Targeting | null = p && !stale ? targetingFrom(p[12], o.serviceId, o.city ? cityKeyOf(o.city) : null) : null
      v.targeting[l] = t ?? 'non vérifié'
      v.live[l] = p ? p[0] === 200 : null
      v.indexable[l] = p ? p[1] === 1 : null
      v.google[l] = u ? GLABEL[google.get(u) ?? ''] ?? 'non suivie' : '—'
      const f = p?.[12]?.f
      const hub = o.city ? hubUrl(o.city, l) : null
      const svc = o.svcUrls[l]
      v.links[l] = !p ? '—' : `${p[5]} entrant(s) contextuel(s)${f ? `${hub ? ` · hub ville ${f.includes(hub) ? '✔' : '✘'}` : ''}${o.dedicatedPage && o.city && svc ? ` · page nationale ${f.includes(svc) ? '✔' : '✘'}` : ''}` : ''}`
      const ok = t === 'vérifié' && p?.[0] === 200 && p?.[1] === 1
      v.kwCoverageByLang[l] = o.dedicatedPage ? (ok ? 'targeted' : 'optimize') : o.create ? 'dedicated' : ok ? 'covered' : o.measure ? 'measure' : 'gap'
    }
    v.kwCoverage = LOCS.map((l) => v.kwCoverageByLang[l]).sort((a, b) => KW_SEVERITY[b] - KW_SEVERITY[a])[0]
    return v
  }
  const secondary = (d: SDoc | undefined, cityId: number, citySlug: string): Record<Loc, string[]> => {
    const cands = researchCandidates(bases(d), (cityNames.get(cityId) ?? {}) as Partial<Record<Loc, string>>, citySlug)
    return Object.fromEntries(LOCS.map((l) => [l, cands.filter((c) => c.language === l && c.keywordType !== 'primary').slice(0, 3).map((c) => c.keyword)])) as Record<Loc, string[]>
  }
  const mainKw = new Map(rows<{ service_id: number; city_id: number; keyword: string; volume: number | null; volume_range: string | null; candidate: boolean }>(kwRes).map((k) => [`${k.service_id}:${k.city_id}`, k]))
  const geo = new Map(rows<{ service_id: number; city_id: number; prompts: number; observations: number; mentions: number }>(geoRes).map((g) => [`${g.service_id}:${g.city_id}`, g]))
  const gsc = new Map(rows<{ page: string; clicks: number; impressions: number; position: number }>(gscRes).map((g) => [g.page.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, ''), g]))
  const manual = new Set((decRes.docs as unknown as { service: unknown; city: unknown; reason: string }[]).filter((d) => !AUTO.test(d.reason ?? '')).map((d) => `${relId(d.service)}:${relId(d.city) ?? 0}`))
  type LS = { id: number; updatedAt?: string; service?: unknown; city?: unknown; slug: L3; _status?: string; qualityChecked?: boolean; review?: L3; localContent?: L3; directAnswer?: L3; faqs?: Record<Loc, unknown[]> }
  const localDocs = localRes.docs as unknown as LS[]
  const locals = localDocs.filter((l) => l._status === 'published')
  const drafts = new Set(localDocs.filter((l) => l._status !== 'published').map((l) => `${relId(l.service)}:${relId(l.city)}`))
  const localOf = new Map(locals.map((l) => [`${relId(l.service)}:${relId(l.city)}`, l]))
  const sh = new Map(locals.map((l) => [l.id, shingles(l.localContent?.fr ?? '')]))

  const crawlAge = crawl ? (Date.now() - new Date(crawl.date).getTime()) / 86400000 : null
  const fresh = crawlAge !== null && crawlAge <= FRESH_DAYS
  const verification = crawl ? `crawl du ${crawl.date.slice(0, 10)} (${Math.round(crawlAge! * 10) / 10} j)${fresh ? '' : ' : à refaire'}` : 'jamais vérifiée (aucun crawl)'
  const seoPerf = (urls: Record<Loc, string | null>) => {
    if (!gscRows) return 'non mesurée (aucune donnée Search Console importée)'
    const g = LOCS.map((l) => (urls[l] ? gsc.get(urls[l]!) : undefined)).filter(Boolean) as { clicks: number; impressions: number; position: number }[]
    if (!g.length) return 'aucune impression enregistrée'
    return `${g.reduce((n, x) => n + x.clicks, 0)} clics, ${g.reduce((n, x) => n + x.impressions, 0)} impressions, position moyenne ${Math.round((g.reduce((n, x) => n + x.position, 0) / g.length) * 10) / 10}`
  }
  const aiVis = (g?: { prompts: number; observations: number; mentions: number }) =>
    !g?.observations ? 'non mesurée (aucun relevé dans les moteurs IA)' : `${g.mentions} mention(s) sur ${g.observations} relevé(s)`
  const checkUrls = (urls: Record<Loc, string | null>, updatedAt?: string) => {
    const out: string[] = []
    const ctas = new Set<string>()
    let inbound: number | null = null
    let outbound: number | null = null
    let depth: number | null = null
    let checked = 0
    if (!crawl) return { indexing: ['non vérifiée (aucun crawl de cet environnement)'], cta: 'non vérifié', inbound, outbound, depth, checked }
    // version de la page : modifiée dans le CMS après le crawl → la preuve ne vaut plus pour la version actuelle
    if (updatedAt && new Date(updatedAt).getTime() > new Date(crawl.date).getTime())
      return { indexing: [`modifiée le ${updatedAt.slice(0, 16).replace('T', ' ')}, après le crawl : à revérifier`], cta: 'non vérifié', inbound, outbound, depth, checked }
    for (const l of LOCS) {
      const u = urls[l]
      if (!u) {
        out.push(`${l.toUpperCase()} absente`)
        continue
      }
      const p = crawl.pages[u]
      if (!p) {
        out.push(`${l.toUpperCase()} non atteinte par le crawl`)
        continue
      }
      checked++
      const [status, indexable, canonicalOk, hreflang, inSitemap, inCtx, , outCtx, form, wa, h1, d] = p
      if (status !== 200) out.push(`${l.toUpperCase()} statut ${status}`)
      if (!indexable) out.push(`${l.toUpperCase()} noindex`)
      if (!canonicalOk) out.push(`${l.toUpperCase()} canonical`)
      if (hreflang < 3) out.push(`${l.toUpperCase()} hreflang ${hreflang}/3`)
      if (!inSitemap) out.push(`${l.toUpperCase()} hors sitemap`)
      if (h1 !== 1) out.push(`${l.toUpperCase()} ${h1} H1`)
      if (d === null) out.push(`${l.toUpperCase()} inatteignable depuis l’accueil`)
      else if (d > 3) out.push(`${l.toUpperCase()} profondeur ${d}`)
      if (inCtx < 3) out.push(`${l.toUpperCase()} ${inCtx} lien(s) entrant(s) contextuel(s)`)
      if (!form) out.push(`${l.toUpperCase()} sans formulaire`)
      if (form) ctas.add('formulaire')
      if (wa) ctas.add('WhatsApp')
      if (l === 'fr') {
        inbound = inCtx
        outbound = outCtx
        depth = d
      }
    }
    return { indexing: out, cta: ctas.size ? [...ctas].join(' + ') : 'aucun CTA détecté', inbound, outbound, depth, checked }
  }
  const geoReady = (da?: L3, faqs?: Record<Loc, unknown[]>, prompts = 0) => {
    const miss = LOCS.filter((l) => !(da?.[l] ?? '').trim()).map((l) => `réponse directe ${l.toUpperCase()}`)
    const fq = LOCS.filter((l) => (faqs?.[l]?.length ?? 0) < 6).map((l) => `FAQ ${l.toUpperCase()} < 6`)
    const items = [...miss, ...fq, ...(prompts ? [] : ['aucun prompt suivi'])]
    return items.length ? `incomplète : ${items.join(', ')}` : `prête (réponses directes et FAQ FR/EN/AR, ${prompts} prompt(s) suivis)`
  }

  const out: AuditRow[] = []
  for (const r of cov.rows) {
    const s = r.service
    const sDoc = svcDoc.get(s.id)
    const strong = HIGH_LEAD.has(s.slug)
    const svcUrls = Object.fromEntries(LOCS.map((l) => [l, sDoc?.slug?.[l] ? `/${l}/${sDoc.slug[l]}` : null])) as Record<Loc, string | null>
    const meta = { category: catName.get(relId(sDoc?.serviceCategory) ?? -1) ?? '—', inMenu: !!sDoc?.showInMenu, strategic: STRATEGIC.has(s.slug) || strong }
    // ---- national
    {
      const k = mainKw.get(`${s.id}:0`)
      const g = geo.get(`${s.id}:0`)
      const c = checkUrls(svcUrls, sDoc?.updatedAt)
      const published = s.status === 'published'
      const gr = geoReady(sDoc?.directAnswer, sDoc?.faqs, g?.prompts)
      const issues = [...c.indexing, ...(gr.startsWith('incomplète') ? [`GEO ${gr}`] : [])]
      const verified = fresh && c.checked === 3
      const decision: DecisionKey = !published ? 'create' : issues.length || !verified ? 'improve' : 'optimized'
      out.push({
        service: s.slug, serviceTitle: s.title, ...meta, kwTargets: target(sDoc, null, ''), kwSecondary3: { fr: [], en: [], ar: [] }, targetKind: 'page nationale',
        ...verifyCell({ urls: svcUrls, dedicatedPage: published, serviceId: s.id, city: null, updatedAt: sDoc?.updatedAt, create: !published, measure: false, svcUrls }), city: '(national)', cityName: 'Maroc (national)', national: true,
        status: published ? 'published' : 'draft', urls: svcUrls,
        kwMain: k?.keyword ?? null, kwMainVolume: k ? (k.volume ? String(k.volume) : (k.volume_range ?? 'non mesuré')) : null,
        kwSecondary: Math.max(0, r.national.keywords - 1), keywords: r.national.keywords, measured: 0, demand: 'nationale',
        commercialPotential: strong ? 'élevé (estimation : service à fort potentiel de leads)' : 'moyen (estimation)',
        seoPerformance: seoPerf(svcUrls), seoOpportunity: `${r.national.keywords} mot(s)-clé(s) nationaux au registre`,
        competition: 'non mesurée (aucune donnée de concurrence par requête)', sectorFit: 0, cannibalSignals: [], cannibalSuspected: [],
        quality: [], similarity: null, inbound: c.inbound, outbound: c.outbound, depth: c.depth,
        aiVisibility: aiVis(g), geoReadiness: gr, cta: c.cta, verification: published ? verification : '—', indexing: c.indexing,
        score: null, max: null, confidence: '—', readiness: published ? 'publiée' : 'brouillon',
        priority: strong ? 'P1' : 'P2', seoPotential: r.national.keywords >= 20 ? 'élevé' : r.national.keywords ? 'moyen' : 'faible',
        decision, manual: false,
        justification: decision === 'optimized' ? `Page nationale publiée ; trois langues vérifiées par le crawl du ${crawl!.date.slice(0, 10)}, aucun défaut.` : decision === 'improve' ? `${!verified ? `Vérification insuffisante (${verification}, ${c.checked}/3 langues vérifiées). ` : ''}${issues.length ? `À corriger : ${issues.join(' ; ')}` : ''}`.trim() : 'Service non publié.',
      })
    }
    // ---- villes
    for (const city of cov.cities) {
      const key = `${s.id}:${city.id}`
      const cell = r.cells[city.id]
      const ev = evidence.get(key)!
      const e = evaluateCell(ev, rules)
      const page = localOf.get(key)
      const consolidatedInto = cell.decision?.kind === 'consolidated' && cell.decision.intoRef ? (Object.fromEntries(LOCS.map((l) => [l, intoUrl(cell.decision!.intoRef, l)])) as Record<Loc, string | null>) : null
      const urls = Object.fromEntries(LOCS.map((l) => [l, page?.slug?.[l] ? `/${l}/${page.slug[l]}` : null])) as Record<Loc, string | null>
      const k = mainKw.get(key)
      const g = geo.get(key)
      const quality: string[] = []
      let similarity: number | null = null
      if (page) {
        if (!page.qualityChecked) quality.push('contrôle qualité non coché')
        for (const l of LOCS) {
          if (page.review?.[l] !== 'approved') quality.push(`relecture ${l.toUpperCase()} non validée`)
          if ((page.localContent?.[l] ?? '').length < 300) quality.push(`contenu local ${l.toUpperCase()} < 300 caractères`)
        }
        const mine = sh.get(page.id)!
        similarity = Math.round(Math.max(0, ...locals.filter((x) => x.id !== page.id).map((x) => jaccard(mine, sh.get(x.id)!))) * 100) / 100
        if (similarity >= 0.35) quality.push(`contenu local FR proche d’une autre page (similarité ${similarity})`)
      }
      const c = page ? checkUrls(urls, page.updatedAt) : { indexing: [] as string[], cta: '—', inbound: null, outbound: null, depth: null, checked: 0 }
      const gr = page ? geoReady(page.directAnswer, page.faqs, g?.prompts) : g?.prompts ? `${g.prompts} prompt(s) suivis, page absente` : 'aucun prompt suivi'
      const priority: AuditRow['priority'] = strong && (e.demand === 'mesurée' || page) ? 'P1' : strong || e.demand === 'mesurée' ? 'P2' : 'P3'
      const seoPotential: AuditRow['seoPotential'] = e.demand === 'mesurée' ? 'élevé' : e.demand === 'non mesurée' && e.score >= rules.threshold - 1 ? 'moyen' : 'faible'
      const isManual = manual.has(key)
      let decision: DecisionKey
      let justification: string
      if (page) {
        const issues = [...c.indexing, ...quality, ...(ev.cannibal.signals.length ? [`signal Search Console à examiner : ${ev.cannibal.signals.join(' ; ')}`] : []), ...(cell.cannibal ? ['plusieurs pages pour la même combinaison'] : []), ...(gr.startsWith('incomplète') ? [`GEO ${gr}`] : [])]
        const verified = fresh && c.checked === 3
        decision = issues.length || !verified ? 'improve' : 'optimized'
        justification = decision === 'optimized'
          ? `Publiée ; trois langues vérifiées par le crawl du ${crawl!.date.slice(0, 10)} ; contrôles CMS et HTML conformes.`
          : `${!verified ? `Vérification insuffisante (${verification}, ${c.checked}/3 langues vérifiées). ` : ''}${issues.length ? `À corriger : ${issues.join(' ; ')}` : ''}`.trim()
      } else if (isManual) {
        decision = cell.decision?.kind === 'in-progress' ? 'create' : cell.decision?.kind === 'consolidated' ? 'consolidate' : 'defer'
        justification = `Décision manuelle : ${cell.decision?.reason ?? ''}`
      } else if (e.eligible) {
        decision = 'create'
        justification = `Justifiée (${e.basis}). Rédiger un contenu local réel FR/EN/AR ; publication après contrôle qualité.`
      } else if (e.measurementNeeded) {
        decision = 'defer'
        justification = `À mesurer : aucun mot-clé local au registre (donnée manquante, pas une absence de demande) ; le potentiel estimé pourrait franchir le seuil (${e.basis}). Collecter et mesurer les mots-clés service × ville avant de décider ; aucune page avant mesure.`
      } else if (!strong && ev.sectorFit === 0 && e.demand !== 'mesurée' && REMOTE.has(s.slug) && ev.keywords === 0 && e.score + rules.weights.demandMeasured < rules.threshold) {
        decision = 'irrelevant'
        justification = `Non pertinente selon les règles en vigueur : même avec une demande locale mesurée, le score resterait sous le seuil (aucun secteur du service prioritaire dans la ville, prestation à distance identique partout ; ${e.basis}). Ce n’est pas une demande supposée nulle : la page nationale et le hub de la ville couvrent l’intention ; réexamen si une donnée ou une règle change.`
      } else if (e.strategicReview) {
        decision = 'defer'
        justification = `Revue commerciale requise : service stratégique à ${rules.threshold - e.score} point(s) du seuil ; aucune exclusion automatique (${e.basis}). Décision humaine à saisir dans Hooked OS.`
      } else if (ev.cannibal.suspected.length) {
        decision = 'consolidate'
        justification = `Recouvrement suspecté avec une page publiée de la ville, à confirmer par une revue : ${ev.cannibal.suspected.join(' ; ')} (${e.basis}).`
      } else if (cell.decision?.kind === 'consolidated') {
        decision = 'consolidate'
        justification = `Couverte par ${cell.decision.into ?? 'la page nationale'} (${e.basis}).`
      } else {
        decision = 'defer'
        justification = `Score sous le seuil (${e.basis}). Réexamen si une demande est mesurée, un secteur local ou un projet le justifie.`
      }
      out.push({
        service: s.slug, serviceTitle: s.title, ...meta,
        kwTargets: target(sDoc, city.id, city.slug.replace(/^agence-marketing-/, '')),
        kwSecondary3: secondary(sDoc, city.id, city.slug.replace(/^agence-marketing-/, '')),
        // sans page locale : URL de consolidation résolue dans chaque langue, sinon page nationale PROPOSÉE ; la couverture
        // n'est acquise que si le HTML rendu de cette URL cible le service ET la ville (title ou H1) et qu'elle est indexable
        targetKind: page ? 'page locale' : consolidatedInto ? 'consolidation' : 'proposée : page nationale',
        ...verifyCell({ urls: page ? urls : consolidatedInto ?? svcUrls, dedicatedPage: !!page, serviceId: s.id, city: city.id, updatedAt: page?.updatedAt, create: decision === 'create', measure: !isManual && (e.measurementNeeded || (e.strategicReview && e.demand !== 'mesurée')), svcUrls }),
        city: city.slug, cityName: city.name, national: false,
        status: cell.status, urls,
        kwMain: k?.keyword ?? null, kwMainVolume: k ? (k.candidate ? 'candidat généré, non mesuré' : k.volume ? String(k.volume) : (k.volume_range ?? 'non mesuré')) : null,
        kwSecondary: Math.max(0, ev.keywords - 1), keywords: ev.keywords, measured: ev.measured, demand: e.demand,
        commercialPotential: `${strong ? 'élevé' : 'moyen'} (estimation : intention ${strong ? 'forte' : 'moyenne'}, ${ev.sectorFit} secteur(s) communs${REMOTE.has(s.slug) ? ', prestation à distance' : ', prestation en partie sur place'})`,
        seoPerformance: page ? seoPerf(urls) : 'sans objet (aucune page)',
        seoOpportunity: ev.keywords ? `${ev.keywords} mot(s)-clé(s) locaux observés (${ev.measured} avec volume mesuré, ${ev.measuredLow} très faibles)${ev.candidates ? ` + ${ev.candidates} candidat(s) généré(s) à mesurer` : ''}` : ev.candidates ? `non évaluable : ${ev.candidates} candidat(s) généré(s), aucune requête observée` : 'non évaluable : aucun mot-clé local au registre',
        competition: 'non mesurée (aucune donnée de concurrence locale par ville)', sectorFit: ev.sectorFit,
        cannibalSignals: ev.cannibal.signals, cannibalSuspected: ev.cannibal.suspected,
        quality, similarity, inbound: c.inbound, outbound: c.outbound, depth: c.depth,
        aiVisibility: aiVis(g), geoReadiness: gr, cta: c.cta, verification: page ? verification : '—', indexing: c.indexing,
        score: e.score, max: e.max, confidence: e.confidence,
        readiness: page ? 'publiée' : drafts.has(key) ? 'brouillon rédigé, en attente du contrôle' : e.measurementNeeded && !isManual ? 'mesure de la demande requise' : e.strategicReview && !isManual ? 'revue commerciale requise' : decision === 'create' ? 'contenu à rédiger' : '—',
        priority, seoPotential, decision, manual: isManual, justification,
      })
    }
  }
  const count = (k: DecisionKey) => out.filter((x) => x.decision === k).length
  return {
    rows: out,
    rules: { source, threshold: rules.threshold },
    gscRows,
    crawl: crawl ? { date: crawl.date, base: crawl.base, pages: Object.keys(crawl.pages).length, ageDays: Math.round(crawlAge! * 10) / 10, fresh } : null,
    cities: cov.cities.map((c) => ({ slug: c.slug, name: c.name })),
    totals: {
      combinations: out.length,
      local: out.filter((x) => !x.national).length,
      national: out.filter((x) => x.national).length,
      ...Object.fromEntries((Object.keys(DECISIONS) as DecisionKey[]).map((k) => [k, count(k)])),
      toMeasure: out.filter((x) => x.readiness === 'mesure de la demande requise').length,
      strategicReview: out.filter((x) => x.readiness === 'revue commerciale requise').length,
      ...Object.fromEntries((Object.keys(KW_COVERAGE) as KwCoverageKey[]).map((k) => [`kw_${k}`, out.filter((x) => x.kwCoverage === k).length])),
    } as Record<string, number>,
  }
}
export type CoverageAuditResult = Awaited<ReturnType<typeof coverageAudit>>

/** Compacte la sortie de scripts/crawl-audit.mjs au format enregistré. */
export type TargetTerms = { services: Record<Loc, { id: number; terms: string[] }[]>; cities: Record<Loc, { key: string; terms: string[] }[]> }

/** Termes de ciblage par langue : formulation du mot-clé principal (sans « Maroc ») et titre de chaque service ; nom et
 * graphies réelles de chaque ville. */
export async function targetTerms(payload: Payload): Promise<TargetTerms> {
  const all = { overrideAccess: true, depth: 0, pagination: false, limit: 1000, locale: 'all' as never } as const
  const [s, c] = await Promise.all([
    payload.find({ collection: 'services', ...all, select: { title: true, seo: true } as never }),
    payload.find({ collection: 'cities', ...all, select: { name: true, slug: true } as never }),
  ])
  const out: TargetTerms = { services: { fr: [], en: [], ar: [] }, cities: { fr: [], en: [], ar: [] } }
  for (const d of s.docs as unknown as { id: number; title?: L3; seo?: unknown }[]) {
    const pk = primaryKeywords(d.seo)
    for (const l of LOCS) out.services[l].push({ id: d.id, terms: [baseTerm(pk[l], d.title?.[l]), baseTerm(null, d.title?.[l])].filter(Boolean) })
  }
  for (const d of c.docs as unknown as { id: number; name?: L3; slug?: L3 }[]) {
    const key = (d.slug?.fr ?? '').replace(/^agence-marketing-/, '')
    for (const l of LOCS) out.cities[l].push({ key, terms: [d.name?.[l] ?? '', ...(CITY_VARIANTS[key]?.[l] ?? [])].filter(Boolean) })
  }
  return out
}

export function compactCrawl(raw: { summary: { base: string; date: string }; graph: { path: string; indexable: boolean; inSitemap: boolean; depth: number | null; inboundAll: number; inboundContextual: number; outContextual: number }[]; inbound?: Record<string, string[]>; pages: Record<string, { status: number; canonical?: string; hreflang?: [string, string][]; h1?: number; cta?: { form: boolean; whatsapp: boolean }; title?: string; h1Text?: string; desc?: string; text?: string }> }, terms?: TargetTerms): CrawlSnapshot {
  const pages: Record<string, CrawlPage> = {}
  const g = new Map(raw.graph.map((x) => [x.path, x]))
  for (const [path, p] of Object.entries(raw.pages)) {
    const x = g.get(path)
    let canonicalOk: 0 | 1 = 0
    try {
      canonicalOk = p.canonical && decodeURI(new URL(p.canonical).pathname).replace(/\/$/, '') === path ? 1 : 0
    } catch {
      canonicalOk = 0
    }
    // hreflang réciproques : langues (fr, en, ar) dont la page cible renvoie vers celle-ci (la page elle-même comprise)
    const recip = (p.hreflang ?? []).filter(([l, h]) => l !== 'x-default' && (h === path || raw.pages[h]?.hreflang?.some(([, b]) => b === path))).length
    const lang = (path.match(/^\/(fr|en|ar)(\/|$)/) || [])[1] as Loc | undefined
    const t: CrawlTargets | undefined = terms && lang && p.status === 200 && p.text !== undefined ? { ...pageTargets(p, terms.services[lang], terms.cities[lang]), f: (raw.inbound?.[path] ?? []).slice(0, 25) } : undefined
    pages[path] = [p.status, x?.indexable ? 1 : 0, canonicalOk, recip, x?.inSitemap ? 1 : 0, x?.inboundContextual ?? 0, x?.inboundAll ?? 0, x?.outContextual ?? 0, p.cta?.form ? 1 : 0, p.cta?.whatsapp ? 1 : 0, p.h1 ?? 0, x?.depth ?? null, ...(t ? [t] : [])] as CrawlPage
  }
  return { date: raw.summary.date, base: raw.summary.base, pages }
}

/** Export CSV de l'audit (une ligne par combinaison). */
export function coverageAuditCsv(a: CoverageAuditResult) {
  const head = ['service', 'ville', 'statut', 'url_fr', 'url_en', 'url_ar', 'mot_cle_principal', 'volume_principal', 'mots_cles_secondaires', 'demande', 'mots_cles_mesures', 'potentiel_commercial_estime', 'performance_seo_reelle', 'opportunite_seo', 'concurrence', 'secteurs_communs', 'signaux_search_console', 'recouvrement_suspecte', 'qualite_contenu', 'similarite_max', 'liens_entrants_contextuels', 'liens_sortants_contextuels', 'profondeur', 'visibilite_ia_reelle', 'preparation_geo', 'cta', 'verification', 'indexation', 'score', 'score_max', 'confiance', 'preparation_publication', 'priorite', 'potentiel_seo', 'decision', 'saisie', 'justification', 'categorie', 'mega_menu', 'strategique', 'couverture_mot_cle', 'type_url_cible', ...(['fr', 'en', 'ar'] as const).flatMap((l) => [`mot_cle_principal_${l}`, `mots_cles_secondaires_${l}`, `url_cible_${l}`, `ciblage_verifie_${l}`, `reponse_200_${l}`, `indexable_${l}`, `indexation_google_${l}`, `liens_internes_${l}`, `couverture_${l}`])]
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const lines = [head.join(',')]
  for (const r of a.rows) {
    const cells = [r.serviceTitle, r.cityName, r.status, r.urls.fr, r.urls.en, r.urls.ar, r.kwMain, r.kwMainVolume, r.kwSecondary, r.demand, r.measured, r.commercialPotential, r.seoPerformance, r.seoOpportunity, r.competition, r.sectorFit, r.cannibalSignals.join(' ; '), r.cannibalSuspected.join(' ; '), r.quality.join(' ; '), r.similarity, r.inbound, r.outbound, r.depth, r.aiVisibility, r.geoReadiness, r.cta, r.verification, r.indexing.join(' ; '), r.score, r.max, r.confidence, r.readiness, r.priority, r.seoPotential, DECISIONS[r.decision], r.manual ? 'manuelle' : 'automatique', r.justification, r.category, r.inMenu ? 'oui' : 'non', r.strategic ? 'oui' : 'non', KW_COVERAGE[r.kwCoverage], r.targetKind, ...(['fr', 'en', 'ar'] as const).flatMap((l) => [r.kwTargets[l], r.kwSecondary3[l].join(' ; '), r.targetUrl[l], r.targeting[l], r.live[l] === null ? 'non crawlée' : r.live[l] ? 'oui' : 'non', r.indexable[l] === null ? 'non crawlée' : r.indexable[l] ? 'oui' : 'non', r.google[l], r.links[l], KW_COVERAGE[r.kwCoverageByLang[l]]])]
    // en-tête et lignes de même largeur : un décalage rendrait la matrice illisible (défaut corrigé le 16/12)
    if (cells.length !== head.length) throw new Error(`CSV : ${cells.length} cellules pour ${head.length} colonnes`)
    lines.push(cells.map(esc).join(','))
  }
  return '﻿' + lines.join('\n')
}
