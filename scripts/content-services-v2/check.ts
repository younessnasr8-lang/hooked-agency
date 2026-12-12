/**
 * Contrôle qualité des services v2 (sans base de données).
 *   npx tsx scripts/content-services-v2/check.ts [fichier…]
 */
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { Loc, ServiceV2 } from './types'

const DIR = dirname(fileURLToPath(import.meta.url))
const EXISTING = new Set(readFileSync(join(DIR, 'existing-slugs.txt'), 'utf8').split('\n').filter(Boolean))
const CLAIM = /num[ée]ro\s?1|n°\s?1|#1\b|number one|\bleader\b|garanti|guarantee|gratuit|\bfree\b|مجان|مضمون|الأول في|meilleure agence du maroc|best agency in morocco/i
const PRICE = /\b\d[\d\s.,]*\s?(mad|dh|dhs|dirhams?|€|eur|usd|\$)|درهم/i
const NUMBERS = /\b\d{2,}\s?%|\+\s?\d+\s?%|\bx\s?\d\b|\d+\s?(clients|projets|projects|leads)\b/i
const words = (s: string) => s.trim().split(/\s+/).length
const LOCS: Loc[] = ['fr', 'en', 'ar']

export function checkService(s: ServiceV2, seen = new Map<string, string>()): string[] {
  const out: string[] = []
  const n = (loc: Loc, k: 'problems' | 'subServices' | 'deliverables' | 'methodology' | 'faqs') => s[loc][k].length
  for (const loc of LOCS) {
    const d = s[loc]
    const t = `${s.key} ${loc}`
    if (!d) { out.push(`${t} manquant`); continue }
    if (loc !== 'ar' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) out.push(`${t} slug invalide « ${d.slug} »`)
    if (loc === 'ar' && !/^[؀-ۿa-z0-9]+(-[؀-ۿa-z0-9]+)*$/.test(d.slug)) out.push(`${t} slug AR invalide`)
    const sk = `${loc}:${d.slug}`
    if (EXISTING.has(`${loc}|${d.slug}`)) out.push(`${t} slug déjà utilisé par une page existante`)
    if (seen.has(sk)) out.push(`${t} slug en double avec ${seen.get(sk)}`); else seen.set(sk, s.key)
    if (d.seo.title.length > 65) out.push(`${t} title ${d.seo.title.length} > 65`)
    if (d.seo.description.length < 110 || d.seo.description.length > 165) out.push(`${t} meta ${d.seo.description.length} (110–165)`)
    if (!d.seo.primaryKeyword || d.seo.secondaryKeywords.length < 3) out.push(`${t} mots-clés SEO incomplets`)
    if (d.h1.length > 80) out.push(`${t} H1 trop long`)
    if (words(d.intro) < 25) out.push(`${t} intro trop courte`)
    if (words(d.directAnswer) < 35) out.push(`${t} réponse directe trop courte`)
    if (n(loc, 'problems') < 4) out.push(`${t} problems < 4`)
    if (n(loc, 'subServices') < 5) out.push(`${t} subServices < 5`)
    if (n(loc, 'deliverables') < 6) out.push(`${t} deliverables < 6`)
    if (n(loc, 'methodology') < 4) out.push(`${t} methodology < 4`)
    if (n(loc, 'faqs') < 6) out.push(`${t} faqs < 6`)
    d.faqs.slice(0, 2).forEach((f, i) => {
      const w = words(f.answer)
      if (!f.answer.startsWith('Hooked Agency') || w < 80 || w > 180) out.push(`${t} FAQ ${i + 1} : doit commencer par « Hooked Agency », ${w} mots (80–180)`)
    })
    const txt = JSON.stringify(d)
    if (CLAIM.test(txt)) out.push(`${t} allégation interdite : ${txt.match(CLAIM)?.[0]}`)
    if (PRICE.test(txt)) out.push(`${t} tarif interdit : ${txt.match(PRICE)?.[0]}`)
    if (NUMBERS.test(txt)) out.push(`${t} chiffre de résultat interdit : ${txt.match(NUMBERS)?.[0]}`)
    if (/bureau (à|a) (rabat|marrakech|tanger|agadir|dakhla)|office in (rabat|marrakech|tangier|agadir|dakhla)/i.test(txt)) out.push(`${t} fausse implantation`)
  }
  for (const k of ['problems', 'subServices', 'deliverables', 'methodology', 'faqs'] as const)
    if (new Set(LOCS.map((l) => s[l]?.[k]?.length)).size > 1) out.push(`${s.key} ${k} : nombre différent selon la langue`)
  if (s.key !== s.fr.slug) out.push(`${s.key} : key doit être égale au slug FR`)
  if (s.keywordsToMeasure.length < 5) out.push(`${s.key} keywordsToMeasure < 5`)
  return out
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(DIR).filter((f) => /^svc-.*\.ts$/.test(f)).map((f) => join(DIR, f))
  const seen = new Map<string, string>()
  let bad = 0
  for (const f of files) {
    const mod = await import(pathToFileURL(f.startsWith('/') ? f : join(process.cwd(), f)).href)
    for (const s of Object.values(mod).filter((x): x is ServiceV2 => typeof x === 'object' && x !== null && 'key' in x)) {
      const issues = checkService(s, seen)
      const w = LOCS.map((l) => `${l} ~${words(JSON.stringify(s[l]))} mots`).join(', ')
      if (issues.length) { bad++; console.log(`✘ ${s.key} (${w})\n  - ${issues.join('\n  - ')}`) }
      else console.log(`✔ ${s.key} (${w})`)
    }
  }
  process.exit(bad ? 1 : 0)
}
