/**
 * Analyses fondées uniquement sur des données Search Console réelles : agrégats pondérés, cannibalisation,
 * recommandations. Fonctions pures (testées dans tests/unit/search-console.test.ts).
 */
export type Row = { query?: string | null; page?: string | null; path?: string | null; clicks: number; impressions: number; position: number }
export type Agg = { clicks: number; impressions: number; ctr: number; position: number | null }

/** Position moyenne pondérée par les impressions (méthode de Search Console). */
export function aggregate(rows: Row[]): Agg {
  let clicks = 0
  let impressions = 0
  let posW = 0
  for (const r of rows) {
    clicks += r.clicks
    impressions += r.impressions
    posW += r.position * r.impressions
  }
  return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: impressions ? posW / impressions : null }
}

export function groupBy<T extends Row>(rows: T[], key: (r: T) => string | null | undefined) {
  const m = new Map<string, T[]>()
  for (const r of rows) {
    const k = key(r)
    if (k == null || k === '') continue
    const list = m.get(k)
    if (list) list.push(r)
    else m.set(k, [r])
  }
  return [...m.entries()].map(([k, list]) => ({ key: k, ...aggregate(list) })).sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks)
}

export type Cannibal = { query: string; impressions: number; pages: { path: string; impressions: number; clicks: number; position: number | null; share: number }[] }

/**
 * Cannibalisation : une même requête pour laquelle au moins deux pages de la même langue reçoivent chacune une part
 * significative des impressions (≥ minShare, et ≥ minImpressions au total). Les pages sont triées par impressions.
 */
export function cannibalisation(rows: Row[], opts: { minImpressions?: number; minShare?: number } = {}): Cannibal[] {
  const minImpressions = opts.minImpressions ?? 10
  const minShare = opts.minShare ?? 0.2
  const byQuery = new Map<string, Row[]>()
  for (const r of rows) {
    if (!r.query || !r.path) continue
    const list = byQuery.get(r.query)
    if (list) list.push(r)
    else byQuery.set(r.query, [r])
  }
  const out: Cannibal[] = []
  for (const [query, list] of byQuery) {
    const total = list.reduce((s, r) => s + r.impressions, 0)
    if (total < minImpressions) continue
    const pages = groupBy(list, (r) => r.path)
      .map((p) => ({ path: p.key, impressions: p.impressions, clicks: p.clicks, position: p.position, share: p.impressions / total }))
      .filter((p) => p.share >= minShare)
    if (pages.length >= 2) out.push({ query, impressions: total, pages })
  }
  return out.sort((a, b) => b.impressions - a.impressions)
}

/** CTR attendu (ordre de grandeur prudent, résultats organiques classiques) : sert seulement à repérer les écarts nets. */
export function expectedCtr(position: number) {
  if (position <= 1.5) return 0.25
  if (position <= 2.5) return 0.15
  if (position <= 3.5) return 0.1
  if (position <= 5.5) return 0.06
  if (position <= 10.5) return 0.025
  return 0.01
}

export type Reco = { kind: 'ctr' | 'striking' | 'cannibal' | 'no-impressions'; priority: number; path: string; query?: string; text: string }

/**
 * Recommandations : (1) page bien classée mais peu cliquée → réécrire title / meta ; (2) requête en positions 8 à 20
 * avec des impressions → renforcer le contenu et les liens internes ; (3) cannibalisation → choisir la page principale.
 */
export function recommendations(pages: { key: string; clicks: number; impressions: number; ctr: number; position: number | null }[], queries: Row[], cannibals: Cannibal[], min = 20): Reco[] {
  const out: Reco[] = []
  for (const p of pages) {
    if (p.position == null || p.impressions < min) continue
    const exp = expectedCtr(p.position)
    if (p.position <= 10.5 && p.ctr < exp / 2)
      out.push({ kind: 'ctr', priority: p.impressions * (exp - p.ctr), path: p.key, text: `Position ${p.position.toFixed(1)}, CTR ${(p.ctr * 100).toFixed(1)} % pour ${p.impressions} impressions : réécrire le title et la meta description autour des requêtes réelles.` })
  }
  for (const q of groupBy(queries.map((r) => ({ ...r, k: `${r.query}\u0000${r.path}` })), (r) => r.k)) {
    const [query, path] = q.key.split('\u0000')
    if (q.position != null && q.position >= 8 && q.position <= 20 && q.impressions >= min / 2)
      out.push({ kind: 'striking', priority: q.impressions / q.position, path, query, text: `« ${query} » en position ${q.position.toFixed(1)} (${q.impressions} impressions) : traiter la requête dans le contenu (H2, FAQ) et ajouter des liens internes avec cette ancre.` })
  }
  for (const c of cannibals)
    out.push({ kind: 'cannibal', priority: c.impressions, path: c.pages[0].path, query: c.query, text: `« ${c.query} » partagée entre ${c.pages.map((p) => p.path).join(', ')} : désigner la page principale, différencier l’autre et la relier à la principale.` })
  return out.sort((a, b) => b.priority - a.priority)
}
