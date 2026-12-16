/**
 * Audit exhaustif des 693 combinaisons service × ville (77 × 8 + 77 nationales), voir src/lib/coverageAudit.ts.
 *
 *   node scripts/crawl-audit.mjs > crawl.json                         (crawl du HTML rendu, lecture seule)
 *   npx tsx scripts/audit-coverage.ts --crawl < crawl.json            → résumé, avec ce crawl, sans écriture
 *   npx tsx scripts/audit-coverage.ts --crawl --save < crawl.json     → enregistre le crawl dans le journal des
 *        intégrations (« site-crawl ») pour le Coverage Manager de Hooked OS (une seule écriture)
 *   npx tsx scripts/audit-coverage.ts [--crawl] --csv | --md          → export CSV ou matrice Markdown 77 × 8
 * Sans --crawl : dernier crawl enregistré. En production, --save exige PHASE2_PRODUCTION=confirme.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { compactCrawl, coverageAudit, targetTerms, splitCrawl, coverageAuditCsv, DECISIONS, KW_COVERAGE, type CrawlSnapshot, type DecisionKey, type KwCoverageKey } from '../src/lib/coverageAudit'

const arg = (k: string) => process.argv.includes(k)
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (arg('--save') && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const payload = await getPayload({ config })
let snap: CrawlSnapshot | undefined
if (arg('--crawl')) {
  let raw = ''
  for await (const chunk of process.stdin) raw += chunk
  // le crawl appartient à l'environnement du script (NEXT_PUBLIC_SITE_URL) : un autre environnement ne s'en servira pas
  // ciblage vérifié dans le HTML rendu : services et villes trouvés dans le title/H1 ou le texte de chaque page
  snap = { ...compactCrawl(JSON.parse(raw), await targetTerms(payload)), site }
}
if (snap && arg('--save')) {
  // parties enregistrées de la dernière à la première : la partie 1 (la plus récente) n'existe qu'une fois toutes les autres écrites
  const parts = splitCrawl(snap, `${Date.now()}-${process.pid}`)
  for (const message of [...parts].reverse())
    await payload.create({ collection: 'integration-runs', overrideAccess: true, data: { integration: 'site-crawl', status: 'ok', imported: Object.keys(JSON.parse(message).pages).length, costUsd: 0, message } as never })
  console.error(`✔ crawl enregistré : ${Object.keys(snap.pages).length} pages en ${parts.length} partie(s) (${snap.date})`)
}
const a = await coverageAudit(payload, snap)

if (arg('--csv')) {
  await new Promise<void>((r) => process.stdout.write(coverageAuditCsv(a) + '\n', () => r()))
  process.exit(0)
}
const MARK: Record<DecisionKey, string> = { optimized: '✅', improve: '🟠', create: '🆕', consolidate: '🔗', defer: '⏸', irrelevant: '—' }
if (arg('--md')) {
  const lines = [
    `Matrice 77 services × 8 villes + national — ${new Date().toISOString().slice(0, 10)} — crawl : ${a.crawl ? `${a.crawl.pages} pages, ${a.crawl.date.slice(0, 16)}` : 'aucun'}`,
    '',
    `Légende : ${(Object.keys(MARK) as DecisionKey[]).map((k) => `${MARK[k]} ${DECISIONS[k]}`).join(' · ')}`,
    '',
    `| Service | National | ${a.cities.map((c) => c.name).join(' | ')} |`,
    `|---|---|${a.cities.map(() => '---').join('|')}|`,
  ]
  const bySvc = new Map<string, typeof a.rows>()
  for (const r of a.rows) bySvc.set(r.service, [...(bySvc.get(r.service) ?? []), r])
  for (const [, rs] of bySvc) {
    const n = rs.find((r) => r.national)!
    lines.push(`| ${n.serviceTitle} | ${MARK[n.decision]} | ${a.cities.map((c) => { const r = rs.find((x) => x.city === c.slug)!; return `${MARK[r.decision]}${r.national ? '' : ` ${r.score}`}` }).join(' | ')} |`)
  }
  await new Promise<void>((r) => process.stdout.write(lines.join('\n') + '\n', () => r()))
  process.exit(0)
}
console.log(`combinaisons : ${a.totals.combinations} (${a.totals.local} locales + ${a.totals.national} nationales) · crawl : ${a.crawl ? `${a.crawl.pages} pages, ${a.crawl.date}` : 'aucun'}`)
for (const k of Object.keys(DECISIONS) as DecisionKey[]) console.log(`  ${MARK[k]} ${DECISIONS[k]} : ${a.totals[k]} (dont nationales ${a.rows.filter((r) => r.national && r.decision === k).length})`)
console.log(`     dont « à mesurer » (données locales manquantes, décision suspendue, pas une absence de demande) : ${a.totals.toMeasure}`)
console.log(`couverture des mots-clés : ${(Object.keys(KW_COVERAGE) as KwCoverageKey[]).map((k) => `${KW_COVERAGE[k]} ${a.totals[`kw_${k}`]}`).join(" · ")}`)
console.log(`  services stratégiques (${a.rows.filter((r) => r.national && r.strategic).length}) : ${(Object.keys(KW_COVERAGE) as KwCoverageKey[]).map((k) => `${KW_COVERAGE[k]} ${a.rows.filter((r) => !r.national && r.strategic && r.kwCoverage === k).length}`).join(" · ")}`)
console.log(`  hors méga-menu (${a.rows.filter((r) => r.national && !r.inMenu).length} services) : ${(Object.keys(KW_COVERAGE) as KwCoverageKey[]).map((k) => `${KW_COVERAGE[k]} ${a.rows.filter((r) => !r.national && !r.inMenu && r.kwCoverage === k).length}`).join(" · ")}`)
console.log(`  sources : Search Console ${a.gscRows ? `${a.gscRows} lignes` : 'aucune donnée'} · règles : ${a.rules.source} (seuil ${a.rules.threshold})`)
const issues = new Map<string, number>()
for (const r of a.rows.filter((x) => x.decision === 'improve'))
  for (const i of [...r.indexing, ...r.quality, ...(r.inbound !== null && r.inbound < 3 ? ['moins de 3 liens entrants contextuels'] : []), ...(r.cta === 'aucun CTA détecté' ? ['aucun CTA'] : [])])
    issues.set(i.replace(/^(FR|EN|AR) /, '').replace(/\d+(\.\d+)?/g, 'n'), (issues.get(i.replace(/^(FR|EN|AR) /, '').replace(/\d+(\.\d+)?/g, 'n')) ?? 0) + 1)
console.log('défauts des pages publiées (occurrences) :')
for (const [k, v] of [...issues].sort((x, y) => y[1] - x[1]).slice(0, 20)) console.log(`  ${v} × ${k}`)
console.log('pages publiées à améliorer :')
for (const r of a.rows.filter((x) => x.decision === 'improve')) console.log(`  ${r.national ? r.urls.fr : r.urls.fr} : ${r.justification.slice(0, 230)}`)
process.exit(0)
