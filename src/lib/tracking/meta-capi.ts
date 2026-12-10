import { createHash } from 'node:crypto'
import { getPayloadClient } from '../payload'

const sha = (v: string) => createHash('sha256').update(v.trim().toLowerCase()).digest('hex')
/** Téléphone au format E.164 sans « + » (ex. 212666755105), comme l'exige Meta. */
function normPhone(p: string) {
  let d = p.replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('0') && d.length === 10) d = `212${d.slice(1)}`
  return d
}

/**
 * Envoie un événement « Lead » à la Conversions API de Meta (serveur à serveur).
 * Ne fait rien si le jeton (`META_CAPI_TOKEN`, variable d'environnement) ou l'ID du Pixel (paramètres du site)
 * manquent. Retourne un statut lisible, enregistré sur le lead. Aucune donnée en clair : e-mail et téléphone hachés.
 */
export async function sendMetaLead(a: {
  eventId: string
  email: string
  phone: string
  sourceUrl: string
  ip: string
  userAgent: string
  fbp?: string
  fbc?: string
}): Promise<string> {
  const token = process.env.META_CAPI_TOKEN
  if (!token) return 'non configurée (META_CAPI_TOKEN absent)'
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const pixel = (settings as { metaPixelId?: string | null }).metaPixelId
  if (!pixel) return 'non configurée (ID Pixel absent)'
  const body = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: a.eventId,
        action_source: 'website',
        event_source_url: a.sourceUrl || undefined,
        user_data: {
          em: [sha(a.email)],
          ph: [sha(normPhone(a.phone))],
          client_ip_address: a.ip !== 'unknown' ? a.ip : undefined,
          client_user_agent: a.userAgent || undefined,
          fbp: a.fbp,
          fbc: a.fbc,
        },
      },
    ],
    ...(process.env.META_CAPI_TEST_CODE
      ? { test_event_code: process.env.META_CAPI_TEST_CODE }
      : {}),
  }
  try {
    const r = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixel)}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(5000),
      },
    )
    return r.ok ? `envoyé (${new Date().toISOString()})` : `erreur HTTP ${r.status}`
  } catch (e) {
    return `erreur réseau : ${(e as Error).message.slice(0, 80)}`
  }
}
