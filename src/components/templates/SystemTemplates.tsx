import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCities, getSectors, getServices, getSettings, getServiceCategories } from '@/lib/data'
import { breadcrumbJsonLd } from '@/lib/seo'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { SERVICE_CATEGORIES } from '@/collections/Services'
import { Hero } from '../sections/Hero'
import { Breadcrumbs, CitiesBand, CTABand, ServiceCards } from '../sections/Sections'
import { categoryLabel } from '../layout/Header'
import { categoryOf, type ServiceCategory } from '@/lib/navigation'
import { QuoteForm } from '../forms/QuoteForm'
import { JsonLd } from '../JsonLd'
import { TOOLS, toolPath } from '@/lib/tools/registry'
import { SITE_URL } from '@/lib/payload'

function crumbsFor(locale: Locale, name: string, path: string) {
  const t = getDictionary(locale)
  const items = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name, path },
  ]
  return {
    json: breadcrumbJsonLd(items),
    ui: <Breadcrumbs items={[{ name: items[0].name, href: items[0].path }, { name }]} />,
  }
}

export async function QuoteTemplate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const [settings, sectors, cities, services] = await Promise.all([
    getSettings(locale),
    getSectors(locale),
    getCities(locale),
    getServices(locale),
  ])
  const path = systemPath(locale, 'quote')
  const c = crumbsFor(locale, t.quote.title, path)
  const a = settings.address
  return (
    <>
      <JsonLd data={c.json} />
      <Hero compact breadcrumbs={c.ui} title={t.quote.title} lead={t.quote.lead} />
      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_340px]">
        <QuoteForm
          locale={locale}
          t={t.form}
          sectors={sectors.map((s) => s.name)}
          cities={cities.map((c) => c.name)}
          services={services.map((s) => s.title)}
          context={{ sourcePage: path, pageType: 'quote' }}
        />
        <aside className="card h-fit space-y-4 p-6 text-sm text-ink/85">
          {a?.street && (
            <p className="flex gap-2">
              <MapPin className="size-4 shrink-0 text-violet" aria-hidden="true" />
              {[a.street, a.office, a.city].filter(Boolean).join(', ')}
            </p>
          )}
          {settings.phone && (
            <p className="flex gap-2">
              <Phone className="size-4 shrink-0 text-violet" aria-hidden="true" />
              <a href={`tel:${settings.phone.replace(/\s/g, '')}`} dir="ltr">
                {settings.phone}
              </a>
            </p>
          )}
          {settings.email && (
            <p className="flex gap-2">
              <Mail className="size-4 shrink-0 text-violet" aria-hidden="true" />
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          )}
        </aside>
      </section>
    </>
  )
}

export async function ServicesIndexTemplate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const [services, cats] = await Promise.all([getServices(locale), getServiceCategories(locale)])
  const path = systemPath(locale, 'services')
  const groups: { key: string; name: string; description?: string | null }[] = cats.length
    ? cats
    : SERVICE_CATEGORIES.map((c) => ({ key: c.value, name: categoryLabel(locale, c.value) }))
  const c = crumbsFor(locale, t.nav.services, path)
  return (
    <>
      <JsonLd data={c.json} />
      <Hero compact breadcrumbs={c.ui} title={t.servicesIndex.title} lead={t.servicesIndex.lead} />
      <div className="container-x space-y-12 py-16">
        {groups.map((cat) => {
          const items = services.filter((s) => categoryOf(s, cats as ServiceCategory[])?.key === cat.key || (!cats.length && s.category === cat.key))
          if (!items.length) return null
          return (
            <section key={cat.key}>
              <h2 className="mb-5 text-xl font-bold text-ink">{cat.name}</h2>
              {cat.description && <p className="-mt-3 mb-5 max-w-3xl text-sm text-muted">{cat.description}</p>}
              <ServiceCards locale={locale} services={items} />
            </section>
          )
        })}
        <p className="text-center">
          <Link
            href={systemPath(locale, 'pricing')}
            className="font-semibold text-violet hover:underline"
          >
            {t.pricingPage.hubTitle}
          </Link>
        </p>
      </div>
      <CTABand locale={locale} />
    </>
  )
}

export async function CitiesIndexTemplate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const cities = await getCities(locale)
  const path = systemPath(locale, 'cities')
  const c = crumbsFor(locale, t.nav.cities, path)
  return (
    <>
      <JsonLd data={c.json} />
      <Hero compact breadcrumbs={c.ui} title={t.citiesIndex.title} lead={t.citiesIndex.lead} />
      <div className="py-10">
        <CitiesBand locale={locale} cities={cities} />
      </div>
      <section className="container-x pb-12">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <li key={city.id}>
              <Link href={pagePath(locale, city.slug)} className="card card-hover block p-5">
                <span className="font-bold text-ink">{t.city.eyebrow(city.name)}</span>
                <span className="mt-1 line-clamp-2 block text-sm text-muted">{city.intro}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CTABand locale={locale} />
    </>
  )
}

export async function ToolsIndexTemplate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const path = systemPath(locale, 'tools')
  const c = crumbsFor(locale, t.tools.name, path)
  const cats = ['ads', 'business', 'seo', 'geo', 'social'] as const
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t.tools.title,
    itemListElement: TOOLS.map((tool, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: tool.loc[locale].title,
      url: `${SITE_URL}${toolPath(locale, tool)}`,
    })),
  }
  return (
    <>
      <JsonLd data={[c.json, list]} />
      <Hero compact breadcrumbs={c.ui} title={t.tools.title} lead={t.tools.intro} />
      {cats.map((cat) => {
        const items = TOOLS.filter((x) => x.category === cat)
        if (!items.length) return null
        return (
          <section key={cat} className="container-x py-8" aria-labelledby={`tools-${cat}`}>
            <h2 id={`tools-${cat}`} className="text-2xl font-bold text-ink">
              {t.tools.categories[cat]}
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((tool) => (
                <li key={tool.key}>
                  <Link href={toolPath(locale, tool)} className="card card-hover block h-full p-5">
                    <span className="font-bold text-ink">{tool.loc[locale].title}</span>
                    <span className="mt-2 line-clamp-3 block text-sm text-muted">
                      {tool.loc[locale].description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      <CTABand locale={locale} />
    </>
  )
}
