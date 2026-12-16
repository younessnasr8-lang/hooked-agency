export const locales = ['fr', 'en', 'ar'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export const localeMeta: Record<
  Locale,
  { label: string; short: string; dir: 'ltr' | 'rtl'; hreflang: string; ogLocale: string }
> = {
  fr: { label: 'Français', short: 'FR', dir: 'ltr', hreflang: 'fr-MA', ogLocale: 'fr_MA' },
  en: { label: 'English', short: 'EN', dir: 'ltr', hreflang: 'en', ogLocale: 'en_US' },
  ar: { label: 'العربية', short: 'ع', dir: 'rtl', hreflang: 'ar-MA', ogLocale: 'ar_MA' },
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/**
 * Pages « système » dont le slug est fixe par langue (pas stocké en base).
 * Toute nouvelle page système doit être déclarée ici pour être routée, mise dans le sitemap
 * et reliée en hreflang.
 */
export const systemPages = {
  quote: { fr: 'devis', en: 'quote', ar: 'طلب-عرض-سعر' },
  services: { fr: 'services', en: 'services', ar: 'خدمات' },
  cities: { fr: 'villes', en: 'cities', ar: 'المدن' },
  tools: { fr: 'outils', en: 'tools', ar: 'ادوات' },
  academy: { fr: 'academie', en: 'academy', ar: 'الاكاديمية' },
  observatory: { fr: 'observatoire', en: 'observatory', ar: 'المرصد' },
  pricing: { fr: 'tarifs', en: 'pricing', ar: 'الاسعار' },
  caseStudies: { fr: 'etudes-de-cas', en: 'case-studies', ar: 'دراسات-الحالة' },
  portfolio: { fr: 'realisations', en: 'portfolio', ar: 'اعمالنا' },
} as const satisfies Record<string, Record<Locale, string>>

export type SystemPageKey = keyof typeof systemPages
