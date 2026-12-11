import type { Payload } from 'payload'
import type { Locale } from '@/i18n/config'
import { getPayloadClient } from './payload'
import { pagePath } from './urls'

/**
 * Internal Linking Engine.
 * - Graphe : services, villes, pages service × ville, pages du Page Builder (et bientôt articles, guides, outils).
 * - Règles : chaque lien candidat porte la règle qui l'a produit. Les règles « approuvées » sont insérées
 *   automatiquement (statut « auto ») ; les autres restent « suggérées » jusqu'à validation.
 * - Les liens modifiés à la main (« manuel ») ou désactivés ne sont jamais écrasés par une reconstruction.
 * - Seules les pages publiées sont reliées, par langue (pas de lien vers un brouillon).
 */
export type Node = {
  collection: 'services' | 'cities' | 'local-services' | 'pages' | 'sectors'
  id: number
}
export type Rule =
  | 'parent'
  | 'child'
  | 'same-city'
  | 'same-service'
  | 'related-service'
  | 'city-hub'
  | 'sibling-city'
  | 'conversion'
  | 'institutional'
export const RULE_LABELS: Record<Rule, string> = {
  parent: 'Page parente (service national)',
  child: 'Déclinaisons locales du service',
  'same-city': 'Même ville, autre service',
  'same-service': 'Même service, autre ville',
  'related-service': 'Service complémentaire',
  'city-hub': 'Page ville (hub local)',
  'sibling-city': 'Autre ville ou autre secteur',
  conversion: 'Conversion (devis, contact)',
  institutional: 'Pages de confiance (agence, équipe, références)',
}
export const DEFAULT_APPROVED: Rule[] = [
  'parent',
  'child',
  'same-city',
  'same-service',
  'related-service',
  'city-hub',
  'sibling-city',
  'institutional',
  'conversion',
]
const MAX_OUT = 25 // au-delà : « liens excessifs »

type Loc = 'fr' | 'en' | 'ar'
type L3 = Partial<Record<Loc, string>>
type Doc = {
  key: string
  node: Node
  slug: L3
  title: L3
  published: boolean
  service?: number
  city?: number
  schemaType?: string
  parent?: number | null
  related?: number[]
  pageType?: string
}

const keyOf = (n: Node) => `${n.collection}:${n.id}`

async function loadGraph(payload: Payload) {
  const opts = {
    locale: 'all' as const,
    depth: 0,
    limit: 0,
    pagination: false,
    overrideAccess: true,
    draft: false,
  }
  const [svc, cities, locals, pages, sectors] = await Promise.all([
    payload.find({
      collection: 'services',
      ...opts,
      select: { slug: true, title: true, relatedServices: true, _status: true },
    }),
    payload.find({
      collection: 'cities',
      ...opts,
      select: { slug: true, name: true, _status: true },
    }),
    payload.find({
      collection: 'local-services',
      ...opts,
      select: { slug: true, h1: true, service: true, city: true, _status: true },
    }),
    payload.find({
      collection: 'pages',
      ...opts,
      select: {
        slug: true,
        title: true,
        pageType: true,
        schemaType: true,
        breadcrumbParent: true,
        relatedServices: true,
        _status: true,
      },
    }),
    payload.find({
      collection: 'sectors',
      ...opts,
      select: {
        slug: true,
        name: true,
        pageEnabled: true,
        recommendedServices: true,
        _status: true,
      },
    }),
  ])
  const docs: Doc[] = []
  const pub = (d: { _status?: string }) => d._status === 'published'
  for (const d of svc.docs as unknown as {
    id: number
    slug: L3
    title: L3
    relatedServices?: number[]
    _status?: string
  }[])
    docs.push({
      key: `services:${d.id}`,
      node: { collection: 'services', id: d.id },
      slug: d.slug,
      title: d.title,
      published: pub(d),
      related: d.relatedServices ?? [],
    })
  for (const d of cities.docs as unknown as { id: number; slug: L3; name: L3; _status?: string }[])
    docs.push({
      key: `cities:${d.id}`,
      node: { collection: 'cities', id: d.id },
      slug: d.slug,
      title: d.name,
      published: pub(d),
      city: d.id,
    })
  for (const d of locals.docs as unknown as {
    id: number
    slug: L3
    h1: L3
    service: number
    city: number
    _status?: string
  }[])
    docs.push({
      key: `local-services:${d.id}`,
      node: { collection: 'local-services', id: d.id },
      slug: d.slug,
      title: d.h1,
      published: pub(d),
      service: d.service,
      city: d.city,
    })
  for (const d of pages.docs as unknown as {
    id: number
    slug: L3
    title: L3
    pageType?: string
    schemaType?: string
    breadcrumbParent?: number | null
    relatedServices?: (number | { id: number })[]
    _status?: string
  }[])
    docs.push({
      related: (d.relatedServices ?? []).map((x) => (typeof x === 'object' ? x.id : x)),
      key: `pages:${d.id}`,
      node: { collection: 'pages', id: d.id },
      slug: d.slug,
      title: d.title,
      published: pub(d),
      pageType: d.pageType,
      schemaType: d.schemaType,
      parent: d.breadcrumbParent,
    })
  // Secteurs : une page n'existe que si « Page secteur en ligne » est cochée
  for (const d of sectors.docs as unknown as {
    id: number
    slug: L3
    name: L3
    pageEnabled?: boolean
    recommendedServices?: number[]
    _status?: string
  }[])
    docs.push({
      key: `sectors:${d.id}`,
      node: { collection: 'sectors', id: d.id },
      slug: d.slug,
      title: d.name,
      published: pub(d) && !!d.pageEnabled,
      related: d.recommendedServices ?? [],
    })
  return docs
}

/** Liens candidats d'un document, par règle. */
function candidates(src: Doc, all: Doc[]): { target: Doc; rule: Rule; score: number }[] {
  const out: { target: Doc; rule: Rule; score: number }[] = []
  const add = (t: Doc | undefined, rule: Rule, score: number) => {
    if (t && t.key !== src.key && t.published && !out.some((o) => o.target.key === t.key))
      out.push({ target: t, rule, score })
  }
  const services = all.filter((d) => d.node.collection === 'services')
  const cities = all.filter((d) => d.node.collection === 'cities')
  const locals = all.filter((d) => d.node.collection === 'local-services')
  const pages = all.filter((d) => d.node.collection === 'pages')
  const sectorDocs = all.filter((d) => d.node.collection === 'sectors')
  if (src.node.collection === 'sectors') {
    for (const r of src.related ?? [])
      add(
        services.find((s) => s.node.id === r),
        'child',
        80,
      )
    for (const x of sectorDocs) add(x, 'sibling-city', 35)
  }
  // Service → pages secteurs qui le recommandent
  if (src.node.collection === 'services')
    for (const x of sectorDocs.filter((x) => x.related?.includes(src.node.id)))
      add(x, 'related-service', 45)
  if (src.node.collection === 'local-services') {
    add(
      services.find((s) => s.node.id === src.service),
      'parent',
      100,
    )
    add(
      cities.find((c) => c.node.id === src.city),
      'city-hub',
      90,
    )
    for (const l of locals.filter((l) => l.city === src.city)) add(l, 'same-city', 70)
    for (const l of locals.filter((l) => l.service === src.service)) add(l, 'same-service', 65)
    const parent = services.find((s) => s.node.id === src.service)
    for (const r of parent?.related ?? [])
      add(
        services.find((s) => s.node.id === r),
        'related-service',
        50,
      )
  }
  if (src.node.collection === 'services') {
    for (const l of locals.filter((l) => l.service === src.node.id)) add(l, 'child', 80)
    for (const r of src.related ?? [])
      add(
        services.find((s) => s.node.id === r),
        'related-service',
        60,
      )
  }
  if (src.node.collection === 'cities') {
    for (const l of locals.filter((l) => l.city === src.node.id)) add(l, 'child', 85)
    for (const c of cities) add(c, 'sibling-city', 40)
  }
  if (src.node.collection === 'pages') {
    // « Expertises » (CollectionPage) → services ; « Notre agence » (AboutPage enfant) → villes
    if (src.schemaType === 'CollectionPage' && src.pageType === 'institutional')
      for (const s of services) add(s, 'child', 60)
    if (src.schemaType === 'AboutPage' && src.parent) for (const c of cities) add(c, 'city-hub', 55)
    for (const p of pages.filter((p) => p.pageType === 'institutional')) add(p, 'institutional', 40)
    // Pages commerciales du Page Builder (service × secteur, landing, comparatif…) : page parente, services liés,
    // pages enfants ; conversion et confiance comme pour les autres pages commerciales
    if (!['institutional', 'legal'].includes(src.pageType ?? '')) {
      add(pages.find((p) => p.node.id === src.parent), 'parent', 90)
      for (const r of src.related ?? []) add(services.find((s) => s.node.id === r), 'related-service', 70)
      for (const p of pages.filter((p) => p.parent === src.node.id)) add(p, 'child', 60)
      for (const p of pages.filter((p) => ['contact', 'references'].includes(p.pageType ?? '')))
        add(p, p.pageType === 'contact' ? 'conversion' : 'institutional', 30)
      add(pages.find((p) => p.schemaType === 'AboutPage' && !p.parent && p.pageType === 'institutional'), 'institutional', 25)
    }
  }
  // Lien entrant vers les pages du Page Builder depuis les services qu'elles déclarent (« Services liés »)
  if (src.node.collection === 'services')
    for (const p of pages.filter((p) => p.related?.includes(src.node.id) && !['institutional', 'legal'].includes(p.pageType ?? '')))
      add(p, 'related-service', 45)
  // « À propos » (AboutPage racine) : lien de confiance depuis chaque page commerciale
  const about = pages.find(
    (p) => p.schemaType === 'AboutPage' && !p.parent && p.pageType === 'institutional',
  )
  if (src.node.collection !== 'pages') add(about, 'institutional', 25)
  // Pages de conversion et de confiance pour les pages commerciales
  if (src.node.collection !== 'pages')
    for (const p of pages.filter((p) => ['contact', 'references'].includes(p.pageType ?? '')))
      add(p, p.pageType === 'contact' ? 'conversion' : 'institutional', 30)
  return out.sort((a, b) => b.score - a.score)
}

/**
 * Reconstruit le graphe : crée les liens manquants, met à jour les liens automatiques, retire les liens
 * automatiques devenus invalides (cible dépubliée). Ne touche jamais aux liens « manuel » ou « désactivé ».
 */
export async function rebuildLinks(payload: Payload, approved: Rule[] = DEFAULT_APPROVED) {
  const all = await loadGraph(payload)
  const existing = await payload.find({
    collection: 'internal-links',
    depth: 0,
    limit: 100000,
    pagination: false,
    overrideAccess: true,
  })
  type L = { id: number; sourceKey: string; targetKey: string; language: Loc; status: string; rule?: string; score?: number; anchor?: string }
  const byKey = new Map(
    (existing.docs as unknown as L[]).map((l) => [
      `${l.sourceKey}>${l.targetKey}|${l.language}`,
      l,
    ]),
  )
  const seen = new Set<string>()
  let created = 0
  let updated = 0
  for (const src of all.filter((d) => d.published))
    for (const lang of ['fr', 'en', 'ar'] as Loc[]) {
      if (!src.slug[lang]) continue
      for (const c of candidates(src, all)) {
        if (!c.target.slug[lang]) continue
        const k = `${src.key}>${c.target.key}|${lang}`
        seen.add(k)
        const anchor = c.target.title[lang] ?? c.target.slug[lang]!
        const status = approved.includes(c.rule) ? 'auto' : 'suggested'
        const ex = byKey.get(k)
        if (ex) {
          if (ex.status === 'manual' || ex.status === 'disabled') continue
          const cur = ex as unknown as { rule?: string; score?: number; anchor?: string }
          if (cur.rule === c.rule && cur.score === c.score && ex.status === status && cur.anchor === anchor) continue
          await payload.update({
            collection: 'internal-links',
            id: ex.id,
            overrideAccess: true,
            data: { rule: c.rule, score: c.score, status, anchor } as never,
          })
          updated++
        } else {
          await payload.create({
            collection: 'internal-links',
            overrideAccess: true,
            data: {
              sourceKey: src.key,
              targetKey: c.target.key,
              language: lang,
              rule: c.rule,
              score: c.score,
              status,
              anchor,
              sourceLabel: src.title[lang] ?? src.slug[lang],
              targetLabel: anchor,
            } as never,
          })
          created++
        }
      }
    }
  let removed = 0
  for (const [k, l] of byKey)
    if (!seen.has(k) && (l.status === 'auto' || l.status === 'suggested')) {
      await payload.delete({ collection: 'internal-links', id: l.id, overrideAccess: true })
      removed++
    }
  return { created, updated, removed }
}

/** Liens actifs d'une page (auto + manuels), cibles publiées uniquement, dans la langue demandée. */
export async function autoLinksFor(
  locale: Locale,
  node: Node,
  limit = 8,
): Promise<{ href: string; label: string }[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'internal-links',
    depth: 0,
    limit: 50,
    sort: '-score',
    overrideAccess: true,
    where: {
      and: [
        { sourceKey: { equals: keyOf(node) } },
        { language: { equals: locale } },
        { status: { in: ['auto', 'manual'] } },
      ],
    },
  })
  const out: { href: string; label: string }[] = []
  for (const l of res.docs as unknown as { targetKey: string; anchor: string }[]) {
    const [collection, id] = l.targetKey.split(':')
    const d = await payload
      .findByID({
        collection: collection as Node['collection'],
        id: Number(id),
        locale,
        depth: 0,
        overrideAccess: true,
        select: (collection === 'sectors'
          ? { slug: true, _status: true, pageEnabled: true }
          : { slug: true, _status: true }) as never,
      })
      .catch(() => null)
    const doc = d as unknown as { slug?: string; _status?: string; pageEnabled?: boolean } | null
    if (!doc?.slug || doc._status !== 'published' || (collection === 'sectors' && !doc.pageEnabled))
      continue
    out.push({ href: pagePath(locale, doc.slug), label: l.anchor })
    if (out.length >= limit) break
  }
  return out
}

/** Analyse du graphe : liens entrants / sortants, orphelines, liens excessifs, liens cassés, par langue. */
export async function analyseLinks(payload: Payload) {
  const all = await loadGraph(payload)
  const links = (
    await payload.find({
      collection: 'internal-links',
      depth: 0,
      limit: 100000,
      pagination: false,
      overrideAccess: true,
      where: { status: { in: ['auto', 'manual'] } },
    })
  ).docs as unknown as { sourceKey: string; targetKey: string; language: Loc }[]
  const pubKeys = new Set(all.filter((d) => d.published).map((d) => d.key))
  const report: Record<
    Loc,
    {
      inbound: Record<string, number>
      outbound: Record<string, number>
      orphans: string[]
      excessive: string[]
      broken: string[]
    }
  > = {
    fr: { inbound: {}, outbound: {}, orphans: [], excessive: [], broken: [] },
    en: { inbound: {}, outbound: {}, orphans: [], excessive: [], broken: [] },
    ar: { inbound: {}, outbound: {}, orphans: [], excessive: [], broken: [] },
  }
  for (const l of links) {
    const r = report[l.language]
    r.outbound[l.sourceKey] = (r.outbound[l.sourceKey] ?? 0) + 1
    if (!pubKeys.has(l.targetKey)) r.broken.push(`${l.sourceKey} → ${l.targetKey}`)
    else r.inbound[l.targetKey] = (r.inbound[l.targetKey] ?? 0) + 1
  }
  const label = (k: string, lang: Loc) => {
    const d = all.find((x) => x.key === k)
    return d?.slug[lang] ? `/${lang}/${d.slug[lang]}` : k
  }
  for (const lang of ['fr', 'en', 'ar'] as Loc[]) {
    const r = report[lang]
    for (const d of all.filter((x) => x.published && x.slug[lang])) {
      // « Orpheline » = aucun lien contextuel entrant (hors menus et pied de page). Légal et contact exclus.
      if (!r.inbound[d.key] && !['legal', 'contact'].includes(d.pageType ?? ''))
        r.orphans.push(label(d.key, lang))
      if ((r.outbound[d.key] ?? 0) > MAX_OUT)
        r.excessive.push(`${label(d.key, lang)} (${r.outbound[d.key]})`)
    }
  }
  return {
    nodes: all.filter((d) => d.published).length,
    links: links.length,
    byLanguage: Object.fromEntries(
      (['fr', 'en', 'ar'] as Loc[]).map((l) => [
        l,
        {
          links: links.filter((x) => x.language === l).length,
          orphans: report[l].orphans,
          excessive: report[l].excessive,
          broken: report[l].broken,
        },
      ]),
    ),
  }
}

/**
 * Politique de liens d'une page pour les templates (service, service × ville, ville) :
 * - `isDisabled(collection, id)` : lien désactivé dans le CMS → le template ne l'affiche pas ;
 * - `anchorFor(collection, id)` : ancre modifiée à la main (statut « manuel ») ;
 * - `extra(excludeHrefs)` : liens actifs du moteur que le template n'affiche pas déjà (section « À découvrir aussi »).
 */
export async function linkPolicy(locale: Locale, node: Node) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'internal-links',
    depth: 0,
    limit: 200,
    pagination: false,
    overrideAccess: true,
    where: { and: [{ sourceKey: { equals: keyOf(node) } }, { language: { equals: locale } }] },
  })
  const rows = res.docs as unknown as {
    targetKey: string
    anchor: string
    status: string
    score?: number
  }[]
  const disabled = new Set(rows.filter((r) => r.status === 'disabled').map((r) => r.targetKey))
  const manual = new Map(
    rows.filter((r) => r.status === 'manual').map((r) => [r.targetKey, r.anchor]),
  )
  return {
    isDisabled: (collection: Node['collection'], id: number) => disabled.has(`${collection}:${id}`),
    anchorFor: (collection: Node['collection'], id: number) => manual.get(`${collection}:${id}`),
    extra: async (excludeHrefs: string[], limit = 6) => {
      const all = await autoLinksFor(locale, node, 30)
      const ex = new Set(excludeHrefs.map((h) => decodeURI(h)))
      return all.filter((l) => !ex.has(decodeURI(l.href))).slice(0, limit)
    },
  }
}

/**
 * Reconstruction automatique du maillage après une publication, une dépublication ou un changement d'alias
 * (hook afterChange). Différée de quelques secondes et regroupée : plusieurs publications successives
 * déclenchent une seule reconstruction. Ne touche jamais aux liens « manuel » ou « désactivé ».
 */
let pending: ReturnType<typeof setTimeout> | null = null
export const scheduleLinkRebuild = (payload: Payload, delayMs = 5000) => {
  if (process.env.LINKS_AUTO_REBUILD === 'off') return
  if (pending) clearTimeout(pending)
  pending = setTimeout(() => {
    pending = null
    rebuildLinks(payload)
      .then((r) => payload.logger.info(`Maillage reconstruit : +${r.created} · ~${r.updated} · -${r.removed}`))
      .catch((e) => payload.logger.error(`Maillage : reconstruction impossible (${(e as Error).message})`))
  }, delayMs)
}
