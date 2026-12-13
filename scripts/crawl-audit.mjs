/**
 * Crawl réel du HTML rendu (staging ou local) : statut, title, H1, canonical, hreflang, liens internes.
 * Distingue les liens contextuels (dans <main>, hors navigation) des liens de gabarit (header, footer, nav).
 *   BASE_URL=http://localhost:3000 [AUTH=user:pass] node scripts/crawl-audit.mjs > reports/crawl.json
 * Le résumé est écrit sur stderr.
 */
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const AUTH = process.env.AUTH ? { Authorization: 'Basic ' + Buffer.from(process.env.AUTH).toString('base64') } : {}
const SKIP = /^\/(admin|api|_next|media)|\.(png|svg|jpg|jpeg|webp|avif|ico|xml|txt|pdf|csv)$/i
const norm = (p) => {
  try {
    return decodeURI(p.split('#')[0].split('?')[0]).replace(/\/$/, '') || '/'
  } catch {
    return p
  }
}
const get = (url, redirect = 'manual') => fetch(url, { redirect, headers: AUTH })

async function sitemapPaths() {
  const idx = await (await get(`${BASE}/sitemap.xml`, 'follow')).text()
  const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const out = []
  for (const m of maps) {
    const xml = await (await get(m.replace(/^https?:\/\/[^/]+/, BASE), 'follow')).text()
    for (const u of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.push(norm(new URL(u[1]).pathname))
  }
  return out
}

const strip = (html, tag) => html.replace(new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`, 'gi'), '')
const linksIn = (html) =>
  [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: m[1], anchor: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() }))

const pages = new Map()
const inSitemap = new Set(await sitemapPaths())
const queue = ['/fr', '/en', '/ar', ...inSitemap]
const toInternal = (h) => {
  if (h.startsWith('mailto:') || h.startsWith('tel:') || h.startsWith('#') || h.startsWith('javascript:')) return null
  if (/^https?:/.test(h)) {
    const u = new URL(h)
    if (!/hookeddigitalagency\.com|localhost|127\.0\.0\.1/.test(u.host)) return null
    return norm(u.pathname)
  }
  return h.startsWith('/') ? norm(h) : null
}

while (queue.length) {
  const path = queue.shift()
  if (pages.has(path) || SKIP.test(path)) continue
  let res
  try {
    res = await get(BASE + encodeURI(path))
  } catch (e) {
    pages.set(path, { status: 0, error: String(e) })
    continue
  }
  const page = { status: res.status, location: res.headers.get('location') || undefined }
  pages.set(path, page)
  if (res.status !== 200) continue
  const html = await res.text()
  const main = (html.match(/<main\b[\s\S]*?<\/main>/i) || [''])[0]
  const mainNoNav = strip(strip(main, 'nav'), 'header')
  page.lang = (html.match(/<html[^>]*lang="([^"]+)"/) || [])[1]
  page.dir = (html.match(/<html[^>]*dir="([^"]+)"/) || [])[1]
  page.title = (html.match(/<title>([^<]*)<\/title>/) || [])[1]
  page.h1 = [...html.matchAll(/<h1\b/gi)].length
  page.canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1]
  page.robots = (html.match(/<meta name="robots" content="([^"]+)"/) || [])[1]
  page.hreflang = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], norm(new URL(m[2]).pathname)])
  page.contextual = []
  page.template = 0
  const ctxSet = new Set(linksIn(mainNoNav).map((l) => l.href))
  // liens dans le texte : à l'intérieur d'un paragraphe (<p>) du contenu principal
  page.inText = []
  for (const para of mainNoNav.match(/<p\b[\s\S]*?<\/p>/gi) ?? [])
    for (const l of linksIn(para)) {
      const t = toInternal(l.href)
      if (t && !SKIP.test(t)) page.inText.push({ to: t, anchor: l.anchor.slice(0, 80) })
    }
  for (const l of linksIn(html)) {
    const t = toInternal(l.href)
    if (!t || SKIP.test(t)) continue
    if (ctxSet.has(l.href)) page.contextual.push({ to: t, anchor: l.anchor.slice(0, 80) })
    else page.template++
    if (!pages.has(t)) queue.push(t)
  }
  for (const [, h] of page.hreflang) if (!pages.has(h)) queue.push(h)
}

// Liens entrants contextuels (pages sources uniques), profondeur, orphelines, hreflang réciproques
const inbound = new Map()
for (const [p, d] of pages)
  for (const l of d.contextual ?? []) if (l.to !== p) (inbound.get(l.to) ?? inbound.set(l.to, new Set()).get(l.to)).add(p)
const ok = [...pages].filter(([, d]) => d.status === 200)
const broken = []
for (const [p, d] of ok) for (const l of d.contextual) if (pages.get(l.to)?.status && pages.get(l.to).status !== 200) broken.push({ from: p, to: l.to, status: pages.get(l.to).status })
const hreflangIssues = []
for (const [p, d] of ok)
  for (const [lang, h] of d.hreflang) {
    if (lang === 'x-default' || h === p) continue
    const t = pages.get(h)
    if (!t || t.status !== 200) hreflangIssues.push({ page: p, lang, target: h, issue: `statut ${t?.status}` })
    else if (!t.hreflang.some(([, x]) => x === p)) hreflangIssues.push({ page: p, lang, target: h, issue: 'non réciproque' })
  }
const byLang = (l) => ok.filter(([p]) => p.startsWith(`/${l}`))
const summary = {
  base: BASE,
  date: new Date().toISOString(),
  crawled: pages.size,
  ok: ok.length,
  nonOk: [...pages].filter(([, d]) => d.status !== 200).map(([p, d]) => ({ path: p, status: d.status, location: d.location })),
  perLang: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, { pages: byLang(l).length, contextualLinks: byLang(l).reduce((n, [, d]) => n + d.contextual.length, 0), inTextLinks: byLang(l).reduce((n, [, d]) => n + d.inText.length, 0) }])),
  contextualLinks: ok.reduce((n, [, d]) => n + d.contextual.length, 0),
  inTextLinks: ok.reduce((n, [, d]) => n + d.inText.length, 0),
  pagesWithInTextLinks: ok.filter(([, d]) => d.inText.length > 0).length,
  inTextAnchorsTop: Object.entries(ok.flatMap(([, d]) => d.inText.map((l) => l.anchor.toLowerCase())).reduce((a, x) => ((a[x] = (a[x] ?? 0) + 1), a), {})).sort((a, b) => b[1] - a[1]).slice(0, 15),
  templateLinks: ok.reduce((n, [, d]) => n + d.template, 0),
  orphansContextual: ok.filter(([p, d]) => !/^\/(fr|en|ar)$/.test(p) && !d.robots?.includes('noindex') && !(inbound.get(p)?.size)).map(([p]) => p),
  weakInbound: ok.filter(([p]) => (inbound.get(p)?.size ?? 0) > 0 && (inbound.get(p)?.size ?? 0) < 3).map(([p]) => [p, inbound.get(p).size]),
  notInSitemap: ok.filter(([p, d]) => !inSitemap.has(p) && !d.robots?.includes('noindex')).map(([p]) => p),
  multipleOrNoH1: ok.filter(([, d]) => d.h1 !== 1).map(([p, d]) => [p, d.h1]),
  canonicalMismatch: ok.filter(([p, d]) => d.canonical && norm(new URL(d.canonical).pathname) !== p).map(([p, d]) => [p, d.canonical]),
  missingTitle: ok.filter(([, d]) => !d.title).map(([p]) => p),
  duplicateTitles: Object.entries(ok.reduce((a, [p, d]) => ((a[d.title] ??= []).push(p), a), {})).filter(([, v]) => v.length > 1),
  arWithoutRtl: byLang('ar').filter(([, d]) => d.dir !== 'rtl').map(([p]) => p),
  brokenContextual: broken,
  hreflangIssues,
}
console.error(JSON.stringify({ ...summary, orphansContextual: summary.orphansContextual.length, weakInbound: summary.weakInbound.length, notInSitemap: summary.notInSitemap.length, duplicateTitles: summary.duplicateTitles.length, hreflangIssues: hreflangIssues.length, brokenContextual: broken.length }, null, 1))
console.log(JSON.stringify({ summary, pages: Object.fromEntries(pages), inbound: Object.fromEntries([...inbound].map(([k, v]) => [k, [...v]])) }))
