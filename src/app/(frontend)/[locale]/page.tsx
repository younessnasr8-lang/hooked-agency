import { resourceVisibility } from '@/lib/resources'
import { getPostList } from '@/lib/blog'
import type { Metadata } from 'next'
import { GoogleReviews } from '@/components/sections/GoogleReviews'
import { loadSiteConfig } from '@/lib/siteConfig'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import {
  getCaseStudies,
  getCities,
  getClients,
  getSectors,
  getServices,
  getSettings,
  getSystemPageLinks,
} from '@/lib/data'
import { buildMetadata, faqJsonLd, organizationJsonLd, websiteJsonLd, systemMeta } from '@/lib/seo'
import { HOME } from '@/content/home'
import {
  HomeEcosystem,
  HomeIntro,
  HomeLeads,
  HomeSectorLinks,
  HomeSeoGeo,
  HomeTech,
} from '@/components/templates/HomeSections'
import { alternatesForHome, homePath, pagePath, systemPath } from '@/lib/urls'
import { PageShell } from '@/components/layout/PageShell'
import { Hero, Pillars } from '@/components/sections/Hero'
import {
  AIBanner,
  CaseStudyCards,
  CitiesBand,
  ClientsBar,
  CTABand,
  FAQ,
  InsightCards,
  MethodSteps,
  StatsRow,
} from '@/components/sections/Sections'
import { ServiceCards } from '@/components/sections/Sections'
import { Button, SectionHeading } from '@/components/ui/Button'
import { JsonLd } from '@/components/JsonLd'
import { HomeExpertiseSection } from '@/components/authority/HomeExpertise'

/** Page pilier visée par le bandeau « solutions IA » de l'accueil. */
const AI_PILLAR_SLUG = 'agence-intelligence-artificielle'

export const revalidate = 300

const META: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: 'Agence Marketing Digital au Maroc | Hooked Digital Agency, Casablanca',
    description:
      'Agence de marketing digital à Casablanca pour tout le Maroc : SEO & GEO, Google Ads, Meta Ads, réseaux sociaux, sites web et IA. Demandez un diagnostic.',
  },
  en: {
    title: 'Digital Marketing Agency in Morocco | Hooked Digital Agency, Casablanca',
    description:
      'Casablanca-based digital marketing agency serving all of Morocco: SEO & GEO, Google Ads, Meta Ads, social media, websites and AI. Request a diagnosis.',
  },
  ar: {
    title: 'وكالة تسويق رقمي في المغرب | Hooked Digital Agency، الدار البيضاء',
    description:
      'وكالة تسويق رقمي من الدار البيضاء لكل المغرب: SEO وGEO وإعلانات Google وMeta ووسائل التواصل والمواقع والذكاء الاصطناعي. اطلب تشخيصا.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  await loadSiteConfig(locale)
  return buildMetadata({
    locale,
    ...systemMeta(locale, 'home', META[locale]),
    path: homePath(locale),
    alternates: alternatesForHome(),
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  await loadSiteConfig(locale)
  const t = getDictionary(locale)
  const h = HOME[locale]
  const [settings, featured, cities, clients, cases, posts, allServices, sectors, sysLinks] =
    await Promise.all([
      getSettings(locale),
      getServices(locale, true),
      getCities(locale),
      getClients(),
      getCaseStudies(locale, undefined, 3),
      // Les 3 derniers articles publiés dans la langue (même règle que le blog : sans repli sur une autre langue).
      // Sélection automatique depuis Hooked OS : publier ou retirer un article met l'accueil à jour.
      getPostList(locale, undefined, 3),
      getServices(locale),
      getSectors(locale),
      getSystemPageLinks(locale),
    ])
  // Bloc IA : page pilier de l'IA (slug français stable, même service dans chaque langue) ; repli : premier service de
  // la catégorie « ai » (clé gérée dans le dashboard, ancienne clé en repli).
  const aiPillarId = (locale === 'fr' ? allServices : await getServices('fr')).find((s) => s.slug === AI_PILLAR_SLUG)?.id
  const aiService = allServices.find((s) => s.id === aiPillarId) ?? allServices.find((s) => (typeof s.serviceCategory === 'object' && s.serviceCategory ? (s.serviceCategory as { key?: string }).key : s.category) === 'ai')

  return (
    <PageShell locale={locale} alternates={alternatesForHome()} active="home">
      <JsonLd
        data={[organizationJsonLd(settings, locale, allServices), websiteJsonLd(locale), faqJsonLd(h.faqs)]}
      />
      <Hero
        eyebrow={t.home.eyebrow}
        title={
          <>
            {t.home.titleA} <span className="text-gradient">{t.home.titleB}</span> {t.home.titleC}
          </>
        }
        lead={t.home.lead}
        actions={
          <>
            <Button href={systemPath(locale, 'quote')}>{t.nav.quote}</Button>
            <Button href="#expertises" variant="light" icon="play">
              {t.home.secondaryCta}
            </Button>
          </>
        }
        footer={
          <div className="space-y-7">
            <Pillars items={t.home.pillars} />
            <StatsRow settings={settings} />
          </div>
        }
        badge={
          settings.address?.street
            ? { title: settings.address.street, subtitle: settings.address.office ?? undefined }
            : undefined
        }
      />

      <ClientsBar locale={locale} clients={clients} />

      <HomeIntro c={h.intro} aboutHref={sysLinks.about?.path ?? sysLinks.agency?.path} />

      <section id="expertises" className="bg-soft scroll-mt-20 py-16">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.home.expertisesEyebrow}
            titleA={t.home.expertisesTitleA}
            titleB={t.home.expertisesTitleB}
          />
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{h.services.text}</p>
          <div className="mt-10">
            <ServiceCards locale={locale} services={featured} limit={6} />
          </div>
          <p className="mt-8 text-center">
            <Button href={systemPath(locale, 'services')} variant="light">
              {h.services.all}
            </Button>
          </p>
        </div>
      </section>

      <HomeExpertiseSection locale={locale} />
      <HomeLeads locale={locale} c={h.leads} />
      <HomeSeoGeo locale={locale} c={h.seoGeo} />

      <AIBanner
        locale={locale}
        href={aiService ? pagePath(locale, aiService.slug) : systemPath(locale, 'services')}
      />
      <CitiesBand locale={locale} cities={cities} />
      <HomeSectorLinks locale={locale} sectors={sectors} c={h.sectors} />
      <MethodSteps locale={locale} />
      <HomeTech c={h.tech} />

      {cases.length > 0 && (
        <section className="container-x py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              align="start"
              eyebrow={t.home.casesEyebrow}
              titleA={t.home.casesTitleA}
              titleB={t.home.casesTitleB}
            />
          </div>
          <div className="mt-8">
            <CaseStudyCards locale={locale} cases={cases} />
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="container-x py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              align="start"
              eyebrow={t.home.insightsEyebrow}
              titleA={t.home.insightsTitleA}
              titleB={t.home.insightsTitleB}
            />
            <Button href={`/${locale}/blog`} variant="outline-dark" size="sm" className="shrink-0">
              {t.home.allPosts}
            </Button>
          </div>
          <div className="mt-8">
            <InsightCards locale={locale} posts={posts} />
          </div>
        </section>
      )}

      <HomeEcosystem
        locale={locale}
        c={h.ecosystem}
        academyName={t.academy.name}
        observatoryName={t.observatory.name}
        insightsName={t.blog.name}
        visible={await resourceVisibility(locale)}
      />
      <GoogleReviews locale={locale} settings={settings} />
      <FAQ locale={locale} faqs={h.faqs} />
      <CTABand locale={locale} />
    </PageShell>
  )
}
