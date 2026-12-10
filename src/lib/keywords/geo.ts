import type { Payload } from 'payload'

/** Part de visibilité IA calculée uniquement à partir des observations enregistrées. */
export async function geoStats(payload: Payload) {
  const obs = await payload.find({
    collection: 'ai-observations',
    depth: 0,
    limit: 20000,
    pagination: false,
    overrideAccess: true,
    select: {
      engine: true,
      method: true,
      hookedMentioned: true,
      hookedCited: true,
      competitors: true,
      sources: true,
    },
  })
  const docs = obs.docs as unknown as {
    engine: string
    method: string
    hookedMentioned?: boolean
    hookedCited?: boolean
    competitors?: string[]
    sources?: string[]
  }[]
  const total = docs.length
  const mentions = docs.filter((d) => d.hookedMentioned).length
  const citations = docs.filter((d) => d.hookedCited).length
  const count = (arr: string[]) => {
    const m = new Map<string, number>()
    for (const v of arr) m.set(v, (m.get(v) ?? 0) + 1)
    return [...m]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([name, n]) => ({ name, n }))
  }
  const competitors = count(docs.flatMap((d) => d.competitors ?? []))
  const domains = count(
    docs.flatMap((d) =>
      (d.sources ?? []).map((u) => {
        try {
          return new URL(u).hostname.replace(/^www\./, '')
        } catch {
          return u
        }
      }),
    ),
  )
  // Part de voix : mentions de Hooked / (mentions de Hooked + mentions de concurrents)
  const competitorMentions = docs.reduce((n, d) => n + (d.competitors?.length ?? 0), 0)
  const byEngine: Record<string, { total: number; mentions: number }> = {}
  for (const d of docs) {
    byEngine[d.engine] ??= { total: 0, mentions: 0 }
    byEngine[d.engine].total++
    if (d.hookedMentioned) byEngine[d.engine].mentions++
  }
  return {
    total,
    api: docs.filter((d) => d.method === 'api').length,
    manual: docs.filter((d) => d.method !== 'api').length,
    mentionRate: total ? mentions / total : null,
    citationRate: total ? citations / total : null,
    shareOfVoice: mentions + competitorMentions ? mentions / (mentions + competitorMentions) : null,
    byEngine,
    competitors,
    sourceDomains: domains,
  }
}
