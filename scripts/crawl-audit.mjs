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
  globalThis.SECTION = new Map()
  for (const m of maps) {
    const xml = await (await get(m.replace(/^https?:\/\/[^/]+/, BASE), 'follow')).text()
    const sec = (m.match(/sitemaps\/([a-z-]+)\.xml/) || [])[1] || "autre"
    for (const u of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) { const p = norm(new URL(u[1]).pathname); out.push(p); SECTION.set(p, sec) }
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
  // textes rendus pour vérifier le ciblage des mots-clés (title, H1, description, texte principal hors navigation)
  const plain = (s) => s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
  page.h1Text = plain((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || ['', ''])[1]).slice(0, 300)
  page.desc = ((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || '').slice(0, 400)
  page.text = plain(mainNoNav).slice(0, 15000)
  // éléments de conversion : formulaire de devis et lien WhatsApp
  page.cta = { form: /<form\b/i.test(main), whatsapp: /wa\.me\/|api\.whatsapp\.com/i.test(html) }
  page.canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1]
  page.robots = (html.match(/<meta name="robots" content="([^"]+)"/) || [])[1]
  page.hreflang = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], norm(new URL(m[2]).pathname)])
  page.contextual = []
  page.template = 0
  page.out = []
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
    page.out.push({ to: t, kind: ctxSet.has(l.href) ? "contextual" : "template", anchor: l.anchor.slice(0, 80) })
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

// ---------- Graphe complet (audit du maillage) ----------
const sectionOf = (p) => SECTION.get(p) ?? (/^\/(fr|en|ar)$/.test(p) ? 'accueil' : 'hors-sitemap')
const langOf = (p) => (p.match(/^\/(fr|en|ar)(\/|$)/) || [])[1]
// Profondeur de clic depuis l'accueil de chaque langue (tous liens HTML, gabarit compris)
const depth = new Map()
for (const root of ['/fr', '/en', '/ar']) {
  const q = [[root, 0]]
  while (q.length) {
    const [p, d] = q.shift()
    if (depth.has(p) && depth.get(p) <= d) continue
    depth.set(p, d)
    for (const l of pages.get(p)?.out ?? []) if (pages.get(l.to)?.status === 200 && (!depth.has(l.to) || depth.get(l.to) > d + 1)) q.push([l.to, d + 1])
  }
}
const inboundAll = new Map()
for (const [p, d] of pages) for (const l of d.out ?? []) if (l.to !== p) (inboundAll.get(l.to) ?? inboundAll.set(l.to, new Set()).get(l.to)).add(p)
const linkIssues = { toRedirect: [], toError: [], toNoindex: [], crossLanguage: [] }
for (const [p, d] of ok)
  for (const l of d.out) {
    const t = pages.get(l.to)
    if (!t) continue
    if (t.status >= 300 && t.status < 400) linkIssues.toRedirect.push({ from: p, to: l.to, kind: l.kind, location: t.location, anchor: l.anchor })
    else if (t.status !== 200) linkIssues.toError.push({ from: p, to: l.to, kind: l.kind, status: t.status, anchor: l.anchor })
    else if (t.robots?.includes('noindex')) linkIssues.toNoindex.push({ from: p, to: l.to, kind: l.kind })
    if (l.kind === 'contextual' && langOf(p) && langOf(l.to) && langOf(p) !== langOf(l.to)) linkIssues.crossLanguage.push({ from: p, to: l.to, anchor: l.anchor })
  }
const graph = ok.map(([p, d]) => ({
  path: p,
  lang: langOf(p),
  section: sectionOf(p),
  inSitemap: inSitemap.has(p),
  indexable: !d.robots?.includes('noindex'),
  depth: depth.get(p) ?? null,
  inboundAll: inboundAll.get(p)?.size ?? 0,
  inboundContextual: inbound.get(p)?.size ?? 0,
  outContextual: new Set(d.contextual.map((l) => l.to)).size,
  outInText: d.inText.length,
  outTemplate: d.template,
  title: d.title,
}))
const dedupe = (a) => [...new Map(a.map((x) => [`${x.from}|${x.to}`, x])).values()]
summary.graph = {
  depthDistribution: graph.reduce((a, g) => ((a[g.depth ?? 'inatteignable'] = (a[g.depth ?? 'inatteignable'] ?? 0) + 1), a), {}),
  unreachableFromHome: graph.filter((g) => g.depth === null).map((g) => g.path),
  deeperThan3: graph.filter((g) => (g.depth ?? 0) > 3).map((g) => [g.path, g.depth]),
  trueOrphans: graph.filter((g) => !/^\/(fr|en|ar)$/.test(g.path) && g.inboundAll === 0).map((g) => g.path),
  bySection: Object.fromEntries([...new Set(graph.map((g) => g.section))].map((s) => {
    const gs = graph.filter((g) => g.section === s)
    const avg = (k) => Math.round((gs.reduce((n, g) => n + g[k], 0) / gs.length) * 10) / 10
    return [s, { pages: gs.length, avgInboundContextual: avg('inboundContextual'), avgOutContextual: avg('outContextual'), avgOutInText: avg('outInText'), noContextualInbound: gs.filter((g) => !g.inboundContextual).length, maxDepth: Math.max(...gs.map((g) => g.depth ?? 99)) }]
  })),
  linksToRedirects: dedupe(linkIssues.toRedirect),
  linksToErrors: dedupe(linkIssues.toError),
  linksToNoindex: dedupe(linkIssues.toNoindex),
  crossLanguageContextual: dedupe(linkIssues.crossLanguage),
}
console.error(JSON.stringify({ ...summary, orphansContextual: summary.orphansContextual.length, weakInbound: summary.weakInbound.length, notInSitemap: summary.notInSitemap.length, duplicateTitles: summary.duplicateTitles.length, hreflangIssues: hreflangIssues.length, brokenContextual: broken.length, graph: { ...summary.graph, unreachableFromHome: summary.graph.unreachableFromHome.length, deeperThan3: summary.graph.deeperThan3.length, trueOrphans: summary.graph.trueOrphans.length, linksToRedirects: summary.graph.linksToRedirects.length, linksToErrors: summary.graph.linksToErrors.length, linksToNoindex: summary.graph.linksToNoindex.length, crossLanguageContextual: summary.graph.crossLanguageContextual.length } }, null, 1))
console.log(JSON.stringify({ summary, graph, pages: Object.fromEntries(pages), inbound: Object.fromEntries([...inbound].map(([k, v]) => [k, [...v]])) }))
