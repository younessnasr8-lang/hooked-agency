import { googleToken } from '../google/serviceAccount'
import { INDEXNOW_ENDPOINT, INDEXNOW_KEY_PATH, gscSite, indexNowKey, siteHost, siteUrl } from './config'
import type { Inspection } from './analyze'

/**
 * Clients des méthodes officielles : Google Search Console API (sitemaps, URL Inspection), IndexNow, Bing Webmaster.
 * Aucun appel ici ne vérifie le mode : c'est run.ts qui n'appelle ces fonctions qu'en mode « live ».
 */
const GSC = 'https://www.googleapis.com/webmasters/v3'
const SCOPE_RW = 'https://www.googleapis.com/auth/webmasters'
const SCOPE_RO = 'https://www.googleapis.com/auth/webmasters.readonly'

export type EngineResult = { ok: boolean; status: number; message: string }

async function gerr(r: Response) {
  const j = (await r.json().catch(() => null)) as { error?: { message?: string } } | null
  return j?.error?.message ?? `HTTP ${r.status}`
}

/** Soumet (ou re-soumet) un sitemap à Search Console. Nécessite l'autorisation « Complète » du compte de service. */
export async function gscSubmitSitemap(feedUrl: string): Promise<EngineResult> {
  const token = await googleToken(SCOPE_RW)
  const r = await fetch(`${GSC}/sites/${encodeURIComponent(gscSite()!)}/sitemaps/${encodeURIComponent(feedUrl)}`, {
    method: 'PUT',
    headers: { authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(30000),
  })
  return { ok: r.ok, status: r.status, message: r.ok ? `Sitemap soumis : ${feedUrl}` : await gerr(r) }
}

export type GscSitemap = { path: string; lastSubmitted?: string; lastDownloaded?: string; isPending?: boolean; errors?: string; warnings?: string }

export async function gscListSitemaps(): Promise<{ ok: boolean; status: number; sitemaps: GscSitemap[]; message: string }> {
  const token = await googleToken(SCOPE_RO)
  const r = await fetch(`${GSC}/sites/${encodeURIComponent(gscSite()!)}/sitemaps`, {
    headers: { authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(30000),
  })
  if (!r.ok) return { ok: false, status: r.status, sitemaps: [], message: await gerr(r) }
  const j = (await r.json()) as { sitemap?: GscSitemap[] }
  return { ok: true, status: r.status, sitemaps: j.sitemap ?? [], message: `${j.sitemap?.length ?? 0} sitemap(s) connus de Google` }
}

/** URL Inspection API (quota : 2 000 / jour, 600 / minute par propriété). Résultats en anglais pour un classement stable. */
export async function gscInspect(url: string, token?: string): Promise<{ ok: boolean; status: number; result: Inspection | null; message: string }> {
  const t = token ?? (await googleToken(SCOPE_RO))
  const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    method: 'POST',
    headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json' },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: gscSite(), languageCode: 'en-US' }),
    signal: AbortSignal.timeout(45000),
  })
  if (!r.ok) return { ok: false, status: r.status, result: null, message: await gerr(r) }
  const j = (await r.json()) as { inspectionResult?: { indexStatusResult?: Inspection } }
  const x = j.inspectionResult?.indexStatusResult ?? {}
  return {
    ok: true,
    status: r.status,
    result: {
      verdict: x.verdict,
      coverageState: x.coverageState,
      indexingState: x.indexingState,
      robotsTxtState: x.robotsTxtState,
      pageFetchState: x.pageFetchState,
      googleCanonical: x.googleCanonical,
      userCanonical: x.userCanonical,
      lastCrawlTime: x.lastCrawlTime,
    },
    message: x.coverageState ?? x.verdict ?? 'réponse sans état',
  }
}

export const readonlyToken = () => googleToken(SCOPE_RO)

const INDEXNOW_STATUS: Record<number, string> = {
  200: 'URL reçues',
  202: 'URL reçues, clé en cours de validation',
  400: 'Requête invalide',
  403: 'Clé refusée (fichier de clé introuvable ou différent)',
  422: 'URL hors du domaine ou clé non conforme',
  429: 'Trop de requêtes : soumissions espacées',
}

/** IndexNow (Bing, Yandex, Seznam, Naver, Yep…) : jusqu'à 10 000 URL par requête, toutes du même domaine. */
export async function indexNowSubmit(urls: string[]): Promise<EngineResult> {
  const key = indexNowKey()
  if (!key) return { ok: false, status: 0, message: 'INDEXNOW_KEY absente ou invalide' }
  const host = siteHost()
  const list = urls.filter((u) => {
    try {
      return new URL(u).host === host
    } catch {
      return false
    }
  })
  if (!list.length) return { ok: true, status: 0, message: 'Aucune URL à soumettre' }
  const r = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `${siteUrl()}${INDEXNOW_KEY_PATH}`, urlList: list.slice(0, 10000) }),
    signal: AbortSignal.timeout(30000),
  })
  return { ok: r.status === 200 || r.status === 202, status: r.status, message: `${INDEXNOW_STATUS[r.status] ?? `HTTP ${r.status}`} (${list.length} URL)` }
}

/** Bing Webmaster API : déclaration du sitemap (Bing le lit aussi depuis robots.txt). */
export async function bingSubmitFeed(feedUrl: string): Promise<EngineResult> {
  const key = process.env.BING_WEBMASTER_API_KEY
  if (!key) return { ok: false, status: 0, message: 'BING_WEBMASTER_API_KEY absente' }
  const r = await fetch(`https://ssl.bing.com/webmaster/api.svc/json/SubmitFeed?apikey=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ siteUrl: `${siteUrl()}/`, feedUrl }),
    signal: AbortSignal.timeout(30000),
  })
  const t = await r.text().catch(() => '')
  return { ok: r.ok, status: r.status, message: r.ok ? `Sitemap déclaré à Bing : ${feedUrl}` : `Bing : HTTP ${r.status} ${t.slice(0, 200)}` }
}
