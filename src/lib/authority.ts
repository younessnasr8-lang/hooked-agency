import { cache } from 'react'
import type { Where } from 'payload'
import type { Locale } from '@/i18n/config'
import type { PortfolioProject, Video } from '@/payload-types'
import { PUBLIC_APPROVED } from '@/fields/publication'
import { getPayloadClient } from './payload'

export type AuthorityContext = { service?: number; services?: number[]; sector?: number; city?: number; home?: boolean }

/**
 * Distribution contextuelle : projets et vidéos APPROUVÉS (travail confirmé comme celui de Hooked Digital,
 * publication autorisée, consentements si sensible) liés à la page affichée. Même règle en staging et en
 * production : un contenu client non approuvé n'est jamais rendu. Aucun résultat → la section n'est pas affichée.
 */
export function contextWhere(ctx: AuthorityContext): Where | null {
  if (ctx.home) return { or: [{ 'placement.onHome': { equals: true } }, { featured: { equals: true } }] }
  const or: Where[] = []
  if (ctx.service) or.push({ services: { contains: ctx.service } })
  for (const id of ctx.services ?? []) or.push({ services: { contains: id } })
  if (ctx.sector) or.push({ sectors: { contains: ctx.sector } })
  if (ctx.city) or.push({ cities: { contains: ctx.city } })
  return or.length ? { or } : null
}

/** Pertinence : nombre de critères de la page couverts par le contenu, puis mise en avant, puis ordre. */
export function rank<T extends { services?: unknown; sectors?: unknown; cities?: unknown; featured?: boolean | null; order?: number | null }>(docs: T[], ctx: AuthorityContext): T[] {
  const has = (v: unknown, id?: number) => Boolean(id) && Array.isArray(v) && v.some((x) => (typeof x === 'object' && x ? (x as { id: number }).id : x) === id)
  const score = (d: T) =>
    Number(has(d.services, ctx.service)) * 4 +
    (ctx.services ?? []).filter((id) => has(d.services, id)).length * 4 +
    Number(has(d.sectors, ctx.sector)) * 2 +
    Number(has(d.cities, ctx.city))
  return [...docs].sort((a, b) => score(b) - score(a) || Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (a.order ?? 100) - (b.order ?? 100))
}

/** Aperçu (équipe connectée, mode brouillon, jamais mis en cache) : tout sauf les contenus refusés. */
const VISIBLE = (preview?: boolean): Where => (preview ? { publication: { not_equals: 'refused' } } : PUBLIC_APPROVED)

export const getAuthorityFor = cache(async (locale: Locale, ctx: AuthorityContext, limits = { projects: 4, videos: 2 }, preview = false) => {
  const scope = contextWhere(ctx)
  if (!scope) return { projects: [] as PortfolioProject[], videos: [] as Video[] }
  const payload = await getPayloadClient()
  const where: Where = { and: [VISIBLE(preview), scope, { 'placement.exclude': { not_equals: true } }] }
  const [p, v] = await Promise.all([
    payload.find({ collection: 'portfolio-projects', locale, depth: 1, limit: 30, where, overrideAccess: true }).catch(() => ({ docs: [] })),
    payload.find({ collection: 'videos', locale, depth: 1, limit: 30, where: { and: [VISIBLE(preview), ctx.home ? { featured: { equals: true } } : scope] }, overrideAccess: true }).catch(() => ({ docs: [] })),
  ])
  return {
    projects: await withProjectLinks(rank(p.docs as PortfolioProject[], ctx).slice(0, limits.projects), locale),
    videos: rank(v.docs as Video[], ctx).slice(0, limits.videos),
  }
})

/** Portfolio : projets approuvés uniquement (même règle en staging et en production) ; aperçu pour l'équipe. */
export const getPortfolioList = cache(async (locale: Locale, preview = false): Promise<PortfolioProject[]> => {
  const payload = await getPayloadClient()
  const r = await payload
    .find({ collection: 'portfolio-projects', locale, depth: 1, limit: 300, sort: ['-featured', 'order', '-year'] as never, where: VISIBLE(preview), overrideAccess: true })
    .catch(() => ({ docs: [] }))
  return withProjectLinks(r.docs as PortfolioProject[], locale)
})

export const getPortfolioProject = cache(async (locale: Locale, slug: string, preview = false) => {
  const payload = await getPayloadClient()
  const r = await payload
    .find({ collection: 'portfolio-projects', locale, depth: 2, limit: 1, where: { and: [VISIBLE(preview), { slug: { equals: slug } }] }, overrideAccess: true })
    .catch(() => ({ docs: [] }))
  const doc = r.docs[0] as PortfolioProject | undefined
  if (!doc) return null
  const all = await payload.findByID({ collection: 'portfolio-projects', id: doc.id, locale: 'all' as never, depth: 0, overrideAccess: true, select: { slug: true, results: true } as never })
  // Résultats : un indicateur sans libellé dans la langue de la page n'est pas affiché (pas de repli sur le français).
  const own = ((all as unknown as { results?: { id?: string; label?: Partial<Record<Locale, string>> }[] }).results ?? [])
  const labelled = new Set(own.filter((x) => String(x.label?.[locale] ?? '').trim()).map((x) => x.id))
  doc.results = (doc.results ?? []).filter((x) => labelled.has(x.id ?? undefined))
  return { doc, slugs: ((all as unknown as { slug?: Partial<Record<Locale, string>> }).slug ?? {}) as Partial<Record<Locale, string>> }
})

/** Projets proches (même catégorie) pour la page projet, hors projet courant. */
export const getRelatedProjects = cache(async (locale: Locale, id: number, categories: string[], preview = false): Promise<PortfolioProject[]> => {
  if (!categories.length) return []
  const payload = await getPayloadClient()
  const r = await payload
    .find({ collection: 'portfolio-projects', locale, depth: 1, limit: 3, sort: ['-featured', 'order'] as never, where: { and: [VISIBLE(preview), { id: { not_equals: id } }, { categories: { in: categories } }] }, overrideAccess: true })
    .catch(() => ({ docs: [] }))
  return withProjectLinks(r.docs as PortfolioProject[], locale)
})



/**
 * Slugs réels par langue, sans repli : un projet qui n'a pas encore de version dans la langue de la page renvoie vers
 * sa page française (lien hreflang="fr", langue indiquée) au lieu d'une URL inexistante.
 */
export const getProjectSlugs = cache(async (): Promise<Map<number, Partial<Record<Locale, string>>>> => {
  const payload = await getPayloadClient()
  const r = await payload
    .find({ collection: 'portfolio-projects', locale: 'all' as never, depth: 0, limit: 1000, pagination: false, select: { slug: true } as never, overrideAccess: true })
    .catch(() => ({ docs: [] }))
  return new Map((r.docs as unknown as { id: number; slug?: Partial<Record<Locale, string>> }[]).map((d) => [d.id, d.slug ?? {}]))
})

export type ProjectLink = { locale: Locale; slug: string }
/** Ajoute à chaque projet la cible réelle de son lien (`_link`) pour la langue de la page. */
export async function withProjectLinks<T extends { id: number; slug?: string | null }>(docs: T[], locale: Locale): Promise<T[]> {
  if (!docs.length) return docs
  const slugs = await getProjectSlugs()
  for (const d of docs) {
    const s = slugs.get(d.id) ?? {}
    const own = s[locale]
    ;(d as T & { _link?: ProjectLink | null })._link = own ? { locale, slug: own } : s.fr ? { locale: 'fr', slug: s.fr } : null
  }
  return docs
}

/** Catégories non vides seulement (les catégories vides restent masquées). */
export function usedCategories(projects: { categories?: string[] | null }[], order: string[]): string[] {
  const used = new Set(projects.flatMap((p) => p.categories ?? []))
  return order.filter((c) => used.has(c))
}
