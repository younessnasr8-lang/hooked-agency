/**
 * File de recherche de mots-clés (Keyword Intelligence) : requêtes candidates service × ville en FR, EN et AR, à mesurer
 * dans Keyword Planner. Un candidat n'est jamais une demande : il est enregistré au registre avec la source « generator »,
 * exclue de tout score de couverture, jusqu'à l'import d'une mesure réelle (volume, CPC, concurrence, date, source).
 */
export type Loc = 'fr' | 'en' | 'ar'
export type CandidateKind = 'primary' | 'secondary' | 'price' | 'long-tail'
export type CandidateIntent = 'local-commercial' | 'commercial' | 'transactional'
export type Candidate = { keyword: string; language: Loc; keywordType: CandidateKind; intent: CandidateIntent; variant: string }

const COUNTRY = /\b(maroc|morocco|au maroc|in morocco)\b|المغرب|بالمغرب|في المغرب/gi

/** Terme de base d'un service dans une langue : mot-clé principal sans le pays (repli : titre). */
export function baseTerm(primaryKeyword: string | null | undefined, title: string | null | undefined): string {
  const raw = (primaryKeyword?.trim() || title?.trim() || '').replace(COUNTRY, ' ')
  return raw.replace(/\s+/g, ' ').trim().toLowerCase()
}

/** Graphies courantes d'une ville (seulement des variantes réelles d'écriture, aucune zone inventée). */
export const CITY_VARIANTS: Record<string, Partial<Record<Loc, string[]>>> = {
  casablanca: { fr: ['casa'] },
  marrakech: { en: ['marrakesh'] },
  fes: { fr: ['fes'], en: ['fez'] },
}

/**
 * Requêtes candidates pour une combinaison : principale, secondaire, commerciale (prix, comparaison), transactionnelle
 * (devis) et variantes d'écriture de la ville, par langue. Dédoublonnées, en minuscules.
 */
export function researchCandidates(base: Partial<Record<Loc, string>>, city: Partial<Record<Loc, string>>, citySlug: string): Candidate[] {
  const out: Candidate[] = []
  const add = (language: Loc, keyword: string, keywordType: CandidateKind, intent: CandidateIntent, variant: string) => {
    const k = keyword.replace(/\s+/g, ' ').trim().toLowerCase()
    if (k && !out.some((c) => c.language === language && c.keyword === k)) out.push({ keyword: k, language, keywordType, intent, variant })
  }
  const b = (l: Loc) => base[l]?.trim()
  const c = (l: Loc) => city[l]?.trim().toLowerCase()
  if (b('fr') && c('fr')) {
    const [s, v] = [b('fr')!, c('fr')!]
    add('fr', `${s} ${v}`, 'primary', 'local-commercial', 'principale')
    add('fr', `${s} à ${v}`, 'secondary', 'local-commercial', 'secondaire')
    add('fr', `${s} ${v} prix`, 'price', 'commercial', 'commerciale (prix)')
    add('fr', `devis ${s} ${v}`, 'long-tail', 'transactional', 'transactionnelle (devis)')
    for (const alt of CITY_VARIANTS[citySlug]?.fr ?? []) add('fr', `${s} ${alt}`, 'long-tail', 'local-commercial', `variante de ville (${alt})`)
  }
  if (b('en') && c('en')) {
    const [s, v] = [b('en')!, c('en')!]
    add('en', `${s} ${v}`, 'primary', 'local-commercial', 'principale')
    add('en', `${s} in ${v}`, 'secondary', 'local-commercial', 'secondaire')
    add('en', `${s} ${v} pricing`, 'price', 'commercial', 'commerciale (prix)')
    add('en', `best ${s} ${v}`, 'long-tail', 'commercial', 'commerciale (comparaison)')
    for (const alt of CITY_VARIANTS[citySlug]?.en ?? []) add('en', `${s} ${alt}`, 'long-tail', 'local-commercial', `variante de ville (${alt})`)
  }
  if (b('ar') && c('ar')) {
    const [s, v] = [b('ar')!, c('ar')!]
    add('ar', `${s} ${v}`, 'primary', 'local-commercial', 'principale')
    add('ar', `${s} في ${v}`, 'secondary', 'local-commercial', 'secondaire')
    add('ar', `أسعار ${s} في ${v}`, 'price', 'commercial', 'commerciale (prix)')
    add('ar', `أفضل ${s} في ${v}`, 'long-tail', 'commercial', 'commerciale (comparaison)')
  }
  return out
}

/** Priorité de recherche : services à fort potentiel de leads dans les grandes villes d'abord. */
export function researchPriority(strategic: boolean, citySlug: string, sectorFit: number): 'P1' | 'P2' | 'P3' {
  const major = ['casablanca', 'rabat', 'marrakech', 'tanger'].includes(citySlug)
  if (strategic && major) return 'P1'
  if (strategic || sectorFit >= 2) return 'P2'
  return 'P3'
}

/** Mot-clé principal par langue d'un service lu avec locale « all » : le groupe seo peut revenir sous la forme
 * { primaryKeyword: { fr, en, ar } } ou { fr: { primaryKeyword } } selon l'adaptateur. */
export function primaryKeywords(seo: unknown): Partial<Record<Loc, string>> {
  const s = seo as Record<string, unknown> | null | undefined
  if (!s) return {}
  const p = s.primaryKeyword
  if (p && typeof p === 'object') return p as Partial<Record<Loc, string>>
  const out: Partial<Record<Loc, string>> = {}
  for (const l of ['fr', 'en', 'ar'] as Loc[]) {
    const v = (s[l] as { primaryKeyword?: string } | undefined)?.primaryKeyword
    if (v) out[l] = v
  }
  return out
}
