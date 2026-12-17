import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCaseStudyList, getCities, getNavigation, getPosts, getSectors, getServiceCategories, getServices, getSettings, getSystemPageLinks } from '@/lib/data'
import { resourceVisibility } from '@/lib/resources'
import { loadSiteConfig } from '@/lib/siteConfig'
import { setSystemLabels } from '@/lib/navigation'
import { ConsentManager } from '../tracking/ConsentManager'
import { FloatingWhatsApp } from '../tracking/FloatingWhatsApp'
import { TrackingHead } from '../tracking/TrackingHead'
import { CONTENT_PREVIEW, getPayloadClient } from '@/lib/payload'
import { publicTracking } from '@/lib/tracking/config'
import { Header } from './Header'
import { Footer } from './Footer'
import { getPortfolioList } from '@/lib/authority'

/** Gabarit commun : en-tête avec méga-menu, contenu, footer structuré. */
export async function PageShell({
  locale,
  alternates,
  active,
  pageType,
  children,
}: {
  locale: Locale
  alternates: Partial<Record<Locale, string>>
  active?: 'home' | 'services' | 'cities' | 'sectors'
  /** Type de page pour le ciblage des scripts et les événements (consultation d'un service…). */
  pageType?: string
  children: React.ReactNode
}) {
  await loadSiteConfig(locale)
  const [settings, services, cities, sectors, pageLinks, nav, categories, cases, posts, resources] = await Promise.all([
    getSettings(locale),
    getServices(locale),
    getCities(locale),
    getSectors(locale),
    getSystemPageLinks(locale),
    getNavigation(locale),
    getServiceCategories(locale),
    getCaseStudyList(locale),
    getPosts(locale, 1),
    resourceVisibility(locale),
  ])
  // Rubrique Réalisations : projets approuvés seulement (même règle que la page portfolio)
  const portfolio = await getPortfolioList(locale)
  const t = getDictionary(locale)
  setSystemLabels(locale, { home: t.nav.home, quote: t.nav.quote, services: t.nav.allServices, cities: t.nav.allCities, tools: t.tools.name, academy: t.academy.name, observatory: t.observatory.name, pricing: t.pricingPage.navLabel, blog: t.blog.name })
  // Marketing, Tracking & Scripts : configuration publique (identifiants et règles, aucun secret), cache 30 s
  const tracking = await publicTracking(await getPayloadClient(), {
    locale,
    pageType: pageType ?? (active === 'home' ? 'home' : active === 'services' ? 'service' : active === 'cities' ? 'city' : active === 'sectors' ? 'sector' : 'system'),
  })
  return (
    <>
      <TrackingHead metas={tracking.metas} />
      {CONTENT_PREVIEW && (
        <div className="relative z-[60] bg-amber-300 px-4 py-1.5 text-center text-xs font-medium text-ink">
          {t.common.previewBanner}
        </div>
      )}
      <div className="relative">
        <Header
          locale={locale}
          alternates={alternates}
          services={services}
          cities={cities}
          sectors={sectors}
          active={active}
          nav={nav}
          categories={categories}
          caseCount={cases.length}
          portfolioCount={portfolio.length}
          postCount={posts.length}
          resources={resources}
          aboutPath={pageLinks.about?.path}
          whatsapp={settings.whatsapp}
        />
        <main id="contenu">{children}</main>
      </div>
      <Footer
        resources={resources}
        locale={locale}
        settings={settings}
        services={services}
        cities={cities}
        pageLinks={pageLinks}
        nav={nav}
        portfolioCount={portfolio.length}
      />
      <FloatingWhatsApp number={settings.whatsapp} label={t.cookieBanner.whatsapp} />
      <ConsentManager
        enabled={tracking.consentEnabled}
        config={tracking.config}
        t={t.cookieBanner}
        policyHref={pageLinks.cookies?.path}
      />
    </>
  )
}
