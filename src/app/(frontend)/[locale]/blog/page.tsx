import type { Metadata } from 'next'
import { loadSiteConfig } from '@/lib/siteConfig'
import { notFound } from 'next/navigation'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getLinkedCategories, getPostList } from '@/lib/blog'
import { buildMetadata, systemMeta } from '@/lib/seo'
import { PageShell } from '@/components/layout/PageShell'
import { BlogIndex } from '@/components/blog/BlogTemplates'

export const revalidate = 300
type Params = Promise<{ locale: string }>
const ALT = { fr: '/fr/blog', en: '/en/blog', ar: '/ar/blog' }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  await loadSiteConfig(locale)
  const t = getDictionary(locale).blog
  const posts = await getPostList(locale, undefined, 1)
  // Blog sans article publié : non indexé (pas de page mince)
  return buildMetadata({
    locale,
    ...systemMeta(locale, 'blog', { title: `${t.name} | Hooked Digital Agency`, description: t.intro }),
    path: `/${locale}/blog`,
    alternates: ALT,
    noindex: posts.length === 0,
  })
}

export default async function BlogPage({ params }: { params: Params }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  await loadSiteConfig(locale)
  const [posts, categories] = await Promise.all([getPostList(locale), getLinkedCategories(locale)])
  return (
    <PageShell locale={locale} alternates={ALT} pageType="blog">
      <BlogIndex locale={locale} posts={posts} categories={categories} />
    </PageShell>
  )
}
