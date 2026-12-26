import type { Metadata } from 'next'
import { defaultLocale, localeMeta, type Locale } from '@/i18n/config'
import type { Media, SiteSetting } from '@/payload-types'
import { SITE_INDEXABLE, SITE_URL } from './payload'
import { absolute, homePath, mediaPath, pagePath } from './urls'

/** Paramètres SEO globaux (Paramètres du site → SEO global), chargés par loadSiteConfig. */
type SeoDefaults = { systemPages?: { page?: string | null; title?: string | null; description?: string | null }[] | null; siteName?: string | null; titleSuffix?: string | null; defaultDescription?: string | null; defaultOgImage?: Media | number | null; twitterHandle?: string | null }
const seoDefaults = new Map<Locale, SeoDefaults>()
export const setSeoDefaults = (locale: Locale, d: SeoDefaults) => seoDefaults.set(locale, d)
/** Title / meta d'une page système : valeur du dashboard si renseignée, sinon valeur par défaut du code. */
export function systemMeta(locale: Locale, page: string, def: { title: string; description: string }) {
  const o = seoDefaults.get(locale)?.systemPages?.find((x) => x.page === page)
  return { title: o?.title || def.title, description: o?.description || def.description }
}

type BuildMetaArgs = {
  locale: Locale
  title: string
  description: string
  path: string
  alternates: Partial<Record<Locale, string>>
  noindex?: boolean | null
  image?: Media | number | null
  /** Canonical personnalisée (URL absolue). Vide = URL de la page. */
  canonical?: string | null
  /** Open Graph « article » (articles du blog) : dates, rubrique et auteurs. Absent = « website ». */
  article?: { publishedTime?: string | null; modifiedTime?: string | null; section?: string | null; authors?: string[] }
}

export function buildMetadata({
  locale,
  title,
  description,
  path,
  alternates,
  noindex,
  image,
  canonical,
  article,
}: BuildMetaArgs): Metadata {
  const languages: Record<string, string> = {}
  for (const [l, p] of Object.entries(alternates))
    languages[localeMeta[l as Locale].hreflang] = absolute(p)
  const xDefault = alternates[defaultLocale]
  if (xDefault) languages['x-default'] = absolute(xDefault)
  const d = seoDefaults.get(locale) ?? {}
  const siteName = d.siteName || 'Hooked Agency'
  if (title && d.titleSuffix && !title.toLowerCase().includes(siteName.toLowerCase())) title = `${title}${d.titleSuffix}`
  if (!description && d.defaultDescription) description = d.defaultDescription
  const img = typeof image === 'object' && image?.url ? image : typeof d.defaultOgImage === 'object' ? d.defaultOgImage : null
  const ogImage = img?.url ? absolute(mediaPath(img.sizes?.og?.url || img.url)) : undefined
  const index = SITE_INDEXABLE && !noindex

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: canonical?.startsWith('http') ? canonical : absolute(path),
      languages,
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      ...(article
        ? {
            type: 'article' as const,
            ...(article.publishedTime ? { publishedTime: article.publishedTime } : {}),
            ...(article.modifiedTime ? { modifiedTime: article.modifiedTime } : {}),
            ...(article.section ? { section: article.section } : {}),
            ...(article.authors?.length ? { authors: article.authors } : {}),
          }
        : { type: 'website' as const }),
      siteName,
      title,
      description,
      url: absolute(path),
      locale: localeMeta[locale].ogLocale,
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, ...(d.twitterHandle ? { site: d.twitterHandle } : {}) },
  }
}

/* ---------- JSON-LD ---------- */

const ORG_ID = `${SITE_URL}/#organization`

/**
 * Entité Hooked Agency (Organization + ProfessionalService). Signaux d'entité pour les moteurs et les IA :
 * ancien nom commercial (Hooked Digital, même société), description, domaines d'expertise et catalogue de services
 * publiés, profils officiels (sameAs). Uniquement des faits du CMS, jamais de note ni d'avis non vérifié.
 */
/** Autre domaine officiel de la même entreprise (Hooked Digital) : une seule entité, sans redirection ni canonical. */
const OTHER_OFFICIAL_SITES = ["https://hookeddigital.net/"]

export function organizationJsonLd(settings: SiteSetting, locale: Locale, services: { title: string; slug: string; cardDescription?: string | null }[] = []) {
  const a = settings.address
  const sameAs = [...new Set([...(settings.socials || []).map((s) => s.url).filter(Boolean), ...OTHER_OFFICIAL_SITES])]
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: settings.brandName,
    // une seule entité : les autres appellations de la même entreprise (HOOKED DIGITAL SARL AU)
    alternateName: ['Hooked Digital', 'Hooked Agency'].filter((n) => n !== settings.brandName),
    slogan: 'Where Strategy Meets Performance',
    legalName: settings.legalName,
    url: absolute(homePath(locale)),
    ...(settings.llmsIntro ? { description: settings.llmsIntro } : {}),
    ...(services.length
      ? {
          knowsAbout: services.map((s) => s.title),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: locale === 'ar' ? 'الخدمات' : locale === 'en' ? 'Services' : 'Services',
            itemListElement: services.map((s) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: s.title, url: absolute(pagePath(locale, s.slug)), ...(s.cardDescription ? { description: s.cardDescription } : {}) },
            })),
          },
        }
      : {}),
    logo: `${SITE_URL}/brand/hooked-logo-dark.png`,
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.foundingYear ? { foundingDate: String(settings.foundingYear) } : {}),
    ...(settings.ice ? { taxID: settings.ice } : {}),
    identifier: [
      settings.rc && {
        '@type': 'PropertyValue',
        propertyID: 'RC (Casablanca)',
        value: settings.rc,
      },
      settings.ice && { '@type': 'PropertyValue', propertyID: 'ICE', value: settings.ice },
      settings.ifNumber && { '@type': 'PropertyValue', propertyID: 'IF', value: settings.ifNumber },
    ].filter(Boolean),
    ...(settings.founderName
      ? {
          founder: {
            '@type': 'Person',
            name: settings.founderName,
            ...(settings.founderTitle ? { jobTitle: settings.founderTitle } : {}),
          },
        }
      : {}),
    ...(settings.phone || settings.email
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'sales',
            ...(settings.phone ? { telephone: settings.phone } : {}),
            ...(settings.email ? { email: settings.email } : {}),
            availableLanguage: ['French', 'English', 'Arabic'],
            areaServed: 'MA',
          },
        }
      : {}),
    knowsLanguage: ['fr', 'en', 'ar'],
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
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: settings.latitude,
            longitude: settings.longitude,
          },
        }
      : {}),
    ...(settings.openingHours ? { openingHours: settings.openingHours } : {}),
    areaServed: settings.serviceAreas?.length
      ? settings.serviceAreas.map((name) => ({ '@type': 'Place', name }))
      : { '@type': 'Country', name: 'Morocco' },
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
    name: 'Hooked Digital Agency',
    alternateName: ['Hooked Digital', 'Hooked Agency'],
    inLanguage: localeMeta[locale].hreflang,
    publisher: { '@id': ORG_ID },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  }
}

export function serviceJsonLd(args: {
  name: string
  description: string
  path: string
  areaServed: string[]
  locale: Locale
  /** Dernière relecture validée (contentReviewedAt) : seulement une vraie mise à jour éditoriale */
  dateModified?: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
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
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

/** Données structurées d’une page du Page Builder (WebPage, AboutPage, ContactPage…). */
export function webPageJsonLd(args: {
  type: string
  name: string
  description?: string | null
  path: string
  locale: Locale
  dateModified?: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': args.type === 'FAQPage' ? 'WebPage' : args.type,
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
    name: args.name,
    ...(args.description ? { description: args.description } : {}),
    url: absolute(args.path),
    inLanguage: localeMeta[args.locale].hreflang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': ORG_ID },
  }
}
