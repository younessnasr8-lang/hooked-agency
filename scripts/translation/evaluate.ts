/**
 * Évaluation de la traduction automatique (LibreTranslate ou alternative IA) — à lancer sur le VPS après installation.
 * Méthode : on prend des textes FR qui ont déjà une traduction HUMAINE validée en EN et en AR (services publiés),
 * on les traduit automatiquement et on compare au texte humain avec le score chrF (0–100, n-grammes de caractères,
 * robuste pour l'arabe). Le score ne remplace pas une relecture : il sert à comparer les moteurs entre eux
 * et à décider si LibreTranslate suffit pour un premier jet.
 *
 * Usage : LIBRETRANSLATE_URL=http://127.0.0.1:5000 npx tsx scripts/translation/evaluate.ts [--n=30]
 *         (TRANSLATION_PROVIDER=deepl|anthropic pour comparer une alternative, après autorisation de dépense)
 * Sortie : reports/translation-eval.md (scores + 10 exemples côte à côte pour la relecture humaine)
 */
import 'dotenv/config'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { translateText } from '../../src/lib/seoAssistant'

const N = Number(process.argv.find((a) => a.startsWith('--n='))?.split('=')[1] ?? 30)
const FIELDS = ['cardDescription', 'intro', 'directAnswer'] as const

/** chrF (Popović 2015) : moyenne des F-scores de n-grammes de caractères n = 1..6, β = 2. */
export function chrF(hyp: string, ref: string, maxN = 6, beta = 2) {
  const norm = (s: string) => s.replace(/\s+/g, ' ').trim()
  const grams = (s: string, n: number) => {
    const m = new Map<string, number>()
    for (let i = 0; i + n <= s.length; i++) m.set(s.slice(i, i + n), (m.get(s.slice(i, i + n)) ?? 0) + 1)
    return m
  }
  const h = norm(hyp)
  const r = norm(ref)
  let sum = 0
  let k = 0
  for (let n = 1; n <= maxN; n++) {
    const gh = grams(h, n)
    const gr = grams(r, n)
    let match = 0
    for (const [g, c] of gh) match += Math.min(c, gr.get(g) ?? 0)
    const th = [...gh.values()].reduce((a, b) => a + b, 0)
    const tr = [...gr.values()].reduce((a, b) => a + b, 0)
    if (!th || !tr) continue
    const p = match / th
    const rc = match / tr
    sum += p + rc ? ((1 + beta ** 2) * p * rc) / (beta ** 2 * p + rc) : 0
    k++
  }
  return k ? Math.round((sum / k) * 1000) / 10 : 0
}

const payload = await getPayload({ config })
const svc = (await payload.find({ collection: 'services', where: { _status: { equals: 'published' } }, limit: 100, depth: 0, overrideAccess: true, pagination: false })).docs
type Row = { id: number; field: string; fr: string; ref: Record<'en' | 'ar', string>; hyp: Record<'en' | 'ar', string>; score: Record<'en' | 'ar', number>; ms: number }
const rows: Row[] = []
for (const s of svc) {
  const loc = async (l: 'fr' | 'en' | 'ar') => (await payload.findByID({ collection: 'services', id: s.id, locale: l, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as any
  const [fr, en, ar] = [await loc('fr'), await loc('en'), await loc('ar')]
  for (const f of FIELDS) {
    if (rows.length >= N) break
    if (!fr[f] || !en[f] || !ar[f]) continue
    const t0 = Date.now()
    const hyp = { en: await translateText(fr[f], 'fr', 'en'), ar: await translateText(fr[f], 'fr', 'ar') }
    rows.push({ id: s.id as number, field: f, fr: fr[f], ref: { en: en[f], ar: ar[f] }, hyp, score: { en: chrF(hyp.en, en[f]), ar: chrF(hyp.ar, ar[f]) }, ms: Date.now() - t0 })
  }
}
const avg = (l: 'en' | 'ar') => Math.round((rows.reduce((a, r) => a + r.score[l], 0) / (rows.length || 1)) * 10) / 10
const ms = Math.round(rows.reduce((a, r) => a + r.ms, 0) / (rows.length || 1))
const engine = process.env.TRANSLATION_PROVIDER || 'libretranslate'
const verdict = (v: number) => (v >= 55 ? 'premier jet exploitable (relecture légère)' : v >= 45 ? 'premier jet à relire attentivement' : 'insuffisant : alternative IA ou traduction humaine')
const md = [
  `# Évaluation de la traduction automatique — ${engine} — ${new Date().toISOString().slice(0, 10)}`,
  '',
  `${rows.length} textes FR de services publiés, comparés aux traductions humaines validées (score chrF, 0–100).`,
  '',
  '| Langue | chrF moyen | Lecture |',
  '| --- | --- | --- |',
  `| FR → EN | ${avg('en')} | ${verdict(avg('en'))} |`,
  `| FR → AR | ${avg('ar')} | ${verdict(avg('ar'))} |`,
  '',
  `Temps moyen par texte (EN + AR) : ${ms} ms. Repères indicatifs : ces seuils servent à comparer les moteurs ; la décision finale reste une relecture humaine des exemples ci-dessous.`,
  engine === 'libretranslate' ? '\nNote : LibreTranslate n’a pas de modèle direct FR → AR ; la traduction passe par l’anglais (FR → EN → AR), ce qui pénalise surtout l’arabe.' : '',
  '',
  '## Exemples côte à côte (10)',
  ...rows.slice(0, 10).flatMap((r) => [
    '',
    `### services/${r.id} · ${r.field} — EN ${r.score.en} · AR ${r.score.ar}`,
    `- **FR** : ${r.fr}`,
    `- **EN auto** : ${r.hyp.en}`,
    `- **EN humain** : ${r.ref.en}`,
    `- **AR auto** : ${r.hyp.ar}`,
    `- **AR humain** : ${r.ref.ar}`,
  ]),
].join('\n')
fs.writeFileSync('reports/translation-eval.md', md)
console.log(`✔ ${rows.length} textes · chrF EN ${avg('en')} · AR ${avg('ar')} · ${ms} ms/texte → reports/translation-eval.md`)
process.exit(0)
