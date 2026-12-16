import type { Endpoint, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { logSecurityEvent } from '@/lib/security/events'
import {
  GbpError,
  accessToken,
  authUrl,
  clearTokenCache,
  decryptRefreshToken,
  encryptRefreshToken,
  exchangeCode,
  getAllowedLocation,
  readConnection,
  resolveAccount,
  revokeToken,
  writeConnection,
} from './client'
import { GBP_SCOPE, INTEGRATION, STATE_COOKIE, gbpEnv, missingEnv, syncEnabled } from './config'
import { createState, verifyState } from './state'
import { deleteAllApiData, syncReviews } from './sync'

/**
 * Endpoints de la collection « reviews » (hôte d'administration os.hookeddigitalagency.com, 2FA exigée par le proxy) :
 *   GET  /api/reviews/google/status      état (sans aucun secret)
 *   GET  /api/reviews/google/connect     démarre l'autorisation OAuth (administrateur)
 *   GET  /api/reviews/google/callback    retour Google : contrôle du state, échange du code, chiffrement du jeton
 *   POST /api/reviews/google/sync        synchronisation manuelle
 *   POST /api/reviews/google/disconnect  révocation du jeton + suppression des données issues de l'API (administrateur)
 */
const VIEW = '/admin/google-reviews'
const user = (req: PayloadRequest) => req.user as { id?: number | string; email?: string; roles?: Role[] } | null
const isAdmin = (req: PayloadRequest) => hasRole(user(req), 'admin')
const isStaff = (req: PayloadRequest) => hasRole(user(req), 'admin', 'seo', 'editor', 'analyst')
const back = (req: PayloadRequest, msg: string, extraHeaders: Record<string, string> = {}) => {
  // Redirection relative : reste sur l'hôte public de l'administration (derrière le proxy, req.url peut être interne).
  void req
  return new Response(null, { status: 302, headers: { location: `${VIEW}?gbp=${encodeURIComponent(msg)}`, 'cache-control': 'no-store', ...extraHeaders } })
}
const cookieOf = (req: PayloadRequest, name: string) =>
  (req.headers.get('cookie') ?? '')
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1) ?? null
const stateCookie = (value: string, redirectUri: string, maxAge: number) =>
  `${STATE_COOKIE}=${value}; Path=/api/reviews/google; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${redirectUri.startsWith('https://') ? '; Secure' : ''}`
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

export const googleReviewEndpoints: Endpoint[] = [
  {
    path: '/google/status',
    method: 'get',
    handler: async (req) => {
      if (!isStaff(req)) return json({ error: 'Accès refusé' }, 403)
      const c = (await readConnection(req.payload)) as Record<string, unknown>
      const { refreshTokenEnc, ...safe } = c
      const runs = await req.payload.find({ collection: 'integration-runs' as never, where: { integration: { equals: INTEGRATION } } as never, sort: '-createdAt', limit: 20, depth: 0, overrideAccess: true })
      return json({ ...safe, hasToken: Boolean(refreshTokenEnc), missingEnv: missingEnv(), syncEnabled: syncEnabled(), runs: runs.docs })
    },
  },
  {
    path: '/google/connect',
    method: 'get',
    handler: async (req) => {
      if (!isAdmin(req)) return json({ error: 'Réservé aux administrateurs' }, 403)
      const env = gbpEnv()
      if (!env) return back(req, `config:${missingEnv().join(',')}`)
      if (!syncEnabled()) return back(req, 'en-attente-approbation-google')
      const state = createState(user(req)!.id!)
      return new Response(null, { status: 302, headers: { location: authUrl(env, state), 'set-cookie': stateCookie(state, env.redirectUri, 600), 'cache-control': 'no-store' } })
    },
  },
  {
    path: '/google/callback',
    method: 'get',
    handler: async (req) => {
      const env = gbpEnv()
      const clear: Record<string, string> = env ? { 'set-cookie': stateCookie('', env.redirectUri, 0) } : {}
      if (!isAdmin(req)) return back(req, 'refus:administrateur-requis', clear)
      if (!env) return back(req, `config:${missingEnv().join(',')}`, clear)
      const url = new URL(req.url ?? 'http://localhost')
      const check = verifyState(url.searchParams.get('state'), cookieOf(req, STATE_COOKIE), user(req)!.id)
      if (!check.ok) {
        void logSecurityEvent(req.payload, { type: 'alert', severity: 'warning', summary: `Google Business Profile : retour OAuth refusé (state ${check.reason})`, user: user(req)?.id, email: user(req)?.email, req })
        return back(req, `refus:state-${check.reason}`, clear)
      }
      const gErr = url.searchParams.get('error')
      if (gErr) return back(req, `refus:google-${gErr.slice(0, 40)}`, clear)
      const code = url.searchParams.get('code')
      if (!code) return back(req, 'refus:code-absent', clear)
      try {
        const t = await exchangeCode(env, code)
        if (!t.refresh_token) return back(req, 'refus:pas-de-jeton-actualisation', clear)
        if (!(t.scope ?? '').split(' ').includes(GBP_SCOPE)) return back(req, 'refus:scope-business-manage-non-accorde', clear)
        clearTokenCache()
        await writeConnection(req.payload, {
          status: 'connected',
          refreshTokenEnc: encryptRefreshToken(t.refresh_token),
          tokenUpdatedAt: new Date().toISOString(),
          grantedScopes: GBP_SCOPE,
          connectedAt: new Date().toISOString(),
          connectedBy: user(req)!.id,
          locationId: null,
          accountId: env.accountId,
        })
        void logSecurityEvent(req.payload, { type: 'settings-changed', summary: 'Google Business Profile connecté (avis Google)', user: user(req)?.id, email: user(req)?.email, req })
        // Vérification de la fiche autorisée (lecture directe par identifiant) puis première synchronisation.
        try {
          const loc = await getAllowedLocation(t.access_token!, env)
          const accountId = await resolveAccount(t.access_token!, env)
          await writeConnection(req.payload, { locationId: env.locationId, locationTitle: loc.title ?? null, mapsUri: loc.metadata?.mapsUri ?? null, accountId })
          await syncReviews(req.payload, { trigger: 'connect' })
          return back(req, 'connecte', clear)
        } catch (e) {
          // Autorisation enregistrée mais API pas encore utilisable (accès en attente d'approbation : quota 0) ou fiche refusée.
          await writeConnection(req.payload, { status: 'error', lastSyncStatus: 'error', lastSyncMessage: (e as Error).message })
          return back(req, `autorise-mais-api-indisponible`, clear)
        }
      } catch (e) {
        return back(req, `erreur:${(e as GbpError).code ?? 'inconnue'}`, clear)
      }
    },
  },
  {
    path: '/google/sync',
    method: 'post',
    handler: async (req) => {
      if (!hasRole(user(req), 'admin', 'seo', 'editor')) return json({ error: 'Accès refusé' }, 403)
      const c = (await readConnection(req.payload)) as { lastSyncAt?: string | null }
      if (c.lastSyncAt && Date.now() - new Date(c.lastSyncAt).getTime() < 60_000) return json({ error: 'Synchronisation déjà lancée il y a moins d’une minute.' }, 429)
      if (!syncEnabled()) return json({ error: 'Synchronisation non activée : en attente de l’approbation de l’accès API par Google (GBP_SYNC_ENABLED).' }, 409)
      const r = await syncReviews(req.payload, { trigger: 'manual' })
      return json(r, r.status === 'error' ? 502 : 200)
    },
  },
  {
    path: '/google/disconnect',
    method: 'post',
    handler: async (req) => {
      if (!isAdmin(req)) return json({ error: 'Réservé aux administrateurs' }, 403)
      const c = await readConnection(req.payload)
      const refresh = decryptRefreshToken(c.refreshTokenEnc)
      const revoked = refresh ? await revokeToken(refresh) : false
      clearTokenCache()
      const deleted = await deleteAllApiData(req.payload)
      await writeConnection(req.payload, {
        status: 'disconnected',
        refreshTokenEnc: null,
        tokenUpdatedAt: null,
        accountId: null,
        locationId: null,
        locationTitle: null,
        mapsUri: null,
        grantedScopes: null,
        averageRating: null,
        totalReviewCount: null,
        ratingFetchedAt: null,
        lastSyncMessage: `Déconnecté : jeton ${revoked ? 'révoqué chez Google' : 'supprimé localement (révocation Google non confirmée)'}, ${deleted} avis issus de l’API supprimés.`,
      })
      void logSecurityEvent(req.payload, { type: 'settings-changed', severity: 'warning', summary: 'Google Business Profile déconnecté', user: user(req)?.id, email: user(req)?.email, req, details: { revoked, deleted } })
      return json({ ok: true, revoked, deleted })
    },
  },
]
