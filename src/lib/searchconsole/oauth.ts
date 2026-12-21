import { readFileSync, statSync } from 'node:fs'
import type { Payload } from 'payload'
import { decryptFor, encryptFor } from '@/lib/security/core'
import { setRuntimeCredential } from '../google/serviceAccount'
import { DEFAULT_GSC_SITE } from '../indexation/config'

/**
 * Connexion OAuth Search Console, lecture seule.
 * - Portée unique : webmasters.readonly (une autorisation plus large est refusée au retour de Google).
 * - Propriété unique : sc-domain:hookeddigitalagency.com (vérifiée au retour : le compte doit y avoir accès).
 * - Client OAuth (client_id, client_secret) : fichier JSON téléchargé depuis Google Cloud et déposé sur le serveur dans
 *   /run/hooked-secrets/gsc-oauth-client.json (lecture seule, hors dépôt). Jamais en variable, jamais renvoyé.
 * - Jeton d'actualisation : chiffré en base (global search-console-connection), renouvelé automatiquement.
 *   Application OAuth « en production » chez Google : le jeton n'expire pas au bout de 7 jours.
 */
export const GSC_SCOPE_RO = 'https://www.googleapis.com/auth/webmasters.readonly'
export const GSC_OAUTH_STATE = 'gsc-oauth-state'
export const GSC_STATE_COOKIE = 'hooked_gsc_state'
const TOKEN_PURPOSE = 'gsc-refresh-token'
const CLIENT_FILE = () => (process.env.GSC_OAUTH_CLIENT_FILE ?? '').trim() || '/run/hooked-secrets/gsc-oauth-client.json'
const DEFAULT_REDIRECT = 'https://os.hookeddigitalagency.com/api/search-performance/gsc-oauth/callback'

export type OAuthClient = { clientId: string; clientSecret: string; redirectUri: string }

/** Client OAuth lu dans le fichier téléchargé de Google Cloud (formats « web » ou « installed »). */
export function oauthClient(): OAuthClient | null {
  try {
    if (!statSync(CLIENT_FILE()).isFile()) return null
    const j = JSON.parse(readFileSync(CLIENT_FILE(), 'utf8')) as Record<string, { client_id?: string; client_secret?: string; redirect_uris?: string[] }>
    const c = j.web ?? j.installed
    if (!c?.client_id || !c.client_secret) return null
    const wanted = (process.env.GSC_OAUTH_REDIRECT_URI ?? '').trim() || DEFAULT_REDIRECT
    const redirectUri = c.redirect_uris?.includes(wanted) ? wanted : (c.redirect_uris?.find((u) => u.endsWith('/api/search-performance/gsc-oauth/callback')) ?? wanted)
    return { clientId: c.client_id, clientSecret: c.client_secret, redirectUri }
  } catch {
    return null
  }
}

type Conn = { status?: string; refreshTokenEnc?: string | null; site?: string | null; permissionLevel?: string | null; grantedScopes?: string | null; connectedAt?: string | null; tokenUpdatedAt?: string | null; lastError?: string | null }

export const readGscConnection = async (payload: Payload) =>
  (await payload.findGlobal({ slug: 'search-console-connection' as never, overrideAccess: true, depth: 0 })) as unknown as Conn
export const writeGscConnection = (payload: Payload, data: Record<string, unknown>) =>
  payload.updateGlobal({ slug: 'search-console-connection' as never, data: data as never, overrideAccess: true, depth: 0 })

export const encryptGscToken = (t: string) => encryptFor(TOKEN_PURPOSE, t)
const decryptGscToken = (b: string | null | undefined) => decryptFor(TOKEN_PURPOSE, b)

let loadedAt = 0
/**
 * Charge la connexion OAuth (si elle existe) comme identifiant d'exécution de Search Console.
 * Un fichier de clé déposé sur le serveur reste prioritaire. Relu au plus toutes les 5 minutes.
 */
export async function ensureGscOAuth(payload: Payload, force = false) {
  if (!force && Date.now() - loadedAt < 5 * 60 * 1000) return
  loadedAt = Date.now()
  const client = oauthClient()
  const conn = await readGscConnection(payload).catch(() => null)
  const refresh = conn?.status === 'connected' ? decryptGscToken(conn.refreshTokenEnc) : null
  setRuntimeCredential(
    client && refresh
      ? {
          kind: 'authorized_user',
          client_email: `OAuth lecture seule${conn?.permissionLevel ? ` (${conn.permissionLevel})` : ''}`,
          client_id: client.clientId,
          client_secret: client.clientSecret,
          refresh_token: refresh,
          onInvalidGrant: () => void writeGscConnection(payload, { status: 'reauth-required', lastError: 'Autorisation Google révoquée ou expirée : reconnexion nécessaire.' }).then(() => ensureGscOAuth(payload, true)),
        }
      : null,
  )
}

export function authUrl(c: OAuthClient, state: string) {
  const u = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  u.searchParams.set('client_id', c.clientId)
  u.searchParams.set('redirect_uri', c.redirectUri)
  u.searchParams.set('response_type', 'code')
  u.searchParams.set('scope', GSC_SCOPE_RO)
  u.searchParams.set('access_type', 'offline')
  u.searchParams.set('prompt', 'consent')
  u.searchParams.set('include_granted_scopes', 'false')
  u.searchParams.set('state', state)
  return u.toString()
}

export async function exchangeCode(c: OAuthClient, code: string) {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ code, client_id: c.clientId, client_secret: c.clientSecret, redirect_uri: c.redirectUri, grant_type: 'authorization_code' }),
    signal: AbortSignal.timeout(15000),
  })
  const j = (await r.json().catch(() => ({}))) as { access_token?: string; refresh_token?: string; scope?: string; error?: string }
  if (!r.ok || !j.access_token) throw new Error(`échange refusé par Google (${j.error ?? r.status})`)
  return j
}

/** Le jeton ne porte que la portée lecture seule de Search Console. */
export const onlyReadonlyScope = (scope: string | undefined) => {
  const s = (scope ?? '').split(' ').filter(Boolean)
  return s.length === 1 && s[0] === GSC_SCOPE_RO
}

/** Niveau d'accès du compte sur la propriété autorisée (null si la propriété n'est pas accessible). */
export async function permissionOn(accessToken: string, site = DEFAULT_GSC_SITE) {
  const r = await fetch('https://www.googleapis.com/webmasters/v3/sites', { headers: { authorization: `Bearer ${accessToken}` }, signal: AbortSignal.timeout(15000) })
  const j = (await r.json().catch(() => ({}))) as { siteEntry?: { siteUrl: string; permissionLevel: string }[] }
  return j.siteEntry?.find((s) => s.siteUrl === site)?.permissionLevel ?? null
}

export async function revoke(payload: Payload) {
  const conn = await readGscConnection(payload)
  const t = decryptGscToken(conn.refreshTokenEnc)
  if (t) await fetch('https://oauth2.googleapis.com/revoke', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ token: t }), signal: AbortSignal.timeout(15000) }).catch(() => undefined)
  await writeGscConnection(payload, { status: 'disconnected', refreshTokenEnc: null, permissionLevel: null, grantedScopes: null, lastError: null })
  await ensureGscOAuth(payload, true)
}
