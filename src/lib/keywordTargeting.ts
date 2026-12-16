/**
 * Vérification du ciblage d'un mot-clé dans le HTML RENDU (et non dans la base) : une page cible « service × ville »
 * seulement si son title ou son H1 contient à la fois le terme du service et la ville, dans la langue de la page.
 * Une simple mention dans la description ou le texte principal est une « mention », pas un ciblage.
 * Heuristique déterministe et documentée : elle ne remplace pas la mesure de positionnement (Search Console).
 */
export type Loc = 'fr' | 'en' | 'ar'
export type PageText = { title?: string; h1Text?: string; desc?: string; text?: string }
export type Targeting = 'vérifié' | 'mention' | 'absent'

const STOP = new Set([
  'agence', 'agences', 'agency', 'de', 'des', 'du', 'la', 'le', 'les', 'et', 'en', 'au', 'aux', 'a', 'pour', 'maroc',
  'morocco', 'in', 'of', 'the', 'and', 'for', 'services', 'service',
  'وكالة', 'في', 'المغرب', 'خدمات', 'و', 'من',
])

/** Minuscules, sans accents latins, arabe normalisé (alef, ta marbouta, alef maqsoura, tatweel et voyelles). */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[’']/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/** Article arabe « ال » et préfixes « و/ب/ل » détachés, pour comparer des mots et non des formes. */
const stem = (w: string) => w.replace(/^(و|ب|ل)?ال(?=\p{L}{2,})/u, '').replace(/^(و|ب|ل)(?=ال)/u, '')

const tokens = (s: string) => normalize(s).split(' ').filter(Boolean).map(stem)

/** Title sans le suffixe de marque (« … | Hooked Agency — Casablanca ») : la marque n'est pas un ciblage. */
const brandless = (t?: string) => (t ?? '').split(' | ')[0]

/** Tous les mots significatifs du terme sont présents (ordre libre). Terme sans mot significatif : sous-chaîne. */
export function termMatch(hay: string, term: string): boolean {
  const words = new Set(tokens(hay))
  const sig = tokens(term).filter((t) => t.length >= 3 && !STOP.has(t))
  if (!sig.length) return !!normalize(term) && normalize(hay).includes(normalize(term))
  return sig.every((t) => words.has(t))
}

/**
 * Ciblage d'une page pour un service (plusieurs formulations possibles) et une ville (nom et graphies réelles).
 * Sans ville (page nationale) : le terme du service dans le title ou le H1 suffit.
 */
export function targeting(page: PageText, serviceTerms: string[], cityTerms: string[]): Targeting {
  const strong = `${brandless(page.title)} ${page.h1Text ?? ''}`
  const body = `${page.desc ?? ''} ${page.text ?? ''}`
  const svc = serviceTerms.filter(Boolean)
  const city = cityTerms.filter(Boolean)
  const sStrong = svc.some((t) => termMatch(strong, t))
  const sAny = sStrong || svc.some((t) => termMatch(body, t))
  if (!city.length) return sStrong ? 'vérifié' : sAny ? 'mention' : 'absent'
  const cStrong = city.some((t) => termMatch(strong, t))
  const cAny = cStrong || city.some((t) => termMatch(body, t))
  if (sStrong && cStrong) return 'vérifié'
  return sAny && cAny ? 'mention' : 'absent'
}

/** Résumé compact enregistré avec le crawl : services et villes trouvés dans le title/H1 (s, c) ou le texte (sb, cb). */
export type PageTargets = { s: number[]; sb: number[]; c: string[]; cb: string[] }
export function pageTargets(page: PageText, services: { id: number; terms: string[] }[], cities: { key: string; terms: string[] }[]): PageTargets {
  const strong = `${brandless(page.title)} ${page.h1Text ?? ''}`
  const body = `${page.desc ?? ''} ${page.text ?? ''}`
  const out: PageTargets = { s: [], sb: [], c: [], cb: [] }
  for (const s of services) {
    if (s.terms.some((t) => t && termMatch(strong, t))) out.s.push(s.id)
    else if (s.terms.some((t) => t && termMatch(body, t))) out.sb.push(s.id)
  }
  for (const c of cities) {
    if (c.terms.some((t) => t && termMatch(strong, t))) out.c.push(c.key)
    else if (c.terms.some((t) => t && termMatch(body, t))) out.cb.push(c.key)
  }
  return out
}

/** Ciblage d'un service × ville à partir du résumé compact (null : page non crawlée ou crawl ancien sans résumé). */
export function targetingFrom(t: PageTargets | undefined, serviceId: number, cityKey: string | null): Targeting | null {
  if (!t) return null
  const sStrong = t.s.includes(serviceId)
  const sAny = sStrong || t.sb.includes(serviceId)
  if (!cityKey) return sStrong ? 'vérifié' : sAny ? 'mention' : 'absent'
  const cStrong = t.c.includes(cityKey)
  const cAny = cStrong || t.cb.includes(cityKey)
  if (sStrong && cStrong) return 'vérifié'
  return sAny && cAny ? 'mention' : 'absent'
}
