import type { Payload } from 'payload'
import { decryptFor, encryptFor } from '@/lib/security/core'
import {
  ACCOUNTS_API,
  BUSINESS_INFO_API,
  GBP_SCOPE,
  GOOGLE_AUTH_URL,
  GOOGLE_REVOKE_URL,
  GOOGLE_TOKEN_URL,
  REVIEWS_API,
  TOKEN_PURPOSE,
  belongsToLocation,
  gbpEnv,
  type GbpEnv,
} from './config'

/**
 * Client OAuth + API Google Business Profile, sans dépendance externe.
 * - Les jetons ne sont jamais journalisés ni renvoyés au navigateur.
 * - Le jeton d'accès (1 h) reste en mémoire ; le jeton d'actualisation est chiffré dans le global « google-business ».
 * - Une réponse « invalid_grant » (accès révoqué, mot de passe changé, application en mode Test au-delà de 7 jours)
 *   passe la connexion en « reconnexion nécessaire ».
 */
export class GbpError extends Error {
  constructor(
    message: string,
    public code: 'not-configured' | 'not-connected' | 'reauth' | 'forbidden-location' | 'api' | 'quota' | 'network',
    public status?: number,
  ) {
    super(message)
  }
}

type Fetch = typeof fetch
type GlobalDoc = {
  status?: string
  accountId?: string | null
  locationId?: string | null
  refreshTokenEnc?: string | null
}

export const readConnection = async (payload: Payload) =>
  (await payload.findGlobal({ slug: 'google-business' as never, overrideAccess: true, depth: 0 })) as unknown as GlobalDoc

export const writeConnection = (payload: Payload, data: Record<string, unknown>) =>
  payload.updateGlobal({ slug: 'google-business' as never, data: data as never, overrideAccess: true, depth: 0 })

export function authUrl(env: GbpEnv, state: string): string {
  const u = new URL(GOOGLE_AUTH_URL)
  u.searchParams.set('client_id', env.clientId)
  u.searchParams.set('redirect_uri', env.redirectUri)
  u.searchParams.set('response_type', 'code')
  u.searchParams.set('scope', GBP_SCOPE)
  u.searchParams.set('access_type', 'offline')
  u.searchParams.set('prompt', 'consent')
  u.searchParams.set('include_granted_scopes', 'false')
  u.searchParams.set('state', state)
  return u.toString()
}

async function tokenRequest(body: Record<string, string>, f: Fetch) {
  let r: Response
  try {
    r = await f(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(body),
      signal: AbortSignal.timeout(15_000),
    })
  } catch {
    throw new GbpError('Serveur d’autorisation Google injoignable.', 'network')
  }
  const j = (await r.json().catch(() => ({}))) as { access_token?: string; refresh_token?: string; expires_in?: number; scope?: string; error?: string }
  if (!r.ok || !j.access_token) {
    if (j.error === 'invalid_grant') throw new GbpError('Autorisation Google expirée ou révoquée : reconnexion nécessaire.', 'reauth', r.status)
    throw new GbpError(`Échange de jeton refusé par Google (${j.error ?? r.status}).`, 'api', r.status)
  }
  return j
}

/** Échange du code d'autorisation (callback). */
export async function exchangeCode(env: GbpEnv, code: string, f: Fetch = fetch) {
  return tokenRequest(
    { code, client_id: env.clientId, client_secret: env.clientSecret, redirect_uri: env.redirectUri, grant_type: 'authorization_code' },
    f,
  )
}

export const encryptRefreshToken = (t: string) => encryptFor(TOKEN_PURPOSE, t)
export const decryptRefreshToken = (b: string | null | undefined) => decryptFor(TOKEN_PURPOSE, b)

let cache: { token: string; exp: number; key: string } | null = null
export const clearTokenCache = () => {
  cache = null
}

/** Jeton d'accès valide (renouvelé automatiquement avec le jeton d'actualisation chiffré). */
export async function accessToken(payload: Payload, f: Fetch = fetch): Promise<{ token: string; env: GbpEnv; conn: GlobalDoc }> {
  const env = gbpEnv()
  if (!env) throw new GbpError('Intégration non configurée (variables GBP_* absentes sur le serveur).', 'not-configured')
  const conn = await readConnection(payload)
  const refresh = decryptRefreshToken(conn.refreshTokenEnc)
  if (!refresh || conn.status === 'disconnected') throw new GbpError('Aucune connexion Google active.', 'not-connected')
  if (conn.locationId && conn.locationId !== env.locationId)
    throw new GbpError('La fiche connectée ne correspond pas à GBP_LOCATION_ID : reconnexion nécessaire.', 'forbidden-location')
  const key = conn.refreshTokenEnc!.slice(-16)
  if (cache && cache.key === key && cache.exp > Date.now() + 60_000) return { token: cache.token, env, conn }
  try {
    const j = await tokenRequest({ refresh_token: refresh, client_id: env.clientId, client_secret: env.clientSecret, grant_type: 'refresh_token' }, f)
    cache = { token: j.access_token!, exp: Date.now() + (j.expires_in ?? 3600) * 1000, key }
    return { token: cache.token, env, conn }
  } catch (e) {
    if (e instanceof GbpError && e.code === 'reauth') {
      clearTokenCache()
      await writeConnection(payload, { status: 'reauth-required', lastSyncMessage: e.message })
    }
    throw e
  }
}

/** Requête API Google avec nouvelles tentatives (429 / 5xx, attente exponentielle, 3 essais). */
export async function gbpFetch<T>(token: string, url: string, init: RequestInit = {}, f: Fetch = fetch): Promise<T> {
  let last: GbpError | null = null
  for (let attempt = 0; attempt < 3; attempt++) {
    let r: Response
    try {
      r = await f(url, { ...init, headers: { ...(init.headers ?? {}), authorization: `Bearer ${token}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(20_000) })
    } catch {
      last = new GbpError('API Google injoignable.', 'network')
      await new Promise((res) => setTimeout(res, 500 * 2 ** attempt))
      continue
    }
    if (r.ok) return (r.status === 204 ? ({} as T) : ((await r.json().catch(() => ({}))) as T))
    const j = (await r.json().catch(() => ({}))) as { error?: { message?: string; status?: string } }
    const msg = (j.error?.message ?? '').slice(0, 300)
    if (r.status === 401) throw new GbpError('Jeton refusé par Google.', 'reauth', 401)
    if (r.status === 429 || r.status >= 500) {
      last = new GbpError(r.status === 429 ? `Quota Google atteint (${msg || '429'}).` : `Erreur Google ${r.status}.`, r.status === 429 ? 'quota' : 'api', r.status)
      await new Promise((res) => setTimeout(res, 1000 * 2 ** attempt))
      continue
    }
    // 403 avec quota 0 = accès API pas encore approuvé (demande en attente)
    throw new GbpError(`Google a refusé la requête (${r.status}${msg ? ` : ${msg}` : ''}).`, 'api', r.status)
  }
  throw last ?? new GbpError('Échec de la requête Google.', 'api')
}

/** Fiche autorisée uniquement : lecture directe par identifiant, jamais de liste des fiches du compte. */
export async function getAllowedLocation(token: string, env: GbpEnv, f: Fetch = fetch) {
  return gbpFetch<{ name?: string; title?: string; metadata?: { mapsUri?: string; newReviewUri?: string; placeId?: string } }>(
    token,
    `${BUSINESS_INFO_API}/locations/${env.locationId}?readMask=name,title,metadata`,
    {},
    f,
  )
}

/**
 * Compte Google pour l'API des avis (v4 : accounts/{a}/locations/{l}). GBP_ACCOUNT_ID s'il est fourni ; sinon les comptes
 * de l'utilisateur sont essayés un à un avec une lecture d'un seul avis de la fiche autorisée (aucune autre fiche lue).
 */
export async function resolveAccount(token: string, env: GbpEnv, f: Fetch = fetch): Promise<string> {
  if (env.accountId) return env.accountId
  const list = await gbpFetch<{ accounts?: { name: string }[] }>(token, `${ACCOUNTS_API}/accounts?pageSize=20`, {}, f)
  for (const a of list.accounts ?? []) {
    const id = a.name.split('/')[1]
    try {
      await gbpFetch(token, `${REVIEWS_API}/accounts/${id}/locations/${env.locationId}/reviews?pageSize=1`, {}, f)
      return id
    } catch {
      /* compte suivant */
    }
  }
  throw new GbpError('Aucun compte Google de cet utilisateur ne gère la fiche autorisée.', 'forbidden-location')
}

export type GbpReview = {
  name: string
  reviewId: string
  reviewer?: { displayName?: string; isAnonymous?: boolean; profilePhotoUrl?: string }
  starRating?: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE' | 'STAR_RATING_UNSPECIFIED'
  comment?: string
  createTime?: string
  updateTime?: string
  reviewReply?: { comment?: string; updateTime?: string }
}
export type ReviewsPage = { reviews?: GbpReview[]; averageRating?: number; totalReviewCount?: number; nextPageToken?: string }

export const reviewsUrl = (accountId: string, env: GbpEnv, pageToken?: string) =>
  `${REVIEWS_API}/accounts/${accountId}/locations/${env.locationId}/reviews?pageSize=50&orderBy=${encodeURIComponent('updateTime desc')}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`

export async function putReply(token: string, env: GbpEnv, reviewName: string, comment: string, f: Fetch = fetch) {
  if (!belongsToLocation(reviewName, env.locationId)) throw new GbpError('Avis hors de la fiche autorisée.', 'forbidden-location')
  return gbpFetch<{ comment?: string; updateTime?: string }>(token, `${REVIEWS_API}/${reviewName}/reply`, { method: 'PUT', body: JSON.stringify({ comment }) }, f)
}

export async function deleteReply(token: string, env: GbpEnv, reviewName: string, f: Fetch = fetch) {
  if (!belongsToLocation(reviewName, env.locationId)) throw new GbpError('Avis hors de la fiche autorisée.', 'forbidden-location')
  return gbpFetch(token, `${REVIEWS_API}/${reviewName}/reply`, { method: 'DELETE' }, f)
}

/** Révocation du jeton chez Google (best effort : la suppression locale a lieu quoi qu'il arrive). */
export async function revokeToken(refreshToken: string, f: Fetch = fetch): Promise<boolean> {
  try {
    const r = await f(GOOGLE_REVOKE_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ token: refreshToken }),
      signal: AbortSignal.timeout(10_000),
    })
    return r.ok
  } catch {
    return false
  }
}
