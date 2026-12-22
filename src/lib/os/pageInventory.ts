/**
 * Page Manager : inventaire unique des pages publiques de hookeddigitalagency.com (hors articles, qui gardent leur
 * propre rubrique). Chaque URL est reliée à sa véritable source éditable (collection Payload, global ou code) ; aucune
 * donnée n'est dupliquée : l'inventaire est calculé à la demande à partir du CMS, puis croisé avec l'inventaire
 * d'indexation (index-urls : statut Google, audit Search Console, priorité d'enrichissement).
 */
import type { Payload } from 'payload'
import { locales, systemPages, type Locale, type SystemPageKey } from '@/i18n/config'
import { PRICING_SECTION } from '@/content/pricing'
import { TOOLS, toolPath } from '@/lib/tools/registry'
import { portfolioPath } from '@/components/authority/portfolio-i18n'
import { PUBLIC_APPROVED } from '@/fields/publication'
import { geoScore, seoScore, type PageFields, type ScoreResult } from './pageScore'

export type PageType = 'home' | 'system' | 'page' | 'service' | 'city' | 'local' | 'sector' | 'pricing' | 'tool' | 'portfolio' | 'case-study'
export const TYPE_LABEL: Record<PageType, string> = {
  home: 'Accueil',
  system: 'Page système (hub)',
  page: 'Page (Page Builder)',
  service: 'Service national',
  city: 'Page ville',
  local: 'Service × ville',
  sector: 'Secteur',
  pricing: 'Tarifs',
  tool: 'Outil gratuit',
  portfolio: 'Réalisation',
  'case-study': 'Étude de cas',
}

/** Collections éditables dans l'éditeur de page (contenu, SEO, GEO par langue). */
export const EDITABLE = ['pages', 'services', 'cities', 'sectors', 'local-services', 'case-studies'] as const
export type EditableCollection = (typeof EDITABLE)[number]

export type Source =
  | { kind: 'collection'; collection: string; id: number; editable: boolean; tab?: string }
  | { kind: 'global'; slug: string; note: string }
  | { kind: 'code'; note: string; global?: string }

export type IndexFacts = {
  googleStatus?: string | null
  httpStatus?: number | null
  gscReportReason?: string | null
  auditAction?: string | null
  manualStatus?: string | null
  enrichPriority?: string | null
  enrichStatus?: string | null
  internalLinksIn?: number | null
  blockingIssues?: number | null
  inspectedAt?: string | null
  id?: number
}

export type LocaleFacts = {
  path: string
  title: string
  keyword: string
  seo: ScoreResult | null
  geo: ScoreResult | null
  index: IndexFacts | null
  noindex: boolean
}

export type InventoryPage = {
  key: string
  type: PageType
  label: string
  source: Source
  status: 'published' | 'draft' | 'hidden'
  updatedAt?: string
  serviceId?: number
  cityId?: number
  service?: string
  city?: string
  locales: Partial<Record<Locale, LocaleFacts>>
}

type Loc<T> = Partial<Record<Locale, T>> | T | null | undefined
const pick = <T,>(v: Loc<T>, l: Locale): T | undefined => {
  if (v == null) return undefined
  if (typeof v === 'object' && !Array.isArray(v) && ('fr' in (v as object) || 'en' in (v as object) || 'ar' in (v as object))) return (v as Partial<Record<Locale, T>>)[l]
  return v as T
}
/** Texte brut d'un champ texte ou richText (Lexical). */
export function plain(v: unknown): string {
  if (v == null) return ''
  if (typeof v === 'string') return v
  if (Array.isArray(v)) return v.map(plain).join(' ')
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.text === 'string') return o.text
    if (o.root) return plain(o.root)
    if (Array.isArray(o.children)) return o.children.map(plain).join(' ')
  }
  return ''
}

const SYSTEM_SOURCE: Record<SystemPageKey, { global: string; note: string }> = {
  quote: { global: 'ui-texts-forms', note: 'Textes du formulaire de devis' },
  services: { global: 'ui-texts-pages', note: 'Hub des services (liste générée depuis les services publiés)' },
  cities: { global: 'ui-texts-pages', note: 'Hub des villes (liste générée depuis les villes)' },
  tools: { global: 'ui-texts-resources', note: 'Hub des outils (registre des outils dans le code)' },
  academy: { global: 'ui-texts-resources', note: 'Hooked Academy (guides publiés)' },
  observatory: { global: 'ui-texts-resources', note: 'Observatoire (non public tant qu’il n’est pas validé)' },
  pricing: { global: 'ui-texts-forms', note: 'Hub des tarifs' },
  caseStudies: { global: 'ui-texts-cases', note: 'Hub des études de cas' },
  portfolio: { global: 'ui-texts-cases', note: 'Hub du portfolio' },
}

type Doc = Record<string, any>
const find = (payload: Payload, collection: string, select: Record<string, true>, where?: Record<string, unknown>) =>
  payload
    .find({ collection: collection as never, locale: 'all' as never, depth: 0, limit: 0, pagination: false, overrideAccess: true, select: select as never, ...(where ? { where: where as never } : {}) })
    .then((r) => r.docs as Doc[])

const COMMON = { slug: true, seo: true, geo: true, updatedAt: true, _status: true } as const

/** Faits SEO/GEO d'un document dans une langue (entrée des scores). */
function fieldsOf(collection: string, d: Doc, l: Locale, present: Locale[]): PageFields {
  const faqs = pick<unknown[]>(d.faqs, l)
  const probs = pick<unknown[]>(d.localProblems, l) ?? []
  const sols = pick<unknown[]>(d.localSolutions, l) ?? []
  const secs = pick<unknown[]>(d.localSectors, l) ?? []
  const local = collection === 'local-services' ? plain(pick(d.localContent, l)) + plain(pick(d.directAnswer, l)) : ''
  const hero = Array.isArray(pick(d.layout, l)) ? (pick<Doc[]>(d.layout, l) ?? []).find((b) => b?.blockType === 'hero') : undefined
  return {
    collection,
    title: pick<string>(d.title, l) ?? pick<string>(d.name, l) ?? null,
    h1: pick<string>(d.h1, l) ?? hero?.title ?? null,
    slug: pick<string>(d.slug, l) ?? null,
    seoTitle: pick<string>(d.seo?.title, l) ?? null,
    seoDescription: pick<string>(d.seo?.description, l) ?? null,
    primaryKeyword: pick<string>(d.seo?.primaryKeyword, l) ?? null,
    secondaryKeywords: pick<string[]>(d.seo?.secondaryKeywords, l) ?? null,
    noindex: Boolean(pick(d.seo?.noindex, l)),
    hasImage: Boolean(d.heroImage || d.image || d.seo?.ogImage || hero?.image),
    directAnswer: plain(pick(d.directAnswer, l)) || null,
    faqCount: Array.isArray(faqs) ? faqs.length : collection === 'pages' ? undefined : 0,
    localUnits: collection === 'local-services' ? probs.length + sols.length + secs.length + (Array.isArray(faqs) ? faqs.length : 0) : undefined,
    localChars: collection === 'local-services' ? local.length : undefined,
    geo: d.geo
      ? {
          summary: pick<string>(d.geo.summary, l) ?? null,
          targetQuestions: pick<string[]>(d.geo.targetQuestions, l) ?? null,
          entities: pick<string[]>(d.geo.entities, l) ?? null,
          secondaryEntities: pick<string[]>(d.geo.secondaryEntities, l) ?? null,
          geoArea: pick<string>(d.geo.geoArea, l) ?? null,
          sources: d.geo.sources ?? null,
          proofs: pick<string>(d.geo.proofs, l) ?? null,
          trustSignals: pick<string>(d.geo.trustSignals, l) ?? null,
        }
      : null,
    locales: present,
  }
}

export async function buildInventory(payload: Payload): Promise<InventoryPage[]> {
  const [pages, services, cities, sectors, local, cases, portfolio, idx] = await Promise.all([
    find(payload, 'pages', { ...COMMON, title: true, layout: true, systemKey: true, pageType: true }),
    find(payload, 'services', { ...COMMON, title: true, h1: true, directAnswer: true, faqs: true, heroImage: true, pricing: true }),
    find(payload, 'cities', { ...COMMON, name: true, faqs: true, heroImage: true, intro: true }),
    find(payload, 'sectors', { ...COMMON, name: true, h1: true, faqs: true, image: true, pageEnabled: true }),
    find(payload, 'local-services', { ...COMMON, internalName: true, h1: true, service: true, city: true, directAnswer: true, localContent: true, localProblems: true, localSolutions: true, localSectors: true, faqs: true, qualityChecked: true }),
    find(payload, 'case-studies', { ...COMMON, title: true, verified: true, image: true, faqs: true }),
    find(payload, 'portfolio-projects', { slug: true, title: true, updatedAt: true }, PUBLIC_APPROVED as never),
    payload
      .find({
        collection: 'index-urls',
        limit: 0,
        pagination: false,
        depth: 0,
        overrideAccess: true,
        select: { path: true, locale: true, googleStatus: true, httpStatus: true, gscReportReason: true, auditAction: true, manualStatus: true, enrichPriority: true, enrichStatus: true, internalLinksIn: true, blockingIssues: true, inspectedAt: true },
      })
      .then((r) => r.docs as Doc[]),
  ])
  const byPath = new Map<string, IndexFacts>()
  const dec = (p: string) => {
    try {
      return decodeURI(p)
    } catch {
      return p
    }
  }
  for (const r of idx) if (r.path) byPath.set(dec(r.path), r as IndexFacts)

  const serviceName = new Map<number, string>(services.map((s) => [s.id, pick<string>(s.title, 'fr') ?? `#${s.id}`]))
  const cityName = new Map<number, string>(cities.map((c) => [c.id, pick<string>(c.name, 'fr') ?? `#${c.id}`]))
  const out: InventoryPage[] = []
  const facts = (collection: string, d: Doc, pathOf: (l: Locale, slug: string) => string): Partial<Record<Locale, LocaleFacts>> => {
    const present = locales.filter((l) => pick<string>(d.slug, l))
    const res: Partial<Record<Locale, LocaleFacts>> = {}
    for (const l of present) {
      const f = fieldsOf(collection, d, l, present)
      const path = pathOf(l, f.slug!)
      res[l] = { path, title: f.h1 || f.title || '', keyword: f.primaryKeyword ?? '', seo: seoScore(f), geo: geoScore(f), index: byPath.get(path) ?? null, noindex: Boolean(f.noindex) }
    }
    return res
  }
  const slugPath = (l: Locale, s: string) => `/${l}/${s}`
  const status = (d: Doc) => (d._status === 'published' ? 'published' : 'draft') as InventoryPage['status']

  // Accueil et pages système (sources : textes de l'interface, contenu généré)
  out.push({
    key: 'system:home',
    type: 'home',
    label: 'Accueil',
    source: { kind: 'global', slug: 'ui-texts', note: 'Textes de l’accueil, menus et CTA ; sections alimentées par les services, réalisations et articles' },
    status: 'published',
    locales: Object.fromEntries(locales.map((l) => [l, { path: `/${l}`, title: 'Accueil', keyword: '', seo: null, geo: null, index: byPath.get(`/${l}`) ?? null, noindex: false }])),
  })
  for (const k of Object.keys(systemPages) as SystemPageKey[]) {
    const s = SYSTEM_SOURCE[k]
    out.push({
      key: `system:${k}`,
      type: 'system',
      label: s.note.split(' (')[0]!,
      source: { kind: 'global', slug: s.global, note: s.note },
      status: k === 'observatory' ? 'hidden' : 'published',
      locales: Object.fromEntries(locales.map((l) => [l, { path: `/${l}/${systemPages[k][l]}`, title: s.note.split(' (')[0]!, keyword: '', seo: null, geo: null, index: byPath.get(`/${l}/${systemPages[k][l]}`) ?? null, noindex: k === 'observatory' }])),
    })
  }
  for (const d of pages) out.push({ key: `pages:${d.id}`, type: 'page', label: pick<string>(d.title, 'fr') ?? `Page #${d.id}`, source: { kind: 'collection', collection: 'pages', id: d.id, editable: true }, status: status(d), updatedAt: d.updatedAt, locales: facts('pages', d, slugPath) })
  for (const d of services) {
    out.push({ key: `services:${d.id}`, type: 'service', label: serviceName.get(d.id)!, source: { kind: 'collection', collection: 'services', id: d.id, editable: true }, status: status(d), updatedAt: d.updatedAt, serviceId: d.id, service: serviceName.get(d.id), locales: facts('services', d, slugPath) })
  }
  // Pages tarifs : un onglet de la fiche service (une URL par langue), seulement celles du sitemap tarifs
  try {
    const { getPricingIndex } = await import('@/lib/pricing')
    const index = await getPricingIndex()
    for (const d of services.filter((s) => index.has(s.id) && s._status === 'published')) {
      const loc: Partial<Record<Locale, LocaleFacts>> = {}
      for (const l of locales) {
        const sl = pick<string>(d.slug, l)
        if (!sl) continue
        const path = `/${l}/${PRICING_SECTION[l]}/${sl}`
        loc[l] = { path, title: `Tarifs — ${pick<string>(d.title, l) ?? ''}`, keyword: '', seo: null, geo: null, index: byPath.get(path) ?? null, noindex: Boolean(d.pricing?.pageNoindex) }
      }
      out.push({ key: `pricing:${d.id}`, type: 'pricing', label: `Tarifs — ${serviceName.get(d.id)}`, source: { kind: 'collection', collection: 'services', id: d.id, editable: false, tab: 'pricing' }, status: d.pricing?.pageNoindex ? 'hidden' : 'published', updatedAt: d.updatedAt, serviceId: d.id, service: serviceName.get(d.id), locales: loc })
    }
  } catch {
    /* registre des tarifs indisponible : les pages tarifs restent visibles via l'inventaire d'indexation */
  }
  for (const d of cities) out.push({ key: `cities:${d.id}`, type: 'city', label: cityName.get(d.id)!, source: { kind: 'collection', collection: 'cities', id: d.id, editable: true }, status: status(d), updatedAt: d.updatedAt, cityId: d.id, city: cityName.get(d.id), locales: facts('cities', d, slugPath) })
  for (const d of sectors) out.push({ key: `sectors:${d.id}`, type: 'sector', label: pick<string>(d.name, 'fr') ?? `#${d.id}`, source: { kind: 'collection', collection: 'sectors', id: d.id, editable: true }, status: d.pageEnabled === false ? 'hidden' : status(d), updatedAt: d.updatedAt, locales: facts('sectors', d, slugPath) })
  for (const d of local) {
    const sid = typeof d.service === 'object' ? d.service?.id : d.service
    const cid = typeof d.city === 'object' ? d.city?.id : d.city
    out.push({
      key: `local-services:${d.id}`,
      type: 'local',
      label: `${serviceName.get(sid) ?? 'Service'} × ${cityName.get(cid) ?? 'ville'}`,
      source: { kind: 'collection', collection: 'local-services', id: d.id, editable: true },
      status: status(d),
      updatedAt: d.updatedAt,
      serviceId: sid,
      cityId: cid,
      service: serviceName.get(sid),
      city: cityName.get(cid),
      locales: facts('local-services', d, slugPath),
    })
  }
  for (const d of cases)
    out.push({ key: `case-studies:${d.id}`, type: 'case-study', label: pick<string>(d.title, 'fr') ?? `#${d.id}`, source: { kind: 'collection', collection: 'case-studies', id: d.id, editable: true }, status: d._status === 'published' && d.verified ? 'published' : 'draft', updatedAt: d.updatedAt, locales: facts('case-studies', d, (l, s) => `/${l}/${systemPages.caseStudies[l]}/${s}`) })
  for (const d of portfolio) {
    const loc: Partial<Record<Locale, LocaleFacts>> = {}
    for (const l of locales) {
      const sl = pick<string>(d.slug, l)
      if (!sl) continue
      const path = portfolioPath(l, sl)
      loc[l] = { path, title: pick<string>(d.title, l) ?? '', keyword: '', seo: null, geo: null, index: byPath.get(path) ?? null, noindex: false }
    }
    out.push({ key: `portfolio-projects:${d.id}`, type: 'portfolio', label: pick<string>(d.title, 'fr') ?? `#${d.id}`, source: { kind: 'collection', collection: 'portfolio-projects', id: d.id, editable: false }, status: 'published', updatedAt: d.updatedAt, locales: loc })
  }
  for (const t of TOOLS)
    out.push({
      key: `tool:${t.key}`,
      type: 'tool',
      label: t.loc.fr.title,
      source: { kind: 'code', note: 'Outil défini dans le code (src/lib/tools/registry.ts) ; textes d’interface dans « Textes — blog, outils, ressources »', global: 'ui-texts-resources' },
      status: 'published',
      locales: Object.fromEntries(locales.map((l) => [l, { path: toolPath(l, t), title: t.loc[l].title, keyword: '', seo: null, geo: null, index: byPath.get(toolPath(l, t)) ?? null, noindex: false }])),
    })

  // Doublons de title / description par langue (pages éditables)
  const docs = new Map<string, Doc>()
  const sources: [string, Doc[]][] = [['pages', pages], ['services', services], ['cities', cities], ['sectors', sectors], ['local-services', local], ['case-studies', cases]]
  for (const [c, list] of sources) for (const d of list) docs.set(`${c}:${d.id}`, d)
  for (const l of locales) {
    const titles = new Map<string, number>()
    const descs = new Map<string, number>()
    for (const d of docs.values()) {
      const t = pick<string>(d.seo?.title, l)
      const m = pick<string>(d.seo?.description, l)
      if (t) titles.set(t, (titles.get(t) ?? 0) + 1)
      if (m) descs.set(m, (descs.get(m) ?? 0) + 1)
    }
    for (const p of out) {
      const f = p.locales[l]
      if (!f?.seo || p.source.kind !== 'collection' || p.type === 'pricing') continue
      const d = docs.get(`${p.source.collection}:${p.source.id}`)
      if (!d) continue
      const fields = fieldsOf(p.source.collection, d, l, locales.filter((x) => pick<string>(d.slug, x)))
      fields.duplicateTitle = Boolean(fields.seoTitle && (titles.get(fields.seoTitle) ?? 0) > 1)
      fields.duplicateDescription = Boolean(fields.seoDescription && (descs.get(fields.seoDescription) ?? 0) > 1)
      f.seo = seoScore(fields)
    }
  }
  return out
}

export const editHref = (p: InventoryPage, l: Locale): string => {
  const s = p.source
  if (s.kind === 'collection') return s.editable ? `/admin/page/${s.collection}/${s.id}?locale=${l}${s.tab ? `&tab=${s.tab}` : ''}` : `/admin/collections/${s.collection}/${s.id}?locale=${l}`
  if (s.kind === 'global') return `/admin/globals/${s.slug}?locale=${l}`
  return s.global ? `/admin/globals/${s.global}?locale=${l}` : '/admin/pages'
}

/* ───────────── Cache court, filtres et tri (vue Page Manager et export CSV) ───────────── */

let cached: { at: number; data: InventoryPage[] } | null = null
/** Inventaire mis en cache 60 s (une page de liste ne recalcule pas 1 300 URL à chaque clic). */
export async function getInventory(payload: Payload, fresh = false): Promise<InventoryPage[]> {
  if (!fresh && cached && Date.now() - cached.at < 60_000) return cached.data
  const data = await buildInventory(payload)
  cached = { at: Date.now(), data }
  return data
}
export const invalidateInventory = () => {
  cached = null
}

export type Filters = {
  q?: string
  type?: string
  lang?: Locale
  status?: string
  service?: string
  city?: string
  seo?: string // red | orange | green | none
  geo?: string
  index?: string // googleStatus | audit | none
  prio?: string // p1 | p2 | p3 | protect | none
  sort?: string // title | -seo | seo | -geo | geo | -updated | prio
}
export const FILTER_KEYS = ['q', 'type', 'lang', 'status', 'service', 'city', 'seo', 'geo', 'index', 'prio', 'sort'] as const

export function readFilters(sp: Record<string, unknown> | URLSearchParams): Filters {
  const get = (k: string) => {
    const v = sp instanceof URLSearchParams ? sp.get(k) : sp[k]
    return typeof v === 'string' && v ? v.slice(0, 120) : undefined
  }
  const lang = get('lang')
  return { ...Object.fromEntries(FILTER_KEYS.map((k) => [k, get(k)])), lang: (locales as readonly string[]).includes(lang ?? '') ? (lang as Locale) : undefined }
}

const PRIO_RANK: Record<string, number> = { p1: 0, p2: 1, p3: 2, protect: 3 }
/** Langue affichée pour une page : la langue filtrée, sinon le français, sinon la première disponible. */
export const shownLocale = (p: InventoryPage, lang?: Locale): Locale | undefined => (lang ? (p.locales[lang] ? lang : undefined) : p.locales.fr ? 'fr' : (Object.keys(p.locales)[0] as Locale | undefined))
/** Priorité d'enrichissement : la plus forte des langues de la page. */
export const priorityOf = (p: InventoryPage): string | undefined =>
  Object.values(p.locales)
    .map((f) => f?.index?.enrichPriority)
    .filter((x): x is string => !!x)
    .sort((a, b) => (PRIO_RANK[a] ?? 9) - (PRIO_RANK[b] ?? 9))[0]

export function applyFilters(all: InventoryPage[], f: Filters): InventoryPage[] {
  const q = f.q?.toLowerCase().trim()
  const res = all.filter((p) => {
    const l = shownLocale(p, f.lang)
    if (!l) return false
    const x = p.locales[l]!
    if (f.type && p.type !== f.type) return false
    if (f.status && p.status !== f.status) return false
    if (f.service && String(p.serviceId ?? '') !== f.service) return false
    if (f.city && String(p.cityId ?? '') !== f.city) return false
    if (f.seo && (f.seo === 'none' ? x.seo : x.seo?.level !== f.seo)) return false
    if (f.geo && (f.geo === 'none' ? x.geo : x.geo?.level !== f.geo)) return false
    if (f.index) {
      if (f.index === 'none' && x.index) return false
      if (f.index === 'audit' && !x.index?.auditAction) return false
      if (f.index === 'unknown' && x.index?.googleStatus && x.index.googleStatus !== 'pending') return false
      if (!['none', 'audit', 'unknown'].includes(f.index) && x.index?.googleStatus !== f.index) return false
    }
    if (f.prio && (f.prio === 'none' ? priorityOf(p) : priorityOf(p) !== f.prio)) return false
    if (q && !`${p.label} ${x.title} ${x.path} ${x.keyword}`.toLowerCase().includes(q)) return false
    return true
  })
  const val = (p: InventoryPage, k: 'seo' | 'geo') => p.locales[shownLocale(p, f.lang)!]?.[k]?.score ?? -1
  const sorters: Record<string, (a: InventoryPage, b: InventoryPage) => number> = {
    title: (a, b) => a.label.localeCompare(b.label, 'fr'),
    seo: (a, b) => val(a, 'seo') - val(b, 'seo'),
    '-seo': (a, b) => val(b, 'seo') - val(a, 'seo'),
    geo: (a, b) => val(a, 'geo') - val(b, 'geo'),
    '-geo': (a, b) => val(b, 'geo') - val(a, 'geo'),
    '-updated': (a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? '')),
    prio: (a, b) => (PRIO_RANK[priorityOf(a) ?? ''] ?? 9) - (PRIO_RANK[priorityOf(b) ?? ''] ?? 9) || a.label.localeCompare(b.label, 'fr'),
  }
  return res.sort(sorters[f.sort ?? ''] ?? sorters.prio)
}

export const STATUS_LABEL: Record<InventoryPage['status'], string> = { published: 'Publiée', draft: 'Brouillon', hidden: 'Masquée / non indexable' }
export const PRIO_LABEL: Record<string, string> = { p1: 'P1', p2: 'P2', p3: 'P3', protect: 'Protégée' }
export const GOOGLE_LABEL: Record<string, string> = { pending: 'Non inspectée', indexed: 'Indexée', discovered: 'Détectée, non indexée', crawled: 'Explorée, non indexée', 'not-indexed': 'Non indexée', error: 'Erreur' }
