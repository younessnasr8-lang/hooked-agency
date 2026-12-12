// Rapport stratégique du lundi — consolidation déterministe :
//  1) mesures lues dans l'instantané (reports/agents/data, produit par scripts/agents/snapshot.ts) ;
//  2) constats et recommandations des agents des 7 derniers jours (résultats valides uniquement).
// Quand une source n'est pas connectée, le rapport le dit : aucune valeur n'est inventée ni estimée.
//   node scripts/agents/monday-report.mjs [--date=AAAA-MM-JJ]
import fs from 'node:fs'
import path from 'node:path'
import { listRuns, loadRegistry, readData, validateRun } from './lib.mjs'

const arg = process.argv.find((a) => a.startsWith('--date='))
const date = arg ? arg.slice(7) : new Date().toISOString().slice(0, 10)
const registry = loadRegistry()
const nameOf = Object.fromEntries(registry.agents.map((a) => [a.id, a.name]))
const out = []
const P = (s = '') => out.push(s)
const kv = (o) => Object.entries(o ?? {}).map(([k, v]) => `${k || 'non renseigné'} ${v}`).join(', ') || 'aucun'
const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('fr-FR') : String(n))
const NA = (what, how) => `_Donnée non disponible : ${what}. ${how}_`

// ---------- Données ----------
const manifest = readData('manifest.json')
const perf = readData('search-performance.json', [])
const aiObs = readData('ai-observations.json', [])
const prompts = readData('ai-prompts.json', [])
const compObs = readData('competitor-observations.json', [])
const competitors = readData('competitors.json', [])
const opps = readData('opportunities.json', [])
const catalog = readData('catalog.json', { services: [], cities: [] })
const crm = readData('crm-aggregate.json')
const sec = readData('security-aggregate.json')
const integ = readData('integrations.json', { status: [] })

const runs = []
const rejected = []
for (const it of listRuns({ sinceDays: 7, now: Date.parse(`${date}T23:59:59Z`) })) {
  if (!it.run) { rejected.push({ file: it.file, why: 'JSON illisible' }); continue }
  const { errors } = validateRun(it.run, registry)
  if (errors.length) rejected.push({ file: it.file, why: errors[0] })
  else runs.push(it.run)
}
// Dernier résultat par agent
const latest = new Map()
for (const r of runs.sort((a, b) => a.runAt.localeCompare(b.runAt))) latest.set(r.agent, r)
const all = [...latest.values()]
const recs = all.flatMap((r) => r.recommendations.map((x) => ({ ...x, agent: r.agent, findings: r.findings.filter((f) => x.findingIds.includes(f.id)) })))
const byCat = (cats) => recs.filter((r) => cats.includes(r.category))
const label = (o, l = 'fr') => (o && typeof o === 'object' ? (o[l] ?? Object.values(o)[0]) : o)
const svc = Object.fromEntries(catalog.services.map((s) => [s.id, label(s.title)]))
const city = Object.fromEntries(catalog.cities.map((c) => [c.id, label(c.name)]))
const comp = Object.fromEntries(competitors.map((c) => [c.id, c.name]))
const recLine = (r) => `- **[${r.priority}] ${r.action}** — ${r.target}${r.requiresApproval ? ' · ⚠️ validation requise' : ''} _(${nameOf[r.agent] ?? r.agent})_`

// ---------- Rapport ----------
P(`# Rapport stratégique du lundi — semaine du ${date}`)
P()
P(`Instantané des données : ${manifest ? `${manifest.generatedAt} (base « ${manifest.label} »)` : 'absent — lancer `npm run agents:snapshot`'}. Agents ayant produit un résultat valide sur 7 jours : ${all.length}/${registry.agents.length - 1}.`)
if (manifest && manifest.label !== 'production') P(`\n> ⚠️ Base « ${manifest.label} » : ce rapport sert de test. Les leads et mesures ne sont pas des résultats réels.`)
P()

P('## 1. Positions Google')
const gsc = perf.filter((r) => r.source === 'gsc' || r.source === 'search-console')
if (!gsc.length) P(NA('aucune donnée Search Console importée', 'Connecter Search Console après la mise en ligne (Hooked OS → Intelligence) ou importer un export CSV.'))
else {
  const byQ = new Map()
  for (const r of gsc) {
    const k = r.query ?? '(sans requête)'
    const a = byQ.get(k) ?? { clicks: 0, impressions: 0, posW: 0 }
    a.clicks += r.clicks ?? 0
    a.impressions += r.impressions ?? 0
    a.posW += (r.position ?? 0) * (r.impressions ?? 0)
    byQ.set(k, a)
  }
  const top = [...byQ.entries()].sort((a, b) => b[1].impressions - a[1].impressions).slice(0, 15)
  P('| Requête | Impressions | Clics | Position moyenne (GSC) |\n|---|---:|---:|---:|')
  for (const [q, a] of top) P(`| ${q} | ${fmt(a.impressions)} | ${fmt(a.clicks)} | ${a.impressions ? (a.posW / a.impressions).toFixed(1) : '—'} |`)
}
P()

P('## 2. Visibilité dans les moteurs IA')
if (!aiObs.length) P(NA(`aucun relevé enregistré (${fmt(prompts.length)} prompts prêts)`, 'Faire les relevés manuels de la semaine (skill `geo-manual-check`) ou autoriser les API payantes (GEO_API_ENABLED).'))
else {
  const byEngine = {}
  for (const o of aiObs) {
    const e = (byEngine[o.engine] ??= { n: 0, mentioned: 0, cited: 0 })
    e.n++
    if (o.hookedMentioned === true || o.hookedMentioned === 'yes') e.mentioned++
    if (o.hookedCited === true || o.hookedCited === 'yes') e.cited++
  }
  P('| Moteur | Relevés | Hooked mentionnée | Site cité |\n|---|---:|---:|---:|')
  for (const [k, v] of Object.entries(byEngine)) P(`| ${k} | ${v.n} | ${v.mentioned} | ${v.cited} |`)
}
P()

P('## 3. Concurrents qui nous dépassent')
const ahead = compObs.filter((o) => o.competitor && o.position != null && (o.hookedPosition == null || o.position < o.hookedPosition))
if (!ahead.length) P(NA('aucun relevé où un concurrent devance Hooked', 'Ajouter des relevés SERP/IA datés (competitor-observations).'))
else {
  const t = {}
  for (const o of ahead) (t[comp[o.competitor] ?? o.competitor] ??= []).push(o)
  P('| Concurrent | Relevés où il devance Hooked (ou Hooked absente) | Exemples (requête · canal · date) |\n|---|---:|---|')
  for (const [n, os] of Object.entries(t).sort((a, b) => b[1].length - a[1].length).slice(0, 10))
    P(`| ${n} | ${os.length} | ${os.slice(0, 2).map((o) => `${o.query} · ${o.channel} · ${String(o.observedAt).slice(0, 10)}`).join(' ; ')} |`)
}
for (const r of byCat(['competition'])) P(recLine(r))
P()

P('## 4. Opportunités par service et ville')
const open = opps.filter((o) => !['rejected', 'done'].includes(o.status)).sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 12)
if (!open.length) P(NA('aucune opportunité ouverte', 'Lancer le recalcul Keyword Intelligence.'))
else {
  P('| Score | Service | Ville | Langue | Mot-clé principal | Demande (fourchette Keyword Planner) | Page |\n|---:|---|---|---|---|---|---|')
  for (const o of open) P(`| ${o.score ?? '—'} | ${svc[o.service] ?? '—'} | ${city[o.city] ?? '—'} | ${o.language ?? '—'} | ${o.primaryKeywordText ?? '—'} | ${o.primaryVolumeRange ?? 'non mesurée'} | ${o.pageExists ? 'existe' : 'à créer (validation)'} |`)
}
for (const r of byCat(['keywords', 'local'])) P(recLine(r))
P()

P('## 5. Contenus à créer ou optimiser')
const content = byCat(['content', 'seo', 'translation', 'linking'])
P(content.length ? content.map(recLine).join('\n') : NA('aucune recommandation de contenu cette semaine', 'Lancer Content & Topical Authority et SEO Domination.'))
P()

P('## 6. Backlinks à obtenir')
const bl = byCat(['backlink', 'brand'])
P(bl.length ? bl.map(recLine).join('\n') : NA('aucune recommandation', 'Lancer Authority & Backlink (sources gratuites : Bing Webmaster, Search Console Liens, annuaires vérifiés).'))
P()

P('## 7. Problèmes techniques et de sécurité')
const tech = all.flatMap((r) => r.findings.filter((f) => ['critical', 'high'].includes(f.severity) && ['technical-seo', 'security-dev'].includes(r.agent)).map((f) => `- **${f.severity}** ${f.title} _(${nameOf[r.agent]})_`))
if (tech.length) P(tech.join('\n'))
if (sec) P(`- Journal de sécurité (30 j) : ${fmt(sec.total)} évènements — ${Object.entries(sec.bySeverity ?? {}).map(([k, v]) => `${k} ${v}`).join(', ') || 'aucun'}.`)
const unconfigured = (integ.status ?? []).filter((s) => s.status === 'not-configured' && s.pricing === 'free' && ['search', 'analytics', 'performance'].includes(s.category)).map((s) => s.name)
if (unconfigured.length) P(`- Sources gratuites non connectées : ${unconfigured.join(', ')}.`)
for (const r of byCat(['technical', 'security'])) P(recLine(r))
P()

P('## 8. Leads et conversions')
if (!crm) P(NA('agrégats CRM absents', 'Lancer `npm run agents:snapshot`.'))
else {
  if (crm.warning) P(`> ⚠️ ${crm.warning}`)
  P(`- Leads : ${crm.total} · gagnés : ${crm.won} · valeur gagnée : ${fmt(crm.wonDealValueMad)} MAD · avec gclid : ${crm.withGclid}`)
  P(`- Par statut : ${kv(crm.byStatus)}`)
  P(`- Par source UTM : ${kv(crm.byUtmSource)}`)
  P(`- Par service : ${kv(crm.byService)}`)
  P(`- Par ville : ${kv(crm.byCity)}`)
}
for (const r of byCat(['cro', 'tracking', 'analytics'])) P(recLine(r))
P()

P('## 9. Les dix actions prioritaires de la semaine')
const sevRank = { critical: 0, high: 1, medium: 2, low: 3, info: 4 }
const seen = new Set()
const top10 = recs
  .map((r) => ({ ...r, sev: Math.min(...r.findings.map((f) => sevRank[f.severity] ?? 4)) }))
  .sort((a, b) => a.priority.localeCompare(b.priority) || a.sev - b.sev || ({ S: 0, M: 1, L: 2 }[a.effort] - { S: 0, M: 1, L: 2 }[b.effort]))
  .filter((r) => {
    const k = `${r.action}|${r.target}`.toLowerCase()
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
  .slice(0, 10)
if (!top10.length) P(NA('aucune recommandation d’agent valide sur 7 jours', 'Lancer le Hooked AI Director (`/monday-report`).'))
top10.forEach((r, i) => P(`${i + 1}. **${r.action}** — ${r.target} · ${r.priority} · effort ${r.effort}${r.requiresApproval ? ' · ⚠️ validation requise' : ''}\n   _Pourquoi :_ ${r.rationale ?? r.findings.map((f) => f.title).join(' ; ')} _(${nameOf[r.agent]})_`))
P()

P('## 10. Actions en attente de votre validation')
const pend = all.flatMap((r) => r.pendingApprovals.map((p) => ({ ...p, agent: r.agent })))
P(pend.length ? pend.map((p) => `- [ ] ${p.action} — ${p.why}${p.risk ? ` (risque : ${p.risk})` : ''} _(${nameOf[p.agent]})_`).join('\n') : '_Aucune._')
P()

P('## 11. Lacunes de données')
const gaps = all.flatMap((r) => r.dataGaps.map((g) => ({ ...g, agent: r.agent })))
const gk = new Set()
const gl = gaps.filter((g) => !gk.has(g.need) && gk.add(g.need))
P(gl.length ? gl.map((g) => `- ${g.need} — bloqué par : ${g.blockedBy}${g.howToUnblock ? ` → ${g.howToUnblock}` : ''}`).join('\n') : '_Aucune signalée._')
if (rejected.length) {
  P()
  P(`_Résultats écartés car non conformes : ${rejected.map((r) => `${path.basename(path.dirname(r.file))}/${path.basename(r.file)} (${r.why})`).join(' ; ')}_`)
}

const dir = path.resolve('reports/agents/monday')
fs.mkdirSync(dir, { recursive: true })
const file = path.join(dir, `${date}.md`)
fs.writeFileSync(file, out.join('\n') + '\n')
console.log(`Rapport : ${path.relative(process.cwd(), file)} — ${all.length} agents, ${recs.length} recommandations, ${pend.length} validations en attente, ${rejected.length} résultats écartés`)
