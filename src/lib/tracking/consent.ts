/** Consentement cookies (Consent Mode v2). Cookie `hooked_consent` : {v, a, m, t} — 6 mois. */
export const CONSENT_COOKIE = 'hooked_consent'
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182 // ≈ 6 mois
export const CONSENT_VERSION = 1

export type Consent = { analytics: boolean; marketing: boolean; decided: boolean }

export function readConsent(raw?: string | null): Consent {
  if (!raw) return { analytics: false, marketing: false, decided: false }
  try {
    const j = JSON.parse(decodeURIComponent(raw)) as { v?: number; a?: boolean; m?: boolean }
    if (j.v !== CONSENT_VERSION) return { analytics: false, marketing: false, decided: false }
    return { analytics: !!j.a, marketing: !!j.m, decided: true }
  } catch {
    return { analytics: false, marketing: false, decided: false }
  }
}

export function serializeConsent(c: { analytics: boolean; marketing: boolean }) {
  return encodeURIComponent(
    JSON.stringify({ v: CONSENT_VERSION, a: c.analytics, m: c.marketing, t: Date.now() }),
  )
}

/** Signaux Google Consent Mode v2 correspondant aux choix. */
export function consentSignals(c: { analytics: boolean; marketing: boolean }) {
  const g = (b: boolean) => (b ? 'granted' : 'denied')
  return {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.marketing),
    ad_user_data: g(c.marketing),
    ad_personalization: g(c.marketing),
  }
}
