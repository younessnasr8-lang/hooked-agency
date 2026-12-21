/**
 * Indexation Manager — configuration et garde-fous.
 *
 * Mode « live » (soumissions réelles à IndexNow et à Google Search Console) uniquement si les trois conditions sont
 * réunies : INDEXATION_ENABLED=true, SITE_INDEXABLE=true et site public = domaine de production. Partout ailleurs
 * (staging, poste local) : mode « simulation » — inventaire et contrôles techniques exécutés, aucune URL envoyée à un
 * moteur, aucune requête vers Google. Les URL privées du staging ne peuvent donc jamais être soumises.
 *
 * Méthodes officielles uniquement : Search Console API (sitemaps, URL Inspection), protocole IndexNow, API Bing
 * Webmaster. L'API Google Indexing n'est PAS utilisée (réservée aux offres d'emploi et aux vidéos en direct).
 */
import { gscServiceAccount } from '../google/serviceAccount'

export const PRODUCTION_HOST = 'hookeddigitalagency.com'

const env = (k: string) => (process.env[k] ?? '').trim()
const int = (k: string, d: number) => {
  const n = Number.parseInt(env(k), 10)
  return Number.isFinite(n) && n >= 0 ? n : d
}

export function siteUrl() {
  return (env('NEXT_PUBLIC_SITE_URL') || 'http://localhost:3000').replace(/\/$/, '')
}

export function siteHost() {
  try {
    return new URL(siteUrl()).host
  } catch {
    return ''
  }
}

export type IndexationMode = 'live' | 'simulation'

export function indexationMode(): IndexationMode {
  return env('INDEXATION_ENABLED') === 'true' && env('SITE_INDEXABLE') === 'true' && siteHost() === PRODUCTION_HOST
    ? 'live'
    : 'simulation'
}

/** Pourquoi le mode n'est pas « live » (affiché dans le tableau de bord). */
export function modeReason(): string {
  if (indexationMode() === 'live') return 'Production : soumissions réelles activées.'
  const why: string[] = []
  if (siteHost() !== PRODUCTION_HOST) why.push(`site ${siteHost() || 'inconnu'} (≠ ${PRODUCTION_HOST})`)
  if (env('SITE_INDEXABLE') !== 'true') why.push('SITE_INDEXABLE ≠ true')
  if (env('INDEXATION_ENABLED') !== 'true') why.push('INDEXATION_ENABLED ≠ true')
  return `Simulation (aucune soumission) : ${why.join(', ')}.${inspectionAllowed() ? ' Inspection Google en lecture seule autorisée (dès que Search Console est connectée).' : ''}`
}

/** Base des requêtes de contrôle : l'application elle-même (le staging est protégé par mot de passe côté proxy). */
export function fetchBase() {
  return (env('INDEXATION_FETCH_BASE') || `http://127.0.0.1:${env('PORT') || '3000'}`).replace(/\/$/, '')
}

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
export const INDEXNOW_KEY_PATH = '/indexnow-key.txt'

/** Clé IndexNow : 8 à 128 caractères [a-zA-Z0-9-] (spécification IndexNow). */
export function indexNowKey(): string | null {
  const k = env('INDEXNOW_KEY')
  return /^[a-zA-Z0-9-]{8,128}$/.test(k) ? k : null
}

/** Propriété Search Console : « sc-domain:hookeddigitalagency.com » (propriété de domaine) ou « https://…/ ». */
export const DEFAULT_GSC_SITE = 'sc-domain:hookeddigitalagency.com'
/** Propriété unique autorisée : toute autre valeur de GSC_SITE_URL (autre domaine, hookeddigital.net…) est refusée. */
export function gscSite(): string | null {
  const v = env('GSC_SITE_URL')
  return !v || v === DEFAULT_GSC_SITE ? DEFAULT_GSC_SITE : null
}

/**
 * Inspection d'URL (lecture seule, URL Inspection API) : autorisée en production dès que Search Console est connectée,
 * indépendamment de INDEXATION_ENABLED, qui ne commande que les soumissions (IndexNow, Bing, sitemap).
 */
export function inspectionAllowed() {
  return env('SITE_INDEXABLE') === 'true' && siteHost() === PRODUCTION_HOST
}

/** Search Console connectée : clé du compte de service lisible (fichier monté en lecture seule, voir google/serviceAccount). */
export function gscConfigured() {
  return Boolean(gscServiceAccount() && gscSite())
}

export function gscServiceAccountEmail(): string | null {
  return gscServiceAccount()?.client_email ?? null
}

/** Soumission du sitemap par l'API : exige l'autorisation « Complète ». Désactivée par défaut (compte « Restreint »). */
export function gscSitemapSubmitAllowed() {
  return env('GSC_SITEMAP_SUBMIT') === 'true'
}

export function bingConfigured() {
  return Boolean(env('BING_WEBMASTER_API_KEY'))
}

/**
 * Quotas officiels de l'API URL Inspection : 2 000 requêtes par jour et 600 par minute pour une propriété.
 * On reste volontairement bien en dessous (300 par jour par défaut, 1 requête toutes les 1,2 s).
 */
export const INSPECTIONS_PER_DAY = () => Math.min(int('INDEXATION_INSPECTIONS_PER_DAY', 300), 1800)
export const INSPECTION_DELAY_MS = 1200
/** Re-vérification : page indexée tous les 14 jours, non indexée tous les 3 jours, nouvelle / modifiée dès que possible. */
export const RECHECK_INDEXED_DAYS = 14
export const RECHECK_NOT_INDEXED_DAYS = 3
/** Une même URL n'est pas renvoyée à IndexNow plus d'une fois par 24 h, et seulement si elle a changé. */
export const INDEXNOW_MIN_INTERVAL_H = 24
/** Demandes d'indexation manuelles proposées par jour (Search Console limite ce bouton ; quota non publié). */
export const MANUAL_REQUESTS_PER_DAY = 10
/** Délai entre une publication et le contrôle rapide (cache, maillage et sitemap recalculés). */
export const QUICK_SCAN_DELAY_MS = () => int('INDEXATION_QUICK_DELAY_MS', 3 * 60 * 1000)
