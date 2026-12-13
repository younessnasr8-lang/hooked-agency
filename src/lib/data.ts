import { cache } from 'react'
import type { Where } from 'payload'
import type { Locale } from '@/i18n/config'
import type {
  Page,
  CaseStudy,
  City,
  Client,
  Expert,
  LocalService,
  Post,
  Sector,
  Service,
  SiteSetting,
  Testimonial,
} from '@/payload-types'
import { CONTENT_PREVIEW, getPayloadClient } from './payload'
import type { LocalizedSlug } from './urls'
import type { NavConfig, ServiceCategory } from './navigation'

const published: Where = { _status: { equals: 'published' } }
/** En production, seuls les contenus vérifiés sont visibles. En staging (CONTENT_PREVIEW), tout l’est. */
const verifiedOnly = (): Where | undefined =>
  CONTENT_PREVIEW ? undefined : { verified: { equals: true } }
const and = (...w: (Where | undefined)[]): Where => ({ and: w.filter(Boolean) as Where[] })

export const getSettings = cache(async (locale: Locale): Promise<SiteSetting> => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', locale, depth: 1 })
})

export const getServices = cache(
  async (locale: Locale, featuredOnly = false): Promise<Service[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'services',
      locale,
      depth: 0,
      limit: 200,
      sort: 'order',
      where: and(published, featuredOnly ? { featured: { equals: true } } : undefined),
    })
    return res.docs
  },
)

export const getCities = cache(async (locale: Locale): Promise<City[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'cities',
    locale,
    depth: 1,
    limit: 100,
    sort: 'order',
    where: published,
  })
  return res.docs
})

/** Catégories de services (Contenu → Catégories de services), triées. */
export const getServiceCategories = cache(async (locale: Locale): Promise<ServiceCategory[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'service-categories', locale, depth: 0, limit: 100, sort: 'order', pagination: false })
  return res.docs as unknown as ServiceCategory[]
})

/** Menus et pied de page publiés (Réglages du site → Menus et pied de page). */
export const getNavigation = cache(async (locale: Locale): Promise<NavConfig> => {
  const payload = await getPayloadClient()
  try {
    // Sans repli sur le français : un libellé non traduit prend le libellé standard de la langue (Textes du site)
    return (await payload.findGlobal({ slug: 'navigation', locale, depth: 1, draft: false, fallbackLocale: false as never })) as unknown as NavConfig
  } catch {
    return {}
  }
})

export const getSectors = cache(async (locale: Locale): Promise<Sector[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'sectors',
    locale,
    depth: 1,
    limit: 100,
    sort: 'order',
    where: published,
  })
  return res.docs
})

export const getClients = cache(async (): Promise<Client[]> => {
  const payload = await getPayloadClient()
  // Production : uniquement les clients vérifiés ET dont les droits de publication sont accordés
  const where: Where | undefined = CONTENT_PREVIEW
    ? undefined
    : and({ verified: { equals: true } }, { permission: { equals: 'granted' } })
  const res = await payload.find({
    collection: 'clients',
    depth: 1,
    limit: 24,
    sort: 'order',
    where,
  })
  return res.docs
})

export const getCaseStudies = cache(
  async (locale: Locale, cityId?: number, limit = 3): Promise<CaseStudy[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'case-studies',
      locale,
      depth: 1,
      limit,
      where: and(published, verifiedOnly(), cityId ? { cities: { contains: cityId } } : undefined),
    })
    return res.docs
  },
)

export const getCaseStudiesForService = cache(
  async (locale: Locale, serviceId: number, limit = 3): Promise<CaseStudy[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'case-studies',
      locale,
      depth: 1,
      limit,
      where: and(published, verifiedOnly(), { services: { contains: serviceId } }),
    })
    return res.docs
  },
)

export const getExperts = cache(async (locale: Locale, serviceId: number): Promise<Expert[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'experts',
    locale,
    depth: 1,
    limit: 4,
    sort: 'order',
    // Production : accord écrit confirmé obligatoire ; staging (CONTENT_PREVIEW) : profils publiés visibles pour relecture
    where: and({ published: { equals: true } }, CONTENT_PREVIEW ? undefined : { consentConfirmed: { equals: true } }, { services: { contains: serviceId } }),
  })
  return res.docs
})

export const getTestimonials = cache(async (locale: Locale, limit = 3): Promise<Testimonial[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'testimonials',
    locale,
    depth: 0,
    limit,
    where: verifiedOnly(),
  })
  return res.docs
})

export const getPosts = cache(async (locale: Locale, limit = 3): Promise<Post[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'posts',
    locale,
    depth: 1,
    limit,
    sort: '-publishedAt',
    where: published,
  })
  return res.docs
})

export const getLocalServicesForCity = cache(
  async (locale: Locale, cityId: number): Promise<LocalService[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'local-services',
      locale,
      depth: 0,
      limit: 100,
      where: and(published, { city: { equals: cityId } }),
    })
    return res.docs
  },
)

export const getLocalServicesForService = cache(
  async (locale: Locale, serviceId: number): Promise<LocalService[]> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'local-services',
      locale,
      depth: 0,
      limit: 100,
      where: and(published, { service: { equals: serviceId } }),
    })
    return res.docs
  },
)

type Resolved =
  | { type: 'service'; doc: Service }
  | { type: 'city'; doc: City }
  | { type: 'local-service'; doc: LocalService }
  | { type: 'page'; doc: Page }
  | { type: 'sector'; doc: Sector }
  | null

/** Résout un slug d’URL vers le document publié correspondant (service, ville, service × ville). */
/** `preview` : aperçu des brouillons (draftMode activé par un utilisateur connecté), jamais indexé. */
export const resolveSlug = cache(
  async (locale: Locale, slug: string, preview = false): Promise<Resolved> => {
    const payload = await getPayloadClient()
    const where = preview ? { slug: { equals: slug } } : and(published, { slug: { equals: slug } })
    const opts = preview ? { draft: true, overrideAccess: true } : {}
    const sectorWhere = preview ? where : and(where, { pageEnabled: { equals: true } })
    const [svc, city, local, page, sector] = await Promise.all([
      payload.find({ collection: 'services', locale, where, depth: 1, limit: 1, ...opts }),
      payload.find({ collection: 'cities', locale, where, depth: 2, limit: 1, ...opts }),
      payload.find({ collection: 'local-services', locale, where, depth: 2, limit: 1, ...opts }),
      payload.find({ collection: 'pages', locale, where, depth: 2, limit: 1, ...opts }),
      payload.find({
        collection: 'sectors',
        locale,
        where: sectorWhere,
        depth: 1,
        limit: 1,
        ...opts,
      }),
    ])
    if (svc.docs[0]) return { type: 'service', doc: svc.docs[0] }
    if (city.docs[0]) return { type: 'city', doc: city.docs[0] }
    if (local.docs[0]) return { type: 'local-service', doc: local.docs[0] }
    if (page.docs[0]) return { type: 'page', doc: page.docs[0] }
    if (sector.docs[0]) return { type: 'sector', doc: sector.docs[0] }
    return null
  },
)

/** Slugs de toutes les langues pour un document (sert au hreflang et au sélecteur de langue). */
export const getAllSlugs = cache(
  async (
    collection: 'services' | 'cities' | 'local-services' | 'sectors' | 'pages',
    id: number,
    preview = false,
  ): Promise<LocalizedSlug> => {
    const payload = await getPayloadClient()
    const doc = await payload.findByID({
      collection,
      id,
      locale: 'all',
      depth: 0,
      select: { slug: true },
      ...(preview ? { draft: true, overrideAccess: true } : {}),
    })
    return (doc as unknown as { slug: LocalizedSlug }).slug
  },
)

/** Tous les documents publiés avec leurs slugs par langue, pour le sitemap et la génération statique. */
export async function getAllRoutableDocs() {
  const payload = await getPayloadClient()
  const collections = ['services', 'cities', 'local-services', 'pages', 'sectors'] as const
  const results = await Promise.all(
    collections.map((collection) =>
      payload.find({
        collection,
        locale: 'all',
        depth: 0,
        limit: 0,
        pagination: false, // sitemap : toutes les URL, sans plafond (plusieurs milliers d'URL)
        where:
          collection === 'sectors' ? and(published, { pageEnabled: { equals: true } }) : published,
        select: { slug: true, updatedAt: true, seo: true },
      }),
    ),
  )
  return results.flatMap((r, i) =>
    r.docs.map((d) => {
      const doc = d as unknown as {
        slug: LocalizedSlug
        updatedAt: string
        seo?: { noindex?: Partial<Record<Locale, boolean>> | boolean }
      }
      return { collection: collections[i], slug: doc.slug, updatedAt: doc.updatedAt, seo: doc.seo }
    }),
  )
}

/** Redirection CMS pour un chemin donné (ex. /fr/ancien-slug). */
export const findRedirect = cache(
  async (from: string): Promise<{ to: string; type?: string | null } | null> => {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'redirects',
      depth: 0,
      limit: 1,
      where: { from: { equals: from } },
    })
    return res.docs[0] ?? null
  },
)

export type SystemPageLinks = Partial<Record<string, { path: string; title: string }>>
/** Pages du Page Builder ayant un rôle (mentions légales, contact…) — publiées uniquement. */
export const getSystemPageLinks = cache(async (locale: Locale): Promise<SystemPageLinks> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    locale,
    depth: 0,
    limit: 50,
    where: and(published, { systemKey: { exists: true } }),
    select: { slug: true, title: true, systemKey: true },
  })
  const out: SystemPageLinks = {}
  for (const d of res.docs as unknown as { slug: string; title: string; systemKey?: string }[])
    if (d.systemKey && d.slug) out[d.systemKey] = { path: `/${locale}/${d.slug}`, title: d.title }
  return out
})

/** Études de cas : liste (production : vérifiées seulement) et fiche par slug, avec ses slugs dans chaque langue. */
export const getCaseStudyList = cache(async (locale: Locale, preview = false): Promise<CaseStudy[]> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'case-studies',
    locale,
    depth: 1,
    limit: 100,
    draft: preview,
    where: preview ? verifiedOnly() : and(published, verifiedOnly()),
  })
  return res.docs
})

export const getCaseStudy = cache(async (locale: Locale, slug: string, preview = false) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'case-studies',
    locale,
    depth: 2,
    limit: 1,
    draft: preview,
    where: and({ slug: { equals: slug } }, preview ? undefined : published, verifiedOnly()),
  })
  const doc = res.docs[0]
  if (!doc) return null
  const all = await payload.findByID({ collection: 'case-studies', id: doc.id, locale: 'all' as never, depth: 0, draft: preview, select: { slug: true } as never })
  return { doc, slugs: (all as unknown as { slug?: Partial<Record<Locale, string>> }).slug ?? {} }
})
