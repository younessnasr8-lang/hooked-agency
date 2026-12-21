
import type { Payload } from 'payload'
import { googleToken } from '../google/serviceAccount'
import { syncSearchConsole } from '../searchconsole/sync'

import { INTEGRATIONS, staticStatus, type IntegrationKey } from './registry'
import { runGeoTracking } from './geo'

export { googleToken }

/**
 * Synchronisations API. Chaque exécution est journalisée (integration-runs) avec le volume importé,
 * l'erreur éventuelle et le coût estimé. Sans identifiants : « skipped » avec la marche à suivre.
 */
async function log(
  payload: Payload,
  integration: string,
  status: 'ok' | 'error' | 'skipped',
  imported: number,
  message: string,
  costUsd = 0,
) {
  await payload.create({
    collection: 'integration-runs',
    overrideAccess: true,
    data: { integration, status, imported, message: message.slice(0, 2000), costUsd } as never,
  })
  return { integration, status, imported, message, costUsd }
}

async function syncBing(payload: Payload) {
  const url = `https://ssl.bing.com/webmaster/api.svc/json/GetQueryStats?siteUrl=${encodeURIComponent(process.env.BING_SITE_URL!)}&apikey=${encodeURIComponent(process.env.BING_WEBMASTER_API_KEY!)}`
  const r = await fetch(url, { signal: AbortSignal.timeout(30000) })
  if (!r.ok) throw new Error(`Bing HTTP ${r.status}`)
  const j = (await r.json()) as {
    d?: {
      Query: string
      Clicks: number
      Impressions: number
      AvgImpressionPosition: number
      Date: string
    }[]
  }
  const batch = `bing-api-${Date.now()}`
  for (const row of j.d ?? [])
    await payload.create({
      collection: 'search-performance',
      overrideAccess: true,
      data: {
        source: 'bing',
        method: 'api',
        query: row.Query,
        clicks: row.Clicks,
        impressions: row.Impressions,
        ctr: row.Impressions ? row.Clicks / row.Impressions : 0,
        position: row.AvgImpressionPosition,
        batch,
      } as never,
    })
  return j.d?.length ?? 0
}

/** PageSpeed Insights (gratuit ; clé facultative) sur les pages clés du site public. */
async function syncPageSpeed(payload: Payload) {
  const site = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '')
  if (!/^https:\/\//.test(site) || /localhost/.test(site))
    throw new Error(
      'Site non public : PageSpeed nécessite le staging ou la production en ligne (et accessible sans mot de passe pour les URL testées).',
    )
  const paths = (
    process.env.PAGESPEED_PATHS || '/fr,/fr/agence-marketing-casablanca,/fr/agence-seo,/fr/devis'
  ).split(',')
  let n = 0
  for (const p of paths)
    for (const strategy of ['mobile', 'desktop'] as const) {
      const url = `${site}${p}`
      const api = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=${strategy}&category=performance${process.env.PAGESPEED_API_KEY ? `&key=${process.env.PAGESPEED_API_KEY}` : ''}`
      const r = await fetch(api, { signal: AbortSignal.timeout(90000) })
      const j = (await r.json()) as {
        error?: { message: string }
        lighthouseResult?: {
          categories: { performance: { score: number } }
          audits: Record<string, { numericValue?: number }>
        }
        loadingExperience?: { metrics?: Record<string, { percentile: number }> }
      }
      if (j.error) throw new Error(j.error.message)
      const a = j.lighthouseResult!.audits
      const m = j.loadingExperience?.metrics ?? {}
      const lcp = a['largest-contentful-paint']?.numericValue
      const cls = a['cumulative-layout-shift']?.numericValue
      const inp = m.INTERACTION_TO_NEXT_PAINT?.percentile
      await payload.create({
        collection: 'performance-audits',
        overrideAccess: true,
        data: {
          url,
          strategy,
          score: Math.round((j.lighthouseResult!.categories.performance.score ?? 0) * 100),
          lcpMs: lcp,
          cls,
          tbtMs: a['total-blocking-time']?.numericValue,
          inpMs: inp,
          fieldLcpMs: m.LARGEST_CONTENTFUL_PAINT_MS?.percentile,
          passes: (lcp ?? 1e9) <= 2500 && (cls ?? 1) <= 0.1 && (inp == null || inp <= 200),
        } as never,
      })
      n++
    }
  return n
}

export async function runSync(payload: Payload, key: IntegrationKey) {
  const def = INTEGRATIONS.find((i) => i.key === key)
  if (!def)
    return { integration: key, status: 'error', imported: 0, message: 'Intégration inconnue' }
  const st = staticStatus(def)
  if (def.category === 'geo') return runGeoTracking(payload, key)
  if (key === 'gsc') return { integration: key, ...(await syncSearchConsole(payload, 'daily')) }
  if (key === 'pagespeed') {
    try {
      const n = await syncPageSpeed(payload)
      return log(payload, key, 'ok', n, `${n} mesures enregistrées`)
    } catch (e) {
      return log(payload, key, 'error', 0, (e as Error).message)
    }
  }
  if (st === 'manual')
    return log(
      payload,
      key,
      'skipped',
      0,
      'Source alimentée par import manuel (CSV) ou relevés manuels.',
    )
  if (st === 'not-configured')
    return log(
      payload,
      key,
      'skipped',
      0,
      `Identifiants manquants : ${def.env.join(', ')} (variables d’environnement du serveur).`,
    )
  if (st === 'blocked-spend')
    return log(
      payload,
      key,
      'skipped',
      0,
      `Service payant : activer ${def.spendGuard}=true uniquement après autorisation de dépense.`,
    )
  try {
    const n = key === 'bing' ? await syncBing(payload) : -1
    if (n < 0)
      return log(
        payload,
        key,
        'skipped',
        0,
        'Connecteur API à brancher ; utilisez l’import CSV en attendant.',
      )
    return log(payload, key, 'ok', n, `${n} lignes importées`)
  } catch (e) {
    return log(payload, key, 'error', 0, (e as Error).message)
  }
}
