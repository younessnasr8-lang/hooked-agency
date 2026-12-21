import { createSign } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'

/**
 * Identifiants Google (Search Console), lus dans un fichier monté en lecture seule dans le conteneur
 * (`GSC_SERVICE_ACCOUNT_FILE`, par défaut /run/hooked-secrets/gsc-service-account.json, hors du dépôt et hors des
 * variables d'environnement). Deux formes acceptées :
 * - clé de compte de service (`type: service_account`), mode recommandé ;
 * - jeton OAuth utilisateur en lecture seule (`type: authorized_user`, client_id, client_secret, refresh_token,
 *   `account` facultatif), solution de repli quand Search Console refuse d'ajouter un compte de service récent.
 * Repli historique : variable `GSC_SERVICE_ACCOUNT_JSON` (déconseillé).
 * Le contenu n'est jamais journalisé ni renvoyé : seuls l'adresse du compte et le mode sont exposés.
 */
export type ServiceAccount =
  | { kind: 'service_account'; client_email: string; private_key: string }
  | { kind: 'authorized_user'; client_email: string; client_id: string; client_secret: string; refresh_token: string; onInvalidGrant?: () => void }

export const DEFAULT_GSC_KEY_FILE = '/run/hooked-secrets/gsc-service-account.json'

let cache: { at: number; sa: ServiceAccount | null } | null = null

function parse(raw: string): ServiceAccount | null {
  try {
    const j = JSON.parse(raw) as Record<string, string | undefined>
    if (j.type === 'authorized_user' && j.client_id && j.client_secret && j.refresh_token)
      return { kind: 'authorized_user', client_email: j.account || 'compte Google (OAuth, lecture seule)', client_id: j.client_id, client_secret: j.client_secret, refresh_token: j.refresh_token }
    if (j.client_email && j.private_key && (!j.type || j.type === 'service_account'))
      return { kind: 'service_account', client_email: j.client_email, private_key: j.private_key }
    return null
  } catch {
    return null
  }
}

/** Identifiants, relus au plus toutes les 5 minutes (une clé déposée ou retirée est prise en compte sans redémarrage). */
export function gscServiceAccount(): ServiceAccount | null {
  if (cache && Date.now() - cache.at < 5 * 60 * 1000) return cache.sa ?? runtime
  const file = (process.env.GSC_SERVICE_ACCOUNT_FILE ?? '').trim() || DEFAULT_GSC_KEY_FILE
  let sa: ServiceAccount | null = null
  try {
    if (statSync(file).isFile()) sa = parse(readFileSync(file, 'utf8'))
  } catch {
    sa = null
  }
  if (!sa && process.env.GSC_SERVICE_ACCOUNT_JSON) sa = parse(process.env.GSC_SERVICE_ACCOUNT_JSON)
  cache = { at: Date.now(), sa }
  return sa ?? runtime
}

/** Connexion OAuth chargée depuis la base (chiffrée), utilisée si aucun fichier de clé n'est déposé. */
let runtime: ServiceAccount | null = null
export function setRuntimeCredential(c: ServiceAccount | null) {
  if ((runtime as { refresh_token?: string } | null)?.refresh_token !== (c as { refresh_token?: string } | null)?.refresh_token) tokens.clear()
  runtime = c
}

export function resetServiceAccountCache() {
  cache = null
}

const tokens = new Map<string, { token: string; exp: number }>()

/** Jeton d'accès Google : JWT RS256 (compte de service) ou échange du jeton de rafraîchissement (OAuth utilisateur). */
export async function googleToken(scope: string) {
  const hit = tokens.get(scope)
  if (hit && hit.exp > Date.now() + 60000) return hit.token
  const sa = gscServiceAccount()
  if (!sa) throw new Error('Identifiants Search Console absents ou illisibles')
  let body: URLSearchParams
  if (sa.kind === 'authorized_user') {
    // Le jeton utilisateur ne porte que la portée accordée lors du consentement (webmasters.readonly)
    body = new URLSearchParams({ grant_type: 'refresh_token', client_id: sa.client_id, client_secret: sa.client_secret, refresh_token: sa.refresh_token })
  } else {
    const now = Math.floor(Date.now() / 1000)
    const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url')
    const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: sa.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`
    const sig = createSign('RSA-SHA256').update(unsigned).sign(sa.private_key, 'base64url')
    body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` })
  }
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body,
    signal: AbortSignal.timeout(15000),
  })
  const j = (await r.json()) as { access_token?: string; expires_in?: number; error_description?: string; error?: string }
  if (!j.access_token) {
    if (j.error === 'invalid_grant' && sa.kind === 'authorized_user') sa.onInvalidGrant?.()
    throw new Error(`OAuth Google : ${j.error_description ?? j.error ?? r.status}`)
  }
  tokens.set(scope, { token: j.access_token, exp: Date.now() + Math.min(3500, (j.expires_in ?? 3600) - 100) * 1000 })
  return j.access_token
}
