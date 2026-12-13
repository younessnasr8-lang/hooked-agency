'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  consentSignals,
  readConsent,
  serializeConsent,
} from '@/lib/tracking/consent'
import { setConsentState, setTrackingConfig, trackEvent } from '@/lib/tracking/client'
import { applyTracking } from '@/lib/tracking/loader'
import { captureAttribution } from '@/lib/tracking/attribution'
import type { PublicTracking } from '@/lib/tracking/config'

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
type W = Window & { gtag?: (...a: unknown[]) => void }

/**
 * Bandeau de consentement + Marketing, Tracking & Scripts (Hooked OS) :
 * - par défaut tout est refusé (Consent Mode v2 inline dans <TrackingHead>), aucune balise chargée ;
 * - balises et scripts chargés selon la catégorie de consentement (src/lib/tracking/loader.ts), GTM point central ;
 * - déclencheurs de la bibliothèque d'événements : types de pages, clics sur liens (tel:, mailto:, WhatsApp…),
 *   sélecteurs CSS, début de formulaire ; les conversions de formulaire sont envoyées par le formulaire après
 *   l'enregistrement par le serveur uniquement ;
 * - attribution (UTM, identifiants de clic) : src/lib/tracking/attribution.ts.
 */
export function ConsentManager({
  config,
  t,
  policyHref,
  enabled,
}: {
  config: PublicTracking
  t: T
  policyHref?: string
  enabled: boolean
}) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const viewed = useRef(false)

  const apply = useCallback(
    (c: { analytics: boolean; marketing: boolean }) => {
      const w = window as W
      w.gtag?.('consent', 'update', consentSignals(c))
      setConsentState(c)
      captureAttribution(c.analytics, config.attributionDays)
      if (!enabled) return
      applyTracking(config, c)
    },
    [config, enabled],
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
    setTrackingConfig(config)
    const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
    const c = readConsent(m?.[1])
    setAnalytics(c.analytics)
    setMarketing(c.marketing)
    if (c.decided) apply(c)
    else {
      // Pas encore de choix : rien n'est chargé ; dernier contact de la session seulement (formulaire → CRM)
      setConsentState({ analytics: false, marketing: false })
      captureAttribution(false, config.attributionDays)
      if (enabled) setOpen(true)
    }

    // Événements « type de page » (consultation d'un service, d'un contenu) : une fois par affichage
    if (!viewed.current) {
      viewed.current = true
      for (const ev of config.events)
        if (ev.enabled && ev.trigger === 'page_type' && (ev.value ?? '').split(',').map((x) => x.trim()).includes(config.pageType))
          trackEvent(ev.key, { page_path: location.pathname })
    }

    const linkRules = config.events.filter((e) => e.enabled && e.trigger === 'link_click' && e.value)
    const cssRules = config.events.filter((e) => e.enabled && e.trigger === 'css_click' && e.value)
    const re = (v: string) => {
      try {
        return new RegExp(v, 'i')
      } catch {
        return null
      }
    }
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const el = target?.closest?.('a,button') as HTMLAnchorElement | null
      for (const r of cssRules) {
        try {
          const hit = target?.closest?.(r.value as string)
          if (hit) trackEvent(r.key, { page_path: location.pathname }, hit)
        } catch {
          /* sélecteur invalide : ignoré */
        }
      }
      if (!el) return
      const href = el.getAttribute('href') || ''
      if (el.hasAttribute('data-consent-open') || href.endsWith('#cookies-preferences')) {
        e.preventDefault()
        setCustom(true)
        setOpen(true)
        return
      }
      const named = el.getAttribute('data-track')
      const rule = linkRules.find((r) => re(r.value as string)?.test(href))
      const ev =
        named ||
        rule?.key ||
        (config.events.length
          ? href.match(/\.(pdf|zip|xlsx?|docx?)$/i)
            ? 'file_download'
            : ''
          : href.startsWith('tel:')
            ? 'phone_click'
            : href.startsWith('mailto:')
              ? 'email_click'
              : /wa\.me|whatsapp\.com/.test(href)
                ? 'whatsapp_click'
                : '')
      // Lien de contact : jamais de données personnelles (numéro, adresse) dans le dataLayer
      if (ev) trackEvent(ev, { link_type: href.split(':')[0].slice(0, 10), page_path: location.pathname }, el)
    }
    // Début de formulaire : une fois par formulaire et par page
    const started = new Set<string>()
    const onFocus = (e: FocusEvent) => {
      const form = (e.target as HTMLElement | null)?.closest?.('form')
      if (!form) return
      const id = form.getAttribute('data-form') || form.id || form.getAttribute('name') || 'form'
      if (started.has(id)) return
      started.add(id)
      trackEvent('form_start', { form_id: id.slice(0, 40), page_path: location.pathname })
    }
    document.addEventListener('click', onClick, { capture: true })
    document.addEventListener('focusin', onFocus)
    return () => {
      document.removeEventListener('click', onClick, { capture: true })
      document.removeEventListener('focusin', onFocus)
    }
  }, [apply, enabled, config])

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
