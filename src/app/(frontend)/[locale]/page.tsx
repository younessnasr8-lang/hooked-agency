import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import {
  getCaseStudies,
  getCities,
  getClients,
  getPosts,
  getServices,
  getSettings,
} from '@/lib/data'
import { buildMetadata, organizationJsonLd, websiteJsonLd } from '@/lib/seo'
import { alternatesForHome, homePath, pagePath, systemPath } from '@/lib/urls'
import { PageShell } from '@/components/layout/PageShell'
import { Hero, Pillars } from '@/components/sections/Hero'
import {
  AIBanner,
  CaseStudyCards,
  CitiesBand,
  ClientsBar,
  CTABand,
  InsightCards,
  StatsRow,
} from '@/components/sections/Sections'
import { ServiceCards } from '@/components/sections/Sections'
import { Button, SectionHeading } from '@/components/ui/Button'
import { JsonLd } from '@/components/JsonLd'

export const revalidate = 300

const META: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: 'Agence Marketing Digital au Maroc | Hooked Agency — Casablanca',
    description:
      'Hooked Agency, agence de marketing digital 360° basée à Casablanca : SEO & GEO, Google Ads, Meta Ads, réseaux sociaux, sites web et solutions IA pour les entreprises au Maroc.',
  },
  en: {
    title: 'Digital Marketing Agency in Morocco | Hooked Agency — Casablanca',
    description:
      'Hooked Agency is a 360° digital marketing agency based in Casablanca: SEO & GEO, Google Ads, Meta Ads, social media, websites and AI solutions for businesses in Morocco.',
  },
  ar: {
    title: 'وكالة تسويق رقمي في المغرب | Hooked Agency — الدار البيضاء',
    description:
      'Hooked Agency وكالة تسويق رقمي 360° مقرها الدار البيضاء: تحسين محركات البحث والظهور في الذكاء الاصطناعي، إعلانات Google وMeta، وسائل التواصل، المواقع وحلول الذكاء الاصطناعي.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return buildMetadata({
    locale,
    ...META[locale],
    path: homePath(locale),
    alternates: alternatesForHome(),
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const [settings, featured, cities, clients, cases, posts, allServices] = await Promise.all([
    getSettings(locale),
    getServices(locale, true),
    getCities(locale),
    getClients(),
    getCaseStudies(locale, undefined, 3),
    getPosts(locale, 3),
    getServices(locale),
  ])
  const aiService = allServices.find((s) => s.category === 'ai')

  return (
    <PageShell locale={locale} alternates={alternatesForHome()} active="home">
      <JsonLd data={[organizationJsonLd(settings, locale), websiteJsonLd(locale)]} />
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

      <section id="expertises" className="bg-soft scroll-mt-20 py-16">
        <div className="container-x">
          <SectionHeading
            eyebrow={t.home.expertisesEyebrow}
            titleA={t.home.expertisesTitleA}
            titleB={t.home.expertisesTitleB}
          />
          <div className="mt-10">
            <ServiceCards locale={locale} services={featured} limit={6} />
          </div>
        </div>
      </section>

      <AIBanner
        locale={locale}
        href={aiService ? pagePath(locale, aiService.slug) : systemPath(locale, 'services')}
      />
      <CitiesBand locale={locale} cities={cities} />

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
          <SectionHeading
            align="start"
            eyebrow={t.home.insightsEyebrow}
            titleA={t.home.insightsTitleA}
            titleB={t.home.insightsTitleB}
          />
          <div className="mt-8">
            <InsightCards locale={locale} posts={posts} />
          </div>
        </section>
      )}

      <CTABand locale={locale} />
    </PageShell>
  )
}
