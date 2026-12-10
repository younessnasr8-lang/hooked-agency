/**
 * Alimente « Prompts IA » avec la bibliothèque GEO (suggestions, fréquence inconnue). Ne supprime rien,
 * ne duplique rien (comparaison sur le texte). Suivi actif par défaut : intentions best / recommended.
 * npx tsx scripts/generate-geo-prompts.ts [--dry]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { generateGeoPrompts } from '../src/lib/geo/prompts'

async function main() {
  const all = generateGeoPrompts()
  const by = (k: 'language' | 'intentType') =>
    all.reduce<Record<string, number>>((m, p) => ((m[p[k]] = (m[p[k]] ?? 0) + 1), m), {})
  console.log('générés', all.length, by('language'), by('intentType'))
  if (process.argv.includes('--dry')) {
    console.log(
      all
        .filter((_, i) => i % 97 === 0)
        .map((p) => `${p.language} ${p.intentType}: ${p.prompt}`)
        .join('\n'),
    )
    process.exit(0)
  }
  const payload = await getPayload({ config })
  const [svcs, cities, sectors, existing] = await Promise.all([
    payload.find({
      collection: 'services',
      locale: 'fr',
      limit: 200,
      depth: 0,
      draft: true,
      overrideAccess: true,
      pagination: false,
      select: { slug: true },
    }),
    payload.find({
      collection: 'cities',
      locale: 'fr',
      limit: 50,
      depth: 0,
      overrideAccess: true,
      pagination: false,
      select: { slug: true },
    }),
    payload.find({
      collection: 'sectors',
      locale: 'fr',
      limit: 50,
      depth: 0,
      overrideAccess: true,
      pagination: false,
      select: { slug: true },
    }),
    payload.find({
      collection: 'ai-prompts',
      limit: 100000,
      depth: 0,
      overrideAccess: true,
      pagination: false,
      select: { prompt: true },
    }),
  ])
  const id = (docs: { id: number | string; slug?: unknown }[], slug?: string) =>
    slug ? (docs.find((d) => d.slug === slug)?.id as number | undefined) : undefined
  const have = new Set(existing.docs.map((d) => String((d as { prompt?: string }).prompt).trim()))
  let created = 0
  for (const p of all) {
    if (have.has(p.prompt)) continue
    await payload.create({
      collection: 'ai-prompts',
      overrideAccess: true,
      data: {
        prompt: p.prompt,
        language: p.language,
        intentType: p.intentType,
        service: id(svcs.docs, p.service),
        city: id(cities.docs, p.city),
        sector: id(sectors.docs, p.sector),
        origin: 'suggested',
        active: p.intentType === 'best' || p.intentType === 'recommended',
      } as never,
    })
    created++
  }
  const total = await payload.count({ collection: 'ai-prompts', overrideAccess: true })
  console.log(`créés ${created}, total prompts IA ${total.totalDocs}`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
