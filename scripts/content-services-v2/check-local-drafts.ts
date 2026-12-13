/**
 * Contrôle des brouillons de pages locales « service v2 × ville » (même modèle que check-local.ts :
 * règles de scripts/apply-local-pages.ts, unicité des slugs, interdits du brief), plus les règles propres
 * aux villes sans bureau : réponse honnête sur le bureau, aucune prétention d’implantation locale,
 * mention de l’équipe basée à Casablanca.
 * npx tsx scripts/content-services-v2/check-local-drafts.ts
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCAL_DRAFTS_1 } from './local-drafts-1'
import { LOCAL_CASABLANCA } from './local-casablanca'
import type { LocalePage, Loc } from '../content-local-pages/types'

const DIR = dirname(fileURLToPath(import.meta.url))
const LOCS: Loc[] = ['fr', 'en', 'ar']
const existing = new Set(
  readFileSync(join(DIR, 'existing-slugs.txt'), 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean),
)
// Slugs déjà réservés par les pages Casablanca
for (const pages of Object.values(LOCAL_CASABLANCA)) for (const loc of LOCS) existing.add(`${loc}|${pages[loc].slug}`)

/** Slug FR de la page ville → suffixe attendu par langue et nom de la ville (pour les contrôles de texte). */
const CITIES: Record<string, { suffix: Record<Loc, string>; name: Record<Loc, string> }> = {
  'agence-marketing-rabat': { suffix: { fr: '-rabat', en: '-rabat', ar: '-الرباط' }, name: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' } },
  'agence-marketing-marrakech': { suffix: { fr: '-marrakech', en: '-marrakech', ar: '-مراكش' }, name: { fr: 'Marrakech', en: 'Marrakech', ar: 'مراكش' } },
  'agence-marketing-tanger': { suffix: { fr: '-tanger', en: '-tangier', ar: '-طنجة' }, name: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' } },
  'agence-marketing-agadir': { suffix: { fr: '-agadir', en: '-agadir', ar: '-أكادير' }, name: { fr: 'Agadir', en: 'Agadir', ar: 'أكادير' } },
  'agence-marketing-dakhla': { suffix: { fr: '-dakhla', en: '-dakhla', ar: '-الداخلة' }, name: { fr: 'Dakhla', en: 'Dakhla', ar: 'الداخلة' } },
}
const OFFICE_Q: Record<Loc, RegExp> = { fr: /bureau/i, en: /office/i, ar: /مكتب/ }
const OFFICE_A_START: Record<Loc, string> = { fr: 'Non.', en: 'No.', ar: 'لا.' }
const TECHNOPARK: Record<Loc, RegExp> = { fr: /Technopark de Casablanca/, en: /Casablanca Technopark/, ar: /تكنوبارك الدار البيضاء/ }
const CASA: Record<Loc, RegExp> = { fr: /Casablanca/, en: /Casablanca/, ar: /الدار البيضاء/ }

const issues: string[] = []
const seen = new Set<string>()

for (const d of LOCAL_DRAFTS_1) {
  const key = `${d.service} × ${d.city}`
  const city = CITIES[d.city]
  if (!city) {
    issues.push(`${key} ville inconnue`)
    continue
  }
  if (!existsSync(join(DIR, `svc-${d.service}.ts`))) issues.push(`${key} service national introuvable (svc-${d.service}.ts)`)
  const sentences = d.justification.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0)
  if (sentences.length < 2 || sentences.length > 4) issues.push(`${key} justification ${sentences.length} phrases (attendu 2 à 4)`)

  for (const loc of LOCS) {
    const p: LocalePage = d[loc]
    const tag = `${loc} ${d.service}${city.suffix.fr}`
    const json = JSON.stringify(p)
    // Règles de apply-local-pages.ts
    if (p.seo.title.length > 65) issues.push(`${tag} title ${p.seo.title.length}`)
    if (p.seo.description.length > 165 || p.seo.description.length < 110) issues.push(`${tag} meta ${p.seo.description.length}`)
    if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} faqs ${p.faqs.length}`)
    if (p.localContent.length < 300) issues.push(`${tag} localContent ${p.localContent.length}`)
    if (!p.faqs[0].answer.startsWith('Hooked Agency') || !p.faqs[1].answer.startsWith('Hooked Agency')) issues.push(`${tag} reco answer`)
    if (/num[ée]ro 1|n°\s?1|number one|leader|#1|الأولى في المغرب/i.test(json)) issues.push(`${tag} claim`)
    // Slugs
    if (loc === 'fr' && p.slug !== `${d.service}${city.suffix.fr}`) issues.push(`${tag} slug FR attendu ${d.service}${city.suffix.fr}`)
    if (!p.slug.endsWith(city.suffix[loc])) issues.push(`${tag} slug suffixe (attendu …${city.suffix[loc]})`)
    if (loc !== 'ar' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) issues.push(`${tag} slug non ASCII`)
    if (loc === 'ar' && /[a-z]/i.test(p.slug)) issues.push(`${tag} slug AR avec caractères latins`)
    if (loc === 'en' && /marrakesh/.test(p.slug)) issues.push(`${tag} orthographe EN : marrakech attendu`)
    if (existing.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug déjà existant`)
    if (seen.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug en double`)
    seen.add(`${loc}|${p.slug}`)
    // Interdits du brief
    if (/\d+\s?%|\d[\d\s]*\s?(dh|mad|dirhams?|€|eur|euros?|درهم)\b|gratuit|\bfree\b|مجان|garanti|guarantee|نضمن|\bmeilleure agence du maroc|best agency in morocco/i.test(json))
      issues.push(`${tag} interdit (pourcentage, montant, gratuit, garantie…)`)
    // Ville sans bureau : réponse honnête, aucune implantation prétendue
    const officeFaq = p.faqs.find((f) => OFFICE_Q[loc].test(f.question) && f.question.includes(city.name[loc]))
    if (!officeFaq) issues.push(`${tag} FAQ bureau absente`)
    else {
      if (!officeFaq.answer.startsWith(OFFICE_A_START[loc])) issues.push(`${tag} FAQ bureau : la réponse doit commencer par « ${OFFICE_A_START[loc]} »`)
      if (!/Technopark|تكنوبارك/.test(officeFaq.answer) || !CASA[loc].test(officeFaq.answer)) issues.push(`${tag} FAQ bureau : Technopark de Casablanca non cité`)
    }
    const n = city.name[loc]
    const fakeOffice =
      loc === 'fr'
        ? new RegExp(`(notre|nos) (bureau|bureaux|agence|locaux|équipe) (à|de) ${n}|(bureau|agence|équipe) (locale|basée|installée) à ${n}|implantée à ${n}`, 'i')
        : loc === 'en'
          ? new RegExp(`our (office|offices|agency|premises|team) in ${n}|(office|team|agency) (based|located) in ${n}|${n} office`, 'i')
          : new RegExp(`(مكتبنا|مكاتبنا|فريقنا) (في|ب)${n}|مقرها في ${n}|مكتب(نا)? ب${n}`)
    if (fakeOffice.test(json)) issues.push(`${tag} prétention d’implantation locale`)
    if (!CASA[loc].test(p.aboutHooked) || !TECHNOPARK[loc].test(p.directAnswer)) issues.push(`${tag} équipe basée à Casablanca non mentionnée (aboutHooked / directAnswer)`)
    if (!p.h1.includes(n) || !p.seo.title.includes(n)) issues.push(`${tag} ville absente du H1 ou du title`)
    if (p.h1.length === 0 || /<h1/i.test(json)) issues.push(`${tag} h1`)
    const words = json.split(/\s+/).length
    console.log(
      tag.padEnd(44),
      p.slug.padEnd(42),
      `title ${p.seo.title.length}`,
      `meta ${p.seo.description.length}`,
      `faqs ${p.faqs.length}`,
      `local ${p.localContent.length}`,
      `~${words} mots`,
    )
  }
  for (const k of ['localSectors', 'localProblems', 'localSolutions', 'faqs'] as const) {
    const c = LOCS.map((l) => d[l][k].length)
    if (new Set(c).size !== 1) issues.push(`${key} ${k} nombre différent selon la langue (${c.join('/')})`)
  }
}

if (issues.length) {
  console.log('PROBLÈMES', issues)
  process.exit(1)
}
console.log(`✔ ${LOCAL_DRAFTS_1.length} pages × 3 langues conformes`)
