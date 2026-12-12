/**
 * Recalcul complet de Keyword Intelligence après correction du statut « publié » (12/12/2026) :
 * classification, service, ville, secteur, intention, URL cible et statut de mapping des mots-clés importés,
 * puis opportunités SEO/GEO. Aucune page créée. Aucune suppression : les opportunités sans objet passent en « rejetée ».
 * Sauvegarde préalable des deux tables (backups/, hors Git).
 *   Simulation : npx tsx scripts/keywords/recompute.ts
 *   Application: npx tsx scripts/keywords/recompute.ts --apply
 */
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { classifyRow, loadMappingContext } from '../../src/lib/keywords/importer'
import { computeOpportunities, syncOpportunities } from '../../src/lib/keywords/opportunities'

const apply = process.argv.includes('--apply')
const payload = await getPayload({ config })
const ctx = await loadMappingContext(payload)
console.log(`Services reconnus publiés : ${ctx.svc.filter((s) => s.published).length}/${ctx.svc.length}`)
const res = await payload.find({
  collection: 'keywords',
  depth: 0,
  limit: 100000,
  pagination: false,
  overrideAccess: true,
  where: { and: [{ source: { not_in: ['manual', 'generator'] } }, { notes: { exists: false } }] },
})
type K = Record<string, unknown> & { id: number; keyword: string; language: 'fr' | 'en' | 'ar'; volume?: number }
const FIELDS = ['city', 'service', 'sector', 'cluster', 'intent', 'keywordType', 'relevance', 'relevanceReason', 'priority', 'targetUrl', 'mapping'] as const
const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : (v ?? null))
const changes: { id: number; data: Record<string, unknown> }[] = []
const before: Record<string, number> = {}
const after: Record<string, number> = {}
for (const d of res.docs as unknown as K[]) {
  const next = classifyRow(ctx, d.keyword, d.language, d.volume) as Record<string, unknown>
  before[String(d.mapping)] = (before[String(d.mapping)] ?? 0) + 1
  after[String(next.mapping)] = (after[String(next.mapping)] ?? 0) + 1
  const diff = FIELDS.filter((f) => String(idOf(d[f]) ?? '') !== String(next[f] ?? ''))
  if (diff.length) changes.push({ id: d.id, data: next })
}
console.log(`Mots-clés analysés : ${res.docs.length} ; à modifier : ${changes.length}`)
console.log('Mapping avant :', before)
console.log('Mapping après :', after)
const opps = await computeOpportunities(payload)
console.log(`Opportunités recalculées : ${opps.length}`)
fs.mkdirSync('reports/keywords', { recursive: true })
fs.writeFileSync('reports/keywords/recompute-simulation.json', JSON.stringify({ date: new Date().toISOString(), analysed: res.docs.length, changed: changes.length, before, after, opportunities: opps.length }, null, 1))
if (!apply) {
  console.log('Simulation : rien n\'a été modifié. Relancer avec --apply.')
  process.exit(0)
}
fs.mkdirSync('backups', { recursive: true, mode: 0o700 })
const db = new URL((process.env.DATABASE_URL || '').replace(/^postgres(ql)?:/, 'http:'))
const file = `backups/keywords-opportunities-${new Date().toISOString().replace(/[:.]/g, '-')}.dump`
execSync(`pg_dump -h ${db.searchParams.get('host') || db.hostname || '/tmp'} -U ${db.username || 'postgres'} -Fc -t keywords -t 'keywords_*' -t seo_opportunities -t 'seo_opportunities_*' -d ${db.pathname.slice(1)} -f ${file}`)
console.log(`Sauvegarde : ${file}`)
let n = 0
for (const c of changes) {
  await payload.db.updateOne({ collection: 'keywords', id: c.id, data: c.data as never, returning: false })
  if (++n % 2000 === 0) console.log(`  ${n}/${changes.length}`)
}
console.log(`Mots-clés mis à jour : ${n}`)
const sync = await syncOpportunities(payload, { stale: 'reject' })
console.log('Opportunités :', sync)
process.exit(0)
