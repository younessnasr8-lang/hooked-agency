/**
 * Contrôle technique d'indexation en lecture seule, sans base de données et sans aucune soumission :
 * inventaire du sitemap + contrôles (HTTP, canonical, hreflang, robots, noindex, H1, title, description, maillage,
 * llms-full) sur toutes les URL. Sert au Technical SEO Agent et à la recette avant déploiement.
 *
 *   INDEXATION_FETCH_BASE=http://127.0.0.1:3000 NEXT_PUBLIC_SITE_URL=https://hookeddigitalagency.com \
 *   SITE_INDEXABLE=true npx tsx scripts/indexation-check.ts [--json]
 */
import { parsePage, parseRobots, pathOf, robotsAllows, techIssues, type PageFacts } from '../src/lib/indexation/analyze'
import { fetchBase, siteUrl } from '../src/lib/indexation/config'
import { inventory } from '../src/lib/indexation/run'

const origin = new URL(siteUrl()).origin
const get = async (u: string) => {
  try {
    const r = await fetch(u, { redirect: 'manual', headers: { 'user-agent': 'HookedIndexationManager/1.0 (+contrôle interne)' }, signal: AbortSignal.timeout(30000) })
    return { status: r.status, xr: r.headers.get('x-robots-tag'), text: r.status === 200 ? await r.text() : '' }
  } catch {
    return { status: 0, xr: null, text: '' }
  }
}
const local = (u: string) => `${fetchBase()}${new URL(u).pathname}`

const inv = await inventory()
const robots = parseRobots((await get(`${fetchBase()}/robots.txt`)).text)
const llms = (await get(`${fetchBase()}/llms-full.txt`)).text
const pages = new Map<string, { status: number; xr: string | null; facts: PageFacts | null }>()
const urls = [...inv.keys()]
let i = 0
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (i < urls.length) {
      const u = urls[i++]
      const r = await get(local(u))
      pages.set(u, { status: r.status, xr: r.xr, facts: r.status === 200 ? parsePage(r.text, origin) : null })
    }
  }),
)
const incoming = new Map<string, number>()
for (const [from, p] of pages) for (const to of p.facts?.internalLinks ?? []) if (to !== `${origin}${pathOf(from)}`) incoming.set(to, (incoming.get(to) ?? 0) + 1)

const counts = new Map<string, number>()
const rows: { path: string; section: string; issues: string[] }[] = []
for (const [u, s] of inv) {
  const p = pages.get(u)!
  const path = pathOf(u)
  const issues = techIssues({
    url: u,
    status: p.status,
    xRobots: p.xr,
    facts: p.facts,
    sitemapAlternates: s.alternates,
    robotsAllowed: robotsAllows(robots, new URL(u).pathname) && robotsAllows(robots, path),
    expectIndexable: process.env.SITE_INDEXABLE === 'true',
    internalLinksIn: incoming.get(`${origin}${path}`) ?? 0,
    section: s.section,
    inLlms: ['services', 'cities'].includes(s.section) ? llms.includes(u) || llms.includes(`${origin}${path}`) : null,
  })
  for (const x of issues) counts.set(`${x.severity === 'blocking' ? '⛔' : '⚠'} ${x.code}`, (counts.get(`${x.severity === 'blocking' ? '⛔' : '⚠'} ${x.code}`) ?? 0) + 1)
  if (issues.length) rows.push({ path, section: s.section, issues: issues.map((x) => `${x.severity === 'blocking' ? '⛔' : '⚠'} ${x.label}`) })
}
const bySection = new Map<string, number>()
for (const s of inv.values()) bySection.set(s.section, (bySection.get(s.section) ?? 0) + 1)
if (process.argv.includes('--json')) console.log(JSON.stringify({ total: inv.size, bySection: Object.fromEntries(bySection), counts: Object.fromEntries(counts), rows }, null, 2))
else {
  console.log(`URL du sitemap : ${inv.size} (${[...bySection].map(([k, v]) => `${k} ${v}`).join(', ')})`)
  console.log(`URL sans anomalie : ${inv.size - rows.length}`)
  for (const [k, v] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`  ${k} : ${v}`)
  for (const r of rows.slice(0, 40)) console.log(`- ${r.path} [${r.section}] ${r.issues.join(' · ')}`)
}
process.exit(0)
