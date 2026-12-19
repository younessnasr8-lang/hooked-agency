import { linkPolicy } from '@/lib/linking'
import { centralFaqs, mergeFaqs } from '@/lib/faq'
import { RelatedLinks } from '../sections/RelatedLinks'
import { AuthoritySection } from '../authority/AuthoritySection'
import { HomeExpertiseSection } from '../authority/HomeExpertise'
import Link from 'next/link'
import { CalendarCheck, MessageCircle, Receipt } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { City, Sector } from '@/payload-types'
import {
  getCaseStudies,
  getCities,
  getClients,
  getLocalServicesForCity,
  getSectors,
  getServiceCategories,
  getServices,
  getSettings,
} from '@/lib/data'
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '@/lib/seo'
import { createAutoLinker } from '@/lib/autolink'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { Hero } from '../sections/Hero'
import {
  Breadcrumbs,
  CaseStudyBanner,
  ClientsBar,
  ExploreLinks,
  FAQ,
  MethodSteps,
  SectorsBand,
  StatsRow,
  WhyHooked,
} from '../sections/Sections'
import { ServiceCards } from '../sections/Sections'
import { Button, SectionHeading } from '../ui/Button'
import { QuoteForm } from '../forms/QuoteForm'
import { InfinityRibbon } from '../brand/Brand'
import { JsonLd } from '../JsonLd'

export async function CityTemplate({ locale, city }: { locale: Locale; city: City }) {
  const t = getDictionary(locale)
  const [settings, featured, cities, clients, cases, allSectors, localServices, allServices, categories] =
    await Promise.all([
      getSettings(locale),
      getServices(locale, true),
      getCities(locale),
      getClients(),
      getCaseStudies(locale, city.id, 1),
      getSectors(locale),
      getLocalServicesForCity(locale, city.id),
      getServices(locale),
      getServiceCategories(locale),
    ])
  const faqs = mergeFaqs(city.faqs, await centralFaqs(locale, { city: city.id }))
  const policy = await linkPolicy(locale, { collection: 'cities', id: city.id })
  const extraLinks = await policy.extra([
    pagePath(locale, city.slug),
    ...cities.map((c) => pagePath(locale, c.slug)),
    ...localServices.map((l) => pagePath(locale, l.slug)),
    ...featured.map((s) => pagePath(locale, s.slug)),
  ])
  const sectors = (city.sectors?.filter((s) => typeof s === 'object') as Sector[] | undefined)
    ?.length
    ? (city.sectors as Sector[])
    : allSectors
  // Une carte service pointe vers la page « service × ville » si elle est publiée, sinon vers la page nationale.
  const servicesForCity = featured.map((s) => {
    const local = localServices.find(
      (ls) => (typeof ls.service === 'object' ? ls.service.id : ls.service) === s.id,
    )
    return local ? { ...s, slug: local.slug, title: local.h1 || s.title } : s
  })
  // Toutes les prestations publiées dans la ville, rangées par catégorie de services (ordre du dashboard)
  const svcById = new Map(allServices.map((s) => [s.id, s]))
  const idOf = (x: unknown) => (typeof x === 'object' && x ? (x as { id: number }).id : (x as number))
  const orderOf = (ls: (typeof localServices)[number]) => svcById.get(idOf(ls.service))?.order ?? 999
  const localGroups = [...categories.map((c) => ({ id: c.id, name: c.name })), { id: 0, name: t.nav.services }]
    .map((c) => ({
      ...c,
      items: localServices
        .filter((ls) => !policy.isDisabled('local-services', ls.id))
        .filter((ls) => {
          const cat = idOf(svcById.get(idOf(ls.service))?.serviceCategory)
          return c.id === 0 ? !categories.some((x) => x.id === cat) : cat === c.id
        })
        .sort((a, b) => orderOf(a) - orderOf(b)),
    }))
    .filter((c) => c.items.length > 0)
  const path = pagePath(locale, city.slug)
  const linkify = await createAutoLinker(locale, [path])
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: t.nav.cities, path: systemPath(locale, 'cities') },
    { name: t.city.eyebrow(city.name), path },
  ]

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          faqJsonLd(faqs),
          city.isHeadquarters ? organizationJsonLd(settings, locale) : null,
        ]}
      />
      <Hero
        image={city.heroImage}
        breadcrumbs={
          <Breadcrumbs
            items={crumbs.map((c, i) => ({
              name: c.name,
              href: i < crumbs.length - 1 ? c.path : undefined,
            }))}
          />
        }
        eyebrow={t.city.eyebrow(city.name)}
        title={
          <>
            {t.city.titleA} <span className="text-gradient">{t.city.titleB(city.name)}</span>
          </>
        }
        lead={city.intro}
        actions={
          <>
            <Button href="#devis">{t.nav.quote}</Button>
            <Button href="#contexte" variant="light" icon="play">
              {t.home.secondaryCta}
            </Button>
          </>
        }
        footer={<StatsRow settings={settings} />}
        badge={{ title: city.name, subtitle: 'Maroc' }}
      />

      <ClientsBar locale={locale} clients={clients} />

      <section className="bg-soft py-16">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.city.servicesEyebrow(city.name)}
            titleA={t.city.servicesTitleA}
            titleB={city.name}
          />
          <div className="mt-10">
            <ServiceCards locale={locale} services={servicesForCity} layout="stack" />
          </div>
          {localGroups.length > 0 && (
            <nav aria-labelledby="prestations-ville" data-local-services className="mt-12">
              <h2 id="prestations-ville" className="text-2xl font-bold text-ink">
                {t.city.allServicesTitle(city.name)}
              </h2>
              <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                {localGroups.map((g) => (
                  <div key={g.id}>
                    <h3 className="text-sm font-bold text-hooked">{g.name}</h3>
                    <ul className="mt-3 space-y-2">
                      {g.items.map((ls) => (
                        <li key={ls.id}>
                          <Link href={pagePath(locale, ls.slug)} className="text-[15px] text-ink/80 hover:text-violet hover:underline">
                            {policy.anchorFor('local-services', ls.id) ?? ls.h1}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          )}
        </div>
      </section>

      {/* Contexte local : contenu propre à chaque ville (règle anti-duplication) */}
      <section id="contexte" className="container-x scroll-mt-24 py-12">
        <div className="grid gap-8 rounded-[var(--radius-panel)] border border-line bg-white p-7 sm:p-10 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="eyebrow">{t.city.eyebrow(city.name)}</p>
            <p className="mt-4 text-[17px] leading-relaxed whitespace-pre-line text-ink/85">
              {linkify(city.localContext, 4)}
            </p>
            <p className="mt-4 text-sm text-muted">
              {city.isHeadquarters ? t.city.basedIn : t.city.servesFrom(city.name)}
            </p>
          </div>
          {city.areas && city.areas.length > 0 && (
            <ul className="flex flex-wrap content-start gap-2">
              {city.areas.map((a) => (
                <li
                  key={a}
                  className="rounded-full bg-lavande px-3 py-1 text-sm font-medium text-hooked"
                >
                  {a}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {(city.challenges?.length ?? 0) > 0 && (
        <section className="container-x py-10" aria-labelledby="city-challenges">
          <h2 id="city-challenges" className="text-2xl font-bold text-ink sm:text-3xl">
            {t.city.challengesTitle(city.name)}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {city.challenges!.map((c) => (
              <li key={c.id ?? c.title} className="card p-6">
                <h3 className="font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{linkify(c.text, 1)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {(city.playbooks?.length ?? 0) > 0 && (
        <section className="bg-soft py-12" aria-labelledby="city-playbooks">
          <div className="container-x">
            <h2 id="city-playbooks" className="text-2xl font-bold text-ink sm:text-3xl">
              {t.city.playbooksTitle(city.name)}
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {city.playbooks!.map((c) => (
                <li
                  key={c.id ?? c.title}
                  className="rounded-[var(--radius-card)] border border-line bg-white p-6"
                >
                  <h3 className="font-semibold text-hooked">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{linkify(c.text, 1)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {city.howWeWork && (
        <section className="container-x py-10" aria-labelledby="city-how">
          <h2 id="city-how" className="text-2xl font-bold text-ink">
            {t.city.howWeWorkTitle(city.name)}
          </h2>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink/85">{linkify(city.howWeWork, 3)}</p>
        </section>
      )}
      <SectorsBand locale={locale} sectors={sectors} eyebrow={t.city.sectorsEyebrow(city.name)} />
      <CaseStudyBanner locale={locale} study={cases[0]} />
      <MethodSteps locale={locale} />
      <WhyHooked locale={locale} city={city.name} />
      <ExploreLinks
        locale={locale}
        cities={cities.filter((c) => !policy.isDisabled('cities', c.id))}
        currentCityId={city.id}
      />
      {/* Agence marketing digital × ville : les quatre carrousels de l'accueil (réglage Hooked OS), puis les seules
          réalisations liées à la ville qui n'y figurent pas déjà. */}
      <HomeExpertiseSection locale={locale} context="local" />
      <AuthoritySection locale={locale} ctx={{ city: city.id }} id={`realisations-ville-${city.id}`} withoutShowcased />
      <RelatedLinks title={t.common.alsoExplore} links={extraLinks} />
      <FAQ locale={locale} faqs={faqs?.map((f) => ({ ...f, answer: linkify(f.answer, 1) }))} />

      <section
        id="devis"
        className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f7f8fc_0%,#ede9ff_100%)] py-16"
      >
        <InfinityRibbon
          id="cityform"
          className="absolute -start-24 -bottom-16 w-[420px] opacity-25"
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1fr_520px] lg:items-center">
          <div>
            <h2 className="text-[32px] leading-tight font-bold text-ink sm:text-[38px]">
              {t.city.formTitleA}{' '}
              <span className="text-gradient-dark">{t.city.formTitleB(city.name)}</span>
            </h2>
            <p className="mt-3 max-w-md text-muted">{t.city.formText}</p>
            <ul className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-ink">
              {[CalendarCheck, MessageCircle, Receipt].map((I, i) => (
                <li key={i} className="inline-flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full border border-violet/40">
                    <I className="size-4 text-violet" aria-hidden="true" />
                  </span>
                  {t.city.perks[i]}
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm
            locale={locale}
            t={t.form}
            title={t.form.title}
            sectors={allSectors.map((s) => s.name)}
            cities={cities.map((c) => c.name)}
            services={allServices.map((s) => s.title)}
            context={{ sourcePage: path, pageType: 'city', city: city.name }}
          />
        </div>
      </section>
    </>
  )
}
