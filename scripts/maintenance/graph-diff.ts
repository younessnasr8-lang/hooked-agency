/**
 * Recalcul du graphe de maillage avec contrôle complet. MODE=apply recalcule (rebuildLinks), sinon simple instantané.
 * Écrit OUT/graph-diff.csv et OUT/graph-diff.json : chaque lien ajouté / retiré / modifié avec URL source et cible,
 * langue, règle, et contrôles (publication, indexabilité, langue, doublon, cohérence des relations, orphelines,
 * liens manuels et désactivés préservés). N'écrit que dans la collection internal-links.
 */
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { rebuildLinks } from '../../src/lib/linking'

const OUT = process.env.OUT ?? '/out'
const payload = await getPayload({ config })
type Row = { id: number; sourceKey: string; targetKey: string; language: 'fr' | 'en' | 'ar'; anchor: string; rule: string; status: string; score: number }
const load = async () =>
  (await payload.find({ collection: 'internal-links', depth: 0, limit: 100000, pagination: false, overrideAccess: true })).docs as unknown as Row[]
const k = (r: Row) => `${r.sourceKey}>${r.targetKey}>${r.language}`
const sig = (r: Row) => `${r.anchor}|${r.rule}|${r.status}|${r.score}`

const before = await load()
const fixedBefore = before.filter((r) => ['manual', 'disabled'].includes(r.status)).map((r) => `${k(r)}|${sig(r)}`).sort()
const result = process.env.MODE === 'apply' ? await rebuildLinks(payload) : null
const after = await load()
const fixedAfter = after.filter((r) => ['manual', 'disabled'].includes(r.status)).map((r) => `${k(r)}|${sig(r)}`).sort()

const B = new Map(before.map((r) => [k(r), r])), A = new Map(after.map((r) => [k(r), r]))
const added = after.filter((r) => !B.has(k(r))), removed = before.filter((r) => !A.has(k(r)))
const changed = after.filter((r) => B.has(k(r)) && sig(B.get(k(r))!) !== sig(r))

type Info = { url: string | null; published: boolean; indexable: boolean; city?: number; service?: number; reason: string[] }
const cache = new Map<string, Info>()
const id = (x: unknown) => (typeof x === 'object' && x ? (x as { id: number }).id : (x as number | undefined))
async function info(key: string, locale: 'fr' | 'en' | 'ar'): Promise<Info> {
  const ck = `${key}@${locale}`
  if (cache.has(ck)) return cache.get(ck)!
  const [collection, sid] = key.split(':')
  const d = (await payload.findByID({ collection: collection as never, id: Number(sid), locale, depth: 0, overrideAccess: true }).catch(() => null)) as Record<string, unknown> | null
  const reason: string[] = []
  if (!d) reason.push('introuvable')
  const slug = d?.slug as string | undefined
  if (d && !slug) reason.push('sans slug dans la langue')
  if (d && d._status !== 'published') reason.push('non publié')
  if (collection === 'sectors' && d && !d.pageEnabled) reason.push('page secteur désactivée')
  if (collection === 'local-services' && d && d.qualityChecked === false) reason.push('page locale non contrôlée')
  if ((d?.seo as { noindex?: boolean } | undefined)?.noindex) reason.push('noindex')
  const i: Info = { url: slug ? `/${locale}/${slug}` : null, published: d?._status === 'published', indexable: reason.length === 0, city: id(d?.city), service: id(d?.service), reason }
  cache.set(ck, i)
  return i
}

const lines: string[] = ['changement,langue,règle,statut,score,source,url_source,cible,url_cible,ancre,contrôle']
const problems: string[] = []
const esc = (s: unknown) => `"${String(s ?? '').replace(/"/g, '""')}"`
const counts: Record<string, number> = {}
for (const [kind, rows] of [['ajout', added], ['retrait', removed], ['modification', changed]] as const)
  for (const r of rows) {
    const s = await info(r.sourceKey, r.language), t = await info(r.targetKey, r.language)
    const issues: string[] = []
    if (kind !== 'retrait') {
      if (!['fr', 'en', 'ar'].includes(r.language)) issues.push('langue invalide')
      if (r.sourceKey === r.targetKey) issues.push('lien vers soi-même')
      if (!s.indexable) issues.push(`source : ${s.reason.join(', ')}`)
      if (!t.indexable) issues.push(`cible : ${t.reason.join(', ')}`)
      if (s.url && t.url && (s.url.split('/')[1] !== r.language || t.url.split('/')[1] !== r.language)) issues.push('langue incohérente')
      if (!r.anchor?.trim()) issues.push('ancre vide')
      const [sc] = r.sourceKey.split(':'), [tc, tid] = r.targetKey.split(':')
      if (r.rule === 'same-city' && s.city !== t.city) issues.push('same-city : villes différentes')
      if (r.rule === 'same-service' && s.service !== t.service) issues.push('same-service : services différents')
      if (r.rule === 'child' && tc === 'local-services' && sc === 'cities' && t.city !== Number(r.sourceKey.split(':')[1])) issues.push('child : ville incohérente')
      if (r.rule === 'child' && tc === 'local-services' && sc === 'services' && t.service !== Number(r.sourceKey.split(':')[1])) issues.push('child : service incohérent')
      void tid
    }
    if (issues.length) problems.push(`${kind} ${k(r)} ${r.rule} : ${issues.join(' ; ')}`)
    counts[`${kind}:${r.rule}`] = (counts[`${kind}:${r.rule}`] ?? 0) + 1
    lines.push([kind, r.language, r.rule, r.status, r.score, r.sourceKey, s.url, r.targetKey, t.url, esc(r.anchor), esc(issues.join(' ; ') || 'ok')].join(','))
  }

// Doublons et orphelines (liens actifs auto + manuels, par langue)
const dup = [...after.reduce((m, r) => m.set(k(r), (m.get(k(r)) ?? 0) + 1), new Map<string, number>())].filter(([, n]) => n > 1)
for (const [d] of dup) problems.push(`doublon ${d}`)
const inbound = (rows: Row[]) => rows.filter((r) => ['auto', 'manual'].includes(r.status)).reduce((m, r) => m.set(`${r.targetKey}@${r.language}`, (m.get(`${r.targetKey}@${r.language}`) ?? 0) + 1), new Map<string, number>())
const ib = inbound(before), ia = inbound(after)
const newOrphans = [...ib].filter(([n, c]) => c > 0 && !ia.get(n)).map(([n]) => n)
for (const o of newOrphans) {
  const [key, lang] = o.split('@'); const i = await info(key, lang as 'fr')
  if (i.indexable) problems.push(`nouvelle orpheline dans le graphe : ${o} ${i.url}`)
}
if (JSON.stringify(fixedBefore) !== JSON.stringify(fixedAfter)) problems.push('liens manuels ou désactivés modifiés')

fs.mkdirSync(OUT, { recursive: true })
fs.writeFileSync(`${OUT}/graph-diff.csv`, lines.join('\n') + '\n')
const summary = { mode: process.env.MODE ?? 'dry', result, before: before.length, after: after.length, added: added.length, removed: removed.length, changed: changed.length, counts, manualOrDisabledBefore: fixedBefore.length, manualOrDisabledPreserved: JSON.stringify(fixedBefore) === JSON.stringify(fixedAfter), duplicates: dup.length, newOrphansInGraph: newOrphans, problems }
fs.writeFileSync(`${OUT}/graph-diff.json`, JSON.stringify(summary, null, 1))
console.log(JSON.stringify({ ...summary, problems: problems.slice(0, 40), problemCount: problems.length }, null, 1))
console.log(problems.length ? `INVALIDE : ${problems.length} problème(s)` : 'VALIDE : aucun problème')
process.exit(0)
