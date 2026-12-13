import type { Payload } from 'payload'
import {
  bucketLabel,
  classifyKeyword,
  detectSector,
  guessLanguage,
  isBucketed,
  normalizeKw,
  rulesFromTerms,
  type DynamicRule,
} from './classify'
import type { ParsedKeyword } from './parse'

type Loc = 'fr' | 'en' | 'ar'
type L3 = Partial<Record<Loc, string>>

export type ImportOptions = {
  source: string
  language: Loc
  collectedAt: string
  /** Zone ciblée lors de l'extraction (Keyword Planner ne l'écrit pas dans le fichier) */
  dataLocation: string
  batch: string
}

export type ImportStats = {
  created: number
  updated: number
  skipped: number
  bucketed: boolean
  relevance: Record<string, number>
}

const KNOWN_SOURCES = ['keyword-planner', 'ahrefs', 'semrush', 'keyword-tool', 'search-console']

/** Données de référence pour classer et mapper les mots-clés (services, villes, pages locales publiées). */
export async function loadMappingContext(payload: Payload) {
  const [services, cities, locals, sectors, liveServices] = await Promise.all([
    payload.find({
      collection: 'services',
      locale: 'all',
      depth: 0,
      limit: 500,
      draft: true,
      overrideAccess: true,
      pagination: false,
    }),
    payload.find({
      collection: 'cities',
      locale: 'all',
      depth: 0,
      limit: 200,
      overrideAccess: true,
      pagination: false,
    }),
    payload.find({
      collection: 'local-services',
      locale: 'all',
      depth: 0,
      limit: 2000,
      overrideAccess: true,
      pagination: false,
      where: { _status: { equals: 'published' } },
    }),
    payload.find({
      collection: 'sectors',
      locale: 'fr',
      depth: 0,
      limit: 100,
      overrideAccess: true,
      pagination: false,
    }),
    // Statut réellement en ligne : la lecture « draft: true » renvoie la dernière version, donc un service publié
    // qui a des modifications en cours apparaîtrait comme brouillon (mots-clés classés à tort « page manquante »).
    payload.find({
      collection: 'services',
      depth: 0,
      limit: 500,
      overrideAccess: true,
      pagination: false,
      draft: false,
      where: { _status: { equals: 'published' } },
      select: {},
    }),
  ])
  const live = new Set(liveServices.docs.map((d) => d.id))
  const svc = services.docs.map((d) => {
    const x = d as unknown as { id: number; slug: L3; title?: L3; searchLabel?: L3; classifierTerms?: string | null }
    return { id: x.id, slug: x.slug, published: live.has(x.id), title: x.title ?? {}, label: x.searchLabel ?? {}, terms: x.classifierTerms ?? null }
  })
  const rules = svc
    .map((s) => (s.slug.fr ? rulesFromTerms(s.slug.fr, s.terms) : null))
    .filter((r): r is DynamicRule => Boolean(r))
  const city = cities.docs.map((d) => {
    const x = d as unknown as { id: number; slug: L3; name: L3 }
    const names = Object.values(x.name || {})
      .filter(Boolean)
      .map((n) => normalizeKw(String(n)))
    if (names.includes('casablanca')) names.push('casa', 'كازابلانكا', 'كازا', 'البيضاء')
    if (names.includes('marrakech')) names.push('marrakesh')
    if (names.includes('tanger')) names.push('tangier')
    return { id: x.id, slug: x.slug, names }
  })
  const local = locals.docs.map((d) => {
    const x = d as unknown as { service: number; city: number; slug: L3 }
    return { service: x.service, city: x.city, slug: x.slug }
  })
  const sector = new Map(
    sectors.docs.map((d) => [String((d as unknown as { slug: string }).slug), d.id as number]),
  )
  return { svc, city, local, sector, rules }
}

/** Classement complet d'un mot-clé : service, ville, secteur, intention, pertinence, URL cible, priorité. */
export function classifyRow(
  ctx: MappingContext,
  keyword: string,
  lang: Loc,
  volume: number | null | undefined,
) {
  const cityId = detectCity(ctx, keyword)
  const cls = classifyKeyword(keyword, Boolean(cityId), ctx.rules)
  const serviceId = cls.service ? ctx.svc.find((s) => s.slug.fr === cls.service)?.id : undefined
  const sectorSlug = detectSector(keyword)
  const sectorId = sectorSlug ? ctx.sector.get(sectorSlug) : undefined
  const target =
    cls.relevance === 'target'
      ? resolveTarget(ctx, lang, serviceId, cityId)
      : { targetUrl: undefined, mapping: 'unmapped' as const }
  const big = (volume ?? 0) >= 500
  const priority =
    cls.relevance === 'target'
      ? big || cityId
        ? '1'
        : '2'
      : cls.relevance === 'secondary' && big
        ? '2'
        : '3'
  const cityKey = cityId ? ctx.city.find((c) => c.id === cityId)?.names[0] : undefined
  return {
    city: cityId ?? null,
    service: serviceId ?? null,
    sector: sectorId ?? null,
    cluster: `${cls.cluster}${cityKey ? '-' + cityKey : ''}`,
    intent: cls.intent,
    keywordType: cls.keywordType,
    relevance: cls.relevance,
    relevanceReason: cls.reason ?? null,
    priority,
    targetUrl: target.targetUrl ?? null,
    mapping: target.mapping,
  }
}
export type MappingContext = Awaited<ReturnType<typeof loadMappingContext>>

export function detectCity(ctx: MappingContext, keyword: string): number | undefined {
  const k = normalizeKw(keyword)
  return ctx.city.find((c) =>
    c.names.some((n) =>
      new RegExp(`(^|\\s)${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(k),
    ),
  )?.id
}

/** URL cible et statut de mapping, selon les pages réellement publiées. */
export function resolveTarget(
  ctx: MappingContext,
  lang: Loc,
  serviceId: number | undefined,
  cityId: number | undefined,
) {
  const s = serviceId ? ctx.svc.find((x) => x.id === serviceId) : undefined
  const c = cityId ? ctx.city.find((x) => x.id === cityId) : undefined
  if (!s) {
    // Marketing digital général : page ville, sinon accueil
    if (c?.slug[lang]) return { targetUrl: `/${lang}/${c.slug[lang]}`, mapping: 'mapped' as const }
    return { targetUrl: `/${lang}`, mapping: 'mapped' as const }
  }
  const national = s.slug[lang] ? `/${lang}/${s.slug[lang]}` : undefined
  if (!s.published) return { targetUrl: national, mapping: 'missing-page' as const }
  if (!c) return { targetUrl: national, mapping: 'mapped' as const }
  const l = ctx.local.find((x) => x.service === s.id && x.city === c.id)
  if (l?.slug[lang]) return { targetUrl: `/${lang}/${l.slug[lang]}`, mapping: 'mapped' as const }
  return { targetUrl: national, mapping: 'missing-page' as const }
}

/**
 * Import d'un export (Keyword Planner, Ahrefs, Semrush…).
 * - Un mot-clé = une ligne par langue : les métriques réelles complètent la base existante.
 * - Les champs éditoriaux déjà renseignés (service, ville, URL, priorité) ne sont jamais écrasés.
 * - Aucune page n'est créée : seuls des statuts « page manquante » sont signalés.
 */
export async function importKeywords(
  payload: Payload,
  rows: ParsedKeyword[],
  opts: ImportOptions,
  ctx?: MappingContext,
): Promise<ImportStats> {
  const context = ctx ?? (await loadMappingContext(payload))
  const vols = rows.map((r) => r.volume).filter((v): v is number => v != null)
  const bucketed = opts.source === 'keyword-planner' && isBucketed(vols)

  const existing = await payload.find({
    collection: 'keywords',
    depth: 0,
    limit: 100000,
    pagination: false,
    overrideAccess: true,
    select: {
      keyword: true,
      language: true,
      service: true,
      city: true,
      targetUrl: true,
      priority: true,
      relevance: true,
      source: true,
    },
  })
  type Ex = {
    id: number
    keyword: string
    language: string
    service?: number
    city?: number
    targetUrl?: string
    priority?: string
    relevance?: string
    source?: string
  }
  const index = new Map(
    (existing.docs as unknown as Ex[]).map((d) => [`${d.language}|${d.keyword.toLowerCase()}`, d]),
  )

  const stats: ImportStats = { created: 0, updated: 0, skipped: 0, bucketed, relevance: {} }
  const seen = new Set<string>()
  for (const r of rows) {
    const lang = (r.language as Loc | null) ?? guessLanguage(r.keyword, opts.language)
    const key = `${lang}|${r.keyword.toLowerCase()}`
    if (seen.has(key)) {
      stats.skipped++
      continue
    }
    seen.add(key)
    const cityId = detectCity(context, r.keyword)
    const cls = classifyKeyword(r.keyword, Boolean(cityId))
    stats.relevance[cls.relevance] = (stats.relevance[cls.relevance] ?? 0) + 1

    const metrics = {
      source: (KNOWN_SOURCES.includes(opts.source) ? opts.source : 'other') as 'other',
      collectedAt: opts.collectedAt,
      importBatch: opts.batch,
      volume: r.volume ?? undefined,
      volumeRange: bucketed && r.volume != null ? bucketLabel(r.volume) : undefined,
      difficulty: r.difficulty ?? undefined,
      cpc: r.cpc ?? undefined,
      cpcLow: r.cpcLow ?? undefined,
      position: r.position ?? undefined,
      trend3m: r.trend3m ?? undefined,
      trendYoY: r.trendYoY ?? undefined,
      ...(r.competition ? { adCompetition: r.competition } : {}),
    }

    const match = index.get(key)
    if (match) {
      // Base générée ou import précédent : on complète les métriques sans toucher au travail éditorial
      await payload.update({
        collection: 'keywords',
        id: match.id,
        overrideAccess: true,
        data: {
          ...metrics,
          ...(match.relevance ? {} : { relevance: cls.relevance, relevanceReason: cls.reason }),
          ...(cityId || match.city ? {} : { dataLocation: opts.dataLocation }),
        } as never,
      })
      stats.updated++
      continue
    }

    await payload.create({
      collection: 'keywords',
      overrideAccess: true,
      data: {
        keyword: r.keyword,
        language: lang,
        country: 'MA',
        dataLocation: cityId ? undefined : opts.dataLocation,
        ...classifyRow(context, r.keyword, lang, r.volume),
        ...metrics,
      } as never,
    })
    stats.created++
  }
  return stats
}

/**
 * Reclasse les mots-clés importés (règles mises à jour) sans toucher aux lignes modifiées à la main
 * (champ « notes » renseigné ou source « manual »). Retourne le nombre de lignes mises à jour.
 */
export async function reclassifyKeywords(payload: Payload, ctx?: MappingContext) {
  const context = ctx ?? (await loadMappingContext(payload))
  const res = await payload.find({
    collection: 'keywords',
    depth: 0,
    limit: 100000,
    pagination: false,
    overrideAccess: true,
    where: { and: [{ source: { not_in: ['manual', 'generator'] } }, { notes: { exists: false } }] },
    select: { keyword: true, language: true, volume: true },
  })
  let n = 0
  for (const d of res.docs as unknown as {
    id: number
    keyword: string
    language: Loc
    volume?: number
  }[]) {
    await payload.update({
      collection: 'keywords',
      id: d.id,
      overrideAccess: true,
      data: classifyRow(context, d.keyword, d.language, d.volume) as never,
    })
    n++
  }
  return n
}

/**
 * Base de référence : supprime les lignes Keyword Planner absentes du fichier consolidé
 * (ex. anciennes lignes dont la langue avait été devinée). Les mots-clés générés ou saisis à la main ne sont pas touchés.
 */
export async function pruneToReference(payload: Payload, rows: ParsedKeyword[], fallback: Loc) {
  const keep = new Set(
    rows.map(
      (r) =>
        `${(r.language as Loc | null) ?? guessLanguage(r.keyword, fallback)}|${r.keyword.toLowerCase()}`,
    ),
  )
  const res = await payload.find({
    collection: 'keywords',
    depth: 0,
    limit: 100000,
    pagination: false,
    overrideAccess: true,
    where: { source: { equals: 'keyword-planner' } },
    select: { keyword: true, language: true },
  })
  let removed = 0
  for (const d of res.docs as unknown as { id: number; keyword: string; language: string }[])
    if (!keep.has(`${d.language}|${d.keyword.toLowerCase()}`)) {
      await payload.delete({ collection: 'keywords', id: d.id, overrideAccess: true })
      removed++
    }
  return removed
}
