/**
 * Crawl du HTML rendu : liens internes cassés, pages orphelines (aucun lien entrant hors menu/pied de page),
 * liens en <a href> réels uniquement, langue cohérente (pas de lien /fr depuis /en dans le contenu).
 *
 * BASE_URL=http://localhost:3000 node scripts/qa-links.mjs   → reports/qa-links.md (code de sortie 1 si lien cassé)
 */
import fs from 'node:fs'
import { parse } from 'node-html-parser'

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const rel = (u) => {
  try {
    return decodeURI(new URL(u, BASE).pathname).replace(/\/$/, '') || '/'
  } catch {
    return null
  }
}
const enc = (p) => p.split('/').map((s) => encodeURIComponent(s)).join('/')

async function sitemapPaths() {
  const idx = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const out = []
  for (const m of [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])) {
    const xml = await (await fetch(m.replace(/^https?:\/\/[^/]+/, BASE))).text()
    for (const u of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.push(rel(u[1]))
  }
  return [...new Set(out)]
}

const pages = await sitemapPaths()
const inbound = new Map(pages.map((p) => [p, new Set()]))
const status = new Map()
const broken = []
const crossLang = []
const SKIP = /^\/(api|admin|_next|preview|sitemaps?)/

async function check(p) {
  if (status.has(p)) return status.get(p)
  const r = await fetch(BASE + enc(p), { redirect: 'manual' })
  status.set(p, r.status)
  return r.status
}

for (const p of pages) {
  const html = await (await fetch(BASE + enc(p))).text()
  const root = parse(html)
  const main = root.querySelector('main')
  const all = root.querySelectorAll('a[href]').map((a) => a.getAttribute('href'))
  const content = new Set((main ? main.querySelectorAll('a[href]') : []).map((a) => rel(a.getAttribute('href'))))
  for (const h of all) {
    if (!h || h.startsWith('#') || /^(mailto|tel|https?:\/\/(?!localhost))/.test(h)) continue
    const t = rel(h)
    if (!t || SKIP.test(t)) continue
    const s = await check(t)
    if (s >= 400) broken.push(`${p} → ${t} (${s})`)
  }
  const lang = p.split('/')[1]
  for (const t of content) {
    if (!t) continue
    if (inbound.has(t) && t !== p) inbound.get(t).add(p)
    const tl = t.split('/')[1]
    if (['fr', 'en', 'ar'].includes(tl) && tl !== lang) crossLang.push(`${p} → ${t}`)
  }
}
const orphans = [...inbound].filter(([p, s]) => s.size === 0 && !/^\/(fr|en|ar)$/.test(p)).map(([p]) => p)
const md = [
  `# QA liens internes — ${new Date().toISOString().slice(0, 16)}`,
  `${pages.length} pages du sitemap · ${status.size} URL internes vérifiées · ${broken.length} liens cassés · ${orphans.length} pages sans lien entrant dans le contenu · ${crossLang.length} liens vers une autre langue dans le contenu`,
  '## Liens cassés',
  ...broken.map((x) => `- ${x}`),
  '## Pages sans lien entrant (hors menu et pied de page)',
  ...orphans.map((x) => `- ${x}`),
  '## Liens de contenu vers une autre langue',
  ...crossLang.slice(0, 50).map((x) => `- ${x}`),
  '## Liens entrants par page (min)',
  ...[...inbound]
    .sort((a, b) => a[1].size - b[1].size)
    .slice(0, 25)
    .map(([p, s]) => `- ${s.size} : ${p}`),
].join('\n')
fs.mkdirSync('reports', { recursive: true })
fs.writeFileSync('reports/qa-links.md', md + '\n')
console.log(md.split('\n').slice(0, 2).join('\n'))
process.exit(broken.length ? 1 : 0)
