/**
 * Captures d'écran des sites réalisés, dans un conteneur Playwright isolé (réseau sans accès à la base ni au réseau
 * interne du serveur). Lecture seule : aucun formulaire, aucune connexion, aucun contournement d'accès.
 *
 * Entrée (stdin) : [{ "id": 12, "url": "https://…", "pages": ["https://…/services"] }]
 * Sortie : <dossier>/<id>-<format>[-<n>].png + <dossier>/manifest.json (statut, rejets, analyse du site)
 *   node scripts/site-screenshots.mjs /out < liste.json
 *
 * Formats : desktop 1440×900, tablet 820×1180, mobile 390×844, fullpage (ordinateur, page entière), fullpage-mobile,
 * page-1…5 (pages intérieures, haut de page en 1440×900 et page entière).
 *
 * Sécurité (SSRF, rebinding DNS, redirections) : HTTPS uniquement ; chaque requête du navigateur (redirections, images,
 * scripts) est résolue et refusée si l'adresse est privée, locale, réservée ou celle du serveur ; l'hôte principal est
 * épinglé sur l'adresse vérifiée (--host-resolver-rules) ; hookeddigital.net refusé ; scripts publicitaires bloqués.
 * Qualité : rejet si erreur HTTP, écran de chargement, page d'authentification, images cassées ou rendu vide.
 */
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, statSync } from 'node:fs'
import { lookup } from 'node:dns/promises'
import net from 'node:net'

const out = process.argv[2] || '/out'
mkdirSync(out, { recursive: true })
const list = JSON.parse(await new Promise((r) => { let s = ''; process.stdin.on('data', (d) => (s += d)); process.stdin.on('end', () => r(s || '[]')) }))
const SELF = (process.env.BLOCK_IPS ?? '').split(',').filter(Boolean)
const MAX_FULL = 12000
const TRACKERS = /googletagmanager|google-analytics|doubleclick|facebook\.net|connect\.facebook|clarity\.ms|bat\.bing|tiktok|licdn|hotjar|hs-scripts|intercom|crisp\.chat|tawk\.to|livechat/
const REFUSED_HOSTS = /(^|\.)hookeddigital\.net$/i

function privateIp(ip) {
  if (SELF.includes(ip)) return true
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number)
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 198 && (b === 18 || b === 19)) || a >= 224
  }
  const x = ip.toLowerCase()
  if (x.startsWith('::ffff:')) return privateIp(x.slice(7))
  return x === '::' || x === '::1' || x.startsWith('fc') || x.startsWith('fd') || x.startsWith('fe80') || x.startsWith('ff')
}
const cache = new Map()
async function safeHost(host) {
  if (cache.has(host)) return cache.get(host)
  let ok = false
  let ip = null
  try {
    if (net.isIP(host)) ok = false
    else {
      const all = await lookup(host, { all: true })
      ok = all.length > 0 && all.every((a) => !privateIp(a.address))
      ip = all.find((a) => a.family === 4)?.address ?? all[0]?.address ?? null
    }
  } catch {
    ok = false
  }
  cache.set(host, { ok, ip })
  return { ok, ip }
}
const validUrl = (u) => {
  try {
    const x = new URL(u)
    return x.protocol === 'https:' && !x.username && !x.password && (!x.port || x.port === '443') && !REFUSED_HOSTS.test(x.hostname) ? x : null
  } catch {
    return null
  }
}

/** Bandeaux de cookies : on clique « accepter / refuser » s'il est visible (navigateur jetable), sinon on le masque. */
async function dismissConsent(page) {
  const labels = /^(tout accepter|accepter( tout| et fermer)?|j'accepte|ok|d'accord|accept( all)?|allow all|i agree|got it|موافق|قبول|أوافق)$/i
  for (const b of await page.locator('button, a[role=button], [role=button]').all().catch(() => [])) {
    const txt = ((await b.innerText().catch(() => '')) || '').trim()
    if (txt.length < 30 && labels.test(txt) && (await b.isVisible().catch(() => false))) {
      await b.click({ timeout: 2000 }).catch(() => {})
      await page.waitForTimeout(600)
      break
    }
  }
  await page.addStyleTag({ content: '#onetrust-consent-sdk,#CybotCookiebotDialog,.cky-consent-container,.cmplz-cookiebanner,#cookie-notice,.cookie-notice,#moove_gdpr_cookie_info_bar,.cc-window,#axeptio_overlay,.didomi-host,#didomi-host{display:none!important}' }).catch(() => {})
}

/**
 * Fenêtres promotionnelles (popups, newsletters) : touche Échap, bouton de fermeture visible, puis masquage des
 * conteneurs de popup connus (Elementor, Popup Maker, OptinMonster, Klaviyo, Privy, boîtes de dialogue modales).
 * Aucun formulaire n'est rempli ni envoyé.
 */
async function dismissPopups(page) {
  await page.keyboard.press('Escape').catch(() => {})
  const close = '.dialog-close-button, .elementor-popup-modal .eicon-close, .pum-close, .popmake-close, .mfp-close, .fancybox-close, .fancybox-button--close, .modal .close, .modal .btn-close, [aria-label="Close"], [aria-label="close"], [aria-label="Fermer"], [aria-label="fermer"], .klaviyo-close-form'
  for (const b of await page.locator(close).all().catch(() => [])) {
    if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 1500 }).catch(() => {}); await page.waitForTimeout(400) }
  }
  await page.addStyleTag({ content: '.elementor-popup-modal,.dialog-lightbox-widget,.pum-overlay,.popmake,.mfp-wrap,.mfp-bg,.fancybox-container,.om-holder,#privy-container,.modal-backdrop{display:none!important} body{overflow:auto!important}' }).catch(() => {})
  await page.waitForTimeout(300)
}

/** Défilement progressif pour déclencher les images en chargement différé et les animations d'apparition. */
async function warmUp(page) {
  await page.evaluate(async (max) => {
    const step = Math.max(400, Math.floor(window.innerHeight * 0.8))
    for (let y = 0; y < Math.min(document.body.scrollHeight, max); y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 180))
    }
    window.scrollTo(0, 0)
    document.querySelectorAll('img[loading=lazy]').forEach((i) => i.setAttribute('loading', 'eager'))
  }, MAX_FULL)
  await page.evaluate(() => document.fonts?.ready).catch(() => {})
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {})
  await page.waitForTimeout(1200)
}

/** Contrôle qualité du rendu (avant capture). */
async function inspect(page) {
  return page.evaluate(() => {
    const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05 }
    const imgs = [...document.images].filter((i) => vis(i) && i.getBoundingClientRect().top < 2500)
    const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).length
    const text = (document.body?.innerText || '').trim()
    const pw = document.querySelector('input[type=password]')
    const loader = [...document.querySelectorAll('[class*=preload],[class*=loader],[id*=preload],[id*=loader],[class*=spinner]')].some((e) => { const r = e.getBoundingClientRect(); return vis(e) && r.width >= window.innerWidth * 0.8 && r.height >= window.innerHeight * 0.8 })
    const gen = document.querySelector('meta[name=generator]')?.getAttribute('content') || null
    const html = document.documentElement.outerHTML.slice(0, 400000)
    const tech = []
    if (/wp-content|wp-includes/.test(html)) tech.push('WordPress')
    if (/elementor/.test(html)) tech.push('Elementor')
    if (/woocommerce/i.test(html)) tech.push('WooCommerce')
    if (/cdn\.shopify\.com|Shopify\.theme/.test(html)) tech.push('Shopify')
    if (/wix\.com|wixstatic/.test(html)) tech.push('Wix')
    if (/__next|_next\/static/.test(html)) tech.push('Next.js')
    if (/webflow/.test(html)) tech.push('Webflow')
    if (/prestashop/i.test(html)) tech.push('PrestaShop')
    const links = [...document.querySelectorAll('header a[href], nav a[href]')].map((a) => a.href).filter((h) => { try { const u = new URL(h); return u.origin === location.origin && u.pathname.length > 1 && !/\.(pdf|jpg|png|zip)$/i.test(u.pathname) && !/#/.test(h) } catch { return false } })
    return {
      title: document.title, lang: document.documentElement.lang || null,
      hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => l.getAttribute('hreflang')),
      generator: gen, tech, broken, images: imgs.length, textLength: text.length, password: Boolean(pw), loader,
      height: Math.min(document.documentElement.scrollHeight, 40000),
      cart: /add-to-cart|ajouter au panier|add to cart|panier|cart/i.test(html.slice(0, 200000)),
      booking: /réserv|booking|rendez-vous|prendre rdv|appointment|calendly/i.test(text.slice(0, 20000)),
      nav: [...new Set(links)].slice(0, 20),
    }
  })
}

const reasons = (q, status) => [
  status >= 400 || status === 0 ? `HTTP ${status}` : null,
  q.password ? 'page d’authentification' : null,
  q.loader ? 'écran de chargement' : null,
  q.textLength < 80 && q.images < 2 ? 'rendu vide ou incomplet' : null,
  q.images && q.broken / q.images > 0.25 ? `${q.broken} image(s) cassée(s)` : null,
].filter(Boolean)

const manifest = []
for (const item of list) {
  const root = validUrl(item.url)
  const entry = { id: item.id, url: item.url, capturedAt: new Date().toISOString(), files: [], rejected: [], detected: null, error: null }
  manifest.push(entry)
  if (!root) { entry.error = 'URL refusée (HTTPS public uniquement)'; continue }
  const h = await safeHost(root.hostname)
  if (!h.ok) { entry.error = 'hôte refusé (adresse privée ou introuvable)'; continue }
  // Hôte principal (et www) épinglé sur l'adresse vérifiée : un changement DNS pendant la capture est sans effet
  const bare = root.hostname.replace(/^www\./, '')
  const pin = net.isIPv4(h.ip) ? [`MAP ${bare} ${h.ip}`, `MAP www.${bare} ${h.ip}`].join(',') : null
  const browser = await chromium.launch({ args: ['--disable-dev-shm-usage', ...(pin ? [`--host-resolver-rules=${pin}`] : [])] })
  const shoot = async (url, name, viewport, isMobile, full) => {
    const ctx = await browser.newContext({ viewport, isMobile, hasTouch: isMobile, deviceScaleFactor: 1, javaScriptEnabled: true, acceptDownloads: false, serviceWorkers: 'block', locale: 'fr-FR', userAgent: isMobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 HookedPortfolio' : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36 HookedPortfolio' })
    const page = await ctx.newPage()
    await page.route('**/*', async (r) => {
      const u = r.request().url()
      if (u.startsWith('data:') || u.startsWith('blob:')) return r.continue()
      let x
      try { x = new URL(u) } catch { return r.abort() }
      if (!['https:', 'http:'].includes(x.protocol) || TRACKERS.test(u) || REFUSED_HOSTS.test(x.hostname)) return r.abort()
      if (x.port && !['80', '443'].includes(x.port)) return r.abort()
      if (net.isIP(x.hostname) || !(await safeHost(x.hostname)).ok) return r.abort()
      return r.continue()
    })
    try {
      const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
      const status = res?.status() ?? 0
      const final = validUrl(page.url())
      if (!final || final.hostname.replace(/^www\./, '') !== root.hostname.replace(/^www\./, '')) { entry.rejected.push({ name, reason: 'redirection hors du site' }); return null }
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})
      await dismissConsent(page)
      await warmUp(page)
      await dismissPopups(page)
      const q = await inspect(page)
      const why = reasons(q, status)
      if (why.length) { entry.rejected.push({ name, reason: why.join(', ') }); return q }
      const file = `${out}/${item.id}-${name}.png`
      if (full) {
        const height = Math.min(q.height, MAX_FULL)
        await page.setViewportSize({ width: viewport.width, height: Math.min(height, 4000) })
        await page.waitForTimeout(400)
        await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y: 0, width: viewport.width, height }, animations: 'disabled' })
      } else {
        await page.screenshot({ path: file, fullPage: false, animations: 'disabled' })
      }
      if (statSync(file).size < 15000) { entry.rejected.push({ name, reason: 'capture quasi vide' }); return q }
      entry.files.push({ name, file: `${item.id}-${name}.png`, url: page.url(), viewport: `${viewport.width}x${viewport.height}`, full: Boolean(full) })
      return q
    } catch (e) {
      entry.rejected.push({ name, reason: String(e.message).split('\n')[0].slice(0, 120) })
      return null
    } finally {
      await ctx.close()
    }
  }
  const q = await shoot(root.href, 'desktop', { width: 1440, height: 900 }, false, false)
  await shoot(root.href, 'tablet', { width: 820, height: 1180 }, true, false)
  await shoot(root.href, 'mobile', { width: 390, height: 844 }, true, false)
  await shoot(root.href, 'fullpage', { width: 1440, height: 900 }, false, true)
  await shoot(root.href, 'fullpage-mobile', { width: 390, height: 844 }, true, true)
  if (q) {
    entry.detected = { title: q.title, lang: q.lang, hreflang: q.hreflang, generator: q.generator, technologies: q.tech, ecommerceSignals: q.cart, bookingSignals: q.booking, internalLinks: q.nav.length }
    const wanted = (item.pages?.length ? item.pages : q.nav).map(validUrl).filter((u) => u && u.hostname.replace(/^www\./, '') === root.hostname.replace(/^www\./, '') && u.href.replace(/\/$/, '') !== root.href.replace(/\/$/, ''))
    const seen = new Set()
    let n = 0
    for (const u of wanted) {
      const key = u.origin + u.pathname.replace(/\/$/, '')
      if (seen.has(key) || n >= 5) continue
      seen.add(key)
      n++
      await shoot(u.href, `page-${n}`, { width: 1440, height: 900 }, false, true)
    }
  }
  await browser.close()
}
writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 2))
console.log(JSON.stringify(manifest.map((m) => ({ id: m.id, files: m.files.length, rejected: m.rejected.length, error: m.error }))))
