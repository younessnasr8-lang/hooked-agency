/** Crée (ou met à jour) EN BROUILLON les 10 secteurs ajoutés, page désactivée. Usage : npx tsx scripts/apply-sectors-10.ts [--check] */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { SECTORS_10 } from './data/sectors-10'
const LOCS = ['fr', 'en', 'ar'] as const
const issues: string[] = []
for (const s of SECTORS_10)
  for (const l of LOCS) {
    if (s.seoTitle[l].length > 65) issues.push(`${s.key} ${l} title ${s.seoTitle[l].length}`)
    if (s.seoDescription[l].length < 110 || s.seoDescription[l].length > 165) issues.push(`${s.key} ${l} meta ${s.seoDescription[l].length}`)
    if (!/^[\p{Ll}\p{Lo}0-9]+(?:-[\p{Ll}\p{Lo}0-9]+)*$/u.test(s.slug[l])) issues.push(`${s.key} ${l} slug`)
  }
if (/leader|n°\s?1|#1|garanti/i.test(JSON.stringify(SECTORS_10))) issues.push('allégation')
if (issues.length) {
  console.error('✘ ' + issues.join('\n✘ '))
  process.exit(1)
}
console.log('✔ contrôle OK (10 secteurs × 3 langues)')
if (process.argv.includes('--check')) process.exit(0)
const payload = await getPayload({ config })
for (const s of SECTORS_10) {
  const data = (l: (typeof LOCS)[number]) => ({
    name: s.name[l], slug: s.slug[l], description: s.description[l], h1: s.h1[l], intro: s.intro[l], approach: s.approach[l],
    seo: { title: s.seoTitle[l], description: s.seoDescription[l] }, icon: s.icon, order: s.order, pageEnabled: false,
    recommendedServices: s.services, _status: 'draft',
  })
  const found = await payload.find({ collection: 'sectors', where: { slug: { equals: s.slug.fr } }, locale: 'fr', draft: true, limit: 1, depth: 0, overrideAccess: true })
  let id = found.docs[0]?.id as number | undefined
  if (!id) id = (await payload.create({ collection: 'sectors', locale: 'fr', draft: true, overrideAccess: true, data: data('fr') as never })).id as number
  for (const l of LOCS) await payload.update({ collection: 'sectors', id, locale: l, draft: true, overrideAccess: true, data: data(l) as never })
  console.log(`… secteurs/${id} ${s.slug.fr}`)
}
process.exit(0)
