'use client'

import { PRIVATE_PATH_RE, scriptMatches, type ConsentCategory } from './catalog'
import type { PublicScript, PublicTag, PublicTracking } from './config'

/**
 * Chargement des balises et scripts selon le consentement (navigateur). Règles :
 * - jamais sur une page privée (/admin, /api, /securite, /preview) ni en cas de coupure d'urgence ;
 * - « nécessaire » : chargé sans accord ; « mesure » : accord mesure ; « publicité » : accord publicité ;
 *   « fonctionnel » : accord mesure ou publicité (le bandeau ne propose pas de case séparée) ;
 * - chaque balise n'est chargée qu'une fois (pas de double installation, même si le consentement change).
 */
type Fn = ((...a: unknown[]) => void) & Record<string, unknown>
type W = Window & Record<string, unknown> & { dataLayer?: unknown[]; gtag?: Fn }
export type Consent = { analytics: boolean; marketing: boolean }

const done = new Set<string>()
function once(id: string, fn: () => void) {
  if (done.has(id)) return
  done.add(id)
  try {
    fn()
  } catch (e) {
    console.warn(`[Hooked tracking] ${id} : ${(e as Error).message}`)
  }
}
function inject(id: string, src: string, onload?: () => void) {
  if (document.getElementById(id)) return
  const s = document.createElement('script')
  s.id = id
  s.async = true
  s.src = src
  if (onload) s.onload = onload
  document.head.appendChild(s)
}
export const allowed = (cat: ConsentCategory, c: Consent) =>
  cat === 'necessary' || (cat === 'analytics' && c.analytics) || (cat === 'marketing' && c.marketing) || (cat === 'functional' && (c.analytics || c.marketing))

/** File d'attente au format des extraits officiels (objet « arguments »), vidée par la bibliothèque une fois chargée. */
function queue(w: W, name: string, extra: Record<string, unknown> = {}): Fn {
  if (typeof w[name] === 'function') return w[name] as Fn
  const q: unknown[] = []
  const f = function () {
    // eslint-disable-next-line prefer-rest-params
    const args = arguments
    const cm = (f as unknown as { callMethod?: (...a: unknown[]) => void }).callMethod
    if (cm) cm.apply(f, Array.from(args))
    else q.push(args)
  } as unknown as Fn
  Object.assign(f, { queue: q, q, push: f, ...extra })
  w[name] = f
  return f
}

function loadTag(t: PublicTag, c: Consent, w: W) {
  switch (t.key) {
    case 'gtm':
      // GTM : chargé avec l'accord mesure OU publicité ; le Consent Mode v2 règle ensuite chaque balise
      if (!(c.analytics || c.marketing)) return
      return once('gtm', () => {
        w.dataLayer = w.dataLayer || []
        w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
        const env = t.extra?.gtmAuth ? `&gtm_auth=${encodeURIComponent(String(t.extra.gtmAuth))}&gtm_preview=${encodeURIComponent(String(t.extra.gtmPreview))}&gtm_cookies_win=x` : ''
        inject('gtm', `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(t.id)}${env}`)
      })
    case 'ga4':
    case 'google-ads':
      if (!t.direct || !allowed(t.consent, c)) return
      return once(t.key, () => {
        inject('gtag', `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(t.id)}`)
        w.gtag?.('js', new Date())
        w.gtag?.('config', t.id)
      })
    case 'meta':
      if (!t.direct || !c.marketing) return
      return once('meta', () => {
        const fbq = queue(w, 'fbq', { loaded: true, version: '2.0' })
        w._fbq = fbq
        inject('fbpixel', 'https://connect.facebook.net/en_US/fbevents.js')
        fbq('init', t.id)
        fbq('track', 'PageView')
      })
    case 'tiktok':
      if (!t.direct || !c.marketing) return
      return once('tiktok', () => {
        const ttq = (w.ttq = (w.ttq as unknown[]) || []) as unknown[] & Record<string, unknown>
        const methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent']
        for (const m of methods) ttq[m] = (...a: unknown[]) => ttq.push([m, ...a])
        // Champs lus par events.js (extrait officiel « ttq.load »)
        Object.assign(ttq, { methods, _i: { [t.id]: [] }, _t: { [t.id]: Date.now() }, _o: { [t.id]: {} }, _u: 'https://analytics.tiktok.com/i18n/pixel/events.js' })
        inject('ttpixel', `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(t.id)}&lib=ttq`)
        ;(ttq.page as Fn)()
      })
    case 'linkedin':
      if (!t.direct || !c.marketing) return
      return once('linkedin', () => {
        w._linkedin_partner_id = t.id
        w._linkedin_data_partner_ids = [t.id]
        queue(w, 'lintrk')
        inject('linsight', 'https://snap.licdn.com/li.lms-analytics/insight.min.js')
      })
    case 'microsoft-uet':
      if (!t.direct || !c.marketing) return
      return once('uet', () => {
        const uetq = (w.uetq = (w.uetq as unknown[]) || []) as unknown[]
        uetq.push('consent', 'default', { ad_storage: 'granted' })
        inject('uet', 'https://bat.bing.com/bat.js', () => {
          const UET = w.UET as (new (o: Record<string, unknown>) => unknown) | undefined
          if (UET) {
            const o = new UET({ ti: t.id, q: w.uetq, enableAutoSpaTracking: true })
            w.uetq = o
            ;(o as { push: Fn }).push('pageLoad')
          }
        })
      })
    case 'clarity':
      if (!t.direct || !c.analytics) return
      return once('clarity', () => {
        queue(w, 'clarity')
        inject('clarity', `https://www.clarity.ms/tag/${encodeURIComponent(t.id)}`)
        ;(w.clarity as Fn)('consentv2', { ad_Storage: c.marketing ? 'granted' : 'denied', analytics_Storage: 'granted' })
      })
  }
}

function placeScript(s: PublicScript) {
  const target = s.position === 'head' ? document.head : document.body
  const put = (el: Node) => (s.position === 'body-start' ? target.insertBefore(el, target.firstChild) : target.appendChild(el))
  const mark = (el: HTMLElement) => el.setAttribute('data-hooked-script', s.id)
  if (s.kind === 'external-script' && s.src) {
    const el = document.createElement('script')
    el.src = s.src
    el.async = true
    mark(el)
    put(el)
  } else if (s.kind === 'json-ld' && s.code) {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = s.code
    mark(el)
    put(el)
  } else if (s.kind === 'inline-js' && s.code) {
    const el = document.createElement('script')
    el.text = s.code
    mark(el)
    put(el)
  } else if (s.kind === 'html' && s.code) {
    // HTML validé : les <script> d'un fragment ne s'exécutent pas, ils sont recréés un par un
    const tpl = document.createElement('template')
    tpl.innerHTML = s.code
    for (const node of Array.from(tpl.content.childNodes)) {
      if (node instanceof HTMLScriptElement) {
        const el = document.createElement('script')
        for (const a of Array.from(node.attributes)) el.setAttribute(a.name, a.value)
        el.text = node.text
        mark(el)
        put(el)
      } else {
        if (node instanceof HTMLElement) mark(node)
        put(node)
      }
    }
  }
}

/** Applique la configuration pour ce consentement (appelé au chargement puis à chaque choix dans le bandeau). */
export function applyTracking(cfg: PublicTracking, c: Consent) {
  if (cfg.killed || PRIVATE_PATH_RE.test(location.pathname)) return
  const w = window as unknown as W
  for (const t of cfg.tags) loadTag(t, c, w)
  for (const s of cfg.scripts) {
    if (!allowed(s.consent, c)) continue
    if (!scriptMatches({ pathInclude: s.pathInclude, pathExclude: s.pathExclude }, { locale: cfg.locale, pageType: cfg.pageType, path: location.pathname })) continue
    once(`script-${s.id}`, () => placeScript(s))
  }
}
