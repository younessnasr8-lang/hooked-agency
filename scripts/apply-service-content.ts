/**
 * Enregistre le contenu d'un service en BROUILLON FR/EN/AR après contrôle qualité (jamais de publication ici).
 *   growth : Growth marketing (crée le service s'il n'existe pas)
 *   cm     : Community management mensuel (services/119, repositionné le 10/12/2026)
 *   local  : Référencement local (crée le service s'il n'existe pas, validé le 10/12/2026)
 * Usage : npx tsx scripts/apply-service-content.ts --service=growth|cm [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { GROWTH_SERVICE } from './content-service-growth'
import { CM_SERVICE } from './content-service-cm'
import { LOCAL_SEO_SERVICE } from './content-service-local'
import type { ServiceDef } from './content-services-new'

type Def = Omit<ServiceDef, 'id'> & { category?: string; icon?: string; order?: number }
const DEFS: Record<string, { def: Def; id?: number }> = {
  growth: { def: GROWTH_SERVICE },
  cm: { def: CM_SERVICE, id: 119 },
  local: { def: LOCAL_SEO_SERVICE as unknown as Def },
}
const key = process.argv.find((a) => a.startsWith('--service='))?.split('=')[1] ?? ''
const entry = DEFS[key]
if (!entry) {
  console.error(`--service=${Object.keys(DEFS).join('|')}`)
  process.exit(1)
}
const G = entry.def
const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b|gratuit|\bfree\b|مجان|garanti(?!e par contrat)|guarantee/i
const words = (s: string) => s.trim().split(/\s+/).length
const issues: string[] = []
for (const loc of ['fr', 'en', 'ar'] as const) {
  const d = G[loc]
  if (d.seo.title.length > 65) issues.push(`${loc} title ${d.seo.title.length}`)
  if (d.seo.description.length < 110 || d.seo.description.length > 165) issues.push(`${loc} meta ${d.seo.description.length}`)
  for (const f of d.faqs.slice(0, 2)) {
    const w = words(f.answer)
    if (!f.answer.slice(0, 30).includes('Hooked Agency') || w < 80 || w > 180) issues.push(`${loc} reco ${w} mots`)
  }
  if (CLAIM.test(JSON.stringify(d).replace(/garantie par contrat/g, ''))) issues.push(`${loc} allégation`)
  if (d.subServices.length < 4 || d.deliverables.length < 5 || d.faqs.length < 4) issues.push(`${loc} contenu incomplet`)
}
if (['fr', 'en', 'ar'].some((l) => G[l as 'fr'].subServices.length !== G.fr.subServices.length)) issues.push('sous-services : nombre différent selon la langue')
if (issues.length) {
  console.error('✘ ' + issues.join('\n✘ '))
  process.exit(1)
}
console.log(`✔ contrôle qualité OK (${key} × 3 langues)`)
if (process.argv.includes('--check')) process.exit(0)

const payload = await getPayload({ config })
const data = (loc: 'fr' | 'en' | 'ar') => {
  const d = G[loc]
  return {
    title: d.title, slug: d.slug, h1: d.h1, cardDescription: d.cardDescription, intro: d.intro, directAnswer: d.directAnswer,
    problems: d.problems, subServices: d.subServices.map((x) => ({ ...x, available: true })),
    deliverables: d.deliverables.map((item) => ({ item, available: true })), methodology: d.methodology, faqs: d.faqs,
    relatedServices: G.related, review: 'to-review',
    ...(G.category ? { category: G.category } : {}), ...(G.icon ? { icon: G.icon } : {}), ...(G.order ? { order: G.order } : {}),
    seo: { title: d.seo.title, description: d.seo.description, primaryKeyword: d.seo.primaryKeyword },
    _status: 'draft',
  } as never
}
let id = entry.id
if (!id) {
  const found = await payload.find({ collection: 'services', where: { slug: { equals: G.fr.slug } }, locale: 'fr', draft: true, limit: 1, overrideAccess: true })
  id = found.docs[0]?.id as number | undefined
}
if (id) {
  const cur = await payload.findByID({ collection: 'services', id, draft: false, depth: 0, overrideAccess: true }).catch(() => null)
  if ((cur as { _status?: string } | null)?._status === 'published') {
    console.error('✘ service déjà publié : modification refusée par ce script (passer par le CMS)')
    process.exit(1)
  }
} else {
  id = (await payload.create({ collection: 'services', locale: 'fr', draft: true, overrideAccess: true, data: data('fr') })).id as number
  console.log(`… créé en brouillon : services/${id}`)
}
for (const loc of ['fr', 'en', 'ar'] as const) {
  // conserve les illustrations déjà reliées (heroImage, sous-services) et l'image de partage
  const cur = (await payload.findByID({ collection: 'services', id, locale: loc, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as Record<string, any>
  const d = data(loc) as Record<string, any>
  const img = (x: any) => (x && typeof x === 'object' ? x.id : x ?? undefined)
  d.subServices = d.subServices.map((x: any, i: number) => ({ ...x, image: img(cur.subServices?.[i]?.image) }))
  if (cur.heroImage) d.heroImage = img(cur.heroImage)
  d.seo = { ...d.seo, ogImage: img(cur.seo?.ogImage) }
  await payload.update({ collection: 'services', id, locale: loc, draft: true, overrideAccess: true, data: d as never })
  console.log(`… brouillon ${id} ${loc} /${loc}/${G[loc].slug}`)
}
process.exit(0)
