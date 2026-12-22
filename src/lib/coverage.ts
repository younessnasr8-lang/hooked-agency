import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

/**
 * Matrice de couverture Service × Ville × Langue (+ secteurs et sous-services), calculée à la volée depuis le CMS
 * et le registre de mots-clés : un nouveau service, une nouvelle ville ou un nouveau secteur y apparaissent
 * automatiquement. C'est une matrice d'analyse, pas un objectif de publication.
 */
type Loc = 'fr' | 'en' | 'ar'
type L3 = Partial<Record<Loc, string | null>>
const LOCS: Loc[] = ['fr', 'en', 'ar']
const MEASURED = new Set(['10 – 100', '100 – 1 000', '1 000 – 10 000', '10 000 – 100 000'])

export type Demand = 'confirmed' | 'unmeasured' | 'none'
export type Cell = {
  status: 'published' | 'draft' | 'missing'
  langs: Record<Loc, boolean>
  toTranslate: boolean
  toOptimize: boolean
  demand: Demand
  keywords: number
  measured: number
  cannibal: boolean
  ids: number[]
  slug?: string
  note?: string
  /** Décision documentée (combinaisons sans page publiée) : en préparation, consolidée, différée. */
  decision?: { kind: string; reason: string; into?: string; intoRef?: { relationTo: string; id: number }; reviewAt?: string }
  /** Ni page ni décision : exclusion silencieuse à documenter. */
  undocumented: boolean
}
export type Coverage = Awaited<ReturnType<typeof coverageMatrix>>

const relId = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))

export async function coverageMatrix(payload: Payload) {
  // Mémoire : seulement les champs utilisés (et non les documents complets dans les 3 langues) ; les 23 000 mots-clés
  // sont agrégés par PostgreSQL (charger chaque document saturait le tas de Node : crash du serveur sur /admin/coverage).
  const all = { overrideAccess: true, depth: 0, pagination: false, limit: 100000, locale: 'all' as never } as const
  const [svcRes, cityRes, localRes, sectorRes, kwRes, decRes] = await Promise.all([
    payload.find({ collection: 'services', ...all, draft: true, sort: 'order', select: { title: true, slug: true, _status: true, subServices: { page: true }, sectors: true } as never }),
    payload.find({ collection: 'cities', ...all, sort: 'order', select: { name: true, slug: true, _status: true } as never }),
    payload.find({ collection: 'local-services', ...all, draft: true, select: { service: true, city: true, slug: true, _status: true, qualityChecked: true, review: true, editorialBrief: true } as never }),
    payload.find({ collection: 'sectors', ...all, draft: true, sort: 'order', select: { name: true, _status: true, pageEnabled: true, recommendedServices: true } as never }),
    payload.db.drizzle.execute(sql`
      -- candidats du générateur Hooked (non observés) exclus : ils ne sont ni une demande ni une opportunité mesurée
      select service_id, coalesce(city_id, 0) as city_id, count(*)::int as n,
        count(*) filter (where coalesce(volume, 0) > 0 or volume_range in (${sql.join([...MEASURED].map((m) => sql`${m}`), sql`, `)}))::int as measured
      from keywords where service_id is not null and source is distinct from 'generator' group by 1, 2`),
    payload.find({ collection: 'coverage-decisions', overrideAccess: true, depth: 0, pagination: false, limit: 100000, locale: 'fr', select: { service: true, city: true, decision: true, reason: true, consolidatedInto: true, reviewAt: true } as never }),
  ])
  type S = { id: number; title: L3; slug: L3; _status?: string; subServices?: Record<Loc, { page?: unknown }[]>; sectors?: unknown[] }
  const services = (svcRes.docs as unknown as S[]).map((s) => ({
    id: s.id,
    title: s.title?.fr ?? `#${s.id}`,
    slug: s.slug?.fr ?? '',
    status: s._status === 'published' ? 'published' : 'draft',
    langs: Object.fromEntries(LOCS.map((l) => [l, Boolean(s.slug?.[l])])) as Record<Loc, boolean>,
    subServices: (s.subServices as unknown as Record<Loc, { page?: unknown }[]> | undefined)?.fr?.length ?? 0,
    subServicesLinked: (s.subServices as unknown as Record<Loc, { page?: unknown }[]> | undefined)?.fr?.filter((x) => relId(x.page)).length ?? 0,
    sectors: (s.sectors ?? []).map(relId).filter(Boolean) as number[],
  }))
  const cities = (cityRes.docs as unknown as { id: number; name: L3; slug: L3; _status?: string }[]).map((c) => ({
    id: c.id,
    name: c.name?.fr ?? `#${c.id}`,
    slug: c.slug?.fr ?? '',
    published: c._status === 'published',
  }))
  // mots-clés par service × ville (agrégés en SQL)
  const kw = new Map<string, { n: number; measured: number }>()
  type KwRow = { service_id: number; city_id: number; n: number; measured: number }
  for (const r of ((kwRes as unknown as { rows?: KwRow[] }).rows ?? (kwRes as unknown as KwRow[])) as KwRow[])
    kw.set(`${r.service_id}:${r.city_id}`, { n: Number(r.n), measured: Number(r.measured) })
  type LS = { id: number; service?: unknown; city?: unknown; slug: L3; _status?: string; qualityChecked?: boolean; review?: L3; editorialBrief?: string }
  const locals = new Map<string, LS[]>()
  for (const l of localRes.docs as unknown as LS[]) {
    const key = `${relId(l.service)}:${relId(l.city)}`
    locals.set(key, [...(locals.get(key) ?? []), l])
  }
  // Décisions documentées (clé service:ville, ville 0 = national) ; libellé de la page de consolidation
  type Dec = { service?: unknown; city?: unknown; decision: string; reason: string; reviewAt?: string | null; consolidatedInto?: { relationTo: string; value: unknown } | null }
  const svcTitle = new Map(services.map((s) => [s.id, s.title]))
  const cityName = new Map(cities.map((c) => [c.id, c.name]))
  const localSlug = new Map((localRes.docs as unknown as LS[]).map((l) => [l.id, l.slug?.fr ?? `#${l.id}`]))
  const intoLabel = (x: Dec['consolidatedInto']) => {
    const id = relId(x?.value)
    if (!x || !id) return undefined
    if (x.relationTo === 'services') return `service « ${svcTitle.get(id) ?? id} »`
    if (x.relationTo === 'cities') return `ville « ${cityName.get(id) ?? id} »`
    return `page locale /${localSlug.get(id) ?? id}`
  }
  const decisions = new Map<string, Cell['decision']>()
  for (const d of decRes.docs as unknown as Dec[])
    decisions.set(`${relId(d.service)}:${relId(d.city) ?? 0}`, {
      kind: d.decision,
      reason: d.reason,
      into: intoLabel(d.consolidatedInto),
      intoRef: d.consolidatedInto && relId(d.consolidatedInto.value) ? { relationTo: d.consolidatedInto.relationTo, id: relId(d.consolidatedInto.value)! } : undefined,
      reviewAt: d.reviewAt ? String(d.reviewAt).slice(0, 10) : undefined,
    })
  const cell = (serviceId: number, cityId: number): Cell => {
    const pages = locals.get(`${serviceId}:${cityId}`) ?? []
    const k = kw.get(`${serviceId}:${cityId}`) ?? { n: 0, measured: 0 }
    const demand: Demand = k.measured > 0 ? 'confirmed' : k.n > 0 ? 'unmeasured' : 'none'
    const live = pages.find((p) => p._status === 'published')
    const p = live ?? pages[0]
    const langs = Object.fromEntries(LOCS.map((l) => [l, Boolean(p?.slug?.[l])])) as Record<Loc, boolean>
    const decision = live ? undefined : decisions.get(`${serviceId}:${cityId}`)
    return {
      decision,
      undocumented: !live && !pages.length && !decision,
      status: live ? 'published' : pages.length ? 'draft' : 'missing',
      langs,
      toTranslate: Boolean(p) && LOCS.some((l) => !langs[l]),
      toOptimize: Boolean(live) && (!live!.qualityChecked || LOCS.some((l) => live!.review?.[l] && live!.review?.[l] !== 'approved')),
      demand,
      keywords: k.n,
      measured: k.measured,
      cannibal: pages.length > 1,
      ids: pages.map((x) => x.id),
      slug: p?.slug?.fr ?? undefined,
      note: p?.editorialBrief?.slice(0, 280),
    }
  }
  const rows = services.map((s) => ({
    service: s,
    national: {
      demand: (kw.get(`${s.id}:0`)?.measured ?? 0) > 0 ? 'confirmed' : (kw.get(`${s.id}:0`)?.n ?? 0) > 0 ? 'unmeasured' : 'none',
      keywords: kw.get(`${s.id}:0`)?.n ?? 0,
      published: s.status === 'published',
      decision: s.status === 'published' ? undefined : decisions.get(`${s.id}:0`),
      undocumented: s.status !== 'published' && !decisions.get(`${s.id}:0`),
    } as { demand: Demand; keywords: number; published: boolean; decision?: Cell['decision']; undocumented: boolean },
    cells: Object.fromEntries(cities.map((c) => [c.id, cell(s.id, c.id)])) as Record<number, Cell>,
  }))
  const sectors = (sectorRes.docs as unknown as { id: number; name: L3; _status?: string; pageEnabled?: boolean; recommendedServices?: unknown[] }[]).map((x) => ({
    id: x.id,
    name: x.name?.fr ?? `#${x.id}`,
    live: x._status === 'published' && Boolean(x.pageEnabled),
    langs: Object.fromEntries(LOCS.map((l) => [l, Boolean(x.name?.[l])])) as Record<Loc, boolean>,
    recommended: (x.recommendedServices ?? []).map(relId).filter(Boolean) as number[],
  }))
  const flat = rows.flatMap((r) => Object.values(r.cells))
  const totals = {
    services: services.length,
    servicesPublished: services.filter((s) => s.status === 'published').length,
    cities: cities.length,
    combinations: flat.length,
    variants: flat.length * LOCS.length,
    published: flat.filter((c) => c.status === 'published').length,
    drafts: flat.filter((c) => c.status === 'draft').length,
    missing: flat.filter((c) => c.status === 'missing').length,
    // Sans page MAIS avec une décision documentée (consolidée, différée…) : un choix, pas un manque
    missingDecided: flat.filter((c) => c.status === 'missing' && c.decision).length,
    toTranslate: flat.filter((c) => c.toTranslate).length,
    toOptimize: flat.filter((c) => c.toOptimize).length,
    confirmed: flat.filter((c) => c.demand === 'confirmed').length,
    unmeasured: flat.filter((c) => c.demand === 'unmeasured').length,
    cannibal: flat.filter((c) => c.cannibal).length,
    // Cible du plan : services × (villes + national), et 3 URL par combinaison
    allCombinations: flat.length + rows.length,
    potentialUrls: (flat.length + rows.length) * LOCS.length,
    consolidated: flat.filter((c) => c.decision?.kind === 'consolidated').length,
    deferred: flat.filter((c) => c.decision?.kind === 'deferred').length,
    inProgress: flat.filter((c) => c.status === 'draft' || c.decision?.kind === 'in-progress').length,
    undocumented: flat.filter((c) => c.undocumented).length + rows.filter((r) => r.national.undocumented).length,
    subServices: services.reduce((n, s) => n + s.subServices, 0),
  }
  return { services, cities, rows, sectors, totals }
}

/** Export CSV (une ligne par service × ville). */
export function coverageCsv(c: Coverage) {
  const head = ['service', 'ville', 'statut', 'fr', 'en', 'ar', 'a_traduire', 'a_optimiser', 'demande', 'mots_cles', 'mots_cles_mesures', 'cannibalisation', 'slug_fr', 'justification', 'decision', 'motif', 'consolidee_dans', 'reexamen', 'non_documentee']
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const lines = [head.join(',')]
  for (const r of c.rows) {
    const n = r.national
    lines.push([r.service.title, 'Maroc (national)', n.published ? 'published' : r.service.status, '', '', '', '', '', n.demand, n.keywords, '', '', r.service.slug, '', n.decision?.kind, n.decision?.reason, n.decision?.into, n.decision?.reviewAt, n.undocumented].map(esc).join(','))
    for (const city of c.cities) {
      const x = r.cells[city.id]
      lines.push([r.service.title, city.name, x.status, x.langs.fr, x.langs.en, x.langs.ar, x.toTranslate, x.toOptimize, x.demand, x.keywords, x.measured, x.cannibal, x.slug, x.note, x.decision?.kind, x.decision?.reason, x.decision?.into, x.decision?.reviewAt, x.undocumented].map(esc).join(','))
    }
  }
  return '﻿' + lines.join('\n')
}
