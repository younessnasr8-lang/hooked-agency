/**
 * Audit — captures du dashboard (Hooked OS) et du site, avec preuves de fonctionnement (lecture seule).
 * Base de test isolée uniquement. Usage : BASE_URL=http://localhost:3000 node scripts/audit-screenshots.mjs
 * Sortie : reports/audit/captures/*.png + reports/audit/captures/proofs.json
 */
import { chromium } from 'playwright'
import fs from 'node:fs'

const B = process.env.BASE_URL || 'http://localhost:3000'
const OUT = 'reports/audit/captures'
fs.mkdirSync(OUT, { recursive: true })
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' })
const sec = Object.fromEntries(
  (fs.existsSync('.secrets/local-accounts.env') ? fs.readFileSync('.secrets/local-accounts.env', 'utf8') : '').split('\n').map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]),
)
const QA_EMAIL = process.env.QA_EMAIL || sec.QA_EMAIL
const QA_PASSWORD = process.env.QA_PASSWORD || sec.QA_PASSWORD
const QA_TOTP = process.env.QA_TOTP_SECRET || sec.QA_TOTP_SECRET
const login = await ctx.request.post(`${B}/api/users/login`, { data: { email: QA_EMAIL, password: QA_PASSWORD }, headers: { origin: B } })
if (!login.ok()) throw new Error('login')
if (QA_TOTP) {
  const { createHmac } = await import('node:crypto')
  const code = (() => {
    const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
    let bits = ''
    for (const c of QA_TOTP) bits += a.indexOf(c).toString(2).padStart(5, '0')
    const key = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)))
    const ctr = Buffer.alloc(8)
    ctr.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000)))
    const h = createHmac('sha1', key).update(ctr).digest()
    const o = h[h.length - 1] & 0xf
    return String((h.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, '0')
  })()
  const v = await ctx.request.post(`${B}/api/security/2fa/verify`, { data: { code }, headers: { origin: B } })
  if (!v.ok()) throw new Error('2FA refusée (code déjà utilisé ? relancer dans 30 s)')
}
const api = async (p) => (await ctx.request.get(`${B}/api${p}`, { headers: { origin: B } })).json()
const first = async (col, q = '') => (await api(`/${col}?limit=1&depth=0${q}`)).docs?.[0]?.id
const page = await ctx.newPage()
const proofs = []

async function shot(name, url, { wait, click, full = false, scroll } = {}) {
  const t0 = Date.now()
  let status = 0
  try {
    const r = await page.goto(B + url, { waitUntil: 'networkidle', timeout: 90_000 })
    status = r?.status() ?? 0
    if (wait) await page.getByText(wait, { exact: false }).first().waitFor({ timeout: 45_000 })
    if (click) {
      await page.getByText(click, { exact: true }).first().click()
      await page.waitForTimeout(1200)
    }
    if (scroll) {
      await page.getByText(scroll, { exact: false }).first().scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)
    }
    await page.waitForTimeout(700)
    const errors = await page.locator('text=/Something went wrong|Une erreur est survenue|Application error/i').count()
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full })
    proofs.push({ name, url, status, ms: Date.now() - t0, errorOnPage: errors > 0, ok: status < 400 && errors === 0 })
  } catch (e) {
    proofs.push({ name, url, status, ok: false, error: String(e).slice(0, 200) })
  }
}

const ids = {
  page: await first('pages', '&where[slug][equals]=notre-agence'),
  service: await first('services', '&where[_status][equals]=published&sort=id'),
  city: await first('cities'),
  sector: await first('sectors'),
  local: await first('local-services', '&where[_status][equals]=published'),
  lead: await first('leads'),
  caseStudy: await first('case-studies'),
  post: await first('posts', '&where[_status][equals]=published'),
  media: await first('media'),
}
const A = [
  ['a01-tableau-de-bord', '/admin', { wait: 'Hooked' }],
  ['a02-pages-page-builder-liste', '/admin/collections/pages'],
  ['a03-page-builder-edition', `/admin/collections/pages/${ids.page}`, { wait: 'Sections' }],
  ['a04-modeles-de-pages', '/admin/collections/page-templates'],
  ['a05-services-liste', '/admin/collections/services'],
  ['a06-service-edition', `/admin/collections/services/${ids.service}`],
  ['a07-service-sous-services', `/admin/collections/services/${ids.service}`, { scroll: 'Sous-services (cartes)' }],
  ['a08-villes', '/admin/collections/cities'],
  ['a09-secteurs', '/admin/collections/sectors'],
  ['a10-services-x-villes', '/admin/collections/local-services'],
  ['a11-etudes-de-cas', '/admin/collections/case-studies'],
  ['a12-etude-de-cas-edition', `/admin/collections/case-studies/${ids.caseStudy}`],
  ['a13-clients-references', '/admin/collections/clients'],
  ['a14-temoignages', '/admin/collections/testimonials'],
  ['a15-experts-equipe', '/admin/collections/experts'],
  ['a16-avis-clients', '/admin/collections/reviews'],
  ['a17-seo-geo-intelligence', '/admin/intelligence', { wait: 'Intelligence' }],
  ['a18-outils-seo', '/admin/seo-tools'],
  ['a19-mots-cles', '/admin/collections/keywords', { wait: 'Mots-clés' }],
  ['a20-opportunites', '/admin/collections/seo-opportunities', { wait: 'Opportunity' }],
  ['a21-concurrents', '/admin/collections/competitors'],
  ['a22-prompts-ia-geo', '/admin/collections/ai-prompts', { wait: 'GEO' }],
  ['a23-observations-ia', '/admin/collections/ai-observations'],
  ['a24-maillage-interne', '/admin/collections/internal-links', { wait: 'Maillage' }],
  ['a25-performances-google-bing', '/admin/collections/search-performance'],
  ['a26-pagespeed', '/admin/collections/performance-audits'],
  ['a27-integrations-journal', '/admin/collections/integration-runs'],
  ['a28-traductions', '/admin/translations', { wait: 'Traductions' }],
  ['a29-glossaire', '/admin/collections/glossary'],
  ['a30-crm-leads', '/admin/collections/leads'],
  ['a31-crm-lead-fiche', `/admin/collections/leads/${ids.lead}`],
  ['a32-crm-taches', '/admin/collections/lead-tasks'],
  ['a33-depenses-publicitaires', '/admin/collections/ad-spend'],
  ['a34-tracking-consentement', '/admin/globals/site-settings', { click: 'Tracking & consentement' }],
  ['a35-robots-ia', '/admin/globals/site-settings', { click: 'Robots & IA' }],
  ['a36-seo-global', '/admin/globals/site-settings', { click: 'SEO global' }],
  ['a37-navigation', '/admin/globals/navigation'],
  ['a38-textes-du-site', '/admin/globals/ui-texts'],
  ['a39-medias', '/admin/collections/media'],
  ['a40-media-fiche', `/admin/collections/media/${ids.media}`],
  ['a41-utilisateurs', '/admin/collections/users'],
  ['a42-redirections', '/admin/collections/redirects'],
  ['a43-seo-en-masse', '/admin/seo-bulk'],
  ['a44-import-export', '/admin/content-tools'],
  ['a45-taches-planifiees', '/admin/collections/payload-jobs'],
  ['a46-journal-automatisations', '/admin/collections/automation-logs'],
  ['a47-faq', '/admin/collections/faqs'],
  ['a48-tarifs-offres', '/admin/collections/pricing-offers'],
  ['a49-articles', '/admin/collections/posts'],
  ['a50-categories-services', '/admin/collections/service-categories'],
]
const ONLY = process.env.ONLY ? new RegExp(process.env.ONLY) : null
for (const [n, u, o] of A) if (!ONLY || ONLY.test(n)) await shot(n, u, o)

// Site public (aperçu des brouillons actif pour cette session)
const S = [
  ['s01-accueil-fr', '/fr'],
  ['s02-accueil-en', '/en'],
  ['s03-accueil-ar', '/ar'],
  ['s04-service-seo', '/fr/agence-seo'],
  ['s05-ville-casablanca', '/fr/agence-marketing-casablanca'],
  ['s06-page-locale', '/fr/agence-seo-tanger'],
  ['s07-services-hub', '/fr/services'],
  ['s08-outil', '/fr/outils'],
  ['s09-tarif', '/fr/tarifs'],
  ['s10-blog', '/fr/blog'],
  ['s11-devis', '/fr/devis'],
  ['s12-contact', '/fr/contact'],
]
if (!ONLY) {
  for (const [n, u] of S) await shot(n, u)
  await page.setViewportSize({ width: 390, height: 844 })
  await shot('s13-accueil-mobile', '/fr')
  await shot('s14-service-mobile-ar', '/ar')
  fs.writeFileSync(`${OUT}/proofs.json`, JSON.stringify({ ids, proofs }, null, 1))
} else {
  const prev = JSON.parse(fs.readFileSync(`${OUT}/proofs.json`, 'utf8'))
  for (const p of proofs) prev.proofs = prev.proofs.map((x) => (x.name === p.name ? p : x))
  fs.writeFileSync(`${OUT}/proofs.json`, JSON.stringify(prev, null, 1))
}
console.log(`${proofs.filter((p) => p.ok).length}/${proofs.length} captures OK`)
for (const p of proofs.filter((x) => !x.ok)) console.log('KO', p.name, p.status, p.error || '')
await b.close()
