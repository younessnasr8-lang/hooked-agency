import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { Page } from '@/payload-types'
import { getSettings } from '@/lib/data'
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from '@/lib/seo'
import { homePath, pagePath } from '@/lib/urls'
import { RenderBlocks, collectFaqs } from '../blocks/RenderBlocks'
import { JsonLd } from '../JsonLd'
import { Breadcrumbs } from '../sections/Sections'
import { Hero } from '../sections/Hero'

/** Rendu d’une page du Page Builder : fil d’Ariane, H1 unique, blocs, données structurées. */
export async function PageTemplate({ locale, page }: { locale: Locale; page: Page }) {
  const t = getDictionary(locale)
  const settings = await getSettings(locale)
  const path = pagePath(locale, page.slug)
  const crumbs: { name: string; path: string }[] = [{ name: t.nav.home, path: homePath(locale) }]
  const parent = page.breadcrumbParent
  if (parent && typeof parent === 'object' && parent.slug && parent.id !== page.id)
    crumbs.push({ name: parent.title, path: pagePath(locale, parent.slug) })
  crumbs.push({ name: page.title, path })
  // Le premier bloc « Hero » porte le H1 ; sinon, le titre de la page devient le H1.
  const hasHero = page.layout?.[0]?.blockType === 'hero'
  const faqs = collectFaqs(page.layout)
  const crumbsNode = (
    <Breadcrumbs
      items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))}
    />
  )
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            type: page.schemaType ?? 'WebPage',
            name: page.seo?.title || page.title,
            description: page.seo?.description,
            path,
            locale,
            dateModified: (page as { contentReviewedAt?: string | null }).contentReviewedAt,
          }),
          breadcrumbJsonLd(crumbs),
          faqJsonLd(faqs),
        ]}
      />
      {/* L'en-tête du site est transparent (texte blanc) : le haut de page est toujours une bande sombre.
          Avec un bloc Hero, le fil d'Ariane s'y affiche ; sinon, un Hero compact porte le fil d'Ariane et le H1. */}
      {!hasHero && <Hero compact breadcrumbs={crumbsNode} title={<span>{page.title}</span>} />}
      <RenderBlocks
        breadcrumbs={hasHero ? crumbsNode : undefined}
        locale={locale}
        blocks={page.layout}
        settings={settings}
        page={page}
        path={path}
      />
    </>
  )
}
