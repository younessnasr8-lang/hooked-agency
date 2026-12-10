/**
 * Applique en BROUILLON les compléments multilingues (content-fixes-multilingual.ts), après contrôle des longueurs.
 * La version en ligne reste inchangée jusqu'à validation (publication via le CMS ou publish-services.ts).
 * Usage : npx tsx scripts/apply-content-fixes.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { CITY_SEO, LOCAL_FIXES, PAGE_AR_META, SERVICE_DIRECT_ANSWER, SERVICE_PRIMARY_KEYWORD, SERVICE_SEO } from './content-fixes-multilingual'

const LOCS = ['fr', 'en', 'ar'] as const
type Doc = Record<string, any>
const issues: string[] = []
const chk = (tag: string, t?: string, d?: string) => {
  if (t && t.length > 65) issues.push(`${tag} title ${t.length}`)
  if (d && (d.length < 110 || d.length > 165)) issues.push(`${tag} meta ${d.length}`)
}
for (const [k, v] of Object.entries(SERVICE_SEO)) for (const l of LOCS) chk(`service ${k} ${l}`, v.title[l], v.description[l])
for (const [k, v] of Object.entries(CITY_SEO)) for (const l of LOCS) chk(`${k} ${l}`, v.title[l], v.description[l])
for (const [k, v] of Object.entries(LOCAL_FIXES)) for (const l of LOCS) chk(`${k} ${l}`, v.title[l], v.description[l])
for (const [k, v] of Object.entries(PAGE_AR_META)) chk(`page ${k} ar`, undefined, v)
if (/num[ée]ro\s?1|#1|\bleader\b|garanti|guarantee/i.test(JSON.stringify([SERVICE_DIRECT_ANSWER, CITY_SEO, LOCAL_FIXES]))) issues.push('allégation')
if (issues.length) {
  console.error('✘ ' + issues.join('\n✘ '))
  process.exit(1)
}
console.log('✔ contrôle OK')
if (process.argv.includes('--check')) process.exit(0)

const payload = await getPayload({ config })
const idOf = (x: any) => (x && typeof x === 'object' ? x.id : x ?? null)
async function patch(collection: 'services' | 'cities' | 'local-services' | 'pages', id: number, l: (typeof LOCS)[number], fn: (d: Doc) => Doc) {
  // fallbackLocale: false — sinon les champs EN/AR vides renvoient le texte FR et seraient recopiés
  const d = (await payload.findByID({ collection, id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as Doc
  const data = fn(d)
  if (data.seo) data.seo = { ...(d.seo ?? {}), ...data.seo, ogImage: idOf(d.seo?.ogImage) }
  await payload.update({ collection, id, locale: l, draft: true, overrideAccess: true, data: { ...data, _status: 'draft' } as never })
}
let n = 0
for (const id of new Set([...Object.keys(SERVICE_DIRECT_ANSWER), ...Object.keys(SERVICE_PRIMARY_KEYWORD), ...Object.keys(SERVICE_SEO)].map(Number)))
  for (const l of LOCS) {
    await patch('services', id, l, (d) => ({
      ...(SERVICE_DIRECT_ANSWER[id] && !d.directAnswer ? { directAnswer: SERVICE_DIRECT_ANSWER[id][l] } : {}),
      seo: {
        // valeurs propres à chaque langue (écrasent une éventuelle copie du FR)
        ...(SERVICE_PRIMARY_KEYWORD[id] ? { primaryKeyword: SERVICE_PRIMARY_KEYWORD[id][l] } : {}),
        ...(SERVICE_SEO[id] ? { title: SERVICE_SEO[id].title[l], description: SERVICE_SEO[id].description[l] } : {}),
      },
    }))
    n++
  }
const bySlug = async (collection: 'cities' | 'local-services' | 'pages', slug: string) =>
  (await payload.find({ collection, where: { slug: { equals: slug } }, locale: 'fr', draft: true, depth: 0, limit: 1, overrideAccess: true })).docs[0]?.id as number
for (const [slug, v] of Object.entries(CITY_SEO)) {
  const id = await bySlug('cities', slug)
  for (const l of LOCS) await patch('cities', id, l, (d) => (d.seo?.title ? {} : { seo: { title: v.title[l], description: v.description[l] } }))
  n++
}
for (const [slug, v] of Object.entries(LOCAL_FIXES)) {
  const id = await bySlug('local-services', slug)
  for (const l of LOCS) await patch('local-services', id, l, (d) => ({ ...(d.directAnswer ? {} : { directAnswer: v.directAnswer[l] }), ...(d.seo?.title ? {} : { seo: { title: v.title[l], description: v.description[l] } }) }))
  n++
}
for (const [slug, meta] of Object.entries(PAGE_AR_META)) {
  const id = await bySlug('pages', slug)
  await patch('pages', id, 'ar', () => ({ seo: { description: meta } }))
  n++
}
console.log(`✔ ${n} contenus complétés en brouillon`)
process.exit(0)
