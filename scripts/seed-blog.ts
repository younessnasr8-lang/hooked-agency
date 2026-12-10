/**
 * Hooked Insights : catégories (18), 2 articles commerciaux complets FR/EN/AR (brouillons « à relire »)
 * et 34 guides en brouillon à partir des opportunités « content-guide ». Idempotent (par slug FR / clé).
 * Usage : npx tsx scripts/seed-blog.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { md } from './lib/lexical'
import { ARTICLES, CATEGORIES, CATEGORY_BY_SERVICE, GUIDES, GUIDE_OUTLINE } from './content-blog'

type Loc = 'fr' | 'en' | 'ar'
const words = (s: string) => s.trim().split(/\s+/).length

async function main() {
  const payload = await getPayload({ config })
  // 1. Catégories
  const catId: Record<string, number> = {}
  for (const c of CATEGORIES) {
    const ex = await payload.find({
      collection: 'post-categories',
      where: { slug: { equals: c.slug.fr } },
      locale: 'fr',
      limit: 1,
      overrideAccess: true,
      depth: 0,
    })
    let id = ex.docs[0]?.id as number | undefined
    for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
      const data = {
        name: c.name[loc],
        slug: c.slug[loc],
        order: c.order,
        ...(c.service ? { service: c.service } : {}),
      }
      if (!id)
        id = (
          await payload.create({
            collection: 'post-categories',
            locale: loc,
            data: data as never,
            overrideAccess: true,
          })
        ).id as number
      else
        await payload.update({
          collection: 'post-categories',
          id,
          locale: loc,
          data: data as never,
          overrideAccess: true,
        })
    }
    catId[c.key] = id!
  }
  console.log(`✔ ${CATEGORIES.length} catégories`)

  // 2. Articles commerciaux (contrôle : réponse de recommandation 80–180 mots)
  for (const a of ARTICLES) {
    for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
      const w = words(a.loc[loc].faqs[0].answer)
      if (w < 80 || w > 180)
        throw new Error(`${a.key} ${loc} : réponse de recommandation ${w} mots`)
      if (a.loc[loc].seo.title.length > 65)
        throw new Error(`${a.key} ${loc} : title ${a.loc[loc].seo.title.length}`)
    }
    const ex = await payload.find({
      collection: 'posts',
      where: { slug: { equals: a.loc.fr.slug } },
      locale: 'fr',
      limit: 1,
      overrideAccess: true,
      depth: 0,
      draft: true,
    })
    let id = ex.docs[0]?.id as number | undefined
    for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
      const L = a.loc[loc]
      const data = {
        title: L.title,
        slug: L.slug,
        excerpt: L.excerpt,
        body: md(L.body),
        faqs: L.faqs,
        kind: 'commercial',
        review: 'to-review',
        categories: a.categories.map((k) => catId[k]),
        relatedServices: a.services,
        seo: L.seo,
        publishedAt: new Date().toISOString(),
        _status: 'draft',
      }
      if (!id)
        id = (
          await payload.create({
            collection: 'posts',
            locale: loc,
            data: data as never,
            overrideAccess: true,
            draft: true,
          })
        ).id as number
      else
        await payload.update({
          collection: 'posts',
          id,
          locale: loc,
          data: data as never,
          overrideAccess: true,
          draft: true,
        })
    }
    console.log(`… brouillon article ${a.key} (FR/EN/AR)`)
  }

  // 3. Guides (34) depuis les opportunités
  const opps = await payload.find({
    collection: 'seo-opportunities',
    where: { kind: { equals: 'content-guide' } },
    limit: 100,
    depth: 0,
    overrideAccess: true,
  })
  let created = 0
  for (const o of opps.docs as unknown as {
    id: number
    language: Loc
    primaryKeywordText?: string
    service?: number | null
  }[]) {
    const g = GUIDES[o.id]
    if (!g) continue
    const loc = o.language
    const ex = await payload.find({
      collection: 'posts',
      where: { opportunity: { equals: o.id } },
      limit: 1,
      overrideAccess: true,
      depth: 0,
      draft: true,
    })
    const cat = o.service ? CATEGORY_BY_SERVICE[o.service] : 'strategy'
    const data = {
      title: g.title,
      slug: g.slug,
      kind: 'guide',
      review: 'todo',
      opportunity: o.id,
      body: md(GUIDE_OUTLINE[loc](o.primaryKeywordText ?? '')),
      categories: cat ? [catId[cat]] : [],
      relatedServices: o.service ? [o.service] : [],
      seo: { primaryKeyword: o.primaryKeywordText },
      _status: 'draft',
    }
    if (ex.docs[0])
      await payload.update({
        collection: 'posts',
        id: ex.docs[0].id,
        locale: loc,
        data: data as never,
        overrideAccess: true,
        draft: true,
      })
    else {
      await payload.create({
        collection: 'posts',
        locale: loc,
        data: data as never,
        overrideAccess: true,
        draft: true,
      })
      created++
    }
    await payload
      .update({
        collection: 'seo-opportunities',
        id: o.id,
        data: { status: 'draft-created' } as never,
        overrideAccess: true,
      })
      .catch(() => undefined)
  }
  console.log(`✔ guides : ${created} créés (brouillons, plan à rédiger)`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
