/**
 * Resynchronise les opportunités SEO/GEO avec les pages réellement publiées (ex. une « nouvelle page locale »
 * proposée avant la publication de la page). Les mots-clés ne sont pas modifiés. Aucune page créée.
 * Aucune suppression : une proposition sans objet passe en « rejetée » ; les propositions validées ou traitées
 * gardent leur statut (seules leurs données calculées sont rafraîchies).
 *   Simulation : npx tsx scripts/keywords/sync-opportunities.ts
 *   Application: npx tsx scripts/keywords/sync-opportunities.ts --apply   (sauvegarder la table avant)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { computeOpportunities, syncOpportunities } from '../../src/lib/keywords/opportunities'

const apply = process.argv.includes('--apply')
const payload = await getPayload({ config })
const opps = await computeOpportunities(payload)
const existing = (
  await payload.find({ collection: 'seo-opportunities', limit: 10000, pagination: false, depth: 0, overrideAccess: true, select: { key: true, kind: true, status: true, recommendedUrl: true } as never })
).docs as unknown as { id: number; key: string; kind: string; status: string; recommendedUrl?: string }[]
const next = new Map(opps.map((o) => [o.key, o]))
const changes = { kindChanged: [] as string[], becomesRejected: [] as string[], created: 0 }
for (const e of existing) {
  const o = next.get(e.key)
  if (!o) {
    if (e.status === 'proposed') changes.becomesRejected.push(`#${e.id} ${e.kind} ${e.recommendedUrl ?? ''}`)
  } else if (e.status === 'proposed' && o.kind !== e.kind) changes.kindChanged.push(`#${e.id} ${e.kind} → ${o.kind} ${o.recommendedUrl ?? ''}`)
}
changes.created = opps.filter((o) => !existing.some((e) => e.key === o.key)).length
console.log(`Opportunités calculées : ${opps.length} ; existantes : ${existing.length}`)
console.log(`Propositions dont le type change : ${changes.kindChanged.length}`)
for (const c of changes.kindChanged) console.log(`  ${c}`)
console.log(`Propositions sans objet (→ rejetées) : ${changes.becomesRejected.length}`)
for (const c of changes.becomesRejected.slice(0, 30)) console.log(`  ${c}`)
console.log(`Nouvelles propositions : ${changes.created}`)
if (!apply) {
  console.log("Simulation : rien n'a été modifié.")
  process.exit(0)
}
console.log('Résultat :', JSON.stringify(await syncOpportunities(payload, { stale: 'reject' })))
process.exit(0)
