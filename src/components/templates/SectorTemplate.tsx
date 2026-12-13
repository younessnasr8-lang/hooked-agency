import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { Sector, Service } from '@/payload-types'
import { getCities } from '@/lib/data'
import { linkPolicy } from '@/lib/linking'
import { centralFaqs, mergeFaqs } from '@/lib/faq'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo'
import { createAutoLinker } from '@/lib/autolink'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { QuoteForm } from '../forms/QuoteForm'
import { JsonLd } from '../JsonLd'
import { Hero } from '../sections/Hero'
import { RelatedLinks } from '../sections/RelatedLinks'
import { Breadcrumbs, FAQ, MethodSteps, ServiceCards } from '../sections/Sections'
import { Button } from '../ui/Button'

/** Page secteur : enjeux, approche, services recommandés, FAQ, maillage automatique, devis. */
export async function SectorTemplate({ locale, sector }: { locale: Locale; sector: Sector }) {
  const t = getDictionary(locale)
  const cities = await getCities(locale)
  const path = pagePath(locale, sector.slug)
  const linkify = await createAutoLinker(locale, [path])
  const h1 = sector.h1 || sector.name
  const services = (
    (sector.recommendedServices ?? []).filter((s) => typeof s === 'object') as Service[]
  ).filter((s) => s._status !== 'draft')
  const faqs = mergeFaqs(sector.faqs, await centralFaqs(locale, { sector: sector.id }))
  const policy = await linkPolicy(locale, { collection: 'sectors', id: sector.id })
  const extra = await policy.extra([path, ...services.map((s) => pagePath(locale, s.slug))])
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: t.sector.crumb, path: systemPath(locale, 'services') },
    { name: sector.name, path },
  ]
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: h1,
            description: sector.intro || sector.description || h1,
            path,
            areaServed: cities.map((c) => c.name),
            locale,
            dateModified: (sector as { contentReviewedAt?: string | null }).contentReviewedAt,
          }),
          faqJsonLd(faqs),
        ]}
      />
      <Hero
        compact
        breadcrumbs={
          <Breadcrumbs
            items={crumbs.map((c, i) => ({ name: c.name, href: i === 0 ? c.path : undefined }))}
          />
        }
        eyebrow={t.sector.eyebrow}
        title={<span>{h1}</span>}
        lead={sector.intro || sector.description}
        image={sector.image}
        actions={<Button href="#devis">{t.nav.quote}</Button>}
      />
      {(sector.challenges?.length ?? 0) > 0 && (
        <section className="container-x py-12" aria-labelledby="sector-challenges">
          <h2 id="sector-challenges" className="text-2xl font-bold text-ink sm:text-3xl">
            {t.sector.challengesTitle(sector.name)}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {sector.challenges!.map((c) => (
              <li key={c.id ?? c.title} className="card p-6">
                <h3 className="font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{linkify(c.text, 1)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {sector.approach && (
        <section className="container-x pb-12" aria-labelledby="sector-approach">
          <h2 id="sector-approach" className="text-2xl font-bold text-ink">
            {t.sector.approachTitle}
          </h2>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed whitespace-pre-line text-ink/85">
            {linkify(sector.approach, 4)}
          </p>
        </section>
      )}
      {services.length > 0 && (
        <section className="bg-soft py-14">
          <div className="container-x">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">{t.sector.servicesTitle}</h2>
            <div className="mt-8">
              <ServiceCards locale={locale} services={services} />
            </div>
          </div>
        </section>
      )}
      <MethodSteps locale={locale} />
      <RelatedLinks title={t.common.alsoExplore} links={extra} />
      <FAQ locale={locale} faqs={faqs?.map((f) => ({ ...f, answer: linkify(f.answer, 1) }))} />
      <section id="devis" className="container-x scroll-mt-24 py-14">
        <QuoteForm
          locale={locale}
          t={t.form}
          sectors={[sector.name]}
          cities={cities.map((c) => c.name)}
          services={services.map((s) => s.title)}
          context={{ sourcePage: path, pageType: 'sector' }}
          title={t.form.title}
        />
      </section>
    </>
  )
}
