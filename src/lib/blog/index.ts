import { cache } from 'react'
import type { Locale } from '@/i18n/config'
import type { Where } from 'payload'
import type { Post, PostCategory } from '@/payload-types'
import { getPayloadClient } from '../payload'

type LexNode = { type?: string; tag?: string; text?: string; children?: LexNode[] }

/** Identifiant d'ancre stable pour un titre (FR / EN / AR). */
export function anchorId(text: string) {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 80) || 'section'
  )
}
const textOf = (n: LexNode): string => (n.text ?? '') + (n.children ?? []).map(textOf).join('')

/** Sommaire (H2 / H3) et temps de lecture calculés depuis le texte riche. */
export function tocAndReading(body: unknown) {
  const root = (body as { root?: LexNode } | null)?.root
  const toc: { id: string; text: string; level: 2 | 3 }[] = []
  let words = 0
  const walk = (n: LexNode) => {
    if (n.type === 'heading' && (n.tag === 'h2' || n.tag === 'h3')) {
      const text = textOf(n).trim()
      if (text) toc.push({ id: anchorId(text), text, level: n.tag === 'h2' ? 2 : 3 })
    }
    if (n.type === 'text' && n.text) words += n.text.trim().split(/\s+/).length
    for (const c of n.children ?? []) walk(c)
  }
  if (root) walk(root)
  return { toc, words, minutes: Math.max(1, Math.round(words / 220)) }
}

const published: Where = { _status: { equals: 'published' } }

export const getPost = cache(
  async (locale: Locale, slug: string, preview = false): Promise<Post | null> => {
    const payload = await getPayloadClient()
    const r = await payload.find({
      collection: 'posts',
      locale,
      fallbackLocale: false,
      depth: 2,
      limit: 1,
      where: preview
        ? { slug: { equals: slug } }
        : { and: [published, { slug: { equals: slug } }] },
      ...(preview ? { draft: true, overrideAccess: true } : {}),
    })
    const post = r.docs[0] as Post | undefined
    return post && post.title ? post : null
  },
)

export const getPostList = cache(
  async (locale: Locale, categoryId?: number, limit = 50): Promise<Post[]> => {
    const payload = await getPayloadClient()
    const conds: Where[] = [published, { title: { exists: true } }]
    if (categoryId) conds.push({ categories: { in: [categoryId] } })
    const where: Where = { and: conds }
    const r = await payload.find({
      collection: 'posts',
      locale,
      fallbackLocale: false,
      depth: 1,
      limit,
      sort: '-publishedAt',
      where,
    })
    return (r.docs as Post[]).filter((p) => p.slug && p.title)
  },
)

export const getCategories = cache(async (locale: Locale): Promise<PostCategory[]> => {
  const payload = await getPayloadClient()
  const r = await payload.find({
    collection: 'post-categories',
    locale,
    depth: 0,
    limit: 100,
    sort: 'order',
  })
  return r.docs as PostCategory[]
})

/**
 * Catégories à afficher en liens dans la navigation du blog : seulement celles qui ont au moins un article
 * publié dans la langue. Les catégories vides sont en « noindex » ; les lier faisait découvrir à Google
 * des dizaines de pages exclues (rapport Search Console du 18/12/2026). La catégorie courante reste affichée.
 */
export const getLinkedCategories = cache(async (locale: Locale): Promise<PostCategory[]> => {
  const payload = await getPayloadClient()
  const [cats, posts] = await Promise.all([
    getCategories(locale),
    payload.find({
      collection: 'posts',
      locale,
      fallbackLocale: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: { and: [published, { title: { exists: true } }, { slug: { exists: true } }] },
      select: { categories: true },
    }),
  ])
  const used = new Set<number>()
  for (const p of posts.docs as Pick<Post, 'categories'>[])
    for (const c of p.categories ?? []) used.add(typeof c === 'object' ? c.id : c)
  return cats.filter((c) => used.has(c.id))
})

export const getPostSlugs = cache(async (id: number, preview = false) => {
  const payload = await getPayloadClient()
  const d = await payload.findByID({
    collection: 'posts',
    id,
    locale: 'all',
    depth: 0,
    select: { slug: true, title: true },
    ...(preview ? { draft: true, overrideAccess: true } : {}),
  })
  const doc = d as unknown as {
    slug?: Partial<Record<Locale, string>>
    title?: Partial<Record<Locale, string>>
  }
  const out: Partial<Record<Locale, string>> = {}
  for (const l of ['fr', 'en', 'ar'] as Locale[])
    if (doc.slug?.[l] && doc.title?.[l]) out[l] = `/${l}/blog/${doc.slug[l]}`
  return out
})

/** Articles publiés liés à un service (bloc « Articles associés » des pages services). */
export const getPostsForService = cache(async (locale: Locale, serviceId: number, limit = 3) => {
  const payload = await getPayloadClient()
  const r = await payload.find({
    collection: 'posts',
    locale,
    fallbackLocale: false,
    depth: 0,
    limit,
    sort: '-publishedAt',
    where: {
      and: [published, { relatedServices: { in: [serviceId] } }, { title: { exists: true } }],
    },
    select: { title: true, slug: true },
  })
  return (r.docs as unknown as { id: number; title: string; slug: string }[]).filter(
    (p) => p.slug && p.title,
  )
})
