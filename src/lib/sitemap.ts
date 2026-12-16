import {
  locales,
  localeMeta,
  systemPages,
  defaultLocale,
  type Locale,
  type SystemPageKey,
} from '@/i18n/config'
import { getAllRoutableDocs, getAllSlugs, getServices } from './data'
import { PRICING_SECTION } from '@/content/pricing'
import { getPricingIndex } from '@/lib/pricing'
import { TOOLS, toolPath } from './tools/registry'
import { OBSERVATORY_PUBLIC } from './observatory'
import { academyIndexable } from './academy'
import { getCaseStudyList } from './data'
import { getPortfolioList } from './authority'
import { portfolioPath } from '@/components/authority/portfolio-i18n'
import { getPayloadClient } from './payload'
import { publishedGuideCount } from '@/components/templates/HubTemplates'
import { absolute, alternatesForHome, alternatesForSystem, alternatesFromSlugs } from './urls'

export const SITEMAP_SEGMENTS = [
  'pages',
  'services',
  'cities',
  'local-services',
  'sectors',
  'blog',
  'tools',
  'pricing',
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

async function blogEntries(): Promise<Entry[]> {
  const { getPayloadClient } = await import('./payload')
  const payload = await getPayloadClient()
  const posts = await payload.find({
    collection: 'posts',
    locale: 'all',
    depth: 0,
    limit: 0,
    pagination: false,
    where: { _status: { equals: 'published' } },
    select: { slug: true, title: true, updatedAt: true, seo: true },
  })
  const entries: Entry[] = []
  for (const d of posts.docs as unknown as {
    slug?: Partial<Record<Locale, string>>
    title?: Partial<Record<Locale, string>>
    updatedAt: string
    seo?: { noindex?: boolean }
  }[]) {
    if (d.seo?.noindex) continue
    const alt: Partial<Record<Locale, string>> = {}
    for (const l of locales) if (d.slug?.[l] && d.title?.[l]) alt[l] = `/${l}/blog/${d.slug[l]}`
    if (Object.keys(alt).length)
      entries.push({ alternates: alt, lastmod: d.updatedAt?.slice(0, 10) })
  }
  if (entries.length)
    entries.unshift({ alternates: { fr: '/fr/blog', en: '/en/blog', ar: '/ar/blog' } })
  return entries
}

export async function buildSegment(segment: SitemapSegment): Promise<string> {
  if (segment === 'blog') return render(await blogEntries())
  if (segment === 'pricing') {
    const svcs = await getServices('fr')
    const noindex = new Set(svcs.filter((x) => (x as { pricing?: { pageNoindex?: boolean } }).pricing?.pageNoindex).map((x) => x.id))
    const entries: Entry[] = []
    // services publiés ayant une page tarifs (correspondance par slug FR)
    for (const id of (await getPricingIndex()).keys()) {
      if (noindex.has(id)) continue
      const slugs = await getAllSlugs('services', id)
      const alternates: Partial<Record<Locale, string>> = {}
      for (const l of locales) {
        const sl = typeof slugs === 'object' && slugs ? slugs[l] : null
        if (sl) alternates[l] = `/${l}/${PRICING_SECTION[l]}/${sl}`
      }
      entries.push({ alternates })
    }
    return render(entries)
  }
  if (segment === 'tools')
    return render(
      TOOLS.map((t) => ({
        alternates: Object.fromEntries(locales.map((l) => [l, toolPath(l, t)])),
      })),
    )
  if (segment === 'pages') {
    // Observatory hors sitemap tant qu'il n'est pas validé ; Academy hors sitemap tant qu'elle est mince
    const hidden = new Set<SystemPageKey>()
    if (!OBSERVATORY_PUBLIC) hidden.add('observatory')
    if (!academyIndexable(await publishedGuideCount('fr'))) hidden.add('academy')
    if ((await getCaseStudyList('fr')).length === 0) hidden.add('caseStudies')
    const portfolio = await getPortfolioList('fr')
    if (portfolio.length === 0) hidden.add('portfolio')
    const sys = (Object.keys(systemPages) as SystemPageKey[])
      .filter((k) => !hidden.has(k))
      .map((k) => ({
        alternates: alternatesForSystem(k),
      }))
    // + pages du Page Builder publiées (institutionnelles, légales, contact…)
    const built = (await getAllRoutableDocs())
      .filter((d) => d.collection === 'pages' && !d.seo?.noindex)
      .map((d) => ({ alternates: alternatesFromSlugs(d.slug), lastmod: d.updatedAt?.slice(0, 10) }))
    // + pages projet du portfolio approuvées (une URL par langue renseignée)
    const projects: { alternates: Record<string, string> }[] = []
    if (portfolio.length) {
      const payload = await getPayloadClient()
      for (const p of portfolio) {
        const all = (await payload.findByID({ collection: 'portfolio-projects', id: p.id, locale: 'all' as never, depth: 0, overrideAccess: true, select: { slug: true } as never })) as unknown as { slug?: Partial<Record<Locale, string>> }
        const alt = Object.fromEntries(locales.filter((l) => all.slug?.[l]).map((l) => [l, portfolioPath(l, all.slug![l])]))
        if (Object.keys(alt).length) projects.push({ alternates: alt })
      }
    }
    return render([{ alternates: alternatesForHome() }, ...sys, ...built, ...projects])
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
