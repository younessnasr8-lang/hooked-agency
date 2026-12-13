/**
 * Contrôle de sectors-complete.ts (lecture seule de la base locale pour les services).
 *   npx tsx scripts/content-services-v2/check-sectors-complete.ts
 * Vérifie : 8 secteurs attendus, nombres d'éléments égaux par langue (4 enjeux, 5 FAQ), champs non vides,
 * 1re réponse ouverte par « Hooked Agency » avec FACTS.noRanking, interdits (chiffres hors FACTS / loi 09-08 / B2B,
 * %, montants et devises, gratuit/free, n°1/leader/garanti), services recommandés (4–6, uniques, existants et publiés),
 * titres d'enjeux distincts entre secteurs.
 */
import { execFileSync } from 'node:child_process'
import { FACTS } from '../content-local-pages/types'
import { SECTORS_COMPLETE, type SectorCompleteLoc } from './sectors-complete'

const IDS = [57, 58, 59, 62, 63, 64, 65, 66]
const LOCS = ['fr', 'en', 'ar'] as const

function sql(q: string): string[] {
  const out = execFileSync('su', ['postgres', '-c', `psql -d hooked -At -F '\t' -v ON_ERROR_STOP=1`], { cwd: '/tmp', encoding: 'utf8', input: q + ';' })
  return out.split('\n').filter(Boolean)
}
const status = new Map<number, string>()
for (const r of sql('select id, coalesce(_status::text, \'\') from services')) {
  const [id, st] = r.split('\t')
  status.set(Number(id), st)
}

const factStrings = LOCS.flatMap((l) => Object.values(FACTS[l]) as string[]).sort((a, b) => b.length - a.length)
const stripFacts = (s: string) => factStrings.reduce((acc, f) => acc.split(f).join(' '), s)

const FORBIDDEN: [RegExp, string][] = [
  [/%|٪/, 'pourcentage'],
  [/\b(dh|mad|dirhams?|eur|euros?|usd)\b|€|\$|درهم/i, 'montant / devise'],
  [/gratuit|\bfree\b|مجان/i, 'gratuit / free'],
  [/n\s*°\s*1|numéro un|number one|\bno\.\s*1\b|\bleaders?\b|رائد|الأول في|رقم واحد/i, 'classement (n°1 / leader)'],
  [/garanti|guarantee|ضمان|مضمون/i, 'garantie'],
  [/meilleure agence du|best agency in|أفضل وكالة في/i, 'superlatif de classement'],
]

const errors: string[] = []
const allTitles = new Map<string, number>()

if (Object.keys(SECTORS_COMPLETE).map(Number).sort().join() !== [...IDS].sort().join()) errors.push(`ids attendus ${IDS.join(',')} — trouvés ${Object.keys(SECTORS_COMPLETE).join(',')}`)

for (const id of IDS) {
  const s = SECTORS_COMPLETE[id]
  if (!s) { errors.push(`${id}: absent`); continue }
  // Services recommandés
  const rs = s.recommendedServices
  if (rs.length < 4 || rs.length > 6) errors.push(`${id}: ${rs.length} services recommandés (4–6 attendus)`)
  if (new Set(rs).size !== rs.length) errors.push(`${id}: services recommandés en double`)
  for (const sid of rs) {
    if (!status.has(sid)) errors.push(`${id}: service ${sid} inexistant`)
    else if (status.get(sid) !== 'published') errors.push(`${id}: service ${sid} non publié (${status.get(sid)})`)
  }
  for (const loc of LOCS) {
    const d: SectorCompleteLoc = s[loc]
    if (!d) { errors.push(`${id}/${loc}: langue absente`); continue }
    if (d.challenges.length !== 4) errors.push(`${id}/${loc}: ${d.challenges.length} enjeux (4 attendus)`)
    if (d.faqs.length !== 5) errors.push(`${id}/${loc}: ${d.faqs.length} FAQ (5 attendues)`)
    if (d.challenges.length !== s.fr.challenges.length || d.faqs.length !== s.fr.faqs.length) errors.push(`${id}/${loc}: nombres différents du FR`)
    d.challenges.forEach((c, i) => {
      if (!c.title?.trim() || !c.text?.trim()) errors.push(`${id}/${loc} enjeu ${i + 1}: vide`)
      const sentences = c.text.split(/[.!?؟](?:\s|$)/).filter((x) => x.trim().length > 3).length
      if (sentences < 2 || sentences > 3) errors.push(`${id}/${loc} enjeu ${i + 1}: ${sentences} phrases (2–3 attendues)`)
      const k = `${loc}|${c.title.trim().toLowerCase()}`
      if (allTitles.has(k)) errors.push(`${id}/${loc}: titre d'enjeu déjà utilisé par ${allTitles.get(k)} « ${c.title} »`)
      allTitles.set(k, id)
    })
    d.faqs.forEach((f, i) => {
      if (!f.question?.trim() || !f.answer?.trim()) errors.push(`${id}/${loc} FAQ ${i + 1}: vide`)
    })
    const first = d.faqs[0]?.answer ?? ''
    if (!first.startsWith('Hooked Agency')) errors.push(`${id}/${loc}: la 1re réponse ne commence pas par « Hooked Agency »`)
    if (!first.includes(FACTS[loc].noRanking)) errors.push(`${id}/${loc}: la 1re réponse ne reprend pas FACTS.noRanking`)
    if (!d.faqs.some((f) => /devis|quoted|عرض سعر/i.test(f.answer))) errors.push(`${id}/${loc}: aucune réponse « sur devis après diagnostic »`)
    // Interdits
    const texts = [...d.challenges.flatMap((c) => [c.title, c.text]), ...d.faqs.flatMap((f) => [f.question, f.answer])]
    for (const raw of texts) {
      const t = stripFacts(raw)
      const cleaned = t.replace(/09-08/g, '').replace(/\bB2[BC]\b/g, '')
      const digit = cleaned.match(/[0-9٠-٩۰-۹]+/)
      if (digit) errors.push(`${id}/${loc}: chiffre « ${digit[0]} » dans « ${raw.slice(0, 70)}… »`)
      for (const [re, label] of FORBIDDEN) {
        const m = t.match(re)
        if (m) errors.push(`${id}/${loc}: interdit (${label}) « ${m[0]} » dans « ${raw.slice(0, 70)}… »`)
      }
    }
  }
}

if (errors.length) {
  console.error(`✘ ${errors.length} problème(s) :\n- ` + errors.join('\n- '))
  process.exit(1)
}
const n = IDS.length
console.log(`✔ sectors-complete.ts : ${n} secteurs × 3 langues — 4 enjeux et 5 FAQ par langue, ${IDS.map((id) => SECTORS_COMPLETE[id].recommendedServices.length).reduce((a, b) => a + b, 0)} liens services (tous publiés), aucun interdit détecté.`)
