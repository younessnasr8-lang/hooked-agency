import type { Payload } from 'payload'
import { PROVIDERS, provider, trackingEnv, validId, type ProviderKey } from './catalog'
import { idFor, loadTrackingState, type TrackingState } from './config'
import { invalidateTrackingCache } from './cache'
import { gscConfigured } from '../indexation/config'
import { logTracking } from './log'

export type Check = { label: string; ok: boolean; level?: 'error' | 'warning' | 'info'; detail?: string }
export type CheckResult = { key: ProviderKey; status: 'ok' | 'warning' | 'error' | 'not-configured'; checks: Check[]; message: string }

const has = (k: string) => Boolean(process.env[k])
const siteBase = () => (process.env.INDEXATION_FETCH_BASE || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

async function httpStatus(url: string): Promise<number> {
  try {
    const r = await fetch(url, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(6000), headers: { 'user-agent': 'HookedOS-TrackingCheck/1.0' } })
    return r.status
  } catch {
    return 0
  }
}

let homeCache: { at: number; html: string } | null = null
async function homeHtml(): Promise<string> {
  if (homeCache && Date.now() - homeCache.at < 60_000) return homeCache.html
  try {
    const r = await fetch(`${siteBase()}/fr`, { signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'HookedOS-TrackingCheck/1.0' } })
    const html = r.ok ? await r.text() : ''
    homeCache = { at: Date.now(), html }
    return html
  } catch {
    return ''
  }
}

/**
 * Test d'une intégration : format de l'identifiant, présence des variables serveur (jamais leur valeur),
 * disponibilité publique de la balise (GTM publié, projet Clarity) et contrôle de la page d'accueil rendue
 * (Consent Mode par défaut, vérifications, absence de balise installée en dur = double installation).
 * Aucun événement n'est envoyé aux plateformes.
 */
export async function testIntegration(payload: Payload, key: ProviderKey, state?: TrackingState): Promise<CheckResult> {
  const s = state ?? (await loadTrackingState(payload))
  const p = provider(key)!
  const int = s.integrations.find((i) => i.key === key)
  const env = s.env
  const checks: Check[] = []
  const add = (label: string, ok: boolean, level: Check['level'] = 'error', detail?: string) => checks.push({ label, ok, level: ok ? 'info' : level, detail })

  if (p.idPattern) {
    const prodOk = Boolean(validId(key, int?.productionId))
    const stagOk = Boolean(validId(key, int?.stagingId))
    if (int?.productionId) add(`Identifiant production au bon format (${p.idExample ?? p.idLabel})`, prodOk)
    if (int?.stagingId) add('Identifiant de test au bon format', stagOk)
    if (int?.productionId && int?.stagingId && int.productionId === int.stagingId && key !== 'gtm')
      add('Identifiant de test distinct de la production (isolation des données)', false, 'warning')
    if (key === 'gtm' && int?.productionId && int.stagingId === int.productionId)
      add('Staging : environnement GTM de test (gtm_auth + gtm_preview) renseigné', Boolean(int.settings?.gtmAuth && int.settings?.gtmPreview), 'warning', 'Sans environnement de test, le staging publierait dans le conteneur de production.')
  }
  const id = int ? idFor(int, env) : null
  if (int?.enabled && p.idPattern && !id && !['search-console', 'bing-indexnow'].includes(key)) add(`Identifiant pour l’environnement « ${env} »`, false, 'warning', 'Intégration activée mais aucun identifiant valide pour cet environnement : rien n’est chargé ici.')

  for (const v of p.serverEnv) checks.push({ label: `Variable serveur ${v}`, ok: has(v), level: has(v) ? 'info' : 'info', detail: has(v) ? 'présente (valeur non affichée)' : 'absente' })

  switch (key) {
    case 'gtm': {
      const cid = id ?? validId('gtm', int?.productionId)
      if (cid) {
        const st = await httpStatus(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(cid)}`)
        add(`Conteneur ${cid} publié (gtm.js HTTP ${st || 'injoignable'})`, st === 200, 'error', st === 404 ? 'Conteneur inexistant ou jamais publié : GTM → Envoyer → Publier.' : undefined)
      }
      break
    }
    case 'clarity': {
      const cid = id ?? validId('clarity', int?.productionId)
      if (cid) {
        const st = await httpStatus(`https://www.clarity.ms/tag/${encodeURIComponent(cid)}`)
        add(`Projet Clarity joignable (HTTP ${st || 'injoignable'})`, st === 200, 'warning')
      }
      break
    }
    case 'google-ads':
      if (int?.enabled) add('Libellé de conversion « Lead » renseigné', Boolean(int.settings?.adsLeadLabel), 'warning', 'Sans libellé, la conversion se configure dans GTM uniquement.')
      break
    case 'meta':
      if (int?.enabled) add('Conversions API : jeton présent en production', env !== 'production' || has('META_CAPI_TOKEN'), 'warning', 'Sans jeton, seul le Pixel navigateur envoie les événements.')
      break
    case 'search-console':
      add('Compte de service Search Console configuré', gscConfigured(), env === 'production' ? 'warning' : 'info', 'Voir docs/INDEXATION-MANAGER.md.')
      break
    case 'bing-indexnow': {
      add('Clé IndexNow configurée', has('INDEXNOW_KEY'), env === 'production' ? 'warning' : 'info')
      break
    }
    case 'consent-mode':
    case 'domain-verification':
    case 'custom-scripts': {
      const html = await homeHtml()
      if (!html) {
        add('Page d’accueil récupérée pour contrôle', false, 'warning', siteBase())
        break
      }
      if (key === 'consent-mode') {
        add('Consent Mode v2 : état par défaut « refusé » avant toute balise', /gtag\('consent','default',\{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'/.test(html))
        const hard = (html.match(/googletagmanager\.com\/gtm\.js/g) ?? []).length + (html.match(/connect\.facebook\.net\/[a-z_A-Z]+\/fbevents\.js/g) ?? []).length
        add('Aucune balise marketing chargée avant consentement dans le HTML', hard === 0, 'error', hard ? `${hard} balise(s) en dur détectée(s) : double installation probable.` : undefined)
      }
      if (key === 'domain-verification') {
        for (const v of int?.verifications ?? []) add(`Balise ${v.name} présente sur la page`, html.includes(`name="${v.name}"`) && html.includes(v.content), 'error')
      }
      if (key === 'custom-scripts') {
        const pending = s.scripts.filter((x) => x.active && x.fingerprint !== x.validatedFingerprint).length
        add('Scripts actifs tous validés', pending === 0, 'warning', pending ? `${pending} script(s) actif(s) en attente de validation : non chargés.` : undefined)
      }
      break
    }
  }
  if (s.killed) add('Coupure d’urgence inactive', false, 'warning', s.killedBy === 'env' ? 'TRACKING_KILL_SWITCH=true sur le serveur.' : 'Activée dans Hooked OS.')

  const errors = checks.filter((c) => !c.ok && c.level === 'error')
  const warnings = checks.filter((c) => !c.ok && c.level === 'warning')
  const configured = !p.idPattern || Boolean(int?.productionId || int?.stagingId) || (int?.verifications?.length ?? 0) > 0
  const status: CheckResult['status'] = !int || (!configured && !['consent-mode', 'custom-scripts', 'domain-verification'].includes(key)) ? 'not-configured' : errors.length ? 'error' : warnings.length ? 'warning' : 'ok'
  const message = [...errors, ...warnings].map((c) => `${c.level === 'error' ? '✘' : '⚠'} ${c.label}${c.detail ? ` — ${c.detail}` : ''}`).join('\n') || (status === 'not-configured' ? 'Non configurée.' : 'Tous les contrôles sont passés.')
  return { key, status, checks, message }
}

/** Teste et enregistre le résultat sur la fiche (sans créer de version) et dans le journal. */
export async function runAndStore(payload: Payload, key: ProviderKey, userId?: number | string | null): Promise<CheckResult> {
  const s = await loadTrackingState(payload)
  const r = await testIntegration(payload, key, s)
  const int = (await payload.find({ collection: 'tracking-integrations' as never, where: { key: { equals: key } } as never, limit: 1, depth: 0, overrideAccess: true })).docs[0] as { id: number } | undefined
  if (int)
    await payload.db.updateOne({
      collection: 'tracking-integrations',
      id: int.id,
      data: { status: r.status, lastCheckAt: new Date().toISOString(), lastCheckMessage: r.message.slice(0, 2000), checks: r.checks },
    })
  invalidateTrackingCache()
  await logTracking(payload, { kind: 'test', provider: key, ok: r.status === 'ok' || r.status === 'not-configured', message: `${provider(key)?.label} (${trackingEnv()}) : ${r.status} — ${r.message.split('\n')[0]}`, detail: { checks: r.checks }, user: userId ?? null }, true)
  return r
}

export async function runAll(payload: Payload, userId?: number | string | null) {
  const s = await loadTrackingState(payload)
  const keys = PROVIDERS.map((p) => p.key).filter((k) => s.integrations.some((i) => i.key === k))
  const out: CheckResult[] = []
  for (const k of keys) out.push(await runAndStore(payload, k, userId))
  return out
}
