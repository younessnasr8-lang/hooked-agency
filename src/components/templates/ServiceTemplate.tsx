import { createAutoLinker } from '@/lib/autolink'
import { GoogleReviews } from '../sections/GoogleReviews'
import { linkPolicy } from '@/lib/linking'
import { centralFaqs, mergeFaqs } from '@/lib/faq'
import { getPostList, getPostsForService } from '@/lib/blog'
import { RelatedLinks } from '../sections/RelatedLinks'
import { AuthoritySection } from '../authority/AuthoritySection'
import { HomeExpertiseSection, localShowcaseFor } from '../authority/HomeExpertise'
import { TOOLS, toolPath } from '@/lib/tools/registry'
import { getPricingIndex } from '@/lib/pricing'
import { chainNeighbours } from '@/lib/serviceChains'
import { pricingPath } from './PricingTemplate'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, Quote } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { City, LocalService, Sector, Service } from '@/payload-types'
import {
  getCaseStudiesForService,
  getCities,
  getClients,
  getExperts,
  getLocalServicesForCity,
  getLocalServicesForService,
  getSectors,
  getServices,
  getSettings,
  getTestimonials,
} from '@/lib/data'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { Hero } from '../sections/Hero'
import {
  Breadcrumbs,
  CaseStudyCards,
  ClientsBar,
  CTABand,
  FAQ,
  SectorChips,
  ServiceCards,
  StatsRow,
  WhyHooked,
} from '../sections/Sections'
import { Button, SectionHeading } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { MediaTile } from '../brand/Brand'
import { QuoteForm } from '../forms/QuoteForm'
import { JsonLd } from '../JsonLd'

type LocalProps = { doc: LocalService; city: City }

const idOf = (v: number | { id: number } | null | undefined) =>
  v == null ? undefined : typeof v === 'object' ? v.id : v
const isPublished = (d: unknown) =>
  typeof d === 'object' && d !== null && (d as { _status?: string })._status === 'published'

/**
 * Template « service » : page nationale, ou page service × ville quand `local` est fourni.
 * Les 24 blocs du master prompt ; chaque bloc sans contenu vérifié est masqué automatiquement.
 */
export async function ServiceTemplate({
  locale,
  service,
  local,
}: {
  locale: Locale
  service: Service
  local?: LocalProps
}) {
  const t = getDictionary(locale)
  const city = local?.city
  // Pages service × ville retenues (agence de communication, agence digitale) : carrousels de l'accueil.
  const showcase = local ? await localShowcaseFor(service.id) : false
  const [
    settings,
    cities,
    clients,
    sectors,
    allServices,
    pagesOfService,
    pagesOfCity,
    relatedCases,
    experts,
    testimonials,
  ] = await Promise.all([
    getSettings(locale),
    getCities(locale),
    getClients(),
    getSectors(locale),
    getServices(locale),
    getLocalServicesForService(locale, service.id),
    city ? getLocalServicesForCity(locale, city.id) : Promise.resolve([] as LocalService[]),
    getCaseStudiesForService(locale, service.id),
    getExperts(locale, service.id),
    getTestimonials(locale),
  ])

  const sec = service.sections ?? {}
  const show = (k: keyof NonNullable<Service['sections']>) => sec[k] !== false
  const serviceName = service.title
  const h1 = local?.doc.h1 ?? service.h1 ?? service.title
  const intro = local?.doc.intro ?? service.intro ?? service.cardDescription
  const directAnswer = local?.doc.directAnswer || service.directAnswer
  const path = pagePath(locale, local?.doc.slug ?? service.slug)
  const linkify = await createAutoLinker(locale, [path])
  const servicesById = new Map(allServices.map((s) => [s.id, s]))

  // Page nationale du service : liée seulement si elle est publiée (jamais de lien vers un brouillon).
  const parentLive = (service as { _status?: string })._status !== 'draft'
  // Bloc 02 — fil d'Ariane : Accueil > Service > Ville
  const crumbs = local
    ? [
        { name: t.common.breadcrumbHome, path: homePath(locale) },
        { name: serviceName, path: pagePath(locale, service.slug) },
        // Hub de la ville (lien), puis la page locale elle-même
        { name: local.city.name, path: pagePath(locale, local.city.slug) },
        { name: `${serviceName} · ${local.city.name}`, path },
      ]
    : [
        { name: t.common.breadcrumbHome, path: homePath(locale) },
        { name: t.nav.services, path: systemPath(locale, 'services') },
        { name: serviceName, path },
      ]

  // Bloc 07 — sous-services : lien uniquement vers une page publiée
  const subServices = (service.subServices ?? [])
    .filter((ss) => ss.available !== false)
    .map((ss) => {
      const target =
        typeof ss.page === 'object' && ss.page ? servicesById.get(ss.page.id) : undefined
      return {
        ...ss,
        href: target && isPublished(target) ? pagePath(locale, target.slug) : undefined,
      }
    })

  // Internal Linking Engine : liens désactivés masqués, ancres manuelles appliquées, liens restants ajoutés
  const node = local
    ? { collection: 'local-services' as const, id: local.doc.id }
    : { collection: 'services' as const, id: service.id }
  const policy = await linkPolicy(locale, node)
  // Blocs 19 & 20 — maillage local (pages publiées uniquement)
  const cityPages = pagesOfCity.filter(
    (p) => p.id !== local?.doc.id && !policy.isDisabled('local-services', p.id),
  )
  const otherCitiesLocal = pagesOfService.filter(
    (p) => p.id !== local?.doc.id && !policy.isDisabled('local-services', p.id),
  )
  const localByCity = new Map(pagesOfService.map((p) => [idOf(p.city as number), p]))

  // Même catégorie : relation « Catégorie » (dashboard) d'abord, ancienne clé en repli
  const catId = (x: Service) => (typeof x.serviceCategory === 'object' && x.serviceCategory ? x.serviceCategory.id : x.serviceCategory)
  const sameCategory = (a: Service, b: Service) => (catId(a) && catId(b) ? catId(a) === catId(b) : a.category === b.category)
  const related =
    (
      service.relatedServices?.filter((s) => typeof s === 'object') as Service[] | undefined
    )?.filter((s) => s._status !== 'draft') ?? []
  // Maillage bidirectionnel : relations explicites, étapes voisines des chaînes commerciales, puis services qui
  // citent celui-ci comme complémentaire (relation inverse). Plafonné pour rester sélectif.
  const relId = (r: unknown) => (typeof r === 'object' && r ? (r as { id: number }).id : (r as number))
  const frServices = await getServices('fr')
  const frIdBySlug = new Map(frServices.map((x) => [x.slug, x.id]))
  const svcById = new Map(allServices.map((x) => [x.id, x]))
  const chained = chainNeighbours(frServices.find((x) => x.id === service.id)?.slug)
    .map((sl) => svcById.get(frIdBySlug.get(sl) ?? -1))
    .filter((x): x is Service => Boolean(x))
  const reverse = allServices.filter(
    (x) => x.id !== service.id && (x.relatedServices ?? []).some((r) => relId(r) === service.id),
  )
  const base = related.length
    ? related
    : allServices.filter((s) => s.id !== service.id && sameCategory(s, service)).slice(0, 3)
  const relatedList = [...base, ...chained, ...reverse]
    .filter((s, i, arr) => s.id !== service.id && s._status !== 'draft' && arr.findIndex((y) => y.id === s.id) === i)
    .filter((s) => !policy.isDisabled('services', s.id))
    .slice(0, Math.max(base.length, 9))
  // Autres prestations dans la ville : services complémentaires, puis même catégorie, puis le reste ; 12 au plus, la page
  // ville (toujours liée à la suite) présente l’ensemble.
  const cityRank = (p: LocalService) => {
    const s = svcById.get(relId(p.service))
    const i = relatedList.findIndex((x) => x.id === s?.id)
    return i >= 0 ? i : s && sameCategory(s, service) ? 100 : 200
  }
  const sameCity = cityPages.sort((a, b) => cityRank(a) - cityRank(b)).slice(0, 12)
  const shownHrefs = [
    path,
    pagePath(locale, service.slug),
    ...(local ? [pagePath(locale, local.city.slug)] : []),
    ...sameCity.map((p) => pagePath(locale, p.slug)),
    ...pagesOfService.map((p) => pagePath(locale, p.slug)),
    ...cities.map((c) => pagePath(locale, c.slug)),
    ...relatedList.map((s) => pagePath(locale, s.slug)),
  ]
  // Outils gratuits liés à ce service (registre indexé par slug FR)
  const frSlug = (await getServices('fr')).find((x) => x.id === service.id)?.slug
  // Page tarifs : services publiés ayant une définition (sinon la page tarifs renvoie 404)
  const pricingDef = service._status === 'published' ? (await getPricingIndex()).get(service.id) : undefined
  const hasPricing = Boolean(pricingDef)
  const toolLinks = TOOLS.filter((x) => x.service && x.service === frSlug).map((x) => ({
    href: toolPath(locale, x),
    label: x.loc[locale].title,
  }))
  const extraLinks = [...(await policy.extra(shownHrefs)), ...toolLinks]
  // Secteurs : relation explicite, puis secteurs (page active) qui recommandent ce service (relation inverse)
  const serviceSectors = [
    ...((service.sectors?.filter((x) => typeof x === 'object') as Sector[] | undefined) ?? []),
    ...sectors.filter((x) => x.pageEnabled && (x.recommendedServices ?? []).some((r) => relId(r) === service.id)),
  ]
    .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i)
    .slice(0, 12)
  const ownFaqs = local?.doc.faqs?.length ? local.doc.faqs : service.faqs
  const faqs = mergeFaqs(
    ownFaqs,
    await centralFaqs(
      locale,
      local ? { service: service.id, city: local.city.id } : { service: service.id },
    ),
  )
  // Prestations masquées depuis le dashboard (ex. radio, événementiel) : jamais affichées
  const deliverables = (service.deliverables ?? []).filter((d) => d.available !== false)
  const localSectors = local?.doc.localSectors ?? []
  const localProblems = local?.doc.localProblems ?? []
  const localSolutions = local?.doc.localSolutions ?? []
  const problems = localProblems.length ? localProblems : (service.problems ?? [])
  // Articles Hooked Insights publiés : choisis sur la page locale, sinon ceux liés au service
  const chosen = (local?.doc.relatedArticles ?? []).filter(
    (a) => typeof a === 'object' && isPublished(a),
  ) as {
    id: number
    title: string
    slug: string
  }[]
  // Articles choisis : seulement ceux publiés dans cette langue (le repli de langue donnerait un lien vers une 404).
  const inLocale = chosen.length ? new Set((await getPostList(locale, undefined, 200)).map((p) => p.id)) : null
  const own = inLocale ? chosen.filter((a) => inLocale.has(a.id)) : []
  const articles = own.length ? own : await getPostsForService(locale, service.id)
  const pricing = service.pricing
  // Facteurs et prestations : saisie CMS, sinon définition de la page tarifs (services de l'architecture 77)
  const pricingFactors = pricing?.factors?.length ? pricing.factors : (pricingDef?.loc[locale].factors ?? [])
  const pricingIncluded = pricing?.included?.length ? pricing.included : (pricingDef?.loc[locale].included ?? [])
  const showPricing = Boolean(
    pricingFactors.length ||
    pricingIncluded.length ||
    (pricing?.rangesValidated && pricing.ranges?.length),
  )

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(local && !parentLive ? crumbs.filter((_, i) => i !== 1) : crumbs),
          serviceJsonLd({
            name: h1,
            description: directAnswer || intro,
            path,
            areaServed: city ? [city.name] : cities.map((c) => c.name),
            locale,
            dateModified: ((local?.doc ?? service) as { contentReviewedAt?: string | null }).contentReviewedAt,
          }),
          faqJsonLd(faqs),
        ]}
      />

      {/* Bloc 03 — Hero */}
      <Hero
        compact
        breadcrumbs={
          <Breadcrumbs
            items={crumbs.map((c, i) => ({
              name: c.name,
              href:
                i < crumbs.length - 1 && !(local && i === 1 && !parentLive) ? c.path : undefined,
            }))}
          />
        }
        eyebrow={city ? `${serviceName} · ${city.name}` : t.service.eyebrow}
        title={<span>{h1}</span>}
        lead={intro}
        actions={
          <>
            <Button href="#devis">{t.nav.quote}</Button>
            <Button href="#prestations" variant="light" icon="play">
              {t.page.secondaryCta}
            </Button>
          </>
        }
        footer={<StatsRow settings={settings} />}
        badge={city ? { title: city.name, subtitle: 'Maroc', href: pagePath(locale, city.slug) } : undefined}
        image={(local?.city as City | undefined)?.heroImage || service.heroImage}
      />

      {/* Bloc 04 — Preuve sociale (masquée si rien de vérifié) */}
      <ClientsBar locale={locale} clients={clients} />

      {/* Bloc 05 — Réponse directe */}
      {directAnswer && (
        <section className="container-x pt-12">
          <div className="rounded-[var(--radius-card)] border-s-4 border-violet bg-lavande/60 p-6 sm:p-8">
            <h2 className="text-sm font-bold tracking-wide text-violet uppercase rtl:tracking-normal">
              {t.page.inBrief}
            </h2>
            <p className="mt-2 text-[17px] leading-relaxed text-ink">{linkify(directAnswer)}</p>
          </div>
        </section>
      )}

      {/* Présentation directe de Hooked (page locale) */}
      {local?.doc.aboutHooked && (
        <section className="container-x pt-12">
          <h2 className="text-2xl font-bold text-ink">{t.page.aboutTitle}</h2>
          <p className="mt-3 max-w-3xl text-[16px] leading-relaxed whitespace-pre-line text-ink/85">
            {linkify(local.doc.aboutHooked)}
          </p>
        </section>
      )}

      {/* Bloc 08 — Expertise locale */}
      {local && (
        <section className="container-x py-12">
          <div className="grid gap-8 rounded-[var(--radius-panel)] border border-line bg-white p-7 sm:p-10 lg:grid-cols-[1fr_300px]">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                {t.page.localTitle(serviceName, local.city.name)}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed whitespace-pre-line text-ink/85">
                {linkify(local.doc.localContent, 3)}
              </p>
              <p className="mt-4 text-sm text-muted">
                {local.city.isHeadquarters ? t.city.basedIn : t.city.servesFrom(local.city.name)}
              </p>
            </div>
            {local.city.areas && local.city.areas.length > 0 && (
              <ul className="flex flex-wrap content-start gap-2">
                {local.city.areas.map((a) => (
                  <li
                    key={a}
                    className="inline-flex items-center gap-1 rounded-full bg-lavande px-3 py-1 text-sm font-medium text-hooked"
                  >
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Bloc 07 — Sous-services */}
      {subServices.length > 0 && (
        <section id="prestations" className="container-x scroll-mt-24 py-12">
          <SectionHeading titleA={t.page.subServicesTitle(serviceName)} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {subServices.map((ss) => {
              const img = typeof ss.image === 'object' && ss.image?.url ? ss.image : null
              const inner = (
                <>
                  {img ? (
                    <MediaTile
                      image={img}
                      alt={img.alt || ss.title}
                      className="-mx-5 -mt-5 mb-4 aspect-[16/10] rounded-t-[var(--radius-card)]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <Icon name={service.icon} className="size-7 text-violet" />
                  )}
                  <h3 className="mt-3 font-bold text-ink">{ss.title}</h3>
                  {ss.text && <p className="mt-1 text-sm text-muted">{ss.href ? ss.text : linkify(ss.text, 1)}</p>}
                  {ss.href && (
                    <ArrowRight className="flip-rtl mt-3 size-4 text-violet" aria-hidden="true" />
                  )}
                </>
              )
              return (
                <li key={ss.id ?? ss.title}>
                  {ss.href ? (
                    <Link href={ss.href} className="card card-hover block h-full overflow-hidden p-5">
                      {inner}
                    </Link>
                  ) : (
                    <div className="card h-full overflow-hidden p-5">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Expertise sectorielle locale (tissu économique, pas des références) */}
      {localSectors.length > 0 && (
        <section className="container-x py-12">
          <SectionHeading titleA={t.page.sectorsLocalTitle(local!.city.name)} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localSectors.map((x) => {
              // Titre identique à un secteur publié : lien vers sa page
              const sec = sectors.find((s) => s.pageEnabled && s.slug && s.name.trim().toLowerCase() === x.title.trim().toLowerCase())
              return (
              <li key={x.id ?? x.title} className="card p-6">
                <h3 className="font-bold text-ink">
                  {sec ? <Link href={pagePath(locale, sec.slug!)} className="hover:text-violet">{x.title}</Link> : x.title}
                </h3>
                {x.text && <p className="mt-2 text-sm leading-relaxed text-muted">{linkify(x.text, 1)}</p>}
              </li>
              )
            })}
          </ul>
          <p className="mt-4 text-xs text-muted">{t.page.sectorsLocalNote}</p>
        </section>
      )}

      {/* Bloc 09 — Problématiques (locales si renseignées) et solutions */}
      {show('problems') && problems.length > 0 && (
        <section
          id={subServices.length ? undefined : 'prestations'}
          className="bg-soft scroll-mt-24 py-16"
        >
          <div className="container-x">
            <SectionHeading
              titleA={
                local && localProblems.length
                  ? t.page.problemsLocalTitle(local.city.name)
                  : t.service.problemsTitle
              }
            />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {problems.map((p) => (
                <li key={p.id ?? p.title} className="card p-6">
                  <Icon name={service.icon} className="size-7 text-violet" />
                  <h3 className="mt-3 font-bold text-ink">{p.title}</h3>
                  {p.text && <p className="mt-1 text-sm text-muted">{linkify(p.text, 1)}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {localSolutions.length > 0 && (
        <section className="container-x py-14">
          <SectionHeading titleA={t.page.solutionsTitle} />
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {localSolutions.map((x, i) => (
              <li key={x.id ?? x.title} className="card flex gap-4 p-6">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lavande text-sm font-bold text-hooked">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-bold text-ink">{x.title}</span>
                  {x.text && (
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{linkify(x.text, 1)}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Bloc 10 — Pourquoi Hooked */}
      <WhyHooked locale={locale} max={6} city={city?.name} />

      {/* Blocs 11 & 12 — Méthode et livrables */}
      <section className="container-x grid gap-10 py-16 lg:grid-cols-2">
        {show('methodology') && service.methodology && service.methodology.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-ink">{t.service.methodTitle}</h2>
            <ol className="mt-5 space-y-4">
              {service.methodology.map((m, i) => (
                <li key={m.id ?? m.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-violet text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{m.title}</span>
                    {m.text && <span className="text-sm text-muted">{linkify(m.text, 1)}</span>}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
        {show('deliverables') && deliverables.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-ink">{t.service.deliverablesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {deliverables.map((d) => (
                <li key={d.id ?? d.item} className="flex gap-3 text-ink/85">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-violet" aria-hidden="true" />
                  {d.item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Bloc 13 — Études de cas */}
      {relatedCases.length > 0 && (
        <section className="container-x pb-14">
          <h2 className="mb-6 text-2xl font-bold text-ink">{t.extra.casesTitle}</h2>
          <CaseStudyCards locale={locale} cases={relatedCases} />
        </section>
      )}

      {/* Bloc 14 — Secteurs */}
      <SectorChips
        title={t.extra.sectorsTitle}
        locale={locale}
        sectors={serviceSectors.length ? serviceSectors : sectors.slice(0, 6)}
      />

      {/* Bloc 15 — Équipe (masqué si aucun expert publié) */}
      {experts.length > 0 && (
        <section className="container-x pb-14">
          <h2 className="mb-6 text-2xl font-bold text-ink">{t.page.expertsTitle}</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {experts.map((e) => (
              <li key={e.id} className="card overflow-hidden">
                {typeof e.photo === 'object' && e.photo?.url ? (
                  <MediaTile image={e.photo} alt={e.name} tone="night" className="aspect-square" />
                ) : (
                  <div
                    className="bg-panel grid aspect-square place-items-center"
                    aria-hidden="true"
                  >
                    <span className="text-gradient text-6xl font-bold">{e.name.slice(0, 1)}</span>
                  </div>
                )}
                <div className="p-4">
                  <p className="font-bold text-ink">{e.name}</p>
                  <p className="text-sm text-muted">{e.jobTitle}</p>
                  {e.linkedin && (
                    <a
                      href={e.linkedin}
                      rel="noopener"
                      target="_blank"
                      className="mt-2 inline-flex items-center gap-1 text-sm text-violet"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" /> LinkedIn
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Bloc 16 — Tarifs (fourchettes affichées seulement si validées) */}
      {showPricing && (
        <section className="container-x pb-14">
          <div className="bg-panel grid gap-8 rounded-[var(--radius-panel)] p-7 text-white sm:p-10 lg:grid-cols-3">
            <div>
              <h2 className="text-2xl font-bold">{t.page.pricingTitle}</h2>
              <p className="mt-3 text-sm text-white/80">
                {service.pricingNote || t.page.pricingOnQuote}
              </p>
              <Button href="#devis" variant="light" className="mt-6">
                {t.page.pricingCta}
              </Button>
              {/* Lien vers la page tarif seulement si le service est publié : sinon la page tarif renvoie 404 */}
              {hasPricing && (
                <p className="mt-4 text-sm">
                  <Link
                    href={pricingPath(locale, service.slug)}
                    className="font-semibold text-white underline underline-offset-4 hover:text-violet-light"
                  >
                    {t.pricingPage.open}
                  </Link>
                </p>
              )}
            </div>
            {pricingFactors.length > 0 && (
              <div>
                <h3 className="font-semibold text-violet-light">{t.page.pricingFactors}</h3>
                <ul className="mt-3 space-y-2 text-sm text-white/85">
                  {pricingFactors.map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-violet-light"
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              {pricing?.rangesValidated && pricing.ranges && pricing.ranges.length > 0 ? (
                <dl className="space-y-3">
                  <p className="text-xs text-white/70">{t.page.pricingExcl}</p>
                  {pricing.ranges.map((r) => (
                    <div key={r.id ?? r.label} className="glass rounded-xl px-4 py-3">
                      <dt className="text-sm text-white/75">{r.label}</dt>
                      <dd className="font-bold">{r.price}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                pricingIncluded.length > 0 && (
                  <>
                    <h3 className="font-semibold text-violet-light">{t.page.pricingIncluded}</h3>
                    <ul className="mt-3 space-y-2 text-sm text-white/85">
                      {pricingIncluded.map((f) => (
                        <li key={f} className="flex gap-2">
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-violet-light"
                            aria-hidden="true"
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {!showPricing && local && (
        <section className="container-x pb-14">
          <div className="bg-panel flex flex-col items-start gap-5 rounded-[var(--radius-panel)] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-bold">{t.page.quoteOnlyTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm text-white/80">{t.page.quoteOnlyText}</p>
            </div>
            <Button href="#devis" variant="light">
              {t.page.pricingCta}
            </Button>
          </div>
        </section>
      )}

      {/* Bloc 18 — Témoignages (vérifiés uniquement) */}
      {testimonials.length > 0 && (
        <section className="container-x pb-14">
          <h2 className="mb-6 text-2xl font-bold text-ink">{t.page.testimonialsTitle}</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {testimonials.map((tm) => (
              <li key={tm.id} className="card p-6">
                <Quote className="size-6 text-violet" aria-hidden="true" />
                <p className="mt-3 text-ink/85">{tm.quote}</p>
                <p className="mt-4 text-sm font-semibold text-ink">
                  {tm.author}
                  {tm.company ? ` — ${tm.company}` : ''}
                </p>
                {tm.source && <p className="text-xs text-muted">{tm.source}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Bloc 18 bis — Avis Google liés à ce service (choisis dans Hooked OS, à jour, attribués) */}
      <GoogleReviews locale={locale} filter={{ service: service.id }} limit={6} id={`google-reviews-${service.id}`} />

      {/* Bloc 19 — Autres services dans la même ville */}
      {local && (
        <section className="container-x pb-12">
          <h2 className="text-2xl font-bold text-ink">{t.page.sameCityTitle(local.city.name)}</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {sameCity.map((p) => (
              <li key={p.id}>
                <Link
                  href={pagePath(locale, p.slug)}
                  className="inline-block rounded-full border border-violet/40 px-4 py-2 text-sm font-medium text-violet hover:bg-violet hover:text-white"
                >
                  {policy.anchorFor('local-services', p.id) ?? p.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={pagePath(locale, local.city.slug)}
                className="inline-block rounded-full bg-violet px-4 py-2 text-sm font-medium text-white hover:bg-hooked"
              >
                {t.page.cityPage(local.city.name)}
              </Link>
            </li>
          </ul>
        </section>
      )}

      {/* Bloc 20 — Même service dans les autres villes + service national */}
      {show('cities') && cities.length > 0 && (
        <section className="container-x pb-12">
          <div className="bg-panel rounded-[var(--radius-panel)] p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-white">
              {local ? t.page.otherCitiesTitle(serviceName) : t.service.citiesTitle}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {local && parentLive && (
                <li>
                  <Link
                    href={pagePath(locale, service.slug)}
                    className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-lavande"
                  >
                    {t.page.nationalLink(serviceName)}
                  </Link>
                </li>
              )}
              {cities
                .filter((c) => c.id !== city?.id)
                .map((c) => {
                  const lp0 = localByCity.get(c.id)
                  const lp = lp0 && !policy.isDisabled('local-services', lp0.id) ? lp0 : undefined
                  return (
                    <li key={c.id}>
                      <Link
                        href={pagePath(locale, lp ? lp.slug : c.slug)}
                        className={`inline-block rounded-full px-4 py-2 text-sm text-white ${lp ? 'bg-violet hover:bg-violet-light' : 'glass hover:bg-white/15'}`}
                      >
                        {lp
                          ? (policy.anchorFor('local-services', lp.id) ?? lp.h1)
                          : t.city.eyebrow(c.name)}
                      </Link>
                    </li>
                  )
                })}
            </ul>
            {local && otherCitiesLocal.length === 0 && (
              <p className="mt-3 text-xs text-white/60">{t.city.servesFrom(local.city.name)}</p>
            )}
          </div>
        </section>
      )}

      {/* Services complémentaires (sémantique) */}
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

      {/* Articles associés (publiés uniquement) */}
      {articles.length > 0 && (
        <section className="container-x py-12">
          <h2 className="text-2xl font-bold text-ink">{t.page.articlesTitle}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {articles.map((a) => (
              <li key={a.id} className="card card-hover relative p-5 focus-within:ring-2 focus-within:ring-violet">
                <Link
                  href={pagePath(locale, `blog/${a.slug}`)}
                  className="font-semibold text-ink after:absolute after:inset-0 hover:text-violet focus-visible:outline-none"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Agence de communication / agence digitale × ville : carrousels de l'accueil, sans répéter leurs projets dessous. */}
      {showcase ? <HomeExpertiseSection locale={locale} context="local" /> : null}
      <AuthoritySection locale={locale} ctx={{ service: service.id, city: local?.city.id }} id={`realisations-service-${service.id}`} withoutShowcased={showcase} />
      <RelatedLinks title={t.common.alsoExplore} links={extraLinks} />

      {/* Bloc 22 — FAQ */}
      {show('faq') && <FAQ locale={locale} faqs={faqs.map((f) => ({ ...f, answer: linkify(f.answer, 1) }))} />}

      {/* Bloc 23 — Formulaire */}
      {show('form') && (
        <section
          id="devis"
          className="scroll-mt-24 bg-[linear-gradient(180deg,#ffffff_0%,#ede9ff_100%)] py-16"
        >
          <div className="container-x max-w-3xl">
            <QuoteForm
              locale={locale}
              t={t.form}
              title={t.service.formTitle}
              sectors={sectors.map((s) => s.name)}
              cities={cities.map((c) => c.name)}
              services={allServices.map((s) => s.title)}
              context={{
                sourcePage: path,
                pageType: local ? 'local-service' : 'service',
                // Demande d'audit : pages des services d'audit (slug français stable dans les 3 langues)
                intent: frSlug?.startsWith('audit-') ? 'audit' : undefined,
                service: serviceName,
                city: city?.name,
              }}
            />
          </div>
        </section>
      )}
      <CTABand locale={locale} />
    </>
  )
}
