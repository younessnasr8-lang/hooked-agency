import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCities, getSectors, getServices, getSettings } from '@/lib/data'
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
  const [settings, services, cities, sectors] = await Promise.all([
    getSettings(locale),
    getServices(locale),
    getCities(locale),
    getSectors(locale),
  ])
  const t = getDictionary(locale)
  return (
    <>
      {CONTENT_PREVIEW && (
        <div className="relative z-[60] bg-amber-300 px-4 py-1.5 text-center text-xs font-medium text-ink">{t.common.previewBanner}</div>
      )}
      <div className="relative">
        <Header locale={locale} alternates={alternates} services={services} cities={cities} sectors={sectors} active={active} />
        <main id="contenu">{children}</main>
      </div>
      <Footer locale={locale} settings={settings} services={services} cities={cities} />
    </>
  )
}
