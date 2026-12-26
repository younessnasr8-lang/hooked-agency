import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { loadSiteConfig } from '@/lib/siteConfig'
import { notFound } from 'next/navigation'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getPost, getPostSlugs } from '@/lib/blog'
import { buildMetadata } from '@/lib/seo'
import { PageShell } from '@/components/layout/PageShell'
import { PostTemplate } from '@/components/blog/BlogTemplates'

export const revalidate = 300
export const dynamicParams = true
export function generateStaticParams() {
  return []
}
type Params = Promise<{ locale: string; slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  await loadSiteConfig(locale)
  const preview = (await draftMode()).isEnabled
  const post = await getPost(locale, decodeURIComponent(slug), preview)
  if (!post) return {}
  return buildMetadata({
    locale,
    title: post.seo?.title || `${post.title} | ${getDictionary(locale).blog.name}`,
    description: post.seo?.description || post.excerpt || '',
    path: `/${locale}/blog/${post.slug}`,
    alternates: await getPostSlugs(post.id, preview),
    noindex: preview || post.seo?.noindex,
    image: post.seo?.ogImage || post.image,
    article: {
      publishedTime: post.publishedAt || post.createdAt,
      modifiedTime: post.updatedOn || post.publishedAt || post.createdAt,
      section: (post.categories ?? []).map((c) => (typeof c === 'object' ? c.name : null)).find(Boolean) ?? null,
      authors: (post.authors ?? []).flatMap((a) => (typeof a === 'object' && a.published && a.name ? [a.name] : [])),
    },
  })
}

export default async function PostPage({ params }: { params: Params }) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  await loadSiteConfig(locale)
  const preview = (await draftMode()).isEnabled
  const post = await getPost(locale, decodeURIComponent(slug), preview)
  if (!post) notFound()
  return (
    <PageShell locale={locale} alternates={await getPostSlugs(post.id, preview)} pageType="post">
      {preview && (
        <div
          role="status"
          className="sticky top-0 z-50 bg-violet px-4 py-2 text-center text-sm font-medium text-white"
        >
          Aperçu — non publié, non indexé ·{' '}
          <a className="underline" href="/preview/exit">
            Quitter l’aperçu
          </a>
        </div>
      )}
      <PostTemplate locale={locale} post={post} />
    </PageShell>
  )
}
