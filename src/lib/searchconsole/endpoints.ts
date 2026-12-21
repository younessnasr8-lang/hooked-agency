import type { Endpoint, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { logSecurityEvent } from '@/lib/security/events'
import { createState, verifyState } from '../gbp/state'
import { DEFAULT_GSC_SITE } from '../indexation/config'
import { GSC_OAUTH_STATE, GSC_STATE_COOKIE, authUrl, encryptGscToken, ensureGscOAuth, exchangeCode, oauthClient, onlyReadonlyScope, permissionOn, revoke, writeGscConnection } from './oauth'
import { syncSearchConsole } from './sync'

/**
 * Connexion OAuth Search Console (hôte d'administration, double authentification exigée par le proxy) :
 *   GET  /api/search-performance/gsc-oauth/connect     démarre l'autorisation (administrateur)
 *   GET  /api/search-performance/gsc-oauth/callback    contrôle du state, échange du code, portée et propriété vérifiées,
 *                                                       jeton chiffré, puis import de l'historique en arrière-plan
 *   POST /api/search-performance/gsc-oauth/disconnect  révocation du jeton chez Google (administrateur)
 */
const VIEW = '/admin/search-console'
const user = (req: PayloadRequest) => req.user as { id?: number | string; email?: string; roles?: Role[] } | null
const isAdmin = (req: PayloadRequest) => hasRole(user(req), 'admin')
const back = (msg: string, headers: Record<string, string> = {}) =>
  new Response(null, { status: 302, headers: { location: `${VIEW}?gsc=${encodeURIComponent(msg)}`, 'cache-control': 'no-store', ...headers } })
const cookieOf = (req: PayloadRequest, name: string) =>
  (req.headers.get('cookie') ?? '')
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1) ?? null
const stateCookie = (value: string, maxAge: number) => `${GSC_STATE_COOKIE}=${value}; Path=/api/search-performance/gsc-oauth; HttpOnly; SameSite=Lax; Secure; Max-Age=${maxAge}`

export const searchConsoleOAuthEndpoints: Endpoint[] = [
  {
    path: '/gsc-oauth/connect',
    method: 'get',
    handler: async (req) => {
      if (!isAdmin(req)) return Response.json({ error: 'Réservé aux administrateurs' }, { status: 403 })
      const c = oauthClient()
      if (!c) return back('config:client-oauth-absent')
      const state = createState(user(req)!.id!, Date.now(), GSC_OAUTH_STATE)
      return new Response(null, { status: 302, headers: { location: authUrl(c, state), 'set-cookie': stateCookie(state, 600), 'cache-control': 'no-store' } })
    },
  },
  {
    path: '/gsc-oauth/callback',
    method: 'get',
    handler: async (req) => {
      const clear = { 'set-cookie': stateCookie('', 0) }
      if (!isAdmin(req)) return back('refus:administrateur-requis', clear)
      const c = oauthClient()
      if (!c) return back('config:client-oauth-absent', clear)
      const url = new URL(req.url ?? 'http://localhost')
      const check = verifyState(url.searchParams.get('state'), cookieOf(req, GSC_STATE_COOKIE), user(req)!.id, Date.now(), GSC_OAUTH_STATE)
      if (!check.ok) {
        void logSecurityEvent(req.payload, { type: 'alert', severity: 'warning', summary: `Search Console : retour OAuth refusé (state ${check.reason})`, user: user(req)?.id, email: user(req)?.email, req })
        return back(`refus:state-${check.reason}`, clear)
      }
      const gErr = url.searchParams.get('error')
      if (gErr) return back(`refus:google-${gErr.slice(0, 40)}`, clear)
      const code = url.searchParams.get('code')
      if (!code) return back('refus:code-absent', clear)
      try {
        const t = await exchangeCode(c, code)
        if (!t.refresh_token) return back('refus:pas-de-jeton-actualisation', clear)
        if (!onlyReadonlyScope(t.scope)) return back('refus:portee-differente-de-webmasters-readonly', clear)
        const level = await permissionOn(t.access_token!)
        if (!level) return back('refus:propriete-hookeddigitalagency-non-accessible', clear)
        await writeGscConnection(req.payload, {
          status: 'connected',
          site: DEFAULT_GSC_SITE,
          permissionLevel: level,
          grantedScopes: t.scope,
          refreshTokenEnc: encryptGscToken(t.refresh_token),
          tokenUpdatedAt: new Date().toISOString(),
          connectedAt: new Date().toISOString(),
          connectedBy: user(req)!.id,
          lastError: null,
        })
        await ensureGscOAuth(req.payload, true)
        void logSecurityEvent(req.payload, { type: 'settings-changed', summary: `Search Console connectée en lecture seule (${DEFAULT_GSC_SITE}, ${level})`, user: user(req)?.id, email: user(req)?.email, req })
        // Import de tout l'historique disponible, en arrière-plan
        void syncSearchConsole(req.payload, 'backfill').catch((e) => req.payload.logger.error(`Search Console : ${(e as Error).message}`))
        return back('connecte', clear)
      } catch (e) {
        await writeGscConnection(req.payload, { status: 'error', lastError: (e as Error).message.slice(0, 300) }).catch(() => undefined)
        return back('erreur:echange', clear)
      }
    },
  },
  {
    path: '/gsc-oauth/disconnect',
    method: 'post',
    handler: async (req) => {
      if (!isAdmin(req)) return Response.json({ error: 'Réservé aux administrateurs' }, { status: 403 })
      await revoke(req.payload)
      void logSecurityEvent(req.payload, { type: 'settings-changed', summary: 'Search Console déconnectée (jeton révoqué)', user: user(req)?.id, email: user(req)?.email, req })
      return Response.json({ ok: true, message: 'Connexion révoquée. Les données déjà importées sont conservées.' })
    },
  },
]
