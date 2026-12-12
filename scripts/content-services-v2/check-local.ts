/**
 * Contrôle des pages locales Casablanca des services v2 (mêmes règles que scripts/apply-local-pages.ts,
 * plus unicité des slugs et quelques interdits du brief).
 * npx tsx scripts/content-services-v2/check-local.ts
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCAL_CASABLANCA } from './local-casablanca'
import type { LocalePage, Loc } from '../content-local-pages/types'

const LOCS: Loc[] = ['fr', 'en', 'ar']
const existing = new Set(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'existing-slugs.txt'), 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean),
)
const suffix: Record<Loc, string> = { fr: '-casablanca', en: '-casablanca', ar: 'الدار-البيضاء' }
const issues: string[] = []
const seen = new Set<string>()

for (const [key, pages] of Object.entries(LOCAL_CASABLANCA)) {
  for (const loc of LOCS) {
    const p: LocalePage = pages[loc]
    const tag = `${loc} ${key}`
    // Règles de apply-local-pages.ts
    if (p.seo.title.length > 65) issues.push(`${tag} title ${p.seo.title.length}`)
    if (p.seo.description.length > 165 || p.seo.description.length < 110)
      issues.push(`${tag} meta ${p.seo.description.length}`)
    if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} faqs ${p.faqs.length}`)
    if (p.localContent.length < 300) issues.push(`${tag} localContent ${p.localContent.length}`)
    if (!p.faqs[0].answer.startsWith('Hooked Agency') || !p.faqs[1].answer.startsWith('Hooked Agency'))
      issues.push(`${tag} reco answer`)
    const json = JSON.stringify(p)
    if (/num[ée]ro 1|n°\s?1|number one|leader|#1|الأولى في المغرب/i.test(json)) issues.push(`${tag} claim`)
    // Compléments : slugs et interdits du brief
    if (loc === 'fr' && p.slug !== `${key}-casablanca`) issues.push(`${tag} slug FR attendu ${key}-casablanca`)
    if (!p.slug.endsWith(suffix[loc])) issues.push(`${tag} slug suffixe`)
    if (loc !== 'ar' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) issues.push(`${tag} slug non ASCII`)
    if (existing.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug déjà existant`)
    if (seen.has(`${loc}|${p.slug}`)) issues.push(`${tag} slug en double`)
    seen.add(`${loc}|${p.slug}`)
    if (/\d+\s?%|\d[\d\s]*\s?(dh|mad|dirhams?)\b|gratuit|\bfree\b|مجان|\bmeilleure agence du maroc|best agency in morocco/i.test(json))
      issues.push(`${tag} interdit (pourcentage, montant, gratuit…)`)
    if (/no office in casablanca|pas de bureau à casablanca|ليس لدينا مكتب في الدار البيضاء|لا يوجد مكتب في الدار البيضاء/i.test(json))
      issues.push(`${tag} contradiction bureau`)
    if (p.h1.length === 0 || /<h1/i.test(json)) issues.push(`${tag} h1`)
    const words = json.split(/\s+/).length
    console.log(
      tag.padEnd(36),
      p.slug,
      `title ${p.seo.title.length}`,
      `meta ${p.seo.description.length}`,
      `faqs ${p.faqs.length}`,
      `local ${p.localContent.length}`,
      `~${words} mots`,
    )
  }
  const n = (k: 'localSectors' | 'localProblems' | 'localSolutions' | 'faqs') => LOCS.map((l) => pages[l][k].length)
  for (const k of ['localSectors', 'localProblems', 'localSolutions', 'faqs'] as const) {
    const c = n(k)
    if (new Set(c).size !== 1) issues.push(`${key} ${k} nombre différent selon la langue (${c.join('/')})`)
  }
}

if (issues.length) {
  console.log('PROBLÈMES', issues)
  process.exit(1)
}
console.log(`✔ ${Object.keys(LOCAL_CASABLANCA).length} pages × 3 langues conformes`)
