/**
 * Google Business Profile (GBP) — configuration de l'intégration des avis.
 *
 * Projet Google Cloud : hooked-business-profile (n° 318172324633). Demande d'accès API : ticket 5-4454000042340.
 * Scope unique : business.manage (seul scope Google disponible pour ces API ; classé « non sensible »).
 * Intégration STRICTEMENT EN LECTURE : aucune requête d'écriture (pas de réponse, pas de modification de fiche).
 *
 * Secrets lus UNIQUEMENT depuis l'environnement du serveur (jamais dans Git, jamais renvoyés par l'API) :
 *   GBP_CLIENT_ID, GBP_CLIENT_SECRET, GBP_REDIRECT_URI, GBP_LOCATION_ID (identifiant numérique de la fiche Hooked Digital),
 *   GBP_ACCOUNT_ID (facultatif, découvert à la connexion sinon).
 * Le jeton d'actualisation est chiffré au repos (AES-256-GCM, clé dérivée de PAYLOAD_SECRET, usage « gbp-refresh-token »).
 *
 * Restriction stricte : toutes les requêtes sont construites à partir de GBP_LOCATION_ID ; aucune liste des fiches gérées
 * par le compte n'est demandée ni stockée (le compte gère aussi des fiches de clients).
 */
export const GBP_SCOPE = 'https://www.googleapis.com/auth/business.manage'
export const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
export const GOOGLE_REVOKE_URL = 'https://oauth2.googleapis.com/revoke'
export const ACCOUNTS_API = 'https://mybusinessaccountmanagement.googleapis.com/v1'
export const BUSINESS_INFO_API = 'https://mybusinessbusinessinformation.googleapis.com/v1'
export const REVIEWS_API = 'https://mybusiness.googleapis.com/v4'

/** Politique Google : contenu obtenu par les API conservé au plus 30 jours calendaires. Marge de sécurité : 29 jours. */
export const RETENTION_DAYS = 29
export const RETENTION_MS = RETENTION_DAYS * 24 * 3600 * 1000
/** Plafond de pages lues par synchronisation (50 avis par page : jusqu'à 2 000 avis). */
export const MAX_REVIEW_PAGES = 40
export const INTEGRATION = 'google-business-profile'
export const TOKEN_PURPOSE = 'gbp-refresh-token'
export const STATE_COOKIE = 'hooked_gbp_state'
export const STATE_TTL_MS = 10 * 60 * 1000

/**
 * Interrupteur d'activation : la synchronisation (et la connexion) restent coupées tant que Google n'a pas approuvé
 * l'accès API et que GBP_SYNC_ENABLED=true n'est pas posé sur le serveur. La purge de conservation, elle, tourne toujours.
 */
export const syncEnabled = (env: NodeJS.ProcessEnv = process.env) => env.GBP_SYNC_ENABLED === 'true'

export type GbpEnv = {
  clientId: string
  clientSecret: string
  redirectUri: string
  locationId: string
  accountId: string | null
}

/** Identifiant numérique de fiche : « 1234… » ou « locations/1234… » acceptés, tout le reste refusé. */
export function normalizeLocationId(v: string | null | undefined): string | null {
  const m = String(v ?? '')
    .trim()
    .match(/^(?:locations\/)?(\d{5,25})$/)
  return m ? m[1] : null
}
export function normalizeAccountId(v: string | null | undefined): string | null {
  const m = String(v ?? '')
    .trim()
    .match(/^(?:accounts\/)?(\d{5,25})$/)
  return m ? m[1] : null
}

/** Variables manquantes (noms seulement, jamais les valeurs). */
export function missingEnv(env: NodeJS.ProcessEnv = process.env): string[] {
  const miss: string[] = []
  if (!env.GBP_CLIENT_ID) miss.push('GBP_CLIENT_ID')
  if (!env.GBP_CLIENT_SECRET) miss.push('GBP_CLIENT_SECRET')
  if (!env.GBP_REDIRECT_URI || !/^https:\/\/|^http:\/\/localhost(:\d+)?\//.test(env.GBP_REDIRECT_URI)) miss.push('GBP_REDIRECT_URI')
  if (!normalizeLocationId(env.GBP_LOCATION_ID)) miss.push('GBP_LOCATION_ID')
  return miss
}

export function gbpEnv(env: NodeJS.ProcessEnv = process.env): GbpEnv | null {
  if (missingEnv(env).length) return null
  return {
    clientId: env.GBP_CLIENT_ID!,
    clientSecret: env.GBP_CLIENT_SECRET!,
    redirectUri: env.GBP_REDIRECT_URI!,
    locationId: normalizeLocationId(env.GBP_LOCATION_ID)!,
    accountId: normalizeAccountId(env.GBP_ACCOUNT_ID),
  }
}

/**
 * Une ressource Google (avis, réponse) appartient-elle à la fiche autorisée ?
 * Formats : « accounts/{a}/locations/{l}/reviews/{r} » ou « locations/{l}/… ».
 */
export function belongsToLocation(resourceName: string | null | undefined, locationId: string): boolean {
  const m = String(resourceName ?? '').match(/(?:^|\/)locations\/(\d+)(?:\/|$)/)
  return Boolean(m && m[1] === locationId)
}

/** Date limite de fraîcheur des avis issus de l'API (ISO) : calculée hors du rendu des composants. */
export const freshSince = (now: number = Date.now()) => new Date(now - RETENTION_MS).toISOString()
