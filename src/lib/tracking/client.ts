'use client'

/**
 * Événements de conversion côté navigateur. Tout passe par le dataLayer (GTM / gtag) : le Consent Mode v2
 * décide de ce que Google enregistre. Le Pixel Meta n'est appelé que s'il a été chargé, c'est-à-dire
 * après consentement publicitaire.
 */
type W = Window & { dataLayer?: unknown[]; fbq?: (...a: unknown[]) => void }

const META_EVENTS: Record<string, string> = {
  generate_lead: 'Lead',
  phone_click: 'Contact',
  whatsapp_click: 'Contact',
  email_click: 'Contact',
  appointment_booked: 'Schedule',
  newsletter_signup: 'Subscribe',
}

export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as W
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...params })
  const meta = META_EVENTS[event]
  if (meta && typeof w.fbq === 'function') {
    const { event_id, ...rest } = params
    w.fbq('track', meta, rest, event_id ? { eventID: String(event_id) } : undefined)
  }
}
