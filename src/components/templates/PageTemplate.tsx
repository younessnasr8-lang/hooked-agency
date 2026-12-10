import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { Page } from '@/payload-types'
import { getSettings } from '@/lib/data'
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from '@/lib/seo'
import { homePath, pagePath } from '@/lib/urls'
import { RenderBlocks, collectFaqs } from '../blocks/RenderBlocks'
import { JsonLd } from '../JsonLd'
import { Breadcrumbs } from '../sections/Sections'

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
          }),
          breadcrumbJsonLd(crumbs),
          faqJsonLd(faqs),
        ]}
      />
      <div className="container-x pt-6">
        <Breadcrumbs
          items={crumbs.map((c, i) => ({
            name: c.name,
            href: i < crumbs.length - 1 ? c.path : undefined,
          }))}
        />
      </div>
      {!hasHero && (
        <header className="container-x pb-2 pt-8">
          <h1 className="text-3xl font-bold text-midnight md:text-5xl">{page.title}</h1>
        </header>
      )}
      <RenderBlocks
        locale={locale}
        blocks={page.layout}
        settings={settings}
        page={page}
        path={path}
      />
    </>
  )
}
