import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { serviceLink } from '@/lib/serviceLinks'
import { getServices } from '@/lib/data'
import { getPostsForService } from '@/lib/blog'
import { TOOL_THEME, trackForTool } from '@/lib/ecosystem'
import { EcosystemBlock } from '../sections/Ecosystem'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { homePath, systemPath } from '@/lib/urls'
import { SITE_URL } from '@/lib/payload'
import { TOOLS, toolPath, type ToolDef } from '@/lib/tools/registry'
import { TOOL_GUIDES } from '@/lib/tools/guides'
import { Hero } from '../sections/Hero'
import { Breadcrumbs, CTABand, FAQ } from '../sections/Sections'
import { RelatedLinks } from '../sections/RelatedLinks'
import { JsonLd } from '../JsonLd'
import { Tool } from '../tools/Tools'

export async function ToolTemplate({ locale, tool }: { locale: Locale; tool: ToolDef }) {
  const t = getDictionary(locale)
  const L = tool.loc[locale]
  const G = TOOL_GUIDES[tool.key][locale]
  const path = toolPath(locale, tool)
  const hub = systemPath(locale, 'tools')
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: t.tools.name, path: hub },
    { name: L.title, path },
  ]
  const service = await serviceLink(locale, tool.service)
  const svcId = tool.service
    ? (await getServices('fr')).find((x) => x.slug === tool.service)?.id
    : undefined
  const guides = svcId
    ? (await getPostsForService(locale, svcId, 3)).map((p) => ({
        href: `/${locale}/blog/${p.slug}`,
        label: p.title,
      }))
    : []
  const others = TOOLS.filter((x) => x.key !== tool.key)
    .sort((a, b) => Number(b.category === tool.category) - Number(a.category === tool.category))
    .slice(0, 6)
    .map((x) => ({ href: toolPath(locale, x), label: x.loc[locale].title }))
  const app = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: L.title,
    description: L.description,
    url: `${SITE_URL}${path}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    inLanguage: locale,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'MAD' },
    publisher: { '@type': 'Organization', name: 'Hooked Agency', url: SITE_URL },
  }
  return (
    <>
      <JsonLd data={[app, breadcrumbJsonLd(crumbs), faqJsonLd(L.faq)]} />
      <Hero
        compact
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: crumbs[0].name, href: crumbs[0].path },
              { name: crumbs[1].name, href: hub },
              { name: L.title },
            ]}
          />
        }
        eyebrow={t.tools.categories[tool.category]}
        title={L.title}
        lead={L.description}
      />
      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_320px]">
        <div className="card p-6" data-tool={tool.key}>
          <Tool tool={tool.key} locale={locale} />
          <p className="mt-6 text-xs text-muted">{t.tools.privacy}</p>
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">{t.tools.howTo}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/85">{L.howTo}</p>
          </div>
          {service && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">{t.tools.related}</h2>
              <Link
                href={service.href}
                className="mt-2 inline-block font-semibold text-violet hover:underline"
              >
                {service.label}
              </Link>
            </div>
          )}
        </aside>
      </section>
      <section className="container-x grid gap-6 pb-4 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">{t.tools.method}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/85">{G.method}</p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ink">{t.tools.tips}</h2>
          <ul className="mt-2 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-ink/85">
            {G.tips.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <FAQ locale={locale} faqs={L.faq} />
      <EcosystemBlock
        locale={locale}
        theme={TOOL_THEME[tool.key]}
        guides={guides}
        track={trackForTool(tool.key)}
      />
      <RelatedLinks title={t.tools.others} links={others} />
      <CTABand locale={locale} />
    </>
  )
}
