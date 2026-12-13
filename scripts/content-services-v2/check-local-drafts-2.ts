/**
 * Contrôle des brouillons de pages locales « service v2 × ville », vague 2 (local-drafts-2.ts).
 * Mêmes règles que check-local.ts (elles-mêmes reprises de scripts/apply-local-pages.ts), plus :
 * slugs par ville, unicité face à existing-slugs.txt, local-casablanca.ts et local-drafts-1.ts (s’il existe),
 * combinaisons réservées à la vague 1, honnêteté sur le bureau (aucun bureau hors Casablanca), justification.
 * npx tsx scripts/content-services-v2/check-local-drafts-2.ts
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCAL_DRAFTS_2 } from './local-drafts-2'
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

const CITIES: Record<string, { fr: string; en: string; ar: string; name: Record<Loc, string> }> = {
  'agence-marketing-rabat': { fr: 'rabat', en: 'rabat', ar: 'الرباط', name: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' } },
  'agence-marketing-marrakech': { fr: 'marrakech', en: 'marrakech', ar: 'مراكش', name: { fr: 'Marrakech', en: 'Marrakech', ar: 'مراكش' } },
  'agence-marketing-tanger': { fr: 'tanger', en: 'tangier', ar: 'طنجة', name: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' } },
  'agence-marketing-agadir': { fr: 'agadir', en: 'agadir', ar: 'أكادير', name: { fr: 'Agadir', en: 'Agadir', ar: 'أكادير' } },
  'agence-marketing-dakhla': { fr: 'dakhla', en: 'dakhla', ar: 'الداخلة', name: { fr: 'Dakhla', en: 'Dakhla', ar: 'الداخلة' } },
}

/** Combinaisons rédigées en parallèle dans local-drafts-1.ts : interdites ici. */
const WAVE1 = new Set([
  'production-audiovisuelle|agence-marketing-marrakech',
  'production-audiovisuelle|agence-marketing-tanger',
  'agence-generation-leads|agence-marketing-rabat',
  'agence-generation-leads|agence-marketing-tanger',
  'agence-e-reputation|agence-marketing-marrakech',
  'developpement-web-sur-mesure|agence-marketing-rabat',
])

const issues: string[] = []
const seen = new Set<string>()

// Slugs déjà pris par d’autres brouillons de pages locales
const taken = new Set<string>()
for (const pages of Object.values(LOCAL_CASABLANCA)) for (const loc of LOCS) taken.add(`${loc}|${pages[loc].slug}`)
const drafts1 = join(DIR, 'local-drafts-1.ts')
if (existsSync(drafts1)) {
  try {
    const m = await import('./local-drafts-1')
    const list = (m as Record<string, unknown>).LOCAL_DRAFTS_1 as { fr: LocalePage; en: LocalePage; ar: LocalePage }[] | undefined
    for (const d of list ?? []) for (const loc of LOCS) taken.add(`${loc}|${d[loc].slug}`)
    console.log(`local-drafts-1.ts trouvé : ${list?.length ?? 0} pages prises en compte pour l’unicité des slugs`)
  } catch (e) {
    console.log('local-drafts-1.ts présent mais non chargeable (ignoré) :', (e as Error).message)
  }
}

const combos = new Set<string>()
for (const d of LOCAL_DRAFTS_2) {
  const city = CITIES[d.city]
  const combo = `${d.service}|${d.city}`
  const key = `${d.service} × ${city?.fr ?? d.city}`
  if (!city) {
    issues.push(`${key} ville inconnue`)
    continue
  }
  if (combos.has(combo)) issues.push(`${key} combinaison en double`)
  combos.add(combo)
  if (WAVE1.has(combo)) issues.push(`${key} combinaison réservée à local-drafts-1.ts`)
  if (!existsSync(join(DIR, `svc-${d.service}.ts`))) issues.push(`${key} service national inconnu (svc-${d.service}.ts absent)`)
  const sentences = d.justification.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0)
  if (sentences.length < 2 || sentences.length > 4) issues.push(`${key} justification ${sentences.length} phrases (2 à 4)`)

  for (const loc of LOCS) {
    const p: LocalePage = d[loc]
    const tag = `${loc} ${key}`
    const name = city.name[loc]
    // Règles de apply-local-pages.ts / check-local.ts
    if (p.seo.title.length > 65) issues.push(`${tag} title ${p.seo.title.length}`)
    if (p.seo.description.length > 165 || p.seo.description.length < 110)
      issues.push(`${tag} meta ${p.seo.description.length}`)
    if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} faqs ${p.faqs.length}`)
    if (p.localContent.length < 300) issues.push(`${tag} localContent ${p.localContent.length}`)
    if (!p.faqs[0].answer.startsWith('Hooked Agency') || !p.faqs[1].answer.startsWith('Hooked Agency'))
      issues.push(`${tag} reco answer`)
    const json = JSON.stringify(p)
    if (/num[ée]ro 1|n°\s?1|number one|leader|#1|الأولى في المغرب/i.test(json)) issues.push(`${tag} claim`)
    if (/\d+\s?%|\d[\d\s]*\s?(dh|mad|dirhams?)\b|gratuit|\bfree\b|مجان|\bmeilleure agence du maroc|best agency in morocco/i.test(json))
      issues.push(`${tag} interdit (pourcentage, montant, gratuit…)`)
    if (/nous garantissons|garantie de résultat|we guarantee|guaranteed results|نضمن لكم|نتائج مضمونة/i.test(json))
      issues.push(`${tag} promesse de résultat`)
    if (p.h1.length === 0 || /<h1/i.test(json)) issues.push(`${tag} h1`)
    if (!p.h1.includes(name)) issues.push(`${tag} h1 sans le nom de la ville`)
    // Slugs
    const expected = { fr: `${d.service}-${city.fr}`, en: null, ar: null }[loc]
    if (expected && p.slug !== expected) issues.push(`${tag} slug FR attendu ${expected}`)
    if (!p.slug.endsWith(`-${city[loc]}`)) issues.push(`${tag} slug suffixe (-${city[loc]})`)
    if (loc !== 'ar' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) issues.push(`${tag} slug non ASCII`)
    if (loc === 'ar' && /[a-z]/i.test(p.slug)) issues.push(`${tag} slug AR contient du latin`)
    if (loc === 'en' && /marrakesh/.test(p.slug)) issues.push(`${tag} orthographe EN attendue « marrakech »`)
    if (existing.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug déjà existant (existing-slugs.txt)`)
    if (taken.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug déjà pris par un autre brouillon`)
    if (seen.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug en double`)
    seen.add(`${loc}|${p.slug}`)
    // Honnêteté sur l’implantation : aucun bureau hors Casablanca
    const officeFaq = p.faqs.find((f) => /bureau|office|مكتب/i.test(f.question))
    if (!officeFaq) issues.push(`${tag} FAQ bureau absente`)
    else {
      if (!/^(Non\.|No\.|لا\.)/.test(officeFaq.answer)) issues.push(`${tag} FAQ bureau : la réponse doit commencer par « Non »`)
      if (!/Technopark|تكنوبارك/.test(officeFaq.answer)) issues.push(`${tag} FAQ bureau : Technopark non cité`)
    }
    const officeClaim = new RegExp(
      `(notre|nos) (bureau|bureaux|agence|équipe locale) (à|de|d’) ?${name}|bureau à ${name} (est|se trouve)|our ${name} office|our office in ${name}|local team in ${name}|مكتبنا في ${name}|فرعنا في ${name}`,
      'i',
    )
    if (officeClaim.test(json)) issues.push(`${tag} prétend à une implantation locale`)
    if (!/Technopark|تكنوبارك/.test(p.aboutHooked) || !/Casablanca|الدار البيضاء/.test(p.aboutHooked))
      issues.push(`${tag} aboutHooked sans Technopark de Casablanca`)
    if (!/déplac|à distance|travel|remote|عن بعد|يتنقل|التنقل/i.test(p.directAnswer + p.localContent))
      issues.push(`${tag} ne dit pas que l’équipe se déplace ou travaille à distance`)
    if (!p.localContent.includes(name)) issues.push(`${tag} localContent sans le nom de la ville`)

    const words = json.split(/\s+/).length
    console.log(
      tag.padEnd(48),
      p.slug,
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
console.log(`✔ ${LOCAL_DRAFTS_2.length} pages × 3 langues conformes`)
