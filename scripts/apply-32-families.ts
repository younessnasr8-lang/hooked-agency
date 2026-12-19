/**
 * Programme « 32 familles » : crée et publie les pages service × ville manquantes, par lots de familles, dans Hooked OS
 * (collection local-services). Contenus : content-local-pages/gen (composés) et content-local-pages/p3.ts (à la main).
 *
 * Règles :
 * - une page déjà publiée n'est jamais modifiée ;
 * - la combinaison doit porter la décision écrite de la direction dans le registre de couverture (« en préparation »,
 *   manuelle, verrouillée : scripts/coverage-direction-32.ts) ;
 * - contrôle qualité bloquant (gen/check.ts) : longueurs SEO, FAQ, aucune allégation, aucun bureau revendiqué hors
 *   Casablanca, title / H1 / meta uniques, paragraphe propre à la ville et au service, similarité plafonnée ;
 * - slug libre dans toutes les collections publiques. « Contrôle qualité validé » n'est coché qu'après ces contrôles.
 *
 *   npx tsx scripts/apply-32-families.ts --families=2,3,4            → simulation
 *   npx tsx scripts/apply-32-families.ts --families=2,3,4 --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme … --apply                             → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { P3 } from './content-local-pages/p3'
import { allDefs, check, hasOwnAngle, MAX_SIMILARITY, similarities } from './content-local-pages/gen/check'
import type { Loc } from './content-local-pages/types'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const arg = process.argv.find((a) => a.startsWith('--families='))?.split('=')[1]
const families = arg ? arg.split(',').map(Number) : null
const LOCS: Loc[] = ['fr', 'en', 'ar']
const o = { overrideAccess: true, depth: 0, fallbackLocale: false as never } as const

// 1. contrôle qualité sur l'ensemble du programme (l'unicité se juge entre toutes les pages, pas dans un seul lot)
const manual = new Set(P3.map((d) => `${d.service}|${d.city}`))
const all = allDefs()
const ready = all.filter((d) => hasOwnAngle(d) || manual.has(`${d.service}|${d.city}`))
const issues = check(ready)
const worst = similarities(ready)[0]
if (worst.v > MAX_SIMILARITY) issues.push(`similarité ${worst.v.toFixed(2)} : ${worst.a} ~ ${worst.b} (${worst.l})`)
if (issues.length) {
  console.log('✘ contrôle qualité :\n  - ' + issues.slice(0, 40).join('\n  - '))
  process.exit(1)
}
console.log(`✔ contrôle qualité : ${ready.length} pages × 3 langues · similarité maximale ${worst.v.toFixed(2)} (plafond ${MAX_SIMILARITY})`)

const payload = await getPayload({ config })
const ids = async (collection: 'services' | 'cities') =>
  new Map(((await payload.find({ collection, locale: 'fr', limit: 300, ...o })).docs as unknown as { id: number; slug: string; _status?: string }[]).map((x) => [x.slug, x]))
const services = await ids('services')
const cities = await ids('cities')

// 2. index des adresses publiques existantes, par langue
const taken = new Map<string, string>()
const PUBLIC = ['services', 'cities', 'sectors', 'local-services', 'pages', 'posts', 'case-studies'] as const
for (const c of PUBLIC)
  for (const l of LOCS) {
    const r = await payload.find({ collection: c, locale: l, draft: true, limit: 0, pagination: false, select: { slug: true } as never, ...o })
    for (const x of r.docs as unknown as { id: number; slug?: string }[]) if (x.slug) taken.set(`${l}/${x.slug}`, `${c}#${x.id}`)
  }
const pages = new Map(
  ((await payload.find({ collection: 'local-services', draft: true, limit: 0, pagination: false, select: { service: true, city: true, _status: true } as never, ...o })).docs as unknown as { id: number; service: number; city: number; _status?: string }[]).map((p) => [`${p.service}:${p.city}`, p]),
)
const decisions = new Map(
  ((await payload.find({ collection: 'coverage-decisions', limit: 0, pagination: false, ...o })).docs as unknown as { service: number; city?: number; decision?: string; ownership?: string; locked?: boolean }[]).map((d) => [`${d.service}:${d.city}`, d]),
)

let kept = 0, created = 0, refused = 0
const now = new Date().toISOString()
for (const d of all) {
  if (families && !families.includes(d.family)) continue
  const svc = services.get(d.service)
  const city = cities.get(d.city)
  if (!svc || svc._status !== 'published' || !city) {
    refused++
    console.log(`✘ ${d.service} × ${d.city} : ${!city ? 'ville' : 'service national'} absent ou non publié`)
    continue
  }
  const page = pages.get(`${svc.id}:${city.id}`)
  if (page?._status === 'published') {
    kept++
    continue
  }
  const why: string[] = []
  if (!ready.includes(d)) why.push('aucun contenu propre rédigé')
  const dec = decisions.get(`${svc.id}:${city.id}`)
  if (dec?.decision !== 'in-progress' || dec.ownership !== 'manual' || !dec.locked) why.push('décision de la direction non consignée')
  for (const l of LOCS) {
    const owner = taken.get(`${l}/${d.loc[l].slug}`)
    if (owner && owner !== `local-services#${page?.id}`) why.push(`/${l}/${d.loc[l].slug} déjà pris (${owner})`)
  }
  if (why.length) {
    refused++
    console.log(`✘ ${d.service} × ${d.city} : ${why.join(' ; ')}`)
    continue
  }
  created++
  console.log(`${APPLY ? '✔' : '[simulation]'} famille ${d.family} /fr/${d.loc.fr.slug}`)
  if (!APPLY) continue
  const data = (l: Loc) => ({
    ...d.loc[l],
    seo: { title: d.loc[l].seo.title, description: d.loc[l].seo.description, primaryKeyword: d.kw[l], secondaryKeywords: d.secondary?.[l] ?? [], intent: 'local-commercial' },
    review: 'approved',
    qualityChecked: true,
  })
  let id = page?.id
  if (!id) {
    const doc = await payload.create({
      collection: 'local-services', locale: 'fr', draft: true, ...o,
      data: { ...data('fr'), internalName: `${d.service} × ${d.city.replace('agence-marketing-', '')}`, service: svc.id, city: city.id, qualityChecked: false, _status: 'draft' } as never,
    })
    id = doc.id as number
  }
  // EN et AR d'abord en brouillon, FR en dernier : la page devient publique quand ses trois langues sont complètes
  for (const l of ['en', 'ar'] as const) await payload.update({ collection: 'local-services', id, locale: l, draft: true, ...o, data: { ...data(l), _status: 'draft' } as never })
  for (const l of ['en', 'ar', 'fr'] as const) await payload.update({ collection: 'local-services', id, locale: l, draft: false, ...o, data: { ...data(l), contentReviewedAt: now, _status: 'published' } as never })
}
const pub = await payload.count({ collection: 'local-services', where: { _status: { equals: 'published' } }, ...o })
console.log(`pages déjà publiées conservées ${kept} · ${APPLY ? 'publiées' : 'à publier'} ${created} · refusées ${refused} · total publié ${pub.totalDocs} · site ${site}`)
process.exit(refused ? 2 : 0)
