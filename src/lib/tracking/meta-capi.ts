import { createHash } from 'node:crypto'
import type { Payload } from 'payload'
import { getPayloadClient } from '../payload'
import { validId } from './catalog'
import { idFor, loadTrackingState } from './config'

const sha = (v: string) => createHash('sha256').update(v.trim().toLowerCase()).digest('hex')
/** Téléphone au format E.164 sans « + » (ex. 212666755105), comme l'exige Meta. */
export function normPhone(p: string) {
  let d = p.replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('0') && d.length === 10) d = `212${d.slice(1)}`
  return d
}

export type SendResult = { status: 'sent' | 'simulated' | 'skipped' | 'error'; message: string }

/**
 * Conversions API de Meta (serveur à serveur), dédupliquée avec le Pixel par `event_id`.
 * - jeton : variable d'environnement META_CAPI_TOKEN (jamais en base ni dans le navigateur) ;
 * - Pixel : fiche « Meta » du module tracking (identifiant de l'environnement), sinon Paramètres du site ;
 * - hors production : envoi seulement avec un Pixel de test (identifiant staging) ET META_CAPI_TEST_CODE, sinon simulation ;
 * - coupure d'urgence : rien n'est envoyé.
 * E-mail et téléphone hachés (SHA-256) ; l'appelant vérifie le consentement publicitaire.
 */
export async function sendMetaEvent(
  a: {
    eventName: string
    eventId: string
    email?: string
    phone?: string
    sourceUrl?: string
    ip?: string
    userAgent?: string
    fbp?: string
    fbc?: string
    actionSource?: 'website' | 'system_generated'
    customData?: Record<string, string | number>
  },
  payloadArg?: Payload,
): Promise<SendResult> {
  const payload = payloadArg ?? (await getPayloadClient())
  const s = await loadTrackingState(payload)
  if (s.killed) return { status: 'skipped', message: 'coupure d’urgence active : rien envoyé' }
  const int = s.integrations.find((i) => i.key === 'meta')
  if (int && !int.enabled) return { status: 'skipped', message: 'intégration Meta désactivée' }
  const pixel = int ? idFor(int, s.env) : validId('meta', s.legacySettings.metaPixelId)
  if (!pixel) return { status: 'skipped', message: 'non configurée (ID Pixel absent pour cet environnement)' }
  const token = process.env.META_CAPI_TOKEN
  const testCode = process.env.META_CAPI_TEST_CODE
  if (s.env !== 'production' && !testCode) return { status: 'simulated', message: `simulation (${s.env}) : ${a.eventName} non envoyé (META_CAPI_TEST_CODE absent)` }
  if (!token) return { status: 'skipped', message: 'non configurée (META_CAPI_TOKEN absent)' }
  const user_data: Record<string, unknown> = {
    em: a.email ? [sha(a.email)] : undefined,
    ph: a.phone ? [sha(normPhone(a.phone))] : undefined,
    client_ip_address: a.ip && a.ip !== 'unknown' ? a.ip : undefined,
    client_user_agent: a.userAgent || undefined,
    fbp: a.fbp,
    fbc: a.fbc,
  }
  const body = {
    data: [
      {
        event_name: a.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: a.eventId,
        action_source: a.actionSource ?? 'website',
        event_source_url: a.sourceUrl || undefined,
        user_data,
        custom_data: a.customData,
      },
    ],
    ...(testCode ? { test_event_code: testCode } : {}),
  }
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(pixel)}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    })
    return r.ok ? { status: 'sent', message: `envoyé (${new Date().toISOString()})${testCode ? ' — événement de test' : ''}` } : { status: 'error', message: `erreur HTTP ${r.status}` }
  } catch (e) {
    return { status: 'error', message: `erreur réseau : ${(e as Error).message.slice(0, 80)}` }
  }
}

/** Compatibilité : événement « Lead » du formulaire (retourne le statut lisible enregistré sur le lead). */
export async function sendMetaLead(a: { eventId: string; email: string; phone: string; sourceUrl: string; ip: string; userAgent: string; fbp?: string; fbc?: string; eventName?: string }): Promise<string> {
  const r = await sendMetaEvent({ ...a, eventName: a.eventName ?? 'Lead' })
  return r.message
}
