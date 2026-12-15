import { detectAiPlatform } from '../geo/agents'
/**
 * Score de lead transparent (0–100) : chaque critère est affiché dans le détail du score.
 * Pas d'IA ni de donnée externe : uniquement ce que le prospect a déclaré et la source de la visite.
 */
export type LeadLike = {
  budget?: string | null
  company?: string | null
  phone?: string | null
  message?: string | null
  serviceWanted?: string | null
  city?: string | null
  attribution?: {
    utmMedium?: string | null
    utmSource?: string | null
    gclid?: string | null
    fbclid?: string | null
    referrer?: string | null
    pageType?: string | null
  } | null
}

const SERVED =
  /casablanca|rabat|marrakech|tanger|tangier|agadir|dakhla|mohammedia|fès|fes|fez|الدار البيضاء|الرباط|مراكش|طنجة|أكادير|الداخلة|المحمدية|فاس/i

export function budgetTier(b?: string | null): 0 | 1 | 2 | 3 | 4 {
  if (!b) return 0
  const s = b.toLowerCase()
  if (/plus de 50|more than 50|50 000|50,000|أكثر من 50/.test(s)) return 4
  if (/15 000 – 50|15,000 – 50|15 000 - 50|15 000/.test(s)) return 3
  if (/5 000 – 15|5,000 – 15|5 000/.test(s)) return 2
  if (/moins|less|أقل/.test(s)) return 1
  return 0
}

export function channelOf(
  a?: LeadLike['attribution'],
): 'paid-search' | 'paid-social' | 'organic' | 'ai' | 'referral' | 'direct' {
  if (!a) return 'direct'
  if (a.gclid || /cpc|ppc|paid/.test(a.utmMedium ?? ''))
    return a.fbclid || /facebook|instagram|meta|tiktok|linkedin/.test(a.utmMedium ?? '')
      ? 'paid-social'
      : 'paid-search'
  if (a.fbclid || /paid_social|social/.test(a.utmMedium ?? '')) return 'paid-social'
  const r = a.referrer ?? ''
  if (detectAiPlatform(r, a.utmSource)) return 'ai'
  if (/google\.|bing\.|duckduckgo|yahoo/.test(r)) return 'organic'
  if (r) return 'referral'
  return 'direct'
}

export function scoreLead(l: LeadLike) {
  const parts: { label: string; points: number }[] = []
  const tier = budgetTier(l.budget)
  if (tier) parts.push({ label: `Budget déclaré (${l.budget})`, points: [0, 5, 15, 25, 30][tier] })
  if (l.company?.trim()) parts.push({ label: 'Entreprise renseignée', points: 15 })
  if (l.phone?.trim()) parts.push({ label: 'Téléphone', points: 10 })
  if ((l.message ?? '').trim().length >= 120) parts.push({ label: 'Besoin détaillé', points: 15 })
  else if ((l.message ?? '').trim().length >= 40) parts.push({ label: 'Besoin décrit', points: 8 })
  if (l.serviceWanted?.trim()) parts.push({ label: 'Service précisé', points: 10 })
  if (l.city && SERVED.test(l.city)) parts.push({ label: 'Ville desservie', points: 5 })
  const ch = channelOf(l.attribution)
  if (ch === 'paid-search' || ch === 'organic' || ch === 'ai')
    parts.push({ label: `Intention de recherche (${ch})`, points: 10 })
  if (l.attribution?.pageType === 'quote') parts.push({ label: 'Formulaire de devis', points: 5 })
  const score = Math.min(
    100,
    parts.reduce((a, p) => a + p.points, 0),
  )
  return { score, parts, channel: ch, grade: score >= 70 ? 'A' : score >= 45 ? 'B' : 'C' }
}
