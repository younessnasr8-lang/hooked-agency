import type { Metadata } from 'next'
import { defaultLocale, localeMeta, type Locale } from '@/i18n/config'
import type { Media, SiteSetting } from '@/payload-types'
import { SITE_INDEXABLE, SITE_URL } from './payload'
import { absolute, homePath } from './urls'

type BuildMetaArgs = {
  locale: Locale
  title: string
  description: string
  path: string
  alternates: Partial<Record<Locale, string>>
  noindex?: boolean | null
  image?: Media | number | null
}

export function buildMetadata({ locale, title, description, path, alternates, noindex, image }: BuildMetaArgs): Metadata {
  const languages: Record<string, string> = {}
  for (const [l, p] of Object.entries(alternates)) languages[localeMeta[l as Locale].hreflang] = absolute(p)
  const xDefault = alternates[defaultLocale]
  if (xDefault) languages['x-default'] = absolute(xDefault)
  const ogImage = typeof image === 'object' && image?.url ? absolute(image.sizes?.og?.url || image.url) : undefined
  const index = SITE_INDEXABLE && !noindex

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: absolute(path), languages },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: 'website',
      siteName: 'Hooked Agency',
      title,
      description,
      url: absolute(path),
      locale: localeMeta[locale].ogLocale,
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

/* ---------- JSON-LD ---------- */

const ORG_ID = `${SITE_URL}/#organization`

export function organizationJsonLd(settings: SiteSetting, locale: Locale) {
  const a = settings.address
  const sameAs = (settings.socials || []).map((s) => s.url).filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: settings.brandName,
    legalName: settings.legalName,
    url: absolute(homePath(locale)),
    logo: `${SITE_URL}/brand/hooked-logo-dark.png`,
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.foundingYear ? { foundingDate: String(settings.foundingYear) } : {}),
    ...(settings.ice ? { taxID: settings.ice } : {}),
    ...(settings.rc ? { identifier: { '@type': 'PropertyValue', propertyID: 'RC', value: settings.rc } } : {}),
    ...(a?.street
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: [a.street, a.office].filter(Boolean).join(', '),
            postalCode: a.postalCode || undefined,
            addressLocality: a.city || 'Casablanca',
            addressCountry: a.country || 'MA',
          },
        }
      : {}),
    ...(settings.latitude && settings.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: settings.latitude, longitude: settings.longitude } }
      : {}),
    ...(settings.openingHours ? { openingHours: settings.openingHours } : {}),
    areaServed: { '@type': 'Country', name: 'Morocco' },
    ...(settings.googleMapsUrl ? { hasMap: settings.googleMapsUrl } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

export function websiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: absolute(homePath(locale)),
    name: 'Hooked Agency',
    inLanguage: localeMeta[locale].hreflang,
    publisher: { '@id': ORG_ID },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absolute(it.path) })),
  }
}

export function serviceJsonLd(args: { name: string; description: string; path: string; areaServed: string[]; locale: Locale }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: args.name,
    description: args.description,
    url: absolute(args.path),
    inLanguage: localeMeta[args.locale].hreflang,
    provider: { '@id': ORG_ID },
    areaServed: args.areaServed.map((name) => ({ '@type': 'City', name })),
  }
}

export function faqJsonLd(faqs: { question: string; answer: string }[] | null | undefined) {
  if (!faqs?.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }
}
