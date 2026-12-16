/**
 * Captures d'écran des sites réalisés (ordinateur, tablette, mobile), dans un conteneur Playwright isolé.
 * Entrée (stdin) : [{ "id": 12, "url": "https://…" }] ; sortie : <dossier>/<id>-<appareil>.png
 * Aucun formulaire rempli, aucun clic ; scripts de suivi publicitaire bloqués ; une page = une capture au-dessus de la ligne de flottaison.
 *   node scripts/site-screenshots.mjs /out < liste.json
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const out = process.argv[2] || '/out'
mkdirSync(out, { recursive: true })
const list = JSON.parse(await new Promise((r) => { let s = ''; process.stdin.on('data', (d) => (s += d)); process.stdin.on('end', () => r(s || '[]')) }))
const DEVICES = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, isMobile: false },
  { name: 'tablet', viewport: { width: 820, height: 1180 }, isMobile: true },
  { name: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true },
]
const TRACKERS = /googletagmanager|google-analytics|doubleclick|facebook\.net|connect\.facebook|clarity\.ms|bat\.bing|tiktok|licdn|hotjar/
const browser = await chromium.launch()
for (const item of list) {
  if (!/^https:\/\/[a-z0-9.-]+(\/|$)/i.test(item.url) || /(^|\.)hookeddigital\.net$/i.test(new URL(item.url).hostname)) {
    console.log(JSON.stringify({ id: item.id, error: 'URL refusée' }))
    continue
  }
  for (const d of DEVICES) {
    const ctx = await browser.newContext({ viewport: d.viewport, isMobile: d.isMobile, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 HookedPortfolioScreenshot' })
    const page = await ctx.newPage()
    await page.route('**/*', (r) => (TRACKERS.test(r.request().url()) ? r.abort() : r.continue()))
    try {
      const res = await page.goto(item.url, { waitUntil: 'networkidle', timeout: 45_000 })
      await page.waitForTimeout(1500)
      const file = `${out}/${item.id}-${d.name}.png`
      await page.screenshot({ path: file, fullPage: false })
      console.log(JSON.stringify({ id: item.id, device: d.name, status: res?.status() ?? 0, file }))
    } catch (e) {
      console.log(JSON.stringify({ id: item.id, device: d.name, error: String(e.message).slice(0, 120) }))
    }
    await ctx.close()
  }
}
await browser.close()
