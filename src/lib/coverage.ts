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
}
export type Coverage = Awaited<ReturnType<typeof coverageMatrix>>

const relId = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))

export async function coverageMatrix(payload: Payload) {
  const all = { overrideAccess: true, depth: 0, pagination: false, limit: 100000, locale: 'all' as never } as const
  const [svcRes, cityRes, localRes, sectorRes, kwRes] = await Promise.all([
    payload.find({ collection: 'services', ...all, draft: true, sort: 'order' }),
    payload.find({ collection: 'cities', ...all, sort: 'order' }),
    payload.find({ collection: 'local-services', ...all, draft: true }),
    payload.find({ collection: 'sectors', ...all, draft: true, sort: 'order' }),
    payload.find({ collection: 'keywords', overrideAccess: true, depth: 0, pagination: false, limit: 100000, select: { service: true, city: true, volumeRange: true, volume: true } as never }),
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
  // mots-clés par service × ville
  const kw = new Map<string, { n: number; measured: number }>()
  for (const k of kwRes.docs as unknown as { service?: unknown; city?: unknown; volumeRange?: string; volume?: number }[]) {
    const s = relId(k.service)
    if (!s) continue
    const key = `${s}:${relId(k.city) ?? 0}`
    const e = kw.get(key) ?? { n: 0, measured: 0 }
    e.n++
    if ((k.volume ?? 0) > 0 || MEASURED.has(k.volumeRange ?? '')) e.measured++
    kw.set(key, e)
  }
  type LS = { id: number; service?: unknown; city?: unknown; slug: L3; _status?: string; qualityChecked?: boolean; review?: L3; editorialBrief?: string }
  const locals = new Map<string, LS[]>()
  for (const l of localRes.docs as unknown as LS[]) {
    const key = `${relId(l.service)}:${relId(l.city)}`
    locals.set(key, [...(locals.get(key) ?? []), l])
  }
  const cell = (serviceId: number, cityId: number): Cell => {
    const pages = locals.get(`${serviceId}:${cityId}`) ?? []
    const k = kw.get(`${serviceId}:${cityId}`) ?? { n: 0, measured: 0 }
    const demand: Demand = k.measured > 0 ? 'confirmed' : k.n > 0 ? 'unmeasured' : 'none'
    const live = pages.find((p) => p._status === 'published')
    const p = live ?? pages[0]
    const langs = Object.fromEntries(LOCS.map((l) => [l, Boolean(p?.slug?.[l])])) as Record<Loc, boolean>
    return {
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
    national: { demand: (kw.get(`${s.id}:0`)?.measured ?? 0) > 0 ? 'confirmed' : (kw.get(`${s.id}:0`)?.n ?? 0) > 0 ? 'unmeasured' : 'none', keywords: kw.get(`${s.id}:0`)?.n ?? 0 } as { demand: Demand; keywords: number },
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
    toTranslate: flat.filter((c) => c.toTranslate).length,
    toOptimize: flat.filter((c) => c.toOptimize).length,
    confirmed: flat.filter((c) => c.demand === 'confirmed').length,
    unmeasured: flat.filter((c) => c.demand === 'unmeasured').length,
    cannibal: flat.filter((c) => c.cannibal).length,
    subServices: services.reduce((n, s) => n + s.subServices, 0),
  }
  return { services, cities, rows, sectors, totals }
}

/** Export CSV (une ligne par service × ville). */
export function coverageCsv(c: Coverage) {
  const head = ['service', 'ville', 'statut', 'fr', 'en', 'ar', 'a_traduire', 'a_optimiser', 'demande', 'mots_cles', 'mots_cles_mesures', 'cannibalisation', 'slug_fr', 'justification']
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const lines = [head.join(',')]
  for (const r of c.rows)
    for (const city of c.cities) {
      const x = r.cells[city.id]
      lines.push([r.service.title, city.name, x.status, x.langs.fr, x.langs.en, x.langs.ar, x.toTranslate, x.toOptimize, x.demand, x.keywords, x.measured, x.cannibal, x.slug, x.note].map(esc).join(','))
    }
  return '﻿' + lines.join('\n')
}
