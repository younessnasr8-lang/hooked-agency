import { createSign } from 'node:crypto'
import type { Payload } from 'payload'
import { INTEGRATIONS, staticStatus, type IntegrationKey } from './registry'
import { runGeoTracking } from './geo'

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

/** Jeton OAuth2 d'un compte de service Google (JWT RS256), sans dépendance externe. */
export async function googleToken(scope: string) {
  const sa = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON ?? '{}') as {
    client_email?: string
    private_key?: string
  }
  if (!sa.client_email || !sa.private_key) throw new Error('GSC_SERVICE_ACCOUNT_JSON invalide')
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
  return j.access_token
}

async function syncGsc(payload: Payload) {
  const token = await googleToken('https://www.googleapis.com/auth/webmasters.readonly')
  const end = new Date(Date.now() - 3 * 864e5)
  const start = new Date(end.getTime() - 28 * 864e5)
  const d = (x: Date) => x.toISOString().slice(0, 10)
  const site = encodeURIComponent(process.env.GSC_SITE_URL!)
  const r = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        startDate: d(start),
        endDate: d(end),
        dimensions: ['query', 'page'],
        rowLimit: 5000,
      }),
      signal: AbortSignal.timeout(30000),
    },
  )
  const j = (await r.json()) as {
    rows?: { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }[]
    error?: { message: string }
  }
  if (j.error) throw new Error(j.error.message)
  const batch = `gsc-api-${Date.now()}`
  for (const row of j.rows ?? [])
    await payload.create({
      collection: 'search-performance',
      overrideAccess: true,
      data: {
        source: 'gsc',
        method: 'api',
        query: row.keys[0],
        page: row.keys[1],
        clicks: row.clicks,
        impressions: row.impressions,
        ctr: row.ctr,
        position: row.position,
        periodStart: d(start),
        periodEnd: d(end),
        batch,
      } as never,
    })
  return j.rows?.length ?? 0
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
    const n = key === 'gsc' ? await syncGsc(payload) : key === 'bing' ? await syncBing(payload) : -1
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
