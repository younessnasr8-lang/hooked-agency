'use client'

import type { PublicEvent, PublicTracking } from './config'
import { CONTACT_CLICKS, LEGACY_EVENT_ALIASES } from './catalog'

/**
 * dataLayer central de Hooked. Chaque événement de la bibliothèque est poussé une fois :
 *   { event: <nom GA4>, hooked_event: <clé>, event_id, page_type, page_locale, ...paramètres }
 * GTM (point central) déclenche ses balises sur ces événements. Les pixels chargés DIRECTEMENT par le site
 * (intégration « Directement par le site ») sont appelés ici, seulement s'ils sont chargés, donc après consentement.
 * Même event_id navigateur / serveur : déduplication Meta Pixel ↔ Conversions API.
 */
type Fn = (...a: unknown[]) => void
type W = Window & {
  dataLayer?: unknown[]
  gtag?: Fn
  fbq?: Fn
  ttq?: { track?: Fn }
  lintrk?: Fn
  uetq?: unknown[] & { push: Fn }
  __hookedTracking?: PublicTracking
  __hookedConsent?: { analytics: boolean; marketing: boolean }
}

export function setTrackingConfig(c: PublicTracking) {
  ;(window as W).__hookedTracking = c
}
export function setConsentState(c: { analytics: boolean; marketing: boolean }) {
  ;(window as W).__hookedConsent = c
}

export const newEventId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`

const debugOn = () => typeof document !== 'undefined' && /(?:^|; )hooked_tdbg=/.test(document.cookie)
function debug(d: Record<string, unknown>) {
  if (!debugOn()) return
  try {
    const body = JSON.stringify(d)
    if (!navigator.sendBeacon?.('/api/tracking-logs/debug', new Blob([body], { type: 'application/json' })))
      void fetch('/api/tracking-logs/debug', { method: 'POST', body, headers: { 'content-type': 'application/json' }, keepalive: true, credentials: 'same-origin' })
  } catch {
    /* session de test seulement */
  }
  console.info('[Hooked tracking]', d)
}

/** Paramètres interdits dans le dataLayer (données personnelles : jamais envoyées aux plateformes). */
const PII = /^(name|nom|email|e_mail|mail|phone|tel|telephone|message|address|adresse|company)$/i

export function trackEvent(event: string, params: Record<string, unknown> = {}, el?: Element | null) {
  if (typeof window === 'undefined') return
  const w = window as W
  const cfg = w.__hookedTracking
  const key = LEGACY_EVENT_ALIASES[event] ?? event
  const def: PublicEvent | undefined = cfg?.events.find((e) => e.key === key)
  const eventId = String(params.event_id ?? newEventId())
  const base = { key, eventId, path: location.pathname, pageType: cfg?.pageType, consent: w.__hookedConsent ?? null }
  if (cfg?.killed) return debug({ ...base, name: key, blocked: true, reason: 'coupure d’urgence' })
  if (def && !def.enabled) return debug({ ...base, name: key, blocked: true, reason: 'événement désactivé' })
  const extra: Record<string, unknown> = {}
  for (const p of def?.params ?? []) {
    if (p.source === 'static') extra[p.name] = p.value ?? ''
    else if (p.source === 'element' && el && p.value) extra[p.name] = el.getAttribute(`data-${p.value.replace(/[^a-z0-9-]/gi, '')}`) ?? ''
    else if (p.source === 'page') extra[p.name] = p.value === 'locale' ? cfg?.locale : cfg?.pageType
  }
  const safe = Object.fromEntries(Object.entries({ ...extra, ...params }).filter(([k]) => !PII.test(k) && k !== 'event_id'))
  const name = def?.name || key
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event: name, hooked_event: key, event_id: eventId, page_type: cfg?.pageType, page_locale: cfg?.locale, is_conversion: Boolean(def?.conversion), ...safe })

  // Pixels chargés directement (jamais ceux chargés par GTM : GTM les déclenche lui-même sur le dataLayer)
  const sentTo: string[] = ['dataLayer']
  const direct = (k: string) => cfg?.tags.some((t) => t.key === k && t.direct)
  if (def?.meta && typeof w.fbq === 'function' && (direct('meta') || !cfg)) {
    w.fbq(/^(PageView|ViewContent|Lead|Contact|Schedule|Purchase|CompleteRegistration|Subscribe|SubmitApplication|Search|FindLocation)$/.test(def.meta) ? 'track' : 'trackCustom', def.meta, safe, { eventID: eventId })
    sentTo.push(`meta:${def.meta}`)
  }
  if (def?.tiktok && w.ttq?.track && direct('tiktok')) {
    w.ttq.track(def.tiktok, safe, { event_id: eventId })
    sentTo.push(`tiktok:${def.tiktok}`)
  }
  if (def?.linkedin && typeof w.lintrk === 'function' && direct('linkedin')) {
    w.lintrk('track', { conversion_id: Number(def.linkedin), event_id: eventId })
    sentTo.push(`linkedin:${def.linkedin}`)
  }
  if (def?.uet && w.uetq && direct('microsoft-uet')) {
    w.uetq.push('event', def.uet, {})
    sentTo.push(`uet:${def.uet}`)
  }
  const ads = cfg?.tags.find((t) => t.key === 'google-ads' && t.direct)
  const label = def?.adsLabel || (key === 'lead' ? (ads?.extra?.adsLeadLabel as string | undefined) : undefined)
  if (ads && label && typeof w.gtag === 'function' && def?.conversion) {
    w.gtag('event', 'conversion', { send_to: `${ads.id}/${label}`, transaction_id: eventId })
    sentTo.push('google-ads')
  }
  if (cfg?.tags.some((t) => t.key === 'ga4' && t.direct) && typeof w.gtag === 'function' && key !== 'page_view') {
    w.gtag('event', name, { ...safe, event_id: eventId })
    sentTo.push(`ga4:${name}`)
  }
  debug({ ...base, name, sentTo, conversion: Boolean(def?.conversion), contactClick: CONTACT_CLICKS.includes(key) })
}
