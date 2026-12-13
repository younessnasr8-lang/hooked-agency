/**
 * Passage de l'Indexation Manager en ligne de commande (recette, diagnostic). Le mode reste déterminé par
 * l'environnement : sans INDEXATION_ENABLED=true + SITE_INDEXABLE=true + domaine de production, c'est une
 * simulation (aucune soumission, aucune requête Google).
 *
 *   npx tsx scripts/indexation-run.ts [daily|quick|manual]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { indexationMode, modeReason } from '../src/lib/indexation/config'
import { runIndexation } from '../src/lib/indexation/run'
import { indexationDashboard } from '../src/lib/indexation/dashboard'

const kind = (process.argv[2] ?? 'manual') as 'daily' | 'quick' | 'manual'
const payload = await getPayload({ config })
console.log(`Mode : ${indexationMode()} — ${modeReason()}`)
console.log(JSON.stringify(await runIndexation(payload, kind), null, 2))
const d = await indexationDashboard(payload)
console.log(JSON.stringify({ totals: d.totals, byLocale: d.byLocale, lastIndexNow: d.lastIndexNow, issueCounts: d.issueCounts, manualQueue: d.manualQueue.length, submissions: d.submissions.slice(0, 5).map((s) => `${s.engine} ${s.simulated ? '(simulation) ' : ''}${s.message}`) }, null, 2))
process.exit(0)
