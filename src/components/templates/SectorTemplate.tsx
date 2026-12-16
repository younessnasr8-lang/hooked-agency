import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { Sector, Service } from '@/payload-types'
import { getCities, getServices } from '@/lib/data'
import { linkPolicy } from '@/lib/linking'
import { centralFaqs, mergeFaqs } from '@/lib/faq'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo'
import { createAutoLinker } from '@/lib/autolink'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { QuoteForm } from '../forms/QuoteForm'
import { JsonLd } from '../JsonLd'
import { Hero } from '../sections/Hero'
import { RelatedLinks } from '../sections/RelatedLinks'
import { AuthoritySection } from '../authority/AuthoritySection'
import { Breadcrumbs, FAQ, MethodSteps, ServiceCards } from '../sections/Sections'
import { Button } from '../ui/Button'
import Link from 'next/link'

/** Villes accompagnées depuis Casablanca : liens vers les hubs, sans prétendre à un bureau local. */
const SECTOR_CITIES: Record<Locale, { title: string; lead: (s: string) => string; link: (c: string) => string }> = {
  fr: {
    title: 'Accompagnement dans tout le Maroc',
    lead: (s) => `Basée à Casablanca, Hooked Agency accompagne les acteurs du secteur ${s} dans tout le Maroc.`,
    link: (c) => `Marketing digital à ${c}`,
  },
  en: {
    title: 'Support across Morocco',
    lead: (s) => `Based in Casablanca, Hooked Agency supports ${s} businesses across Morocco.`,
    link: (c) => `Digital marketing in ${c}`,
  },
  ar: {
    title: 'مواكبة في جميع أنحاء المغرب',
    lead: (s) => `انطلاقا من الدار البيضاء، تواكب Hooked Agency الفاعلين في قطاع ${s} في جميع أنحاء المغرب.`,
    link: (c) => `التسويق الرقمي في ${c}`,
  },
}

/** Page secteur : enjeux, approche, services recommandés, FAQ, maillage automatique, devis. */
const MORE_SERVICES: Record<Locale, string> = {
  fr: 'Autres services utiles à ce secteur',
  en: 'Other relevant services for this sector',
  ar: 'خدمات أخرى مفيدة لهذا القطاع',
}

export async function SectorTemplate({ locale, sector }: { locale: Locale; sector: Sector }) {
  const t = getDictionary(locale)
  const cities = await getCities(locale)
  const path = pagePath(locale, sector.slug)
  const linkify = await createAutoLinker(locale, [path])
  const h1 = sector.h1 || sector.name
  const recommended = (
    (sector.recommendedServices ?? []).filter((s) => typeof s === 'object') as Service[]
  ).filter((s) => s._status !== 'draft')
  // Relation inverse : services publiés qui citent ce secteur dans le CMS (lien saisi, jamais déduit), après les
  // services recommandés ; plafonné pour rester lisible.
  const citing = (await getServices(locale)).filter((s) =>
    (s.sectors ?? []).some((x) => (typeof x === 'object' ? x?.id : x) === sector.id),
  )
  const allServices = [...recommended, ...citing].filter((s, i, arr) => arr.findIndex((y) => y.id === s.id) === i)
  const services = allServices.slice(0, Math.max(recommended.length, 12))
  const moreServices = allServices.slice(services.length)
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
            {moreServices.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-ink">{MORE_SERVICES[locale]}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                  {moreServices.map((s) => (
                    <li key={s.id}>
                      <Link className="text-ink/85 hover:text-violet hover:underline" href={pagePath(locale, s.slug)}>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
      {cities.length > 0 && (
        <section className="container-x py-12" aria-labelledby="sector-cities">
          <h2 id="sector-cities" className="text-2xl font-bold text-ink">
            {SECTOR_CITIES[locale].title}
          </h2>
          <p className="mt-2 max-w-3xl text-muted">{SECTOR_CITIES[locale].lead(sector.name)}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.id}>
                <Link
                  href={pagePath(locale, c.slug)}
                  className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm text-ink transition hover:border-violet hover:text-violet"
                >
                  {SECTOR_CITIES[locale].link(c.name)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <MethodSteps locale={locale} />
      <AuthoritySection locale={locale} ctx={{ sector: sector.id }} id={`realisations-secteur-${sector.id}`} />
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
