/**
 * Publie le bandeau « Ils nous font confiance » : coche « vérifié » sur les fiches clients dont les droits
 * de publication sont « accordé » (décision de la direction). Le nom s'affiche tant qu'aucun logo n'est joint.
 * Aucune autre fiche ni aucun autre champ n'est modifié. Passe par Payload (invalidation du cache du site).
 *   Simulation : npx tsx scripts/proof/publish-client-names.ts
 *   Application: npx tsx scripts/proof/publish-client-names.ts --apply
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../../src/payload.config'

const apply = process.argv.includes('--apply')
const payload = await getPayload({ config })
const res = await payload.find({
  collection: 'clients',
  where: { and: [{ permission: { equals: 'granted' } }, { verified: { not_equals: true } }] },
  limit: 100,
  depth: 0,
  sort: 'order',
  overrideAccess: true,
})
console.log(`Fiches à publier (droits accordés, non vérifiées) : ${res.docs.length}`)
for (const c of res.docs) console.log(`  #${c.id} ${c.name}${c.logo ? ' (logo)' : ' (nom seul)'}`)
if (!apply) {
  console.log("Simulation : rien n'a été modifié.")
  process.exit(0)
}
let n = 0
for (const c of res.docs) {
  await payload.update({ collection: 'clients', id: c.id, data: { verified: true }, overrideAccess: true })
  n++
}
console.log(`Fiches publiées : ${n}`)
process.exit(0)
