/**
 * Crée ou met à jour les pages institutionnelles et légales du Page Builder (FR / EN / AR).
 * Idempotent : retrouve chaque page par son slug FR. Les pages « publish:false » restent en brouillon.
 * Usage : npx tsx scripts/seed-pages.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { PAGES, type Loc } from './content-institutional'

async function main() {
  const payload = await getPayload({ config })
  const ids: Record<string, number> = {}
  for (const def of PAGES) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: def.loc.fr.slug } },
      locale: 'fr',
      draft: true,
      overrideAccess: true,
      limit: 1,
      depth: 0,
    })
    let id = existing.docs[0]?.id as number | undefined
    for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
      const L = def.loc[loc]
      const data = {
        title: L.title,
        slug: L.slug,
        pageType: def.pageType,
        systemKey: def.key,
        schemaType: def.schemaType,
        review: def.publish ? 'to-review' : 'draft',
        layout: L.layout,
        seo: { title: L.seoTitle, description: L.seoDescription, noindex: !def.publish },
        ...(def.parent && ids[def.parent] ? { breadcrumbParent: ids[def.parent] } : {}),
        _status: def.publish ? 'published' : 'draft',
      }
      if (!id) {
        const doc = await payload.create({
          collection: 'pages',
          locale: loc,
          data: data as never,
          overrideAccess: true,
          draft: !def.publish,
        })
        id = doc.id as number
      } else {
        await payload.update({
          collection: 'pages',
          id,
          locale: loc,
          data: data as never,
          overrideAccess: true,
          draft: !def.publish,
        })
      }
    }
    ids[def.key] = id!
    console.log(
      `${def.publish ? '✔ publiée ' : '… brouillon'}  ${def.key.padEnd(14)} /fr/${def.loc.fr.slug}  /en/${def.loc.en.slug}  /ar/${def.loc.ar.slug}`,
    )
  }
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors, null, 1) : e)
  process.exit(1)
})
