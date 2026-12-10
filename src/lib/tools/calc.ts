/**
 * Formules des outils gratuits — fonctions pures, testées (tests/unit/tools-calc.test.ts).
 * Règle : une entrée invalide (négative, non numérique) ou une division par zéro renvoie null,
 * jamais Infinity ni NaN ; l'interface affiche alors « — ».
 */
export type N = number | null

const ok = (...xs: number[]) =>
  xs.every((x) => typeof x === 'number' && Number.isFinite(x) && x >= 0)
const div = (a: number, b: number): N => (ok(a, b) && b > 0 ? a / b : null)
const pct = (p: number) => p / 100

export function adsBudget(cpc: number, crPct: number, leads: number) {
  if (!ok(cpc, crPct, leads) || crPct > 100) return { clicks: null, monthly: null, daily: null }
  const clicks = div(leads, pct(crPct))
  const monthly = clicks === null ? null : clicks * cpc
  return { clicks, monthly, daily: monthly === null ? null : monthly / 30.4 }
}

export function roas(spend: number, revenue: number, marginPct: number) {
  if (!ok(spend, revenue, marginPct) || marginPct > 100)
    return { roas: null, roiPct: null, breakEven: null }
  const r = div(revenue, spend)
  const profit = revenue * pct(marginPct) - spend
  const roi = div(Math.abs(profit), spend)
  return {
    roas: r,
    roiPct: roi === null ? null : Math.sign(profit) * roi * 100,
    breakEven: div(1, pct(marginPct)),
  }
}

export function cpaTarget(value: number, marginPct: number, closePct: number) {
  if (!ok(value, marginPct, closePct) || marginPct > 100 || closePct > 100)
    return { maxCac: null, maxCpl: null }
  const maxCac = value * pct(marginPct)
  return { maxCac, maxCpl: maxCac * pct(closePct) }
}

export function conversion(visits: number, conversions: number, targetPct: number) {
  if (!ok(visits, conversions, targetPct) || targetPct > 100) return { ratePct: null, gain: null }
  const r = div(conversions, visits)
  return {
    ratePct: r === null ? null : r * 100,
    gain: visits > 0 ? Math.max(0, visits * pct(targetPct) - conversions) : null,
  }
}

export function engagement(
  likes: number,
  comments: number,
  shares: number,
  saves: number,
  reach: number,
  followers: number,
) {
  if (!ok(likes, comments, shares, saves, reach, followers))
    return { total: null, byReachPct: null, byFollowersPct: null }
  const total = likes + comments + shares + saves
  const r = div(total, reach)
  const f = div(total, followers)
  return {
    total,
    byReachPct: r === null ? null : r * 100,
    byFollowersPct: f === null ? null : f * 100,
  }
}

export function clv(aov: number, perYear: number, years: number, marginPct: number): N {
  if (!ok(aov, perYear, years, marginPct) || marginPct > 100) return null
  return aov * perYear * years * pct(marginPct)
}

export function geoScore(checked: number, total: number): N {
  if (!ok(checked, total) || total === 0 || checked > total) return null
  return Math.round((checked / total) * 100)
}

/** Nettoyage d'une valeur UTM : minuscules, espaces → « _ ». */
export const utmValue = (s: string) => s.trim().toLowerCase().replace(/\s+/g, '_')

export function buildUtm(
  url: string,
  p: Partial<Record<'source' | 'medium' | 'campaign' | 'term' | 'content', string>>,
): string | null {
  let u: URL
  try {
    u = new URL(url)
  } catch {
    return null
  }
  if (!/^https?:$/.test(u.protocol)) return null
  for (const k of ['source', 'medium', 'campaign', 'term', 'content'] as const) {
    const v = p[k]
    if (v && v.trim()) u.searchParams.set(`utm_${k}`, utmValue(v))
  }
  return u.toString()
}

/** Lien WhatsApp officiel : chiffres uniquement, sans 00 initial ; null si le numéro est trop court. */
export function whatsappLink(phone: string, message = ''): string | null {
  const digits = phone.replace(/\D/g, '').replace(/^00/, '')
  if (digits.length < 8 || digits.length > 15) return null
  return `https://wa.me/${digits}${message.trim() ? `?text=${encodeURIComponent(message)}` : ''}`
}

const STOP = new Set(
  'le la les de des du un une et en à au aux pour par sur dans avec est sont que qui ce ces vous nous votre vos the a an of to in and for on with is are you your our في من على إلى عن مع هذا هذه التي الذي و أو'.split(
    ' ',
  ),
)
export function density(text: string, keyword = '') {
  const lower = text.toLowerCase()
  const words = lower.match(/[\p{L}\p{N}']+/gu) ?? []
  const freq = new Map<string, number>()
  for (const w of words) if (w.length > 2 && !STOP.has(w)) freq.set(w, (freq.get(w) ?? 0) + 1)
  const k = keyword.trim().toLowerCase()
  const occ = k ? lower.split(k).length - 1 : 0
  return {
    words: words.length,
    readingMin: words.length ? Math.max(1, Math.round(words.length / 220)) : 0,
    occurrences: occ,
    densityPct: k && words.length ? (occ / words.length) * 100 : null,
    top: [...freq].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10),
  }
}

export const SERP_LIMITS = { title: [30, 60], description: [110, 160] } as const
export function lengthStatus(
  len: number,
  [min, max]: readonly [number, number],
): 'short' | 'ok' | 'long' {
  return len > max ? 'long' : len < min ? 'short' : 'ok'
}
