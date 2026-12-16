/**
 * Crée ou met à jour un article Insights en BROUILLON (jamais publié), langue FR.
 * Usage (staging) : npx tsx scripts/apply-article.ts <clé>   ex. shopify-ou-wordpress
 * Garde-fous : contrôles de la méthode redaction-article-seo (title, description, réponse directe,
 * liens internes existants, sources), statut draft + relecture « à relire ». Idempotent (slug FR).
 * Refuse de tourner hors staging sauf ALLOW_PRODUCTION_DRAFT=1 (validation humaine requise).
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { md } from './lib/lexical'

async function main() {
  const key = process.argv[2]
  if (!key) throw new Error('Usage : npx tsx scripts/apply-article.ts <clé>')
  const { ARTICLE: A } = await import(`./articles/${key}.ts`)
  const isStaging = process.env.CONTENT_PREVIEW === 'true'
  if (!isStaging && process.env.ALLOW_PRODUCTION_DRAFT !== '1')
    throw new Error('Hors staging : relancer avec ALLOW_PRODUCTION_DRAFT=1 après validation humaine.')

  const L = A.fr
  // Contrôles de la méthode
  const errs: string[] = []
  if (L.seo.title.length > 60) errs.push(`title ${L.seo.title.length} > 60`)
  if (L.seo.description.length > 155) errs.push(`description ${L.seo.description.length} > 155`)
  if (!/^\*\*En bref/.test(L.body.trim())) errs.push('réponse directe « En bref » absente en tête')
  if ((L.body.match(/^## /gm) ?? []).length < 4) errs.push('moins de 4 H2')
  if (L.faqs.length < 4) errs.push('moins de 4 FAQ')
  if (A.sources.length < 2) errs.push('sources insuffisantes')
  if (/\[À rédiger|TODO|lorem/i.test(L.body)) errs.push('texte provisoire présent')
  const externals = [...L.body.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1])
  for (const u of externals) if (!A.sources.some((s: { url: string }) => s.url === u)) errs.push(`lien externe hors sources : ${u}`)
  if (errs.length) throw new Error('Contrôles : ' + errs.join(' ; '))

  const payload = await getPayload({ config })

  // Liens internes : chaque /fr/<slug> doit exister (service publié, page, ou page système connue)
  const SYSTEM = new Set(['devis', 'blog', 'contact'])
  const internals = [...new Set([...L.body.matchAll(/\]\((\/fr\/[^)#?]+)\)/g)].map((m) => m[1].slice(4)))]
  const missing: string[] = []
  for (const slug of internals) {
    if (SYSTEM.has(slug)) continue
    let found = false
    for (const collection of ['services', 'pages'] as const) {
      const r = await payload.find({ collection, where: { slug: { equals: slug } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true })
      if (r.docs.length) found = true
    }
    if (!found) missing.push(slug)
  }
  if (missing.length) console.warn(`⚠ liens internes sans page trouvée dans cette base : ${missing.join(', ')}`)

  const byslug = async (collection: 'services' | 'post-categories', slugs: string[]) => {
    const ids: number[] = []
    for (const s of slugs) {
      const r = await payload.find({ collection, where: { slug: { equals: s } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true })
      if (r.docs[0]) ids.push(r.docs[0].id as number)
      else console.warn(`⚠ ${collection} introuvable : ${s}`)
    }
    return ids
  }
  const relatedServices = await byslug('services', A.relatedServices)
  const categories = await byslug('post-categories', A.categories)

  const data = {
    title: L.title,
    slug: L.slug,
    excerpt: L.excerpt,
    body: md(L.body),
    faqs: L.faqs,
    kind: A.kind,
    review: 'to-review',
    categories,
    relatedServices,
    sources: A.sources,
    cta: L.cta,
    seo: L.seo,
    _status: 'draft',
  }
  const ex = await payload.find({ collection: 'posts', where: { slug: { equals: L.slug } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true, draft: true })
  const id = ex.docs[0]?.id
  const doc = id
    ? await payload.update({ collection: 'posts', id, locale: 'fr', data: data as never, overrideAccess: true, draft: true })
    : await payload.create({ collection: 'posts', locale: 'fr', data: data as never, overrideAccess: true, draft: true })
  const words = L.body.replace(/[#*\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length
  console.log(`✔ ${id ? 'mis à jour' : 'créé'} en brouillon : /fr/blog/${L.slug} (id ${doc.id}) — ${words} mots, ${internals.length} liens internes, ${externals.length} liens externes, ${categories.length} catégories, ${relatedServices.length} services liés`)
  process.exit(0)
}
main().catch((e) => {
  console.error('✖', e.message)
  process.exit(1)
})
