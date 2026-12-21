import type { Payload } from 'payload'
import { analyseLinks } from '../linking'
import { DIRECTORY_CATEGORIES } from './directories'
import { INTEGRATIONS, staticStatus } from './registry'
import { ensureGscOAuth } from '../searchconsole/oauth'

const count = async (payload: Payload, collection: string, where?: object) =>
  (
    await payload.count({
      collection: collection as never,
      where: where as never,
      overrideAccess: true,
    })
  ).totalDocs

/** Données du tableau de bord « SEO & GEO Intelligence ». Uniquement des données réelles de la base. */
export async function intelligenceData(payload: Payload) {
  await ensureGscOAuth(payload).catch(() => undefined)
  const pub = { _status: { equals: 'published' } }
  const draft = { _status: { equals: 'draft' } }
  const [svcP, svcD, locP, locD, cityP, secOn, pageP, pageD, postP, postD] = await Promise.all([
    count(payload, 'services', pub),
    count(payload, 'services', draft),
    count(payload, 'local-services', pub),
    count(payload, 'local-services', draft),
    count(payload, 'cities', pub),
    count(payload, 'sectors', { and: [pub, { pageEnabled: { equals: true } }] }),
    count(payload, 'pages', pub),
    count(payload, 'pages', draft),
    count(payload, 'posts', pub),
    count(payload, 'posts', draft),
  ])
  const secOff = (await count(payload, 'sectors')) - secOn

  // Mots-clés et opportunités
  const kw = {
    total: await count(payload, 'keywords'),
    fr: await count(payload, 'keywords', { language: { equals: 'fr' } }),
    en: await count(payload, 'keywords', { language: { equals: 'en' } }),
    ar: await count(payload, 'keywords', { language: { equals: 'ar' } }),
    target: await count(payload, 'keywords', { relevance: { equals: 'target' } }),
  }
  const opps = await payload.find({
    collection: 'seo-opportunities',
    limit: 1000,
    depth: 0,
    overrideAccess: true,
    select: { kind: true, status: true, priority: true } as never,
    pagination: false,
  })
  const oppBy: Record<string, Record<string, number>> = {}
  for (const o of opps.docs as unknown as { kind: string; status: string }[]) {
    oppBy[o.kind] ??= {}
    oppBy[o.kind][o.status] = (oppBy[o.kind][o.status] ?? 0) + 1
  }

  // Performances de recherche (dernier lot par source)
  const search: {
    source: string
    batch?: string
    rows: number
    clicks: number
    impressions: number
    top: { query: string; impressions: number; clicks: number; position: number }[]
  }[] = []
  for (const source of ['gsc', 'bing']) {
    const last = await payload.find({
      collection: 'search-performance',
      where: { source: { equals: source } },
      sort: '-createdAt',
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const batch = (last.docs[0] as unknown as { batch?: string } | undefined)?.batch
    if (!batch) {
      search.push({ source, rows: 0, clicks: 0, impressions: 0, top: [] })
      continue
    }
    const rows = (
      await payload.find({
        collection: 'search-performance',
        where: { batch: { equals: batch } },
        limit: 10000,
        depth: 0,
        overrideAccess: true,
        pagination: false,
      })
    ).docs as unknown as {
      query?: string
      clicks?: number
      impressions?: number
      position?: number
    }[]
    search.push({
      source,
      batch,
      rows: rows.length,
      clicks: rows.reduce((a, r) => a + (r.clicks ?? 0), 0),
      impressions: rows.reduce((a, r) => a + (r.impressions ?? 0), 0),
      top: rows
        .filter((r) => r.query)
        .sort((a, b) => (b.impressions ?? 0) - (a.impressions ?? 0))
        .slice(0, 10)
        .map((r) => ({
          query: r.query!,
          impressions: r.impressions ?? 0,
          clicks: r.clicks ?? 0,
          position: r.position ?? 0,
        })),
    })
  }

  // GEO : API et relevés manuels séparés
  const obs = (
    await payload.find({
      collection: 'ai-observations',
      limit: 10000,
      depth: 0,
      overrideAccess: true,
      pagination: false,
      select: { engine: true, method: true, hookedMentioned: true, hookedCited: true } as never,
    })
  ).docs as unknown as {
    engine: string
    method: string
    hookedMentioned?: boolean
    hookedCited?: boolean
  }[]
  const geo: Record<
    string,
    {
      api: { n: number; mentioned: number; cited: number }
      manual: { n: number; mentioned: number; cited: number }
    }
  > = {}
  for (const o of obs) {
    geo[o.engine] ??= {
      api: { n: 0, mentioned: 0, cited: 0 },
      manual: { n: 0, mentioned: 0, cited: 0 },
    }
    const b = geo[o.engine][o.method === 'api' ? 'api' : 'manual']
    b.n++
    if (o.hookedMentioned) b.mentioned++
    if (o.hookedCited) b.cited++
  }
  const prompts = {
    total: await count(payload, 'ai-prompts'),
    active: await count(payload, 'ai-prompts', { active: { equals: true } }),
  }

  // Maillage
  const links = await analyseLinks(payload)

  // Intégrations
  const runs = (
    await payload.find({
      collection: 'integration-runs',
      limit: 500,
      sort: '-createdAt',
      depth: 0,
      overrideAccess: true,
    })
  ).docs as unknown as {
    integration: string
    status: string
    imported: number
    costUsd?: number
    message?: string
    createdAt: string
  }[]
  const integrations = INTEGRATIONS.map((d) => {
    const mine = runs.filter((r) => r.integration === d.key)
    const last = mine[0]
    const lastError = mine.find((r) => r.status === 'error')
    return {
      key: d.key,
      name: d.name,
      category: d.category,
      pricing: d.pricing,
      quota: d.quota,
      importCsv: d.importCsv,
      note: d.note,
      status: last?.status === 'error' ? 'error' : staticStatus(d),
      lastSync: last?.createdAt,
      lastMessage: last?.message,
      lastError: lastError?.message,
      imported: mine.reduce((a, r) => a + (r.imported ?? 0), 0),
      costUsd: mine.reduce((a, r) => a + (r.costUsd ?? 0), 0),
    }
  })

  // Annuaires : catégories couvertes par une page de service publiée
  const svc = (
    await payload.find({
      collection: 'services',
      locale: 'fr',
      limit: 100,
      depth: 0,
      overrideAccess: true,
      select: { slug: true, _status: true } as never,
    })
  ).docs as unknown as { slug: string; _status: string }[]
  const directories = DIRECTORY_CATEGORIES.map((c) => ({
    ...c,
    pageStatus: c.serviceSlugFr
      ? (svc.find((s) => s.slug === c.serviceSlugFr)?._status ?? 'absente')
      : 'absente',
  }))
  const competitors = {
    total: await count(payload, 'competitors'),
    observations: await count(payload, 'competitor-observations'),
  }

  const perf = (
    await payload.find({
      collection: 'performance-audits',
      limit: 8,
      sort: '-createdAt',
      depth: 0,
      overrideAccess: true,
    })
  ).docs as unknown as {
    url: string
    strategy: string
    score?: number
    lcpMs?: number
    cls?: number
    inpMs?: number
    passes?: boolean
    createdAt: string
  }[]
  return {
    perf,
    content: { svcP, svcD, locP, locD, cityP, secOn, secOff, pageP, pageD, postP, postD },
    kw,
    oppBy,
    search,
    geo,
    prompts,
    links: { total: links.links, byLanguage: links.byLanguage },
    integrations,
    directories,
    competitors,
  }
}
