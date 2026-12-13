import type { Metadata } from 'next'
import { loadSiteConfig } from '@/lib/siteConfig'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCategories, getPostList } from '@/lib/blog'
import { getPayloadClient } from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'
import { PageShell } from '@/components/layout/PageShell'
import { BlogIndex } from '@/components/blog/BlogTemplates'

export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
type Params = Promise<{ locale: string; cat: string }>

async function load(locale: Locale, raw: string) {
  const slug = decodeURIComponent(raw)
  const cats = await getCategories(locale)
  const current = cats.find((c) => c.slug === slug)
  if (!current) return null
  const payload = await getPayloadClient()
  const all = (await payload.findByID({
    collection: 'post-categories',
    id: current.id,
    locale: 'all',
    depth: 0,
    select: { slug: true },
  })) as unknown as {
    slug: Partial<Record<Locale, string>>
  }
  const alternates: Partial<Record<Locale, string>> = {}
  for (const l of ['fr', 'en', 'ar'] as Locale[])
    if (all.slug?.[l]) alternates[l] = `/${l}/blog/categorie/${all.slug[l]}`
  return { cats, current, alternates }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, cat } = await params
  if (!isLocale(locale)) return {}
  await loadSiteConfig(locale)
  const r = await load(locale, cat)
  if (!r) return {}
  const t = getDictionary(locale).blog
  const posts = await getPostList(locale, r.current.id)
  return buildMetadata({
    locale,
    title: `${r.current.name} — ${t.name} | Hooked Agency`,
    description: r.current.description || t.intro,
    path: `/${locale}/blog/categorie/${r.current.slug}`,
    alternates: r.alternates,
    // Catégorie vide : pas d'indexation (pas de page mince)
    noindex: posts.length === 0,
  })
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { locale, cat } = await params
  if (!isLocale(locale)) notFound()
  await loadSiteConfig(locale)
  const r = await load(locale, cat)
  if (!r) notFound()
  const posts = await getPostList(locale, r.current.id)
  return (
    <PageShell locale={locale} alternates={r.alternates} pageType="blog">
      <BlogIndex locale={locale} posts={posts} categories={r.cats} current={r.current} />
    </PageShell>
  )
}
