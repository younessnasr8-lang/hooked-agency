import type { Where } from 'payload'
import type { Review } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'
import { RETENTION_MS } from './config'

/**
 * Données publiques des avis Google (affichage sur hookeddigitalagency.com).
 * Règles : seuls les avis choisis par un humain (« Afficher sur le site ») ; avis issus de l'API affichés seulement s'ils
 * ont été rafraîchis depuis moins de 29 jours (politique de conservation Google) ; texte non modifié ; attribution
 * « Avis Google » + lien vers la fiche ; note et nombre officiels de l'API (sinon le relevé manuel daté des réglages).
 * Aucun balisage Schema.org AggregateRating / Review n'est généré à partir de ces avis (avis sur sa propre entreprise).
 */
export type OfficialRating = { rating: number; count: number | null; date: string | null; origin: 'api' | 'manual'; profileUrl: string | null; writeUrl: string | null }

export async function officialRating(now = Date.now()): Promise<OfficialRating | null> {
  const payload = await getPayloadClient()
  const g = (await payload.findGlobal({ slug: 'google-business' as never, overrideAccess: true, depth: 0 }).catch(() => ({}))) as {
    averageRating?: number | null
    totalReviewCount?: number | null
    ratingFetchedAt?: string | null
    mapsUri?: string | null
  }
  const s = (await payload.findGlobal({ slug: 'site-settings' as never, depth: 0 }).catch(() => ({}))) as {
    googleMapsUrl?: string | null
    googleRating?: number | null
    googleReviewCount?: number | null
    googleReviewsCheckedAt?: string | null
    googleWriteReviewUrl?: string | null
  }
  const profileUrl = g.mapsUri || s.googleMapsUrl || null
  const writeUrl = s.googleWriteReviewUrl || null
  if (g.averageRating && g.ratingFetchedAt && now - new Date(g.ratingFetchedAt).getTime() < RETENTION_MS)
    return { rating: g.averageRating, count: g.totalReviewCount ?? null, date: g.ratingFetchedAt, origin: 'api', profileUrl, writeUrl }
  if (s.googleRating) return { rating: s.googleRating, count: s.googleReviewCount ?? null, date: s.googleReviewsCheckedAt ?? null, origin: 'manual', profileUrl, writeUrl }
  return null
}

export type ReviewFilter = { service?: number | string; sector?: number | string; caseStudy?: number | string; client?: number | string | null }

export async function publicGoogleReviews(filter: ReviewFilter = {}, limit = 9, now = Date.now()): Promise<Review[]> {
  const payload = await getPayloadClient()
  const fresh = new Date(now - RETENTION_MS).toISOString()
  // Dès qu'au moins un avis issu de l'API est à jour, les copies manuelles d'avis Google ne sont plus affichées (pas de doublons).
  const apiActive = (await payload.count({ collection: 'reviews', where: { and: [{ source: { equals: 'google-api' } }, { syncedAt: { greater_than: fresh } }] } as never, overrideAccess: true })).totalDocs > 0
  const scope: Where[] = []
  if (filter.service) scope.push({ services: { in: [filter.service] } })
  if (filter.sector) scope.push({ sectors: { in: [filter.sector] } } as Where)
  if (filter.caseStudy) scope.push({ caseStudies: { in: [filter.caseStudy] } } as Where)
  if (filter.client) scope.push({ client: { equals: filter.client } })
  const where: Where = {
    and: [
      { published: { equals: true } },
      { platform: { equals: 'google' } },
      apiActive
        ? ({ and: [{ source: { equals: 'google-api' } }, { syncedAt: { greater_than: fresh } }] } as Where)
        : ({ or: [{ source: { not_equals: 'google-api' } }, { and: [{ source: { equals: 'google-api' } }, { syncedAt: { greater_than: fresh } }] }] } as Where),
      ...(scope.length ? [{ or: scope }] : []),
    ],
  }
  const r = await payload.find({ collection: 'reviews', where, depth: 0, limit: limit * 2, sort: '-reviewedAt' })
  const docs = r.docs as Review[]
  return docs.sort((a, b) => Number(Boolean((b as { featured?: boolean }).featured)) - Number(Boolean((a as { featured?: boolean }).featured))).slice(0, limit)
}
