import { locales, systemPages, type Locale, type SystemPageKey } from '@/i18n/config'
import { SITE_URL } from './payload'

export const homePath = (locale: Locale) => `/${locale}`
export const pagePath = (locale: Locale, slug: string) => `/${locale}/${slug}`
export const systemPath = (locale: Locale, key: SystemPageKey) =>
  pagePath(locale, systemPages[key][locale])
export const absolute = (path: string) => `${SITE_URL}${encodeURI(decodeURI(path))}`

/** Slugs localisés renvoyés par Payload avec locale: 'all'. */
export type LocalizedSlug = Partial<Record<Locale, string | null>> | string | null | undefined

export function slugFor(slug: LocalizedSlug, locale: Locale): string | undefined {
  if (!slug) return undefined
  if (typeof slug === 'string') return slug
  return slug[locale] ?? undefined
}

/** Construit la table des URL alternatives (hreflang) pour un document localisé. */
export function alternatesFromSlugs(slug: LocalizedSlug): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {}
  for (const l of locales) {
    const s = slugFor(slug, l)
    if (s) out[l] = pagePath(l, s)
  }
  return out
}

export function alternatesForHome(): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, homePath(l)])) as Record<Locale, string>
}

export function alternatesForSystem(key: SystemPageKey): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, systemPath(l, key)])) as Record<Locale, string>
}

/** Les URL de médias Payload peuvent être absolues (serverURL) : next/image et l'Open Graph n'utilisent que le chemin. */
export const mediaPath = (u: string) => (/^https?:\/\//.test(u) ? new URL(u).pathname : u)
