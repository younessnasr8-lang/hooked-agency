import {
  locales,
  localeMeta,
  systemPages,
  defaultLocale,
  type Locale,
  type SystemPageKey,
} from '@/i18n/config'
import { getAllRoutableDocs } from './data'
import { absolute, alternatesForHome, alternatesForSystem, alternatesFromSlugs } from './urls'

export const SITEMAP_SEGMENTS = [
  'pages',
  'services',
  'cities',
  'local-services',
  'sectors',
] as const
export type SitemapSegment = (typeof SITEMAP_SEGMENTS)[number]

type Entry = { alternates: Partial<Record<Locale, string>>; lastmod?: string }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Une <url> par langue, chacune listant toutes ses alternatives (hreflang réciproque). */
function render(entries: Entry[]) {
  const urls: string[] = []
  for (const e of entries) {
    const links = (Object.entries(e.alternates) as [Locale, string][])
      .map(
        ([l, p]) =>
          `<xhtml:link rel="alternate" hreflang="${localeMeta[l].hreflang}" href="${esc(absolute(p))}"/>`,
      )
      .join('')
    const xDefault = e.alternates[defaultLocale]
    const xd = xDefault
      ? `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(absolute(xDefault))}"/>`
      : ''
    for (const l of locales) {
      const p = e.alternates[l]
      if (!p) continue
      urls.push(
        `<url><loc>${esc(absolute(p))}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}${links}${xd}</url>`,
      )
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`
}

export async function buildSegment(segment: SitemapSegment): Promise<string> {
  if (segment === 'pages') {
    const sys = (Object.keys(systemPages) as SystemPageKey[]).map((k) => ({
      alternates: alternatesForSystem(k),
    }))
    // + pages du Page Builder publiées (institutionnelles, légales, contact…)
    const built = (await getAllRoutableDocs())
      .filter((d) => d.collection === 'pages' && !d.seo?.noindex)
      .map((d) => ({ alternates: alternatesFromSlugs(d.slug), lastmod: d.updatedAt?.slice(0, 10) }))
    return render([{ alternates: alternatesForHome() }, ...sys, ...built])
  }
  const docs = (await getAllRoutableDocs()).filter(
    (d) => d.collection === segment && !d.seo?.noindex,
  )
  return render(
    docs.map((d) => ({
      alternates: alternatesFromSlugs(d.slug),
      lastmod: d.updatedAt?.slice(0, 10),
    })),
  )
}

export function buildIndex(): string {
  const items = SITEMAP_SEGMENTS.map(
    (s) => `<sitemap><loc>${absolute(`/sitemaps/${s}.xml`)}</loc></sitemap>`,
  ).join('')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</sitemapindex>`
}
