'use client'

/**
 * Attribution (navigateur) : UTM, identifiants de clic (GCLID, GBRAID, WBRAID, FBCLID, TTCLID, MSCLKID, li_fat_id),
 * source, page d'arrivée, langue. Respect du consentement (loi 09-08) :
 * - dernier contact : session en cours seulement (sessionStorage), transmis avec le formulaire au CRM de Hooked ;
 * - premier contact : conservé entre les visites (localStorage) UNIQUEMENT avec l'accord « mesure » ;
 * - les identifiants de clic ne sont transmis aux plateformes publicitaires qu'avec l'accord « publicité »
 *   (vérifié côté serveur sur le lead : export Google Ads et Conversions API).
 */
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
export const CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id'] as const
export type Touch = Partial<Record<(typeof UTM_KEYS)[number] | (typeof CLICK_KEYS)[number] | 'source' | 'landing' | 'referrer' | 'lang' | 'at', string>>

const LAST = 'hooked_attr_last'
const FIRST = 'hooked_attr_first'
const clean = (v: string | null | undefined, n = 300) => (v ? v.replace(/[\u0000-\u001f<>"]/g, '').slice(0, n) : '')

function sourceOf(t: Touch): string {
  if (t.gclid || t.gbraid || t.wbraid) return 'google-ads'
  if (t.fbclid) return 'meta'
  if (t.ttclid) return 'tiktok'
  if (t.msclkid) return 'microsoft-ads'
  if (t.li_fat_id) return 'linkedin'
  if (t.utm_source) return `${t.utm_source}${t.utm_medium ? ` / ${t.utm_medium}` : ''}`
  if (t.referrer) {
    try {
      const h = new URL(t.referrer).host
      if (h && h !== location.host) return /google\.|bing\.|duckduckgo|yahoo|ecosia|yandex/.test(h) ? `organic (${h})` : `referral (${h})`
    } catch {
      /* referrer illisible */
    }
  }
  return 'direct'
}

/** Lit l'URL d'arrivée ; met à jour le dernier contact (session) et, si accord mesure, le premier contact. */
export function captureAttribution(consentAnalytics: boolean, days = 90): { first: Touch | null; last: Touch } {
  const q = new URLSearchParams(location.search)
  const fresh: Touch = {}
  for (const k of [...UTM_KEYS, ...CLICK_KEYS]) {
    const v = clean(q.get(k), 200)
    if (v) fresh[k] = v
  }
  let last: Touch = {}
  try {
    last = JSON.parse(sessionStorage.getItem(LAST) || '{}') as Touch
  } catch {
    last = {}
  }
  const external = document.referrer && !document.referrer.startsWith(location.origin)
  // Nouveau contact : paramètres de campagne, première page de la session ou arrivée depuis un autre site
  if (Object.keys(fresh).length || !last.at || external) {
    last = { ...fresh, referrer: clean(document.referrer), landing: clean(location.pathname), lang: document.documentElement.lang || '', at: new Date().toISOString() }
    last.source = sourceOf(last)
    try {
      sessionStorage.setItem(LAST, JSON.stringify(last))
    } catch {
      /* stockage indisponible */
    }
  }
  let first: Touch | null = null
  try {
    if (consentAnalytics) {
      const raw = localStorage.getItem(FIRST)
      const stored = raw ? (JSON.parse(raw) as Touch) : null
      if (stored?.at && Date.now() - Date.parse(stored.at) < days * 86400_000) first = stored
      else {
        first = last
        localStorage.setItem(FIRST, JSON.stringify(first))
      }
    } else localStorage.removeItem(FIRST)
  } catch {
    first = null
  }
  return { first, last }
}

export function readAttribution(): { first: Touch | null; last: Touch } {
  const parse = (s: Storage, k: string) => {
    try {
      return JSON.parse(s.getItem(k) || 'null') as Touch | null
    } catch {
      return null
    }
  }
  return { first: parse(localStorage, FIRST), last: parse(sessionStorage, LAST) ?? {} }
}

export function clearFirstTouch() {
  try {
    localStorage.removeItem(FIRST)
  } catch {
    /* rien */
  }
}
