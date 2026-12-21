import crypto from 'node:crypto'
import { safeEqual, signFor } from '@/lib/security/core'
import { STATE_TTL_MS } from './config'

/**
 * Paramètre OAuth « state » : jeton signé (HMAC, clé dérivée « gbp-oauth-state ») lié à l'administrateur qui lance la
 * connexion, à usage unique et valable 10 minutes. Il est à la fois renvoyé par Google et posé en cookie httpOnly :
 * le callback exige les deux identiques (protection CSRF / injection de code d'autorisation).
 */
type StateBody = { n: string; u: string; e: number }

export function createState(userId: string | number, now = Date.now(), purpose = 'gbp-oauth-state'): string {
  const body: StateBody = { n: crypto.randomBytes(18).toString('base64url'), u: String(userId), e: now + STATE_TTL_MS }
  const b = Buffer.from(JSON.stringify(body)).toString('base64url')
  return `${b}.${signFor(purpose, b)}`
}

export type StateCheck = { ok: true } | { ok: false; reason: 'missing' | 'mismatch' | 'signature' | 'expired' | 'user' | 'format' }

export function verifyState(
  fromQuery: string | null | undefined,
  fromCookie: string | null | undefined,
  userId: string | number | null | undefined,
  now = Date.now(),
  purpose = 'gbp-oauth-state',
): StateCheck {
  if (!fromQuery || !fromCookie) return { ok: false, reason: 'missing' }
  if (!safeEqual(fromQuery, fromCookie)) return { ok: false, reason: 'mismatch' }
  const [b, sig] = fromQuery.split('.')
  if (!b || !sig) return { ok: false, reason: 'format' }
  if (!safeEqual(sig, signFor(purpose, b))) return { ok: false, reason: 'signature' }
  let body: StateBody
  try {
    body = JSON.parse(Buffer.from(b, 'base64url').toString('utf8')) as StateBody
  } catch {
    return { ok: false, reason: 'format' }
  }
  if (typeof body.e !== 'number' || body.e < now) return { ok: false, reason: 'expired' }
  if (userId == null || String(userId) !== body.u) return { ok: false, reason: 'user' }
  return { ok: true }
}
