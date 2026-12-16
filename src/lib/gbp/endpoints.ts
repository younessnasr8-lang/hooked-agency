import type { Endpoint, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { logSecurityEvent } from '@/lib/security/events'
import {
  GbpError,
  accessToken,
  authUrl,
  clearTokenCache,
  decryptRefreshToken,
  deleteReply,
  encryptRefreshToken,
  exchangeCode,
  getAllowedLocation,
  putReply,
  readConnection,
  resolveAccount,
  revokeToken,
  writeConnection,
} from './client'
import { GBP_SCOPE, INTEGRATION, STATE_COOKIE, belongsToLocation, gbpEnv, missingEnv } from './config'
import { createState, verifyState } from './state'
import { deleteAllApiData, syncReviews } from './sync'

/**
 * Endpoints de la collection « reviews » (hôte d'administration os.hookeddigitalagency.com, 2FA exigée par le proxy) :
 *   GET  /api/reviews/google/status      état (sans aucun secret)
 *   GET  /api/reviews/google/connect     démarre l'autorisation OAuth (administrateur)
 *   GET  /api/reviews/google/callback    retour Google : contrôle du state, échange du code, chiffrement du jeton
 *   POST /api/reviews/google/sync        synchronisation manuelle
 *   POST /api/reviews/google/reply       publication / suppression d'une réponse approuvée par un humain (administrateur)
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
      return json({ ...safe, hasToken: Boolean(refreshTokenEnc), missingEnv: missingEnv(), runs: runs.docs })
    },
  },
  {
    path: '/google/connect',
    method: 'get',
    handler: async (req) => {
      if (!isAdmin(req)) return json({ error: 'Réservé aux administrateurs' }, 403)
      const env = gbpEnv()
      if (!env) return back(req, `config:${missingEnv().join(',')}`)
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
      const r = await syncReviews(req.payload, { trigger: 'manual' })
      return json(r, r.status === 'error' ? 502 : 200)
    },
  },
  {
    path: '/google/reply',
    method: 'post',
    handler: async (req) => {
      if (!isAdmin(req)) return json({ error: 'Seul un administrateur peut approuver et publier une réponse.' }, 403)
      const body = (await req.json?.().catch(() => null)) as { id?: number | string; action?: 'publish' | 'delete' } | null
      if (!body?.id || (body.action !== 'publish' && body.action !== 'delete')) return json({ error: 'Requête invalide' }, 400)
      const r = (await req.payload.findByID({ collection: 'reviews', id: body.id, depth: 0, overrideAccess: true }).catch(() => null)) as {
        id: number | string
        source?: string
        googleReviewName?: string | null
        replyDraft?: string | null
      } | null
      if (!r || r.source !== 'google-api' || !r.googleReviewName) return json({ error: 'Avis Google introuvable.' }, 404)
      try {
        const { token, env } = await accessToken(req.payload)
        if (!belongsToLocation(r.googleReviewName, env.locationId)) return json({ error: 'Avis hors de la fiche autorisée.' }, 403)
        if (body.action === 'publish') {
          const text = String(r.replyDraft ?? '').trim()
          if (!text || text.length > 4000) return json({ error: 'Le brouillon de réponse doit contenir entre 1 et 4 000 caractères.' }, 400)
          const out = await putReply(token, env, r.googleReviewName, text)
          await req.payload.update({
            collection: 'reviews',
            id: r.id,
            overrideAccess: true,
            data: { reply: out.comment ?? text, repliedAt: out.updateTime ?? new Date().toISOString(), replyStatus: 'published', replyError: null, replyApprovedBy: user(req)!.id, replyDraft: null } as never,
          })
          void logSecurityEvent(req.payload, { type: 'settings-changed', summary: 'Réponse publiée sur un avis Google (approuvée)', user: user(req)?.id, email: user(req)?.email, req, details: { review: r.id } })
        } else {
          await deleteReply(token, env, r.googleReviewName)
          await req.payload.update({ collection: 'reviews', id: r.id, overrideAccess: true, data: { reply: null, repliedAt: null, replyStatus: 'none', replyError: null } as never })
          void logSecurityEvent(req.payload, { type: 'settings-changed', summary: 'Réponse supprimée sur un avis Google', user: user(req)?.id, email: user(req)?.email, req, details: { review: r.id } })
        }
        return json({ ok: true })
      } catch (e) {
        await req.payload.update({ collection: 'reviews', id: r.id, overrideAccess: true, data: { replyStatus: 'failed', replyError: (e as Error).message.slice(0, 300) } as never }).catch(() => undefined)
        return json({ error: (e as Error).message }, 502)
      }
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
