/**
 * Crée (ou met à jour) l'expertise « Growth marketing » en BROUILLON FR/EN/AR après contrôle qualité.
 * Jamais publiée par ce script : publication après validation de la direction, dans le CMS.
 * Usage : npx tsx scripts/apply-growth-service.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { GROWTH_SERVICE as G } from './content-service-growth'

const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b|gratuit|\bfree\b|مجان|garanti|guarantee/i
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
  if (CLAIM.test(JSON.stringify(d))) issues.push(`${loc} allégation`)
}
if (issues.length) {
  console.error('✘ ' + issues.join('\n✘ '))
  process.exit(1)
}
console.log('✔ contrôle qualité OK (growth marketing × 3 langues)')
if (process.argv.includes('--check')) process.exit(0)

const payload = await getPayload({ config })
const data = (loc: 'fr' | 'en' | 'ar') => {
  const d = G[loc]
  return {
    title: d.title, slug: d.slug, h1: d.h1, cardDescription: d.cardDescription, intro: d.intro, directAnswer: d.directAnswer,
    problems: d.problems, subServices: d.subServices.map((x) => ({ ...x, available: true })),
    deliverables: d.deliverables.map((item) => ({ item, available: true })), methodology: d.methodology, faqs: d.faqs,
    relatedServices: G.related, review: 'to-review', category: G.category, icon: G.icon, order: G.order, featured: false,
    seo: { title: d.seo.title, description: d.seo.description, primaryKeyword: d.seo.primaryKeyword },
    _status: 'draft',
  } as never
}
const found = await payload.find({ collection: 'services', where: { slug: { equals: G.fr.slug } }, locale: 'fr', draft: true, limit: 1, overrideAccess: true })
let id = found.docs[0]?.id as number | undefined
if (id && (found.docs[0] as { _status?: string })._status === 'published') {
  console.error('✘ déjà publié : aucune modification par ce script')
  process.exit(1)
}
if (!id) {
  id = (await payload.create({ collection: 'services', locale: 'fr', draft: true, overrideAccess: true, data: data('fr') })).id as number
  console.log(`… créé en brouillon : services/${id}`)
}
for (const loc of ['fr', 'en', 'ar'] as const) {
  await payload.update({ collection: 'services', id, locale: loc, draft: true, overrideAccess: true, data: data(loc) })
  console.log(`… brouillon ${id} ${loc} /${loc}/${G[loc].slug}`)
}
process.exit(0)
