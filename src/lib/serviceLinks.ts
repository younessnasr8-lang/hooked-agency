import { cache } from 'react'
import type { Locale } from '@/i18n/config'
import { getServices } from '@/lib/data'
import { pagePath } from '@/lib/urls'

/**
 * Résout des slugs de service FR (identifiants stables du contenu éditorial) vers le lien publié
 * dans la langue demandée. Renvoie null si le service n'est pas publié : aucun lien vers un brouillon.
 */
export const serviceLinkMap = cache(async (locale: Locale) => {
  const [fr, loc] = await Promise.all([getServices('fr'), getServices(locale)])
  const byId = new Map(loc.map((s) => [s.id, s]))
  const map = new Map<string, { href: string; label: string }>()
  for (const s of fr) {
    const l = byId.get(s.id)
    if (s.slug && l?.slug) map.set(s.slug, { href: pagePath(locale, l.slug), label: l.title })
  }
  return map
})

export async function serviceLink(locale: Locale, frSlug?: string | null) {
  if (!frSlug) return null
  return (await serviceLinkMap(locale)).get(frSlug) ?? null
}
