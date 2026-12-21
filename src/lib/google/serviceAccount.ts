import { createSign } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'

/**
 * Compte de service Google (Search Console) : lu dans un fichier monté en lecture seule dans le conteneur
 * (`GSC_SERVICE_ACCOUNT_FILE`, par défaut /run/hooked-secrets/gsc-service-account.json, hors du dépôt et hors des
 * variables d'environnement). Repli : variable `GSC_SERVICE_ACCOUNT_JSON` (ancien mode, déconseillé).
 * Le contenu n'est jamais journalisé ni renvoyé : seuls l'adresse du compte et la présence de la clé sont exposées.
 */
export type ServiceAccount = { client_email: string; private_key: string }

export const DEFAULT_GSC_KEY_FILE = '/run/hooked-secrets/gsc-service-account.json'

let cache: { at: number; sa: ServiceAccount | null } | null = null

function parse(raw: string): ServiceAccount | null {
  try {
    const j = JSON.parse(raw) as Partial<ServiceAccount> & { type?: string }
    return j.client_email && j.private_key && (!j.type || j.type === 'service_account')
      ? { client_email: j.client_email, private_key: j.private_key }
      : null
  } catch {
    return null
  }
}

/** Compte de service, relu au plus toutes les 5 minutes (une clé déposée ou retirée est prise en compte sans redémarrage). */
export function gscServiceAccount(): ServiceAccount | null {
  if (cache && Date.now() - cache.at < 5 * 60 * 1000) return cache.sa
  const file = (process.env.GSC_SERVICE_ACCOUNT_FILE ?? '').trim() || DEFAULT_GSC_KEY_FILE
  let sa: ServiceAccount | null = null
  try {
    if (statSync(file).isFile()) sa = parse(readFileSync(file, 'utf8'))
  } catch {
    sa = null
  }
  if (!sa && process.env.GSC_SERVICE_ACCOUNT_JSON) sa = parse(process.env.GSC_SERVICE_ACCOUNT_JSON)
  cache = { at: Date.now(), sa }
  return sa
}

export function resetServiceAccountCache() {
  cache = null
}

const tokens = new Map<string, { token: string; exp: number }>()

/** Jeton OAuth2 d'un compte de service Google (JWT RS256), sans dépendance externe. */
export async function googleToken(scope: string) {
  const hit = tokens.get(scope)
  if (hit && hit.exp > Date.now() + 60000) return hit.token
  const sa = gscServiceAccount()
  if (!sa) throw new Error('Compte de service Search Console absent ou illisible')
  const now = Math.floor(Date.now() / 1000)
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url')
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: sa.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`
  const sig = createSign('RSA-SHA256').update(unsigned).sign(sa.private_key, 'base64url')
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${sig}`,
    }),
    signal: AbortSignal.timeout(15000),
  })
  const j = (await r.json()) as { access_token?: string; error_description?: string }
  if (!j.access_token) throw new Error(`OAuth Google : ${j.error_description ?? r.status}`)
  tokens.set(scope, { token: j.access_token, exp: Date.now() + 3500 * 1000 })
  return j.access_token
}
