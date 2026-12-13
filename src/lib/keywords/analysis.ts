import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

type K = {
  id: number
  keyword: string
  language: string
  service?: number | null
  city?: number | null
  cluster?: string | null
  intent?: string | null
  volume?: number | null
  position?: number | null
  targetUrl?: string | null
  mapping?: string | null
  dataStatus?: string | null
  priority?: string | null
  competitorUrls?: string[] | null
  relevance?: string | null
  volumeRange?: string | null
  cpc?: number | null
}

/**
 * Tous les mots-clés (champs utiles à l'analyse), lus directement en SQL. Passer par payload.find chargeait
 * 23 000 documents complets : le tas de Node saturait et le serveur redémarrait (et la limite de 20 000 tronquait
 * silencieusement le registre).
 */
export async function loadKeywords(payload: Payload, filter?: { language?: string; cluster?: string }): Promise<K[]> {
  const cond = [sql`true`]
  if (filter?.language) cond.push(sql`k.language = ${filter.language}`)
  if (filter?.cluster) cond.push(sql`k.cluster = ${filter.cluster}`)
  const res = await payload.db.drizzle.execute(sql`
    select k.id, k.keyword, k.language::text as language, k.service_id as service, k.city_id as city, k.cluster,
      k.intent::text as intent, k.volume::float8 as volume, k.position::float8 as position, k.target_url as "targetUrl",
      k.mapping::text as mapping, k.data_status::text as "dataStatus", k.priority::text as priority,
      k.relevance::text as relevance, k.volume_range as "volumeRange", k.cpc::float8 as cpc,
      (select array_agg(t.text order by t."order") from keywords_texts t where t.parent_id = k.id and t.path = 'competitorUrls') as "competitorUrls"
    from keywords k where ${sql.join(cond, sql` and `)} order by k.id`)
  return ((res as unknown as { rows?: K[] }).rows ?? (res as unknown as K[])) as K[]
}

/** Opportunités, pages manquantes et cannibalisation, calculées uniquement sur les données présentes. */
export async function analyseKeywords(payload: Payload) {
  const kws = await loadKeywords(payload)
  const [services, cities] = await Promise.all([
    payload.find({
      collection: 'services',
      depth: 0,
      limit: 500,
      overrideAccess: true,
      draft: true,
      select: { title: true },
    }),
    payload.find({
      collection: 'cities',
      depth: 0,
      limit: 200,
      overrideAccess: true,
      select: { name: true },
    }),
  ])
  const sName = new Map(
    services.docs.map((d) => [d.id, (d as { title?: string }).title ?? `#${d.id}`]),
  )
  const cName = new Map(cities.docs.map((d) => [d.id, (d as { name?: string }).name ?? `#${d.id}`]))

  const byLang: Record<string, number> = {}
  for (const k of kws) byLang[k.language] = (byLang[k.language] ?? 0) + 1

  // Pages locales manquantes : mots-clés service × ville sans page dédiée publiée
  const missing = new Map<
    string,
    {
      serviceId: number
      cityId: number
      service: string
      city: string
      keywords: number
      volume: number
      measured: number
    }
  >()
  for (const k of kws) {
    if (k.mapping !== 'missing-page' || !k.service || !k.city || k.relevance === 'off-target')
      continue
    const key = `${k.service}:${k.city}`
    const m = missing.get(key) ?? {
      serviceId: k.service,
      cityId: k.city,
      service: sName.get(k.service) ?? '',
      city: cName.get(k.city) ?? '',
      keywords: 0,
      volume: 0,
      measured: 0,
    }
    m.keywords++
    if (typeof k.volume === 'number') {
      m.volume += k.volume
      m.measured++
    }
    missing.set(key, m)
  }

  // Cannibalisation : une même intention (cluster + langue) répartie sur plusieurs URL
  const clusters = new Map<string, Set<string>>()
  for (const k of kws) {
    if (!k.cluster || !k.targetUrl) continue
    const key = `${k.language}|${k.cluster}`
    if (!clusters.has(key)) clusters.set(key, new Set())
    clusters.get(key)!.add(k.targetUrl)
  }
  const cannibalisation = [...clusters]
    .filter(([, urls]) => urls.size > 1)
    .map(([key, urls]) => ({
      language: key.split('|')[0],
      cluster: key.split('|')[1],
      urls: [...urls],
    }))

  // Opportunités : demande de service (pertinence « cible »), volume réel, page absente du top 10 (ou position inconnue).
  // À tranche égale, l'enchère la plus haute signale la valeur commerciale la plus forte.
  const opportunities = kws
    .filter(
      (k) =>
        k.relevance !== 'off-target' &&
        k.relevance !== 'secondary' &&
        typeof k.volume === 'number' &&
        k.volume > 0 &&
        (k.position == null || k.position > 10),
    )
    .sort((a, b) => (b.volume ?? 0) - (a.volume ?? 0) || (b.cpc ?? 0) - (a.cpc ?? 0))
    .slice(0, 40)
    .map((k) => ({
      id: k.id,
      keyword: k.keyword,
      language: k.language,
      volume: k.volume,
      volumeRange: k.volumeRange,
      cpc: k.cpc,
      position: k.position,
      targetUrl: k.targetUrl,
      mapping: k.mapping,
    }))

  // Demande par service et par ville : « indice » = somme des volumes (ou des tranches) — un ordre de grandeur, pas un trafic.
  const demand = (keyOf: (k: K) => string | null) => {
    const m = new Map<
      string,
      { key: string; keywords: number; target: number; index: number; top: string; topVol: number }
    >()
    for (const k of kws) {
      if (k.relevance === 'off-target') continue
      const key = keyOf(k)
      if (!key) continue
      const d = m.get(key) ?? { key, keywords: 0, target: 0, index: 0, top: '', topVol: -1 }
      d.keywords++
      if (k.relevance === 'target') d.target++
      if (typeof k.volume === 'number') {
        d.index += k.volume
        if (k.volume > d.topVol) Object.assign(d, { top: k.keyword, topVol: k.volume })
      }
      m.set(key, d)
    }
    return [...m.values()].filter((d) => d.index > 0).sort((a, b) => b.index - a.index)
  }
  const demandByService = demand((k) =>
    k.service ? (sName.get(k.service) ?? null) : 'Marketing digital (général)',
  )
  const demandByCity = demand((k) => (k.city ? (cName.get(k.city) ?? null) : null))
  const relevance: Record<string, number> = { target: 0, secondary: 0, 'off-target': 0, unset: 0 }
  for (const k of kws) relevance[k.relevance ?? 'unset']++

  // Concurrents : domaines les plus présents sur nos mots-clés (saisis ou importés)
  const dom = new Map<string, number>()
  for (const k of kws)
    for (const u of k.competitorUrls ?? []) {
      let h = u
      try {
        h = new URL(u).hostname.replace(/^www\./, '')
      } catch {}
      dom.set(h, (dom.get(h) ?? 0) + 1)
    }
  const competitors = [...dom]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([domain, keywords]) => ({ domain, keywords }))

  return {
    total: kws.length,
    competitors,
    measured: kws.filter((k) => k.dataStatus === 'measured' || k.dataStatus === 'range').length,
    ranged: kws.filter((k) => k.dataStatus === 'range').length,
    toAnalyze: kws.filter((k) => k.dataStatus === 'to-analyze' || !k.dataStatus).length,
    relevance,
    demandByService,
    demandByCity,
    unmapped: kws.filter((k) => k.mapping === 'unmapped' || !k.mapping).length,
    byLang,
    missingPages: [...missing.values()].sort(
      (a, b) => b.volume - a.volume || b.keywords - a.keywords,
    ),
    cannibalisation,
    opportunities,
  }
}

/** Brief SEO d'un cluster (Markdown). Ne contient que les données présentes dans la base. */
export async function buildBrief(
  payload: Payload,
  language: string,
  cluster: string,
): Promise<string> {
  const kws = (
    await loadKeywords(payload, { language, cluster })
  ).sort((a, b) => (b.volume ?? -1) - (a.volume ?? -1))
  if (!kws.length)
    return `# Brief SEO\n\nAucun mot-clé pour le cluster « ${cluster} » (${language}).\n`
  const primary = kws[0]
  const fmtV = (v?: number | null, range?: string | null) =>
    range ? `${range} rech./mois` : typeof v === 'number' ? `${v}/mois` : 'à analyser'
  const questions = kws.filter((k) =>
    /\?|^(comment|quel|quelle|combien|pourquoi|how|what|which|why|ما|كيف|كم|لماذا)/i.test(
      k.keyword,
    ),
  )
  const urls = [...new Set(kws.map((k) => k.targetUrl).filter(Boolean))]
  return [
    `# Brief SEO — ${cluster} (${language.toUpperCase()})`,
    '',
    `**URL cible :** ${urls[0] ?? 'à définir'}${urls.length > 1 ? `  \n⚠️ Cannibalisation possible : ${urls.join(', ')}` : ''}`,
    `**Mot-clé principal :** ${primary.keyword} (${fmtV(primary.volume, primary.volumeRange)})`,
    `**Intention :** ${primary.intent ?? 'à qualifier'}`,
    '',
    '## Mots-clés secondaires',
    ...kws.slice(1, 15).map((k) => `- ${k.keyword} (${fmtV(k.volume, k.volumeRange)})`),
    '',
    '## Questions à traiter (FAQ)',
    ...(questions.length
      ? questions.map((q) => `- ${q.keyword}`)
      : ['- À compléter (aucune question dans le cluster)']),
    '',
    '## Structure recommandée (voir PAGE-STRUCTURE.md)',
    `- H1 : intégrer « ${primary.keyword} » naturellement`,
    '- Bloc « En bref » : qui, quoi, où, pour qui, quelle valeur (2 à 4 phrases citables)',
    '- H2 : prestations (sous-services en H3), expertise locale, méthode, tarifs, cas, FAQ',
    '- Liens internes : service national, page ville, services de la même ville, même service dans les autres villes',
    '',
    `_Généré le ${new Date().toISOString().slice(0, 10)} — volumes issus des imports uniquement._`,
    '',
  ].join('\n')
}
