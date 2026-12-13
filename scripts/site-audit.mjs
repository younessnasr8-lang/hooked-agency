/**
 * Audit automatique de toutes les pages publiques (sitemap) en FR/EN/AR.
 *   BASE_URL=http://localhost:3000 node scripts/site-audit.mjs > reports/audit/site-audit.json
 * Par page : statut, title, meta description, H1, canonical, hreflang, lang/dir, JSON-LD valides, images sans alt,
 * textes non traduits (heuristique), marqueurs de contenu provisoire, CTA vers le devis, poids HTML.
 * Puis, dans un navigateur mobile (390 px) : débordement horizontal, erreurs console, LCP, CLS, cibles tactiles trop petites.
 */
import { chromium, devices } from 'playwright'

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const LIMIT_BROWSER = Number(process.env.BROWSER_PAGES || 1000)
const get = async (u) => {
  const r = await fetch(u, { redirect: 'manual' })
  return { status: r.status, text: r.status === 200 ? await r.text() : '' }
}
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const index = await get(`${BASE}/sitemap.xml`)
let urls = []
for (const s of locs(index.text)) {
  const sub = await get(s.replace(/^https?:\/\/[^/]+/, BASE))
  urls.push(...locs(sub.text))
}
urls = [...new Set(urls.map((u) => u.replace(/^https?:\/\/[^/]+/, '')))]

const FR_WORDS = /\b(nous|notre|votre|vos|avec|pour|les|des|une|est|sont|demander|devis|entreprise|agence|marketing digital au Maroc)\b/gi
const PLACEHOLDER = /lorem ipsum|TODO|TBD|\bundefined\b|\[object Object\]|\bnull\b(?![-_])|à compléter|exemple fictif/i
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ')

const pages = []
for (const path of urls) {
  const r = await get(BASE + path)
  const h = r.text
  const lang = path.split('/')[1]
  const main = (h.match(/<main\b[\s\S]*?<\/main>/i) || [''])[0]
  const text = strip(main)
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] ?? ''
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? ''
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1])
  let ldErrors = 0
  for (const j of ld) try { JSON.parse(j) } catch { ldErrors++ }
  const imgs = [...main.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
  const frHits = lang === 'fr' ? 0 : (text.match(FR_WORDS) || []).length
  const latin = (text.match(/[A-Za-zÀ-ÿ]/g) || []).length
  const arabic = (text.match(/[؀-ۿ]/g) || []).length
  pages.push({
    path,
    status: r.status,
    lang,
    title,
    titleLen: title.length,
    descLen: desc.length,
    h1: (h.match(/<h1\b/gi) || []).length,
    canonical: (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1]?.replace(/^https?:\/\/[^/]+/, '') ?? null,
    hreflang: (h.match(/<link rel="alternate" hrefLang=/gi) || []).length,
    dir: (h.match(/<html[^>]*dir="([^"]+)"/) || [])[1],
    jsonLd: ld.length,
    ldErrors,
    imgNoAlt: imgs.filter((i) => !/\balt="[^"]+"/.test(i) && !/aria-hidden="true"/.test(i)).length,
    frenchOnForeignPage: frHits,
    latinShareOnAr: lang === 'ar' && latin + arabic ? Math.round((latin / (latin + arabic)) * 100) : null,
    placeholder: (text.match(PLACEHOLDER) || [null])[0],
    ctaQuote: /href="\/(fr\/devis|en\/quote|ar\/%D8%B7%D9%84%D8%A8|ar\/طلب)/.test(h),
    words: text.split(' ').filter(Boolean).length,
    htmlKb: Math.round(h.length / 1024),
  })
}

// Navigateur mobile
const browser = await chromium.launch()
const ctx = await browser.newContext(devices['iPhone 14'])
await ctx.addInitScript(() => {
  window.__cls = 0
  window.__lcp = 0
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true })
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__lcp = e.startTime })).observe({ type: 'largest-contentful-paint', buffered: true })
})
const page = await ctx.newPage()
let errs = []
page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)))
page.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 160)))
for (const p of pages.filter((x) => x.status === 200).slice(0, LIMIT_BROWSER)) {
  errs = []
  try {
    await page.goto(BASE + encodeURI(p.path), { waitUntil: 'load', timeout: 30000 })
    await page.waitForTimeout(400)
    const m = await page.evaluate(() => {
      const small = [...document.querySelectorAll('main a, main button')].filter((el) => {
        const r = el.getBoundingClientRect()
        return r.width > 0 && r.height > 0 && r.height < 24 && getComputedStyle(el).display !== 'inline'
      }).length
      return { overflow: document.documentElement.scrollWidth - innerWidth, lcp: Math.round(window.__lcp), cls: Math.round(window.__cls * 1000) / 1000, smallTargets: small }
    })
    Object.assign(p, m, { consoleErrors: errs.slice(0, 3) })
  } catch (e) {
    p.browserError = String(e).slice(0, 120)
  }
}
await browser.close()
console.log(JSON.stringify({ base: BASE, date: new Date().toISOString(), count: pages.length, pages }))
