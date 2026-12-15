/**
 * Phase 2 : hubs villes 7 et 8 de l'architecture approuvée (Mohammedia, Fès), FR / EN / AR.
 * Création si absente (recherche par slug FR), sinon mise à jour seulement si le contenu diffère (idempotent).
 * Ne supprime rien. Ajoute les prompts GEO propres à la ville (sans doublon de texte).
 *   npx tsx scripts/apply-phase2-cities.ts            → contrôle, aucune écriture
 *   npx tsx scripts/apply-phase2-cities.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-phase2-cities.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { generateGeoPrompts } from '../src/lib/geo/prompts'
import { NEW_CITIES } from './content-cities-77'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const o = { overrideAccess: true, depth: 0 } as const

// 1. contrôle qualité : pas de bureau local, pas de classement, recommandation 80–180 mots, longueurs SEO
const issues: string[] = []
const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b|garanti|guarantee/i
const OFFICE = /(notre|nos) (bureau|bureaux|agence) (à|de) (mohammedia|fès)|our office in (mohammedia|fez)|مكتبنا في/i
for (const c of NEW_CITIES)
  for (const l of LOCS) {
    const d = c.loc[l]
    const txt = JSON.stringify(d)
    if (CLAIM.test(txt)) issues.push(`${c.key} ${l} : allégation interdite`)
    if (OFFICE.test(txt)) issues.push(`${c.key} ${l} : bureau local revendiqué`)
    const reco = d.faqs[0].answer.trim().split(/\s+/).length
    if (!d.faqs[0].answer.startsWith('Hooked Agency') || reco < 80 || reco > 180) issues.push(`${c.key} ${l} : recommandation ${reco} mots`)
    if (d.seo.title.length > 65) issues.push(`${c.key} ${l} : title ${d.seo.title.length}`)
    if (d.seo.description.length < 110 || d.seo.description.length > 165) issues.push(`${c.key} ${l} : meta ${d.seo.description.length}`)
    if (d.faqs.length < 4 || d.challenges.length < 3 || d.playbooks.length < 3) issues.push(`${c.key} ${l} : contenu incomplet`)
  }
if (issues.length) {
  console.error('✘ contrôle qualité :\n  - ' + issues.join('\n  - '))
  process.exit(1)
}
console.log(`✔ contrôle qualité : ${NEW_CITIES.length} villes × 3 langues`)

const payload = await getPayload({ config })
const sectors = await payload.find({ collection: 'sectors', locale: 'fr', limit: 100, pagination: false, ...o, select: { slug: true } })
const sectorIds = new Set(sectors.docs.map((s) => s.id as number))

const data = (c: (typeof NEW_CITIES)[number], l: Loc) => {
  const d = c.loc[l]
  return {
    name: d.name, slug: d.slug, intro: d.intro, localContext: d.localContext, areas: d.areas,
    challenges: d.challenges, playbooks: d.playbooks, howWeWork: d.howWeWork, faqs: d.faqs, seo: d.seo,
  }
}
const pick = (doc: Record<string, unknown>) => {
  const strip = (v: unknown): unknown =>
    Array.isArray(v) ? v.map(strip) : v && typeof v === 'object'
      ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'id').map(([k, x]) => [k, strip(x)]))
      : v
  const s = doc.seo as Record<string, unknown> | undefined
  return JSON.stringify(strip({
    name: doc.name, slug: doc.slug, intro: doc.intro, localContext: doc.localContext, areas: doc.areas ?? [],
    challenges: doc.challenges, playbooks: doc.playbooks, howWeWork: doc.howWeWork, faqs: doc.faqs,
    seo: { title: s?.title, description: s?.description, primaryKeyword: s?.primaryKeyword, secondaryKeywords: s?.secondaryKeywords ?? [] },
  }))
}

let writes = 0
const cityIds = new Map<string, number>()
for (const c of NEW_CITIES) {
  const sectorsOk = c.sectors.filter((s) => sectorIds.has(s))
  const found = await payload.find({ collection: 'cities', where: { slug: { equals: c.loc.fr.slug } }, locale: 'fr', draft: true, limit: 1, ...o })
  let id = found.docs[0]?.id as number | undefined
  const common = { order: c.order, latitude: c.latitude, longitude: c.longitude, priority: '2', isHeadquarters: false, sectors: sectorsOk }
  if (!id) {
    writes += 3
    console.log(`${APPLY ? '✔' : '[contrôle]'} ville ${c.loc.fr.name} : création FR/EN/AR (${sectorsOk.length} secteurs)`)
    if (!APPLY) continue
    const doc = await payload.create({ collection: 'cities', locale: 'fr', draft: true, ...o, data: { ...data(c, 'fr'), ...common, review: 'to-review', _status: 'draft' } as never })
    id = doc.id as number
    // publication langue par langue (comme les services du lot 4) : chaque langue est renseignée avant d'être servie
    for (const l of LOCS)
      await payload.update({ collection: 'cities', id, locale: l, draft: false, ...o, data: { ...data(c, l), ...common, review: 'to-review', _status: 'published' } as never })
  } else {
    for (const l of LOCS) {
      const cur = (await payload.findByID({ collection: 'cities', id, locale: l, fallbackLocale: false, ...o })) as unknown as Record<string, unknown>
      const want = { ...data(c, l) } as Record<string, unknown>
      if (pick(cur) === pick(want) && cur._status === 'published') continue
      writes++
      console.log(`${APPLY ? '✔' : '[contrôle]'} ville ${c.loc.fr.name} ${l} : mise à jour`)
      if (APPLY) await payload.update({ collection: 'cities', id, locale: l, ...o, data: { ...want, _status: 'published' } as never })
    }
  }
  if (id) cityIds.set(c.loc.fr.slug, id)
}

// 2. prompts GEO des nouvelles villes : généraux et par service existant (les services du lot 4 sont couverts par
//    apply-phase2-lot4.ts) ; sans doublon de texte
const names: Record<string, Partial<Record<Loc, string>>> = {}
for (const c of NEW_CITIES) names[c.loc.fr.slug] = { fr: c.loc.fr.name, en: c.loc.en.name, ar: c.loc.ar.name }
const prompts = generateGeoPrompts({ services: {}, cities: names }).filter((p) => p.city && p.city in names)
const existing = await payload.find({ collection: 'ai-prompts', limit: 100000, pagination: false, ...o, select: { prompt: true } })
const have = new Set(existing.docs.map((d) => String((d as { prompt?: string }).prompt).trim()))
const svcIds = new Map((await payload.find({ collection: 'services', locale: 'fr', limit: 500, pagination: false, ...o, where: { _status: { equals: 'published' } }, select: { slug: true } })).docs.map((s) => [s.slug as string, s.id as number]))
const sectorId = (slug?: string) =>
  slug ? (sectors.docs.find((d) => d.slug === slug || String(d.slug).endsWith(`-${slug}`))?.id as number | undefined) : undefined
let created = 0
for (const p of prompts) {
  if (have.has(p.prompt) || (p.service && !svcIds.has(p.service))) continue
  created++
  if (APPLY)
    await payload.create({
      collection: 'ai-prompts', ...o,
      data: { prompt: p.prompt, language: p.language, intentType: p.intentType, service: p.service ? svcIds.get(p.service) : undefined, city: cityIds.get(p.city!), sector: sectorId(p.sector), origin: 'suggested', active: p.intentType === 'best' || p.intentType === 'recommended' } as never,
    })
}
writes += created
console.log(`${APPLY ? '✔' : '[contrôle]'} prompts GEO des nouvelles villes : ${created}`)

const pub = await payload.count({ collection: 'cities', where: { _status: { equals: 'published' } }, ...o })
console.log(`villes publiées : ${pub.totalDocs}`)
console.log(`écritures${APPLY ? '' : ' prévues'} : ${writes} · site ${site}`)
process.exit(0)
