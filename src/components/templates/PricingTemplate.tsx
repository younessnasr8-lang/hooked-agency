import Link from 'next/link'
import { Check, Minus } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { Service } from '@/payload-types'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { SITE_URL } from '@/lib/payload'
import { FORMAT_TEXT, PRICING_SECTION, type PricingDef } from '@/content/pricing'
import { Hero } from '../sections/Hero'
import { Breadcrumbs, CTABand, FAQ } from '../sections/Sections'
import { RelatedLinks } from '../sections/RelatedLinks'
import { AuthoritySection } from '../authority/AuthoritySection'
import { Button } from '../ui/Button'
import { JsonLd } from '../JsonLd'
import { rangeOffers } from '@/lib/pricingSchema'

export const pricingPath = (locale: Locale, serviceSlug: string) =>
  `/${locale}/${PRICING_SECTION[locale]}/${serviceSlug}`

const COST_ARTICLE: Record<Locale, string> = {
  fr: '/fr/blog/combien-coute-agence-marketing-digital-maroc',
  en: '/en/blog/how-much-does-digital-marketing-agency-cost-morocco',
  ar: '',
}

function List({ items, icon }: { items: string[]; icon: 'check' | 'minus' }) {
  const I = icon === 'check' ? Check : Minus
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((x) => (
        <li key={x} className="flex gap-2.5 text-sm text-ink/85">
          <I
            className={`mt-0.5 size-4 shrink-0 ${icon === 'check' ? 'text-violet' : 'text-muted'}`}
            aria-hidden="true"
          />
          {x}
        </li>
      ))}
    </ul>
  )
}

/** Page tarifs d'un service : « Sur devis » tant que les fourchettes ne sont pas validées. */
export function PricingTemplate({
  locale,
  service,
  def,
  others,
  costArticlePublished,
}: {
  locale: Locale
  service: Service
  def: PricingDef
  others: { href: string; label: string }[]
  costArticlePublished: boolean
}) {
  const t = getDictionary(locale)
  const P = t.pricingPage
  const L = def.loc[locale]
  const path = pricingPath(locale, service.slug)
  const factors = L.factors ?? service.pricing?.factors ?? []
  const included = L.included ?? service.pricing?.included ?? []
  const deliverables = (service.deliverables ?? [])
    .filter((d) => d.available !== false)
    .map((d) => d.item)
  const ranges = service.pricing?.rangesValidated ? (service.pricing.ranges ?? []) : []
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: t.nav.services, path: systemPath(locale, 'services') },
    { name: service.title, path: pagePath(locale, service.slug) },
    { name: P.title(service.title), path },
  ]
  const offer = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    url: `${SITE_URL}${pagePath(locale, service.slug)}`,
    provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Hooked Digital Agency', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'Morocco' },
    // Fourchettes validées : une offre par ligne affichée, montants identiques au texte visible ; sinon « sur devis ».
    offers: ranges.length
      ? rangeOffers(ranges, `${SITE_URL}${path}`)
      : {
          '@type': 'Offer',
          url: `${SITE_URL}${path}`,
          priceCurrency: 'MAD',
          description: P.onQuoteText,
        },
  }
  return (
    <>
      <JsonLd data={[offer, breadcrumbJsonLd(crumbs), faqJsonLd(L.faqs)]} />
      <Hero
        image={service.heroImage}
        compact
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: crumbs[0].name, href: crumbs[0].path },
              { name: crumbs[2].name, href: crumbs[2].path },
              { name: ranges.length ? P.navLabel : P.onQuote, href: systemPath(locale, 'pricing') },
              { name: P.title(service.title) },
            ]}
          />
        }
        eyebrow={service.title}
        title={P.title(service.title)}
        lead={ranges.length ? P.answerRanges(service.title) : P.answer(service.title)}
      />
      <section className="container-x grid gap-8 py-12 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-6 md:grid-cols-2">
          {included.length > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">{P.included}</h2>
              <List items={included} icon="check" />
            </div>
          )}
          {factors.length > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">{P.factors}</h2>
              <List items={factors} icon="check" />
            </div>
          )}
          {deliverables.length > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">{P.deliverables}</h2>
              <List items={deliverables} icon="check" />
            </div>
          )}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">{P.excluded}</h2>
            <List items={L.excluded} icon="minus" />
          </div>
        </div>
        <aside
          className="card h-fit space-y-4 border-violet/30 bg-lavande p-6"
          data-pricing={ranges.length ? 'ranges' : 'on-quote'}
        >
          <p className="text-sm font-semibold text-violet">
            <Link href={pagePath(locale, service.slug)} className="hover:underline">
              {service.title}
            </Link>
          </p>
          {ranges.length ? (
            <ul className="space-y-2">
              {ranges.map((r) => (
                <li key={r.label} className="flex justify-between gap-3 text-sm">
                  <span>{r.label}</span>
                  <span className="font-bold text-hooked">{r.price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-3xl font-bold text-hooked">{P.onQuote}</p>
          )}
          <p className="text-sm text-ink/80">{ranges.length ? P.rangesText : P.onQuoteText}</p>
          <Button href={systemPath(locale, 'quote')}>{P.cta}</Button>
          <p className="text-sm">
            <Link
              href={pagePath(locale, service.slug)}
              className="font-semibold text-violet hover:underline"
            >
              {P.service}
            </Link>
          </p>
          {costArticlePublished && COST_ARTICLE[locale] && (
            <p className="text-sm">
              <Link
                href={COST_ARTICLE[locale]}
                className="text-ink/80 hover:text-violet hover:underline"
              >
                {P.cost}
              </Link>
            </p>
          )}
        </aside>
      </section>
      <section className="container-x pb-6" aria-labelledby="pricing-formats">
        <h2 id="pricing-formats" className="text-2xl font-bold text-ink">
          {P.formats}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {def.formats.map((f) => (
            <div key={f} className="card p-5">
              <h3 className="font-bold text-ink">{FORMAT_TEXT[locale][f].title}</h3>
              <p className="mt-1 text-sm text-muted">{FORMAT_TEXT[locale][f].text}</p>
            </div>
          ))}
        </div>
      </section>
      <FAQ locale={locale} faqs={L.faqs} />
      <AuthoritySection locale={locale} ctx={{ service: service.id }} id={`realisations-tarifs-${service.id}`} />
      <RelatedLinks title={P.others} links={others} />
      <CTABand locale={locale} />
    </>
  )
}

/** Hub /tarifs : liste des pages tarifs des services publiés. */
export function PricingHub({ locale, services, pricedIds }: { locale: Locale; services: Service[]; pricedIds: number[] }) {
  const t = getDictionary(locale)
  const P = t.pricingPage
  const list = pricedIds.map((id) => services.find((s) => s.id === id)).filter(
    Boolean,
  ) as Service[]
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: P.onQuote, path: systemPath(locale, 'pricing') },
  ]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Hero
        compact
        breadcrumbs={
          <Breadcrumbs
            items={[{ name: crumbs[0].name, href: crumbs[0].path }, { name: P.hubTitle }]}
          />
        }
        title={P.hubTitle}
        lead={P.hubIntro}
      />
      <section className="container-x py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <li key={s.id}>
              <Link
                href={pricingPath(locale, s.slug)}
                className="card card-hover flex h-full flex-col p-5"
              >
                <span className="font-bold text-ink">{s.title}</span>
                <span className="mt-1 text-sm text-muted">{P.onQuote}</span>
                <span className="mt-auto pt-3 text-sm font-semibold text-violet">{P.open}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CTABand locale={locale} />
    </>
  )
}
