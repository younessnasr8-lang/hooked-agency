import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCities, getNavigation, getSectors, getServiceCategories, getServices, getSettings, getSystemPageLinks } from '@/lib/data'
import { loadSiteConfig } from '@/lib/siteConfig'
import { setSystemLabels } from '@/lib/navigation'
import { ConsentManager } from '../tracking/ConsentManager'
import { FloatingWhatsApp } from '../tracking/FloatingWhatsApp'
import { TrackingHead } from '../tracking/TrackingHead'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { Header } from './Header'
import { Footer } from './Footer'

/** Gabarit commun : en-tête avec méga-menu, contenu, footer structuré. */
export async function PageShell({
  locale,
  alternates,
  active,
  children,
}: {
  locale: Locale
  alternates: Partial<Record<Locale, string>>
  active?: 'home' | 'services' | 'cities' | 'sectors'
  children: React.ReactNode
}) {
  await loadSiteConfig(locale)
  const [settings, services, cities, sectors, pageLinks, nav, categories] = await Promise.all([
    getSettings(locale),
    getServices(locale),
    getCities(locale),
    getSectors(locale),
    getSystemPageLinks(locale),
    getNavigation(locale),
    getServiceCategories(locale),
  ])
  const t = getDictionary(locale)
  setSystemLabels(locale, { home: t.nav.home, quote: t.nav.quote, services: t.nav.allServices, cities: t.nav.allCities, tools: t.tools.name, academy: t.academy.name, observatory: t.observatory.name, pricing: t.pricingPage.navLabel, blog: t.blog.name })
  const s = settings as typeof settings & Record<string, string | boolean | null | undefined>
  return (
    <>
      <TrackingHead
        googleSiteVerification={s.googleSiteVerification as string}
        bingVerification={s.bingVerification as string}
      />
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
        />
        <main id="contenu">{children}</main>
      </div>
      <Footer
        locale={locale}
        settings={settings}
        services={services}
        cities={cities}
        pageLinks={pageLinks}
        nav={nav}
      />
      <FloatingWhatsApp number={settings.whatsapp} label={t.cookieBanner.whatsapp} />
      <ConsentManager
        enabled={s.consentEnabled !== false}
        ids={{
          gtmId: s.gtmId as string,
          ga4Id: s.ga4Id as string,
          googleAdsId: s.googleAdsId as string,
          metaPixelId: s.metaPixelId as string,
        }}
        t={t.cookieBanner}
        policyHref={pageLinks.cookies?.path}
      />
    </>
  )
}
