import type { Payload } from 'payload'
import { GbpError, accessToken, gbpFetch, getAllowedLocation, resolveAccount, reviewsUrl, writeConnection, type GbpReview, type ReviewsPage } from './client'
import { INTEGRATION, MAX_REVIEW_PAGES, RETENTION_MS, belongsToLocation, syncEnabled } from './config'

/**
 * Synchronisation des avis Google officiels → collection « reviews » (source « google-api »).
 *
 * Politique Google (developers.google.com/my-business/content/policies) : contenu conservé au plus 30 jours calendaires,
 * stocké de façon sécurisée, ni manipulé ni agrégé ; attribution conservée. En conséquence :
 *  - chaque avis est réécrit à chaque passage (texte, note, réponse tels que fournis par Google, jamais édités à la main) ;
 *  - un avis non rafraîchi depuis 29 jours est supprimé (purge quotidienne, même si la connexion est coupée) ;
 *  - un avis disparu chez Google est supprimé dès le passage suivant ;
 *  - note moyenne et nombre d'avis : valeurs officielles de l'API (aucun calcul local), effacées au-delà de 29 jours ;
 *  - les choix éditoriaux humains (afficher, ordre, services liés) sont conservés.
 * Lecture seule : aucune requête d'écriture vers Google.
 * Les avis sans texte (note seule) ne sont pas stockés : ils comptent uniquement dans le total officiel.
 */
const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }

/** Texte d'origine d'un avis (Google ajoute parfois « (Translated by Google) … (Original) … »). */
export function originalText(comment: string | null | undefined): string {
  const c = String(comment ?? '').trim()
  if (!c) return ''
  const orig = c.match(/\(Original\)\s*([\s\S]+)$/i)
  if (orig) return orig[1].trim()
  const tr = c.split(/\n*\(Translated by Google\)/i)
  return tr[0].trim()
}

export type SyncResult = { status: 'ok' | 'error' | 'skipped'; created: number; updated: number; deleted: number; purged: number; skippedNoText: number; message: string }

type Existing = { id: number | string; googleReviewId?: string | null }

/** Purge de conservation (avis google-api non rafraîchis depuis 29 jours ; note officielle périmée). */
export async function purgeExpired(payload: Payload, now = Date.now()): Promise<number> {
  const limit = new Date(now - RETENTION_MS).toISOString()
  const old = await payload.find({
    collection: 'reviews',
    where: { and: [{ source: { equals: 'google-api' } }, { or: [{ syncedAt: { less_than: limit } }, { syncedAt: { exists: false } }] }] } as never,
    limit: 5000,
    depth: 0,
    overrideAccess: true,
    pagination: false,
  })
  for (const d of old.docs) await payload.delete({ collection: 'reviews', id: d.id, overrideAccess: true })
  const g = (await payload.findGlobal({ slug: 'google-business' as never, overrideAccess: true, depth: 0 })) as { ratingFetchedAt?: string | null }
  if (g.ratingFetchedAt && new Date(g.ratingFetchedAt).getTime() < now - RETENTION_MS)
    await writeConnection(payload, { averageRating: null, totalReviewCount: null, ratingFetchedAt: null })
  return old.docs.length
}

/** Supprime toutes les données issues de l'API (déconnexion). */
export async function deleteAllApiData(payload: Payload): Promise<number> {
  const all = await payload.find({ collection: 'reviews', where: { source: { equals: 'google-api' } } as never, limit: 10000, depth: 0, overrideAccess: true, pagination: false })
  for (const d of all.docs) await payload.delete({ collection: 'reviews', id: d.id, overrideAccess: true })
  return all.docs.length
}

async function logRun(payload: Payload, r: SyncResult, trigger: string) {
  await payload
    .create({
      collection: 'integration-runs' as never,
      overrideAccess: true,
      data: { integration: INTEGRATION, status: r.status, imported: r.created + r.updated, costUsd: 0, message: `[${trigger}] ${r.message}`.slice(0, 1000) } as never,
    })
    .catch(() => undefined)
}

export async function syncReviews(payload: Payload, opts: { trigger: 'daily' | 'manual' | 'connect'; fetchImpl?: typeof fetch; now?: number } = { trigger: 'manual' }): Promise<SyncResult> {
  const now = opts.now ?? Date.now()
  const f = opts.fetchImpl ?? fetch
  const res: SyncResult = { status: 'ok', created: 0, updated: 0, deleted: 0, purged: 0, skippedNoText: 0, message: '' }
  // La purge de conservation s'exécute toujours, connexion active ou non.
  res.purged = await purgeExpired(payload, now)
  if (!syncEnabled()) {
    res.status = 'skipped'
    res.message = `Synchronisation non activée (en attente de l’approbation de l’accès API par Google). Purge de conservation : ${res.purged} avis supprimé(s).`
    await writeConnection(payload, { lastSyncAt: new Date(now).toISOString(), lastSyncStatus: 'skipped', lastSyncMessage: res.message }).catch(() => undefined)
    await logRun(payload, res, opts.trigger)
    return res
  }
  let auth
  try {
    auth = await accessToken(payload, f)
  } catch (e) {
    const err = e as GbpError
    res.status = 'skipped'
    res.message = `${err.message} Purge de conservation : ${res.purged} avis supprimé(s).`
    await writeConnection(payload, { lastSyncAt: new Date(now).toISOString(), lastSyncStatus: 'skipped', lastSyncMessage: res.message }).catch(() => undefined)
    await logRun(payload, res, opts.trigger)
    return res
  }
  const { token, env, conn } = auth
  try {
    // Connexion faite avant l'approbation de l'accès API : la fiche autorisée est vérifiée au premier passage réussi.
    if (!conn.locationId) {
      const loc = await getAllowedLocation(token, env, f)
      await writeConnection(payload, { locationId: env.locationId, locationTitle: loc.title ?? null, mapsUri: loc.metadata?.mapsUri ?? null })
    }
    const accountId = conn.accountId || (await resolveAccount(token, env, f))
    const seen = new Set<string>()
    let pageToken: string | undefined
    let average: number | undefined
    let total: number | undefined
    let complete = false
    const mapsUri = ((await payload.findGlobal({ slug: 'google-business' as never, overrideAccess: true, depth: 0 })) as { mapsUri?: string | null }).mapsUri
    const settings = (await payload.findGlobal({ slug: 'site-settings' as never, overrideAccess: true, depth: 0 }).catch(() => ({}))) as { googleMapsUrl?: string | null }
    const profileUrl = mapsUri || settings.googleMapsUrl || 'https://www.google.com/maps'
    for (let page = 0; page < MAX_REVIEW_PAGES; page++) {
      const p = await gbpFetch<ReviewsPage>(token, reviewsUrl(accountId, env, pageToken), {}, f)
      if (page === 0) {
        average = p.averageRating
        total = p.totalReviewCount
      }
      for (const rv of p.reviews ?? []) await upsert(payload, rv, env.locationId, profileUrl, now, res, seen)
      pageToken = p.nextPageToken
      if (!pageToken) {
        complete = true
        break
      }
    }
    // Avis supprimés chez Google : retirés seulement si la liste a été lue entièrement.
    if (complete) {
      const mine = await payload.find({ collection: 'reviews', where: { source: { equals: 'google-api' } } as never, limit: 10000, depth: 0, overrideAccess: true, pagination: false })
      for (const d of mine.docs as unknown as Existing[]) {
        if (d.googleReviewId && !seen.has(d.googleReviewId)) {
          await payload.delete({ collection: 'reviews', id: d.id, overrideAccess: true })
          res.deleted++
        }
      }
    }
    const iso = new Date(now).toISOString()
    res.message = `${res.created} créé(s), ${res.updated} mis à jour, ${res.deleted} supprimé(s) (retirés chez Google), ${res.purged} purgé(s) (conservation), ${res.skippedNoText} note(s) sans texte non stockée(s)${complete ? '' : ' — liste incomplète (plafond de pages) : aucune suppression'}.`
    await writeConnection(payload, {
      status: 'connected',
      accountId,
      averageRating: typeof average === 'number' ? Math.round(average * 10) / 10 : null,
      totalReviewCount: typeof total === 'number' ? total : null,
      ratingFetchedAt: typeof average === 'number' ? iso : null,
      lastSyncAt: iso,
      lastSuccessAt: iso,
      lastSyncStatus: 'ok',
      lastSyncMessage: res.message,
    })
  } catch (e) {
    const err = e as GbpError
    res.status = 'error'
    res.message = err.message
    await writeConnection(payload, {
      ...(err.code === 'reauth' ? { status: 'reauth-required' } : {}),
      lastSyncAt: new Date(now).toISOString(),
      lastSyncStatus: 'error',
      lastSyncMessage: err.message,
    }).catch(() => undefined)
  }
  await logRun(payload, res, opts.trigger)
  return res
}

async function upsert(payload: Payload, rv: GbpReview, locationId: string, profileUrl: string, now: number, res: SyncResult, seen: Set<string>) {
  if (!rv.reviewId || !belongsToLocation(rv.name, locationId)) return
  const text = originalText(rv.comment)
  if (!text) {
    res.skippedNoText++
    return
  }
  seen.add(rv.reviewId)
  const data = {
    source: 'google-api',
    platform: 'google',
    brand: 'hooked-digital',
    googleReviewId: rv.reviewId,
    googleReviewName: rv.name,
    author: rv.reviewer?.isAnonymous ? 'Utilisateur Google' : (rv.reviewer?.displayName || 'Utilisateur Google').slice(0, 120),
    rating: STARS[rv.starRating ?? ''] ?? null,
    reviewedAt: rv.createTime ?? null,
    googleUpdatedAt: rv.updateTime ?? null,
    text: text.slice(0, 5000),
    sourceUrl: profileUrl,
    syncedAt: new Date(now).toISOString(),
  }
  const ex = await payload.find({ collection: 'reviews', where: { googleReviewId: { equals: rv.reviewId } } as never, limit: 1, depth: 0, overrideAccess: true })
  if (ex.docs[0]) {
    await payload.update({ collection: 'reviews', id: ex.docs[0].id, data: data as never, overrideAccess: true, depth: 0 })
    res.updated++
  } else {
    await payload.create({ collection: 'reviews', data: { ...data, published: false } as never, overrideAccess: true, depth: 0 })
    res.created++
  }
}
