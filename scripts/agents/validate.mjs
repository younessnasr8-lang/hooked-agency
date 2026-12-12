// Valide les résultats d'agents (contrat hooked-agent-run/1).
//   node scripts/agents/validate.mjs                 → résultats des 7 derniers jours
//   node scripts/agents/validate.mjs <fichier.json>  → un fichier
// Code de sortie 1 si une erreur bloquante est trouvée.
import fs from 'node:fs'
import path from 'node:path'
import { listRuns, loadRegistry, validateRun } from './lib.mjs'

const registry = loadRegistry()
const files = process.argv.slice(2)
const items = files.length
  ? files.map((f) => {
      try {
        return { file: path.resolve(f), run: JSON.parse(fs.readFileSync(f, 'utf8')) }
      } catch (err) {
        return { file: path.resolve(f), run: null, parseError: String(err) }
      }
    })
  : listRuns({ sinceDays: Number(process.env.SINCE_DAYS || 7) })

let bad = 0
for (const it of items) {
  const rel = path.relative(process.cwd(), it.file)
  if (!it.run) {
    bad++
    console.log(`✗ ${rel} : JSON illisible (${it.parseError})`)
    continue
  }
  const { errors, warn } = validateRun(it.run, registry)
  if (errors.length) bad++
  console.log(`${errors.length ? '✗' : '✓'} ${rel} — ${it.run.agent} : ${it.run.findings?.length ?? 0} constats, ${it.run.recommendations?.length ?? 0} recommandations, ${it.run.pendingApprovals?.length ?? 0} à valider`)
  for (const m of errors) console.log(`    erreur : ${m}`)
  for (const m of warn) console.log(`    attention : ${m}`)
}
if (!items.length) console.log('Aucun résultat d’agent sur la période.')
console.log(`\n${items.length - bad}/${items.length} résultats conformes`)
process.exit(bad ? 1 : 0)
