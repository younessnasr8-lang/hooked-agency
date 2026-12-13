'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  consentSignals,
  readConsent,
  serializeConsent,
} from '@/lib/tracking/consent'
import { trackEvent } from '@/lib/tracking/client'

type Ids = {
  gtmId?: string | null
  ga4Id?: string | null
  googleAdsId?: string | null
  metaPixelId?: string | null
}
type T = {
  title: string
  text: string
  acceptAll: string
  rejectAll: string
  customize: string
  save: string
  necessary: string
  analytics: string
  marketing: string
  policy: string
}
type W = Window & {
  dataLayer?: unknown[]
  gtag?: (...a: unknown[]) => void
  fbq?: ((...a: unknown[]) => void) & { loaded?: boolean }
}

const ID_RE = /^[A-Z0-9-]{4,30}$/i
const loaded = new Set<string>()
function inject(id: string, src: string) {
  if (loaded.has(id) || document.getElementById(id)) return
  loaded.add(id)
  const s = document.createElement('script')
  s.id = id
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

/**
 * Bandeau de consentement + chargement des balises (mode « basique » du Consent Mode v2) :
 * - par défaut tout est refusé (script inline dans <TrackingHead>), aucune balise Google ni Meta n'est chargée ;
 * - GTM (ou GA4 / Google Ads en direct) n'est chargé qu'après accord mesure ou publicité ;
 * - le Pixel Meta n'est chargé qu'après accord publicité ;
 * - les clics téléphone / WhatsApp / e-mail ([data-track], tel:, mailto:, wa.me) alimentent le dataLayer.
 */
export function ConsentManager({
  ids,
  t,
  policyHref,
  enabled,
}: {
  ids: Ids
  t: T
  policyHref?: string
  enabled: boolean
}) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  const apply = useCallback(
    (c: { analytics: boolean; marketing: boolean }) => {
      const w = window as W
      w.gtag?.('consent', 'update', consentSignals(c))
      if (!enabled) return
      if (c.analytics || c.marketing) {
        if (ids.gtmId && ID_RE.test(ids.gtmId)) {
          w.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
          inject(
            'gtm',
            `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(ids.gtmId)}`,
          )
        } else {
          const first = [ids.ga4Id, ids.googleAdsId].find((x) => x && ID_RE.test(x))
          if (first) {
            inject(
              'gtag',
              `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(first)}`,
            )
            w.gtag?.('js', new Date())
            if (ids.ga4Id && c.analytics) w.gtag?.('config', ids.ga4Id)
            if (ids.googleAdsId && c.marketing) w.gtag?.('config', ids.googleAdsId)
          }
        }
      }
      if (c.marketing && ids.metaPixelId && /^\d{6,20}$/.test(ids.metaPixelId) && !w.fbq) {
        const q: unknown[] = []
        const fbq = Object.assign((...a: unknown[]) => q.push(a), {
          queue: q,
          loaded: true,
          version: '2.0',
          push: (...a: unknown[]) => q.push(a),
        })
        ;(w as unknown as Record<string, unknown>).fbq = fbq
        ;(w as unknown as Record<string, unknown>)._fbq = fbq
        inject('fbpixel', 'https://connect.facebook.net/en_US/fbevents.js')
        fbq('init', ids.metaPixelId)
        fbq('track', 'PageView')
      }
    },
    [ids, enabled],
  )

  const save = useCallback(
    (c: { analytics: boolean; marketing: boolean }) => {
      document.cookie = `${CONSENT_COOKIE}=${serializeConsent(c)}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`
      setAnalytics(c.analytics)
      setMarketing(c.marketing)
      setOpen(false)
      setCustom(false)
      apply(c)
      trackEvent('consent_update', { analytics: c.analytics, marketing: c.marketing })
    },
    [apply],
  )

  useEffect(() => {
    const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
    const c = readConsent(m?.[1])
    setAnalytics(c.analytics)
    setMarketing(c.marketing)
    if (c.decided) apply(c)
    else if (enabled) setOpen(true)

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('a,button') as HTMLAnchorElement | null
      if (!el) return
      const href = el.getAttribute('href') || ''
      if (el.hasAttribute('data-consent-open') || href.endsWith('#cookies-preferences')) {
        e.preventDefault()
        setCustom(true)
        setOpen(true)
        return
      }
      const named = el.getAttribute('data-track')
      const ev =
        named ||
        (href.startsWith('tel:')
          ? 'phone_click'
          : href.startsWith('mailto:')
            ? 'email_click'
            : /wa\.me|whatsapp\.com/.test(href)
              ? 'whatsapp_click'
              : href.match(/\.(pdf|zip|xlsx?|docx?)$/i)
                ? 'file_download'
                : '')
      if (ev) trackEvent(ev, { link_url: href.slice(0, 200), page_path: location.pathname })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [apply, enabled])

  if (!open) return null
  const btn =
    'rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet'
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      data-consent-banner
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-2xl border border-line bg-white p-5 text-ink shadow-2xl sm:inset-x-6"
    >
      <p id="consent-title" className="text-base font-bold">
        {t.title}
      </p>
      <p className="mt-2 text-sm text-ink/80">
        {t.text}{' '}
        {policyHref && (
          <a href={policyHref} className="underline">
            {t.policy}
          </a>
        )}
      </p>
      {custom && (
        <fieldset className="mt-4 space-y-2 text-sm">
          <label className="flex items-center gap-2 opacity-70">
            <input type="checkbox" checked disabled className="accent-violet" /> {t.necessary}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="accent-violet"
            />{' '}
            {t.analytics}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="accent-violet"
            />{' '}
            {t.marketing}
          </label>
        </fieldset>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className={`${btn} bg-hooked text-white`}
          onClick={() => save({ analytics: true, marketing: true })}
        >
          {t.acceptAll}
        </button>
        <button
          type="button"
          className={`${btn} bg-hooked text-white`}
          onClick={() => save({ analytics: false, marketing: false })}
        >
          {t.rejectAll}
        </button>
        {custom ? (
          <button
            type="button"
            className={`${btn} border border-line`}
            onClick={() => save({ analytics, marketing })}
          >
            {t.save}
          </button>
        ) : (
          <button
            type="button"
            className={`${btn} border border-line`}
            onClick={() => setCustom(true)}
          >
            {t.customize}
          </button>
        )}
      </div>
    </div>
  )
}
