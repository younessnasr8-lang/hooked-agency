import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

/** Sonde de santé (Docker HEALTHCHECK, déploiement, monitoring) : application + base de données. Aucune donnée sensible. */
export async function GET() {
  const started = Date.now()
  try {
    const payload = await getPayloadClient()
    await payload.count({ collection: 'services', overrideAccess: true })
    return Response.json(
      { status: 'ok', db: 'ok', version: process.env.APP_VERSION || 'dev', ms: Date.now() - started },
      { headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
    )
  } catch {
    return Response.json({ status: 'error', db: 'unreachable' }, { status: 503, headers: { 'cache-control': 'no-store' } })
  }
}
