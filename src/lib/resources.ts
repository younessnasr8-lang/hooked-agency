import type { Locale } from '@/i18n/config'
import { academyIndexable } from './academy'
import { getPosts } from './data'
import { observatoryVisible } from './observatory'
import { CONTENT_PREVIEW } from './payload'

export type ResourceVisibility = { observatory: boolean; academy: boolean; blog: boolean; guides?: boolean }

/**
 * Liens vers les hubs de ressources (Observatory, Academy, Insights) : affichés seulement si la destination est
 * publiée et indexable. Le crawl du 14/12 relevait 453 liens vers l'Observatory (404) et 918 vers l'Academy et
 * Insights (noindex, aucun article publié) depuis le gabarit de toutes les pages.
 */
export async function resourceVisibility(locale: Locale): Promise<ResourceVisibility> {
  const { publishedGuideCount } = await import('@/components/templates/HubTemplates')
  const [posts, guides] = await Promise.all([getPosts(locale, 1), publishedGuideCount(locale)])
  return {
    observatory: observatoryVisible(),
    academy: CONTENT_PREVIEW || academyIndexable(guides),
    blog: posts.length > 0,
    // guides pratiques : au moins un guide publié (en production, jamais un brouillon ; l'aperçu du staging les montre)
    guides: guides > 0,
  }
}
