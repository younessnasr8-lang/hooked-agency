/**
 * Contrôle qualité SEO de toutes les pages du sitemap (+ brouillons en aperçu si QA_COOKIE est fourni).
 * Vérifie : statut, H1 unique, title / meta (longueurs, doublons), canonical, hreflang (réciprocité, x-default),
 * données structurées (JSON valide, @type), liens internes, présence au sitemap, similarité de contenu
 * entre pages (risque de duplication / cannibalisation).
 *
 * BASE_URL=http://localhost:3000 [QA_COOKIE="payload-token=…"] [DRAFTS="/fr/a,/en/b"] node scripts/qa-seo.mjs
 * Écrit reports/qa-seo.json et reports/qa-seo.md
 */
import fs from 'node:fs'
import { parse } from 'node-html-parser'

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const COOKIE = process.env.QA_COOKIE || ''
const DRAFTS = (process.env.DRAFTS || '').split(',').filter(Boolean)
const enc = (p) => p.split('/').map((s) => encodeURIComponent(decodeURIComponent(s))).join('/')
const rel = (u) => decodeURI(new URL(u, BASE).pathname).replace(/\/$/, '') || '/'

async function sitemapPaths() {
  const idx = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const out = []
  for (const m of maps) {
    const xml = await (await fetch(m.replace(/^https?:\/\/[^/]+/, BASE))).text()
    for (const u of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.push(rel(u[1]))
  }
  return [...new Set(out)]
}

function textOf(root) {
  const main = root.querySelector('main') ?? root
  main.querySelectorAll('script,style,nav,footer,header').forEach((n) => n.remove())
  return main.text.replace(/\s+/g, ' ').trim()
}
function shingles(t, n = 5) {
  const w = t.toLowerCase().split(' ').filter(Boolean)
  const s = new Set()
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' '))
  return s
}
const jaccard = (a, b) => {
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  return inter / (a.size + b.size - inter || 1)
}

async function audit(path, draft) {
  const res = await fetch(BASE + enc(path), { headers: draft && COOKIE ? { cookie: COOKIE, origin: process.env.QA_ORIGIN || BASE } : {}, redirect: 'manual' })
  const r = { path, draft, status: res.status, issues: [], warnings: [] }
  if (res.status !== 200) {
    r.issues.push(`statut ${res.status}`)
    return r
  }
  const html = await res.text()
  const root = parse(html)
  const h1 = root.querySelectorAll('h1')
  if (h1.length !== 1) r.issues.push(`${h1.length} H1`)
  r.h1 = h1[0]?.text.trim()
  r.title = root.querySelector('title')?.text.trim() ?? ''
  r.description = root.querySelector('meta[name=description]')?.getAttribute('content') ?? ''
  if (!r.title) r.issues.push('title absent')
  else if (r.title.length > 65) r.warnings.push(`title long (${r.title.length})`)
  if (!r.description) r.issues.push('meta description absente')
  else if (r.description.length > 170 || r.description.length < 70) r.warnings.push(`meta ${r.description.length} car.`)
  const canonical = root.querySelector('link[rel=canonical]')?.getAttribute('href')
  r.canonical = canonical
  if (!canonical) r.issues.push('canonical absent')
  else if (rel(canonical) !== path) r.issues.push(`canonical ≠ URL (${rel(canonical)})`)
  r.robots = root.querySelector('meta[name=robots]')?.getAttribute('content') ?? ''
  r.hreflang = Object.fromEntries(root.querySelectorAll('link[rel=alternate][hreflang]').map((l) => [l.getAttribute('hreflang'), rel(l.getAttribute('href'))]))
  const langs = Object.keys(r.hreflang)
  if (!langs.length) r.issues.push('hreflang absent')
  else {
    if (!langs.includes('x-default')) r.issues.push('x-default absent')
    if (!Object.values(r.hreflang).includes(path)) r.issues.push('hreflang : la page ne se référence pas elle-même')
  }
  const lang = root.querySelector('html')?.getAttribute('lang')
  const dir = root.querySelector('html')?.getAttribute('dir')
  if (path.startsWith('/ar') && dir !== 'rtl') r.issues.push('dir≠rtl')
  r.lang = lang
  r.jsonld = []
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const j = JSON.parse(s.text)
      for (const x of Array.isArray(j) ? j : [j]) r.jsonld.push(x['@type'] ?? '?')
    } catch {
      r.issues.push('JSON-LD invalide')
    }
  }
  if (!r.jsonld.length) r.warnings.push('aucune donnée structurée')
  r.links = [...new Set(root.querySelectorAll('a[href^="/"]').map((a) => rel(a.getAttribute('href'))).filter((h) => !/^\/(admin|api|_next|preview)/.test(h)))]
  r.text = textOf(root)
  r.words = r.text.split(' ').length
  if (!draft && r.words < 300) r.warnings.push(`contenu court (${r.words} mots)`)
  return r
}

const pages = await sitemapPaths()
const results = []
for (const p of pages) results.push(await audit(p, false))
for (const p of DRAFTS) results.push(await audit(p, true))

// Liens internes : chaque cible doit répondre 200 (les brouillons pointent vers des pages publiées)
const status = new Map(results.map((r) => [r.path, r.status]))
const toCheck = new Set(results.flatMap((r) => r.links ?? []))
for (const l of toCheck)
  if (!status.has(l)) status.set(l, (await fetch(BASE + enc(l), { redirect: 'manual' })).status)
for (const r of results) {
  const broken = (r.links ?? []).filter((l) => ![200, 301, 308].includes(status.get(l)))
  if (broken.length) r.issues.push(`liens cassés : ${broken.join(', ')}`)
}

// hreflang réciproque (pages publiées : les alternatives doivent exister et renvoyer vers la page)
const byPath = new Map(results.map((r) => [r.path, r]))
for (const r of results.filter((x) => !x.draft && x.hreflang))
  for (const [hl, alt] of Object.entries(r.hreflang)) {
    if (hl === 'x-default' || alt === r.path) continue
    const other = byPath.get(alt)
    if (!other) r.issues.push(`hreflang ${hl} → ${alt} absent du sitemap`)
    else if (other.hreflang && !Object.values(other.hreflang).includes(r.path)) r.issues.push(`hreflang ${hl} non réciproque (${alt})`)
  }

// Doublons title / H1 / meta
for (const key of ['title', 'h1', 'description']) {
  const m = new Map()
  for (const r of results) if (r[key]) m.set(r[key], [...(m.get(r[key]) ?? []), r.path])
  for (const [v, ps] of m) if (ps.length > 1) for (const p of ps) byPath.get(p).issues.push(`${key} dupliqué avec ${ps.filter((x) => x !== p).join(', ')}`)
}

// Similarité de contenu (même langue) : > 0,5 = risque de duplication
const sims = []
const sh = new Map(results.filter((r) => r.text).map((r) => [r.path, shingles(r.text)]))
const list = results.filter((r) => r.text)
for (let i = 0; i < list.length; i++)
  for (let j = i + 1; j < list.length; j++) {
    const a = list[i]
    const b = list[j]
    if (a.path.split('/')[1] !== b.path.split('/')[1]) continue
    const s = jaccard(sh.get(a.path), sh.get(b.path))
    if (s > 0.35) sims.push({ a: a.path, b: b.path, similarity: Math.round(s * 100) / 100 })
  }
sims.sort((x, y) => y.similarity - x.similarity)
for (const s of sims.filter((x) => x.similarity > 0.5)) byPath.get(s.a).warnings.push(`contenu à ${Math.round(s.similarity * 100)} % similaire à ${s.b}`)

fs.mkdirSync('reports', { recursive: true })
const summary = {
  base: BASE,
  checkedAt: new Date().toISOString(),
  pages: results.length,
  drafts: DRAFTS.length,
  withIssues: results.filter((r) => r.issues.length).length,
  withWarnings: results.filter((r) => r.warnings.length).length,
  indexable: results.filter((r) => r.status === 200 && !(r.robots ?? '').includes('noindex')).length,
}
fs.writeFileSync('reports/qa-seo.json', JSON.stringify({ summary, similarities: sims, results: results.map(({ text, links, ...r }) => r) }, null, 1))
const md = [
  `# Contrôle qualité SEO — ${summary.checkedAt.slice(0, 16)}`,
  '',
  `${summary.pages} pages (${summary.drafts} brouillons en aperçu) · ${summary.withIssues} avec erreurs · ${summary.withWarnings} avec avertissements · ${summary.indexable} indexables`,
  '',
  '## Erreurs',
  ...results.filter((r) => r.issues.length).map((r) => `- ${r.path}${r.draft ? ' (brouillon)' : ''} : ${r.issues.join(' ; ')}`),
  '',
  '## Avertissements',
  ...results.filter((r) => r.warnings.length).map((r) => `- ${r.path}${r.draft ? ' (brouillon)' : ''} : ${r.warnings.join(' ; ')}`),
  '',
  '## Paires de pages les plus proches (même langue)',
  ...sims.slice(0, 25).map((s) => `- ${Math.round(s.similarity * 100)} % : ${s.a} ↔ ${s.b}`),
].join('\n')
fs.writeFileSync('reports/qa-seo.md', md)
console.log(JSON.stringify(summary))
console.log(md.split('\n').slice(0, 80).join('\n'))
