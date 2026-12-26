import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { getCategories } from '@/lib/blog'
import { getDictionary } from '@/i18n/dictionaries'
import type { Expert, Post, PostCategory, Service } from '@/payload-types'
import { tocAndReading } from '@/lib/blog'
import { SITE_URL } from '@/lib/payload'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { absolute, homePath, pagePath, systemPath } from '@/lib/urls'
import { JsonLd } from '../JsonLd'
import { RelatedLinks } from '../sections/RelatedLinks'
import { AuthoritySection } from '../authority/AuthoritySection'
import { EcosystemBlock } from '../sections/Ecosystem'
import { CATEGORY_THEME, trackForCategory } from '@/lib/ecosystem'
import { Breadcrumbs, FAQ } from '../sections/Sections'
import { Button } from '../ui/Button'
import { PostBody } from './PostBody'
import { createAutoLinker } from '@/lib/autolink'
import { CoverFallback, PostCover, coverJsonLdImages, coverOf } from './PostCover'

/** Catégorie « Choisir une agence » (même ID en staging et en production ; slug traduit selon la langue). */
const COMPARISON_CATEGORY_ID = 1

const fmt = (locale: Locale, d?: string | null) =>
  d
    ? new Intl.DateTimeFormat(locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en-GB' : 'fr-FR', {
        dateStyle: 'long',
      }).format(new Date(d))
    : ''

/** Liste d'articles (accueil du blog et pages catégories). */
export function BlogIndex({
  locale,
  posts,
  categories,
  current,
}: {
  locale: Locale
  posts: Post[]
  categories: PostCategory[]
  current?: PostCategory
}) {
  const t = getDictionary(locale).blog
  const crumbs = [
    { name: getDictionary(locale).common.breadcrumbHome, path: homePath(locale) },
    { name: t.name, path: `/${locale}/blog` },
    ...(current ? [{ name: current.name, path: `/${locale}/blog/categorie/${current.slug}` }] : []),
  ]
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs)]} />
      <section className="bg-midnight pt-28 pb-14 text-white">
        <div className="container-x">
          <Breadcrumbs
            items={crumbs.map((c, i) => ({
              name: c.name,
              href: i < crumbs.length - 1 ? c.path : undefined,
            }))}
          />
          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            {current ? `${t.name} — ${current.name}` : t.title}
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">{current?.description || t.intro}</p>
        </div>
      </section>
      <nav aria-label={t.categories} className="container-x flex flex-wrap gap-2 py-6">
        <Link
          href={`/${locale}/blog`}
          className={`rounded-full border px-4 py-1.5 text-sm ${!current ? 'border-violet bg-violet text-white' : 'border-line text-ink hover:border-violet'}`}
        >
          {t.all}
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/${locale}/blog/categorie/${c.slug}`}
            className={`rounded-full border px-4 py-1.5 text-sm ${current?.id === c.id ? 'border-violet bg-violet text-white' : 'border-line text-ink hover:border-violet'}`}
          >
            {c.name}
          </Link>
        ))}
      </nav>
      <section className="container-x pb-16">
        {posts.length === 0 ? (
          <p className="text-muted">{t.empty}</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => {
              const { minutes } = tocAndReading(p.body)
              const cover = coverOf(p.image)
              return (
                <li key={p.id} className="card card-hover relative flex flex-col overflow-hidden focus-within:ring-2 focus-within:ring-violet">
                  <div className="aspect-[16/10] overflow-hidden bg-midnight">
                    {cover ? (
                      <PostCover
                        media={cover}
                        variant="card"
                        sizes="(min-width: 1024px) 368px, (min-width: 768px) 50vw, 100vw"
                        priority={i < 3}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <CoverFallback variant="card" label={((p.categories ?? []).find((c) => typeof c === 'object') as PostCategory | undefined)?.name || t.name} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-muted">
                    {fmt(locale, p.updatedOn || p.publishedAt)} · {t.readTime(minutes)}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-ink">
                    <Link href={`/${locale}/blog/${p.slug}`} className="after:absolute after:inset-0 hover:text-violet focus-visible:outline-none">
                      {p.title}
                    </Link>
                  </h2>
                  {p.excerpt && <p className="mt-2 text-sm text-muted">{p.excerpt}</p>}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </>
  )
}

/** Article : sommaire, auteur, dates, sources, FAQ, CTA, services associés, BlogPosting. */
export async function PostTemplate({ locale, post }: { locale: Locale; post: Post }) {
  const d = getDictionary(locale)
  const t = d.blog
  const path = `/${locale}/blog/${post.slug}`
  const linkify = await createAutoLinker(locale, [path], 8)
  const { toc, minutes } = tocAndReading(post.body)
  const authors = ((post.authors ?? []).filter((a) => typeof a === 'object') as Expert[]).filter(
    (a) => a.published,
  )
  const reviewer =
    typeof post.reviewedBy === 'object' && post.reviewedBy?.published ? post.reviewedBy : null
  const cats = (post.categories ?? []).filter((c) => typeof c === 'object') as PostCategory[]
  const services = (
    (post.relatedServices ?? []).filter((s) => typeof s === 'object') as Service[]
  ).filter((s) => s._status !== 'draft')
  const cover = coverOf(post.image)
  const comparison = cats.some((c) => c.id === COMPARISON_CATEGORY_ID)
  const crumbs = [
    { name: d.common.breadcrumbHome, path: homePath(locale) },
    { name: t.name, path: `/${locale}/blog` },
    { name: post.title, path },
  ]
  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || post.seo?.description || undefined,
    inLanguage: locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en' : 'fr-MA',
    datePublished: post.publishedAt || post.createdAt,
    // Date de mise à jour ÉDITORIALE uniquement (jamais l'horodatage technique d'enregistrement)
    dateModified: post.updatedOn || post.publishedAt || post.createdAt,
    mainEntityOfPage: absolute(path),
    author: authors.length
      ? authors.map((a) => ({
          '@type': 'Person',
          name: a.name,
          jobTitle: a.jobTitle,
          worksFor: { '@id': `${SITE_URL}/#organization` },
        }))
      : { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Hooked Agency' },
    publisher: { '@id': `${SITE_URL}/#organization` },
    articleSection: cats.map((c) => c.name),
    wordCount: tocAndReading(post.body).words,
    ...(coverJsonLdImages(cover) ? { image: coverJsonLdImages(cover) } : {}),
  }
  return (
    <>
      <JsonLd data={[blogPosting, breadcrumbJsonLd(crumbs), faqJsonLd(post.faqs)]} />
      <section className="bg-midnight pt-28 pb-12 text-white">
        <div className="container-x max-w-4xl">
          <Breadcrumbs
            items={crumbs.map((c, i) => ({
              name: c.name,
              href: i < crumbs.length - 1 ? c.path : undefined,
            }))}
          />
          {cats.length > 0 && (
            <p className="mt-6 flex flex-wrap gap-2 text-xs">
              {cats.map((c) => (
                <Link
                  key={c.id}
                  href={`/${locale}/blog/categorie/${c.slug}`}
                  className="rounded-full bg-white/10 px-3 py-1 hover:bg-white/20"
                >
                  {c.name}
                </Link>
              ))}
            </p>
          )}
          <h1 className="mt-4 text-3xl leading-tight font-bold sm:text-5xl">{post.title}</h1>
          {post.excerpt && <p className="mt-4 text-lg text-white/80">{post.excerpt}</p>}
          <p className="mt-6 text-sm text-white/70">
            {t.by} {authors.length ? authors.map((a) => a.name).join(', ') : t.team}
            {reviewer ? ` · ${t.reviewedBy} ${reviewer.name}` : ''} · {t.published}{' '}
            {fmt(locale, post.publishedAt || post.createdAt)}
            {post.updatedOn ? ` · ${t.updated} ${fmt(locale, post.updatedOn)}` : ''} ·{' '}
            {t.readTime(minutes)}
          </p>
          <div className="mt-10 overflow-hidden rounded-[var(--radius-panel)] border border-white/10 bg-midnight-2 shadow-2xl">
            {cover ? (
              <PostCover
                media={cover}
                variant="hero"
                sizes="(min-width: 960px) 896px, calc(100vw - 2.5rem)"
                priority
                className="aspect-video h-auto w-full object-cover"
              />
            ) : (
              <CoverFallback variant="hero" label={cats[0]?.name || t.name} />
            )}
          </div>
        </div>
      </section>
      <div className="container-x grid max-w-6xl gap-10 py-12 lg:grid-cols-[240px_1fr]">
        {toc.length > 1 ? (
          <nav aria-label={t.toc} className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm font-semibold text-ink">{t.toc}</p>
            <ol className="mt-3 space-y-2 text-sm">
              {toc.map((h) => (
                <li key={h.id} className={h.level === 3 ? 'ps-4' : ''}>
                  <a href={`#${h.id}`} className="text-muted hover:text-violet">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : (
          <div />
        )}
        <article>
          <PostBody data={post.body} linkify={linkify} variant={comparison ? 'comparison' : undefined} />
          {(post.sources?.length ?? 0) > 0 && (
            <section className="mt-10 border-t border-line pt-6">
              <h2 className="text-lg font-bold text-ink">{t.sources}</h2>
              <ol className="mt-3 list-decimal space-y-1 ps-5 text-sm">
                {post.sources!.map((s) => (
                  <li key={s.id ?? s.url}>
                    <a
                      href={s.url}
                      rel="noopener nofollow"
                      target="_blank"
                      className="text-violet underline"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </article>
      </div>
      {services.length > 0 && (
        <RelatedLinks
          title={t.related}
          links={services.map((s) => ({ href: pagePath(locale, s.slug), label: s.title }))}
        />
      )}
      {services.length > 0 && <AuthoritySection locale={locale} ctx={{ services: services.map((s) => s.id) }} id={`realisations-article-${post.id}`} />}
      <FAQ locale={locale} faqs={post.faqs} />
      <PostEcosystem locale={locale} categoryIds={cats.map((c) => c.id)} />
      <section className="container-x pb-16">
        <div className="bg-panel rounded-[var(--radius-panel)] p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold">{post.cta?.title || t.ctaTitle}</h2>
          <p className="mt-3 text-white/80">{post.cta?.text || t.ctaText}</p>
          <Button href={systemPath(locale, 'quote')} className="mt-6">
            {d.nav.quote}
          </Button>
        </div>
      </section>
    </>
  )
}

/** Écosystème d'un guide : recherches du thème (Observatory), parcours Academy de sa catégorie. */
async function PostEcosystem({ locale, categoryIds }: { locale: Locale; categoryIds: number[] }) {
  const fr = await getCategories('fr')
  const slugs = fr.filter((c) => categoryIds.includes(c.id)).map((c) => c.slug)
  const theme = slugs.map((x) => CATEGORY_THEME[x]).find(Boolean)
  const track = slugs.map((x) => trackForCategory(x)).find(Boolean)
  return <EcosystemBlock locale={locale} theme={theme} guides={[]} track={track} />
}
