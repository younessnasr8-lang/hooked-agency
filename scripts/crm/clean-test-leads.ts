/**
 * Nettoyage CIBLÉ des leads de test (formulaires envoyés par les tests E2E), avant la mise en production.
 * Simulation par défaut : liste ce qui serait supprimé, ne supprime rien.
 * Suppression seulement avec --confirm ET --backup=<fichier .dump existant de moins de 24 h> (scripts/crm/backup-leads.sh).
 *
 * Critères (cumulatifs pour éviter tout faux positif) :
 *   - e-mail du domaine réservé example.com (RFC 2606) ou nom « Test E2E »,
 *   - ET aucun échange réel : pas de valeur de deal, statut « new ».
 * Les tâches CRM liées sont supprimées avec le lead (sinon elles pointeraient vers un lead inexistant).
 *
 * Usage : npx tsx scripts/crm/clean-test-leads.ts [--confirm --backup=/chemin/crm-AAAAMMJJ.dump]
 */
import 'dotenv/config'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'

const confirm = process.argv.includes('--confirm')
const backup = process.argv.find((a) => a.startsWith('--backup='))?.split('=')[1]
const payload = await getPayload({ config })
const res = await payload.find({
  collection: 'leads',
  where: { or: [{ email: { like: '@example.com' } }, { name: { equals: 'Test E2E' } }] },
  limit: 1000,
  depth: 0,
  overrideAccess: true,
  pagination: false,
})
const targets = res.docs.filter((l: any) => !l.dealValue && (l.status ?? 'new') === 'new' && /@example\.com$/i.test(l.email ?? '') )
const skipped = res.docs.filter((l) => !targets.includes(l))
console.log(`Base : ${process.env.DATABASE_URL?.replace(/\/\/[^@]*@/, '//***@')}`)
console.log(`Leads de test identifiés : ${targets.length}`)
for (const l of targets as any[]) console.log(`  #${l.id} ${l.createdAt} ${l.name} <${l.email}> ${l.attribution?.sourcePage ?? ''}`)
if (skipped.length) console.log(`Écartés par prudence (statut ou deal renseigné) : ${skipped.map((l) => '#' + l.id).join(', ')}`)
const tasks = targets.length
  ? await payload.find({ collection: 'lead-tasks', where: { lead: { in: targets.map((l) => l.id) } }, limit: 1000, depth: 0, overrideAccess: true, pagination: false })
  : { docs: [] }
console.log(`Tâches CRM liées : ${tasks.docs.length}`)
if (!confirm) {
  console.log('\nSimulation : rien n’a été supprimé. Étapes : 1) sh scripts/crm/backup-leads.sh  2) relancer avec --confirm --backup=<dump>')
  process.exit(0)
}
if (!backup || !fs.existsSync(backup) || Date.now() - fs.statSync(backup).mtimeMs > 24 * 3600 * 1000 || fs.statSync(backup).size < 1000) {
  console.error('✘ Sauvegarde absente, vide ou de plus de 24 h : suppression refusée.')
  process.exit(1)
}
for (const t of tasks.docs) await payload.delete({ collection: 'lead-tasks', id: t.id, overrideAccess: true })
for (const l of targets) await payload.delete({ collection: 'leads', id: l.id, overrideAccess: true })
console.log(`✔ Supprimés : ${targets.length} leads de test, ${tasks.docs.length} tâches. Sauvegarde : ${backup}`)
process.exit(0)
