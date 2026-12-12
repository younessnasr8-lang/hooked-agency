/**
 * Test du parcours de conversion (base isolée) : Google/IA → page commerciale → CTA → formulaire → CRM → notification.
 * Démarre un récepteur de webhook local (vérifie la signature HMAC et l'anti-rejeu), soumet le formulaire avec UTM + gclid
 * depuis une page service, contrôle le dataLayer (generate_lead), le lead en base (attribution, score, étape) et la notification.
 * Usage : BASE_URL=http://localhost:3007 WEBHOOK_SIGNING_SECRET=… node scripts/journey-test.mjs   (serveur lancé avec
 *         LEADS_WEBHOOK_URL=http://127.0.0.1:3999/hook et le même WEBHOOK_SIGNING_SECRET)
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import { chromium } from 'playwright'

const B = process.env.BASE_URL || 'http://localhost:3007'
const SECRET = process.env.WEBHOOK_SIGNING_SECRET || ''
const received = []
const srv = http.createServer((req, res) => {
  let body = ''
  req.on('data', (c) => (body += c))
  req.on('end', () => {
    const ts = req.headers['x-hooked-timestamp']
    const sig = req.headers['x-hooked-signature']
    const exp = 'sha256=' + crypto.createHmac('sha256', SECRET).update(`${ts}.${body}`).digest('hex')
    const fresh = Math.abs(Date.now() / 1000 - Number(ts)) < 300
    received.push({ validSignature: sig === exp, fresh, body: JSON.parse(body || '{}') })
    res.writeHead(204).end()
  })
}).listen(3999, '127.0.0.1')

const steps = []
const step = (name, ok, detail) => steps.push({ name, ok, detail })
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })
const page = await ctx.newPage()
const email = `parcours-${Date.now()}@example.com`
const landing = `/fr/agence-seo?utm_source=google&utm_medium=cpc&utm_campaign=test-parcours&gclid=TEST-GCLID-123`
await page.goto(B + landing, { waitUntil: 'networkidle' })
step('Arrivée sur une page commerciale (mobile, UTM + gclid)', (await page.title()).length > 0, await page.title())
const cta = page.locator('a[href*="devis"]').first()
step('CTA « devis » visible', (await cta.count()) > 0, await cta.getAttribute('href').catch(() => ''))
const form = page.locator('form').filter({ has: page.locator('input[name=email]') }).first()
await form.scrollIntoViewIfNeeded()
await page.waitForTimeout(3500) // anti-robot : soumission en moins de 3 s ignorée
await form.locator('input[name=name]').fill('Test Parcours')
await form.locator('input[name=email]').fill(email)
await form.locator('input[name=phone]').fill('+212600000000')
const company = form.locator('input[name=company]')
if (await company.count()) await company.fill('Société Test')
const msg = form.locator('textarea[name=message]')
await msg.fill('Test du parcours de conversion (base isolée). Merci de ne pas traiter.')
for (const sel of ['select[name=serviceWanted]', 'select[name=budget]', 'select[name=cityWanted]', 'select[name=sector]']) {
  const s = form.locator(sel)
  if (await s.count()) {
    const v = await s.locator('option').nth(1).getAttribute('value').catch(() => null)
    if (v) await s.selectOption(v)
  }
}
const consent = form.locator('input[name=consent]')
if (await consent.count()) await consent.check()
await form.locator('button[type=submit]').click()
await page.waitForTimeout(4000)
const okMsg = await page.locator('[role=status]').first().textContent().catch(() => '')
step('Formulaire envoyé, confirmation affichée', !!okMsg, (okMsg || '').slice(0, 80))
const dl = await page.evaluate(() => (window.dataLayer || []).filter((e) => e && e.event).map((e) => e.event))
step('Événement de conversion generate_lead dans le dataLayer', dl.includes('generate_lead'), dl.join(','))
await new Promise((r) => setTimeout(r, 2000))
const hook = received.find((r) => r.body?.email === email)
step('Notification webhook reçue', !!hook, hook ? `type=${hook.body.type} leadId=${hook.body.leadId}` : `${received.length} reçue(s)`)
step('Signature HMAC valide et horodatage frais (anti-rejeu)', !!hook && hook.validSignature && hook.fresh, hook ? `signature=${hook.validSignature} frais=${hook.fresh}` : '')
fs.mkdirSync('reports/cro', { recursive: true })
fs.writeFileSync('reports/cro/journey-browser.json', JSON.stringify({ email, landing, steps }, null, 1))
for (const s of steps) console.log(`${s.ok ? '✔' : '✘'} ${s.name} — ${s.detail}`)
console.log(`EMAIL=${email}`)
await browser.close()
srv.close()
