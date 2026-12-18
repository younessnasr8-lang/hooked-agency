/**
 * Publication de projets du portfolio sur décision écrite de la direction (même règles que Hooked OS).
 *
 *   npx tsx scripts/portfolio-publish.ts <decision.json> [--apply]
 *
 * decision.json (PRIVÉ, hors dépôt) :
 *   { "decision": "Instruction écrite de la direction du 18/12/2026", "approve": ["slug-fr", …],
 *     "excludeMedia": ["fragment de nom de fichier", …] }
 *
 * Pour chaque projet : 1) chaque média du projet (captures, galerie, couverture, preuves) est autorisé à l'unité, sauf
 * exclusions et médias sensibles sans consentement ; 2) le projet passe « travail confirmé » + « autorisé ».
 * Refus : projet sensible sans consentement, projet sans aucun visuel autorisable (page vide). Simulation par défaut.
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const [file] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const apply = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (!file) throw new Error('usage : portfolio-publish.ts <decision.json> [--apply]')
if (apply && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') throw new Error('Production : PHASE2_PRODUCTION=confirme requis.')
const d = JSON.parse(readFileSync(file, 'utf8')) as { decision: string; approve: string[]; excludeMedia?: string[] }
if (!d.decision?.trim()) throw new Error('decision : référence de la décision écrite obligatoire')
const excluded = (fn: string) => (d.excludeMedia ?? []).some((x) => fn.includes(x))
const ids = (v: unknown): number[] => (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x))).filter(Boolean)

const payload = await getPayload({ config })
let projets = 0, medias = 0
for (const slug of d.approve) {
  const r = await payload.find({ collection: 'portfolio-projects', where: { slug: { equals: slug } }, locale: 'fr', depth: 0, limit: 2, overrideAccess: true })
  const p = r.docs[0] as Record<string, any> | undefined
  if (r.docs.length !== 1 || !p) { console.log(`✘ ${slug} : ${r.docs.length} projet(s) trouvé(s)`); continue }
  if (p.sensitive && !p.consentConfirmed) { console.log(`✘ ${slug} : projet sensible sans consentement confirmé, non publié`); continue }
  const all = [...new Set([...ids(p.cover), ...ids(p.screenshots), ...ids(p.gallery), ...ids(p.evidence)])]
  const ok: number[] = [], skipped: string[] = []
  for (const id of all) {
    const m = (await payload.findByID({ collection: 'media', id, depth: 0, overrideAccess: true }).catch(() => null)) as Record<string, any> | null
    if (!m) continue
    if (excluded(m.filename)) { skipped.push(`${m.filename} (exclu)`); continue }
    if (m.sensitive && !m.consentConfirmed) { skipped.push(`${m.filename} (sensible)`); continue }
    if (m.rights === 'to-check') { skipped.push(`${m.filename} (droits à vérifier)`); continue }
    ok.push(id)
    if (apply && m.publication !== 'authorized') await payload.update({ collection: 'media', id, data: { publication: 'authorized' } as never, overrideAccess: true })
  }
  if (!ok.length) { console.log(`✘ ${slug} : aucun visuel autorisable, non publié (page vide)`); continue }
  const note = `${d.decision} : publication autorisée (${ok.length} média(s)${skipped.length ? `, ${skipped.length} exclu(s)` : ''}).`
  if (apply) {
    await payload.update({
      collection: 'portfolio-projects', id: p.id, locale: 'fr', overrideAccess: true,
      data: { ownershipConfirmed: true, publication: 'authorized', rightsNote: String(p.rightsNote ?? '').includes(note) ? p.rightsNote : [p.rightsNote, note].filter(Boolean).join('\n') } as never,
    })
  }
  projets++; medias += ok.length
  console.log(`${apply ? '✔' : '+'} ${slug} : ${ok.length} média(s) autorisé(s)${skipped.length ? ` · non publiés : ${skipped.join(', ')}` : ''}`)
}
console.log(`${apply ? 'publiés' : 'à publier'} : ${projets} projet(s), ${medias} média(s)${apply ? '' : ' (simulation : relancer avec --apply)'}`)
// Laisse aux purges de cache différées le temps de partir avant la fin du processus.
await new Promise((r) => setTimeout(r, 3000))
process.exit(0)
