import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { CaseStudy, City, Sector, Service } from '@/payload-types'
import { getCaseStudiesForService, getCities, getClients, getLocalServicesForService, getSectors, getServices, getSettings } from '@/lib/data'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { Hero } from '../sections/Hero'
import { Breadcrumbs, CaseStudyCards, ClientsBar, CTABand, FAQ, SectorChips, ServiceCards, StatsRow, WhyHooked } from '../sections/Sections'
import { Button, SectionHeading } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { QuoteForm } from '../forms/QuoteForm'
import { JsonLd } from '../JsonLd'

/**
 * Template service national, réutilisé pour « service × ville » (local).
 * Chaque section est activable depuis le CMS (onglet « Sections »).
 */
export async function ServiceTemplate({
  locale,
  service,
  local,
}: {
  locale: Locale
  service: Service
  local?: { slug: string; h1: string; intro: string; localContent: string; city: City; faqs?: Service['faqs'] }
}) {
  const t = getDictionary(locale)
  const [settings, cities, clients, sectors, allServices, localPages, relatedCases] = await Promise.all([
    getSettings(locale),
    getCities(locale),
    getClients(),
    getSectors(locale),
    getServices(locale),
    getLocalServicesForService(locale, service.id),
    getCaseStudiesForService(locale, service.id),
  ])
  const serviceSectors = (service.sectors?.filter((x) => typeof x === 'object') as Sector[] | undefined) ?? []
  // Maillage géographique : une ville pointe vers la page « ce service × cette ville » si elle est publiée.
  const localFor = (cityId: number) => localPages.find((lp) => (typeof lp.city === 'object' ? lp.city.id : lp.city) === cityId)
  const sec = service.sections ?? {}
  const show = (k: keyof NonNullable<Service['sections']>) => sec[k] !== false
  const related =
    (service.relatedServices?.filter((s) => typeof s === 'object') as Service[] | undefined)?.filter((s) => s._status !== 'draft') ??
    []
  const relatedList = related.length ? related : allServices.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3)
  const path = pagePath(locale, local?.slug ?? service.slug)
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: t.nav.services, path: systemPath(locale, 'services') },
    ...(local ? [{ name: service.title, path: pagePath(locale, service.slug) }] : []),
    { name: local ? local.h1 : service.title, path },
  ]
  const faqs = local?.faqs?.length ? local.faqs : service.faqs

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: local?.h1 ?? service.h1 ?? service.title,
            description: local?.intro ?? service.intro ?? service.cardDescription,
            path,
            areaServed: local ? [local.city.name] : cities.map((c) => c.name),
            locale,
          }),
          faqJsonLd(faqs),
        ]}
      />
      <Hero
        compact
        breadcrumbs={<Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />}
        eyebrow={local ? local.city.name : t.service.eyebrow}
        title={<span>{local?.h1 ?? service.h1 ?? service.title}</span>}
        lead={local?.intro ?? service.intro ?? service.cardDescription}
        actions={<Button href="#devis">{t.nav.quote}</Button>}
        footer={<StatsRow settings={settings} />}
      />
      <ClientsBar locale={locale} clients={clients} />

      {local && (
        <section className="container-x py-12">
          <p className="max-w-3xl text-[17px] leading-relaxed whitespace-pre-line text-ink/85">{local.localContent}</p>
        </section>
      )}

      {show('problems') && service.problems && service.problems.length > 0 && (
        <section className="bg-soft py-16">
          <div className="container-x">
            <SectionHeading titleA={t.service.problemsTitle} />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {service.problems.map((p) => (
                <li key={p.id ?? p.title} className="card p-6">
                  <Icon name={service.icon} className="size-7 text-violet" />
                  <p className="mt-3 font-bold text-ink">{p.title}</p>
                  {p.text && <p className="mt-1 text-sm text-muted">{p.text}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container-x grid gap-10 py-16 lg:grid-cols-2">
        {show('deliverables') && service.deliverables && service.deliverables.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-ink">{t.service.deliverablesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d.id ?? d.item} className="flex gap-3 text-ink/85">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-violet" aria-hidden="true" />
                  {d.item}
                </li>
              ))}
            </ul>
            {service.pricingNote && <p className="mt-6 rounded-2xl bg-lavande p-4 text-sm text-hooked">{service.pricingNote}</p>}
          </div>
        )}
        {show('methodology') && service.methodology && service.methodology.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-ink">{t.service.methodTitle}</h2>
            <ol className="mt-5 space-y-4">
              {service.methodology.map((m, i) => (
                <li key={m.id ?? m.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-violet text-sm font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-ink">{m.title}</span>
                    {m.text && <span className="text-sm text-muted">{m.text}</span>}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      <WhyHooked locale={locale} max={4} />
      <SectorChips title={t.extra.sectorsTitle} sectors={serviceSectors.length ? serviceSectors : sectors.slice(0, 6)} />
      {relatedCases.length > 0 && (
        <section className="container-x pb-14">
          <h2 className="mb-6 text-xl font-bold text-ink">{t.extra.casesTitle}</h2>
          <CaseStudyCards locale={locale} cases={relatedCases as CaseStudy[]} />
        </section>
      )}

      {show('cities') && !local && cities.length > 0 && (
        <section className="container-x pb-12">
          <div className="bg-panel rounded-[var(--radius-panel)] p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-white">{t.service.citiesTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cities.map((c) => {
                const lp = localFor(c.id)
                return (
                  <li key={c.id}>
                    <Link
                      href={pagePath(locale, lp ? lp.slug : c.slug)}
                      className={`inline-block rounded-full px-4 py-2 text-sm text-white ${lp ? 'bg-violet hover:bg-violet-light' : 'glass hover:bg-white/15'}`}
                    >
                      {lp ? lp.h1 : t.city.eyebrow(c.name)}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {show('related') && relatedList.length > 0 && (
        <section className="bg-soft py-14">
          <div className="container-x">
            <SectionHeading titleA={t.service.relatedTitle} />
            <div className="mt-8">
              <ServiceCards locale={locale} services={relatedList} />
            </div>
          </div>
        </section>
      )}

      {show('faq') && <FAQ locale={locale} faqs={faqs} />}

      {show('form') && (
        <section id="devis" className="scroll-mt-24 bg-[linear-gradient(180deg,#ffffff_0%,#ede9ff_100%)] py-16">
          <div className="container-x max-w-2xl">
            <QuoteForm
              locale={locale}
              t={t.form}
              title={t.service.formTitle}
              sectors={sectors.map((s) => s.name)}
              context={{ sourcePage: path, pageType: local ? 'local-service' : 'service', service: service.title, city: local?.city.name }}
            />
          </div>
        </section>
      )}
      <CTABand locale={locale} />
    </>
  )
}
