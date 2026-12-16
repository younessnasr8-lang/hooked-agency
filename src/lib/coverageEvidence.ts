import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import type { Coverage } from './coverage'
import { INTENT_GROUPS, normalizeKeyword, type CellInput, type CoverageRules } from './coverageRules'

/**
 * Preuves par combinaison service × ville, calculées depuis la base : demande par état (mesurée, très faible, non
 * mesurée, manquante), secteurs communs, cannibalisation démontrée (Search Console : requête où deux de nos URL
 * apparaissent), suspectée (mots-clés communs avec une page déjà publiée dans la ville, ou intention déclarée proche).
 */
type Loc = 'fr' | 'en' | 'ar'
type L3 = Partial<Record<Loc, string | null>>
const relId = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
const MEASURED = new Set(['10 – 100', '100 – 1 000', '1 000 – 10 000', '10 000 – 100 000'])

/** candidates : mots-clés générés (non observés) en attente de mesure ; n'entrent dans aucun score. */
export type Evidence = CellInput & { keywordList: string[]; gscRows: number; candidates: number }

export async function coverageEvidence(payload: Payload, cov: Coverage, rules: CoverageRules) {
  const all = { overrideAccess: true, depth: 0, pagination: false, limit: 100000, locale: 'all' as never } as const
  const [kwRes, cityRes, localRes, gscRes, gscCount] = await Promise.all([
    payload.db.drizzle.execute(sql`select service_id, city_id, keyword, volume, volume_range, (source::text = 'generator') as candidate from keywords where service_id is not null and city_id is not null`),
    payload.find({ collection: 'cities', ...all, select: { name: true, sectors: true } as never }),
    payload.find({ collection: 'local-services', ...all, draft: true, select: { service: true, city: true, slug: true, _status: true, seo: { primaryKeyword: true } } as never }),
    payload.db.drizzle.execute(sql`select query, array_agg(distinct page) as pages from search_performance where page is not null group by query having count(distinct page) > 1`),
    payload.db.drizzle.execute(sql`select count(*)::int as n from search_performance`),
  ])
  const rows = <T,>(r: unknown) => ((r as { rows?: T[] }).rows ?? (r as T[])) as T[]
  const gscRows = Number(rows<{ n: number }>(gscCount)[0]?.n ?? 0)
  const cityNames = new Map((cityRes.docs as unknown as { id: number; name: L3 }[]).map((c) => [c.id, Object.values(c.name ?? {}).filter(Boolean) as string[]]))
  const citySectors = new Map((cityRes.docs as unknown as { id: number; sectors?: unknown[] }[]).map((c) => [c.id, new Set((c.sectors ?? []).map(relId).filter(Boolean) as number[])]))
  const svcSectors = new Map<number, Set<number>>()
  for (const r of cov.rows) svcSectors.set(r.service.id, new Set(r.service.sectors))
  for (const sec of cov.sectors) for (const id of sec.recommended) svcSectors.get(id)?.add(sec.id)
  const slugOf = new Map(cov.rows.map((r) => [r.service.id, r.service.slug]))

  // mots-clés par cellule
  type K = { service_id: number; city_id: number; keyword: string; volume: number | null; volume_range: string | null; candidate: boolean }
  const kw = new Map<string, K[]>()
  // Les candidats du générateur Hooked (source « generator ») ne sont pas des requêtes observées : jamais comptés comme
  // demande, seulement comme candidats à mesurer. Seules les sources observées (Keyword Planner, Search Console…) comptent.
  const cand = new Map<string, number>()
  for (const k of rows<K>(kwRes)) if (k.candidate) cand.set(`${k.service_id}:${k.city_id}`, (cand.get(`${k.service_id}:${k.city_id}`) ?? 0) + 1)
  for (const k of rows<K>(kwRes).filter((x) => !x.candidate)) kw.set(`${k.service_id}:${k.city_id}`, [...(kw.get(`${k.service_id}:${k.city_id}`) ?? []), k])
  // pages locales publiées par ville : service, URL FR, mots-clés normalisés (registre + mot-clé principal)
  type LS = { id: number; service?: unknown; city?: unknown; slug: L3; _status?: string; seo?: Record<Loc, { primaryKeyword?: string | null } | undefined> }
  const published = (localRes.docs as unknown as LS[]).filter((l) => l._status === 'published')
  const norm = (cityId: number, k: string) => normalizeKeyword(k, cityNames.get(cityId) ?? [])
  const pagesByCity = new Map<number, { serviceId: number; url: string; terms: Set<string> }[]>()
  for (const p of published) {
    const sid = relId(p.service)!
    const cid = relId(p.city)!
    const terms = new Set<string>([...(kw.get(`${sid}:${cid}`) ?? []).map((k) => norm(cid, k.keyword)), ...(['fr', 'en', 'ar'] as Loc[]).map((l) => p.seo?.[l]?.primaryKeyword).filter(Boolean).map((k) => norm(cid, k as string))].filter(Boolean))
    pagesByCity.set(cid, [...(pagesByCity.get(cid) ?? []), { serviceId: sid, url: `/fr/${p.slug?.fr}`, terms }])
  }
  // Search Console : requêtes où plusieurs de nos URL apparaissent (signal à examiner, jamais une preuve automatique)
  const gscPairs = rows<{ query: string; pages: string[] }>(gscRes)

  const out = new Map<string, Evidence>()
  for (const r of cov.rows) {
    const s = r.service
    for (const city of cov.cities) {
      const ks = kw.get(`${s.id}:${city.id}`) ?? []
      const mine = new Set(ks.map((k) => norm(city.id, k.keyword)).filter(Boolean))
      const fit = [...(svcSectors.get(s.id) ?? [])].filter((x) => citySectors.get(city.id)?.has(x)).length
      const signals: string[] = []
      const suspected: string[] = []
      const group = INTENT_GROUPS.find((g) => g.includes(s.slug))
      for (const p of pagesByCity.get(city.id) ?? []) {
        if (p.serviceId === s.id) continue
        const other = slugOf.get(p.serviceId) ?? ''
        if (group?.includes(other)) suspected.push(`intention déclarée proche de ${p.url}`)
        const common = [...mine].filter((t) => p.terms.has(t))
        const ratio = mine.size && p.terms.size ? common.length / Math.min(mine.size, p.terms.size) : 0
        if (common.length && ratio >= rules.overlapMin) suspected.push(`mots-clés communs avec ${p.url} : ${common.slice(0, 3).join(', ')}`)
        for (const g of gscPairs) if (g.pages.some((u) => u.endsWith(p.url))) {
          const ownCell = r.cells[city.id]
          if (ownCell.slug && g.pages.some((u) => u.endsWith(`/fr/${ownCell.slug}`))) signals.push(`« ${g.query} » affiche ${p.url} et /fr/${ownCell.slug} (à examiner : recouvrement normal ou concurrence nuisible)`)
        }
      }
      out.set(`${s.id}:${city.id}`, {
        service: s.slug,
        keywords: ks.length,
        measured: ks.filter((k) => (k.volume ?? 0) >= 10 || (k.volume_range && MEASURED.has(k.volume_range))).length,
        measuredLow: ks.filter((k) => k.volume_range === '0 – 10' || (k.volume !== null && k.volume < 10 && !(k.volume_range && MEASURED.has(k.volume_range)))).length,
        nationalKeywords: r.national.keywords,
        sectorFit: fit,
        cannibal: { signals, suspected },
        keywordList: ks.map((k) => k.keyword),
        candidates: cand.get(`${s.id}:${city.id}`) ?? 0,
        gscRows,
      })
    }
  }
  return { evidence: out, gscRows }
}
