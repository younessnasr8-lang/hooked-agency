/**
 * Audit CRO — mesure des freins à l'achat sur les pages commerciales, rendues EN MODE PRODUCTION
 * (CONTENT_PREVIEW=false : seules les preuves vérifiées sont visibles, comme pour un prospect).
 * Desktop (1440) + mobile (390) : CTA visibles sans défiler, formulaire, preuves, prix, FAQ, objections.
 * Usage : BASE_URL=http://localhost:3007 PATHS_FILE=reports/cro/paths.json node scripts/cro-audit.mjs
 * Sortie : reports/cro/cro-signals.json
 */
import fs from 'node:fs'
import { chromium } from 'playwright'

const B = process.env.BASE_URL || 'http://localhost:3007'
const paths = JSON.parse(fs.readFileSync(process.env.PATHS_FILE || 'reports/cro/paths.json', 'utf8'))
const b = await chromium.launch()
const desk = await b.newContext({ viewport: { width: 1440, height: 900 } })
const mob = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' })
// Bandeau cookies refusé d'avance (sinon il masque le premier écran)
for (const c of [desk, mob]) await c.addCookies([{ name: 'hooked_consent', value: encodeURIComponent(JSON.stringify({ v: Number(process.env.CONSENT_V || 1), a: false, m: false, t: Date.now() })), domain: 'localhost', path: '/' }])

const OBJECTIONS = {
  prix: /prix|tarif|co[uû]t|budget|combien|price|cost|سعر|تكلفة|ميزانية/i,
  delai: /d[ée]lai|combien de temps|quand|r[ée]sultats? en|how long|timeline|متى|مدة/i,
  engagement: /engagement|contrat|r[ée]siliation|commitment|contract|التزام|عقد/i,
  resultats: /r[ée]sultat|garanti|ROI|retour sur investissement|results|guarantee|نتائج|ضمان/i,
  methode: /m[ée]thode|processus|[ée]tapes|comment travaill|process|how we work|منهج|مراحل/i,
  comparaison: /freelance|interne|autre agence|pourquoi (choisir|hooked)|why (choose|hooked)|لماذا/i,
}
const out = []
for (const item of paths) {
  const res = { ...item }
  try {
    const p = await desk.newPage()
    const r = await p.goto(B + encodeURI(item.path), { waitUntil: 'networkidle', timeout: 60000 })
    res.status = r?.status()
    const d = await p.evaluate((OBJ) => {
      const main = document.querySelector('main') || document.body
      const text = main.innerText
      // Texte hors formulaires (les fourchettes de budget du formulaire ne sont pas des prix)
      const clone = main.cloneNode(true)
      clone.querySelectorAll('form, select, option').forEach((e) => e.remove())
      const textNoForm = clone.textContent || ''
      const links = [...main.querySelectorAll('a')]
      const isCta = (a) => /devis|quote|عرض|contact|wa\.me|whatsapp|tel:|rendez|audit|diagnostic/i.test((a.getAttribute('href') || '') + ' ' + a.innerText)
      const ctas = links.filter(isCta)
      const vh = window.innerHeight
      const above = ctas.filter((a) => { const r = a.getBoundingClientRect(); return r.top < vh && r.bottom > 0 && r.width > 0 })
      const forms = [...document.querySelectorAll('form')]
      const fields = forms.flatMap((f) => [...f.querySelectorAll('input,select,textarea')].filter((i) => i.type !== 'hidden' && !i.closest('[aria-hidden="true"]')))
      const required = fields.filter((i) => i.required)
      const faqQ = [...main.querySelectorAll('details summary, [itemtype*="Question"], .faq h3, h3')].map((e) => e.textContent.trim()).filter((t) => t.endsWith('?') || t.endsWith('؟'))
      const obj = Object.fromEntries(Object.entries(OBJ).map(([k, src]) => [k, new RegExp(src, 'i').test(faqQ.join(' \n ') + '\n' + text)]))
      const has = (re) => re.test(text)
      return {
        words: text.split(/\s+/).filter(Boolean).length,
        h1: document.querySelector('h1')?.textContent?.trim() ?? '',
        ctaCount: ctas.length,
        ctaAboveFold: above.length,
        whatsappFloat: !!document.querySelector('[data-track="whatsapp_click"]'),
        phoneLink: !!document.querySelector('a[href^="tel:"]'),
        formOnPage: forms.length > 0,
        formFields: fields.length,
        formRequired: required.length,
        faqCount: faqQ.length,
        objections: obj,
        proofLogos: main.querySelectorAll('[data-block="references"] img, .logos img, [aria-label*="référence" i] img').length,
        proofCaseStudies: /étude de cas|case stud|دراسة حالة/i.test(text) && /\+\d+ ?%/.test(text),
        proofTestimonials: !!main.querySelector('blockquote'),
        proofStats: /\+\d{2,}\s*(projets|clients|projects)/i.test(text),
        experts: /notre équipe|our team|فريقنا|expert/i.test(text) && !!main.querySelector('img[alt*="Photo" i], [data-block="team"]'),
        nap: /Technopark/i.test(document.body.innerText),
        legalId: /\bRC\b|ICE|HOOKED DIGITAL SARL/.test(document.body.innerText),
        priceShown: /\d[\d\s.]*\s?(MAD|DH|درهم)/i.test(textNoForm.replace(/Capital[^\n]{0,30}MAD/gi, '')),
        surDevis: /sur devis|on quote|حسب الطلب|عرض سعر/i.test(text),
        pricingLink: links.some((a) => /\/(tarifs|pricing|الاسعار)\//.test(a.getAttribute('href') || '')),
        included: /inclus|included|يشمل|livrables|deliverables/i.test(text),
        guarantee: /sans engagement|no commitment|بدون التزام|garanti|guarantee/i.test(text),
        responseTime: /24\s?h|24 heures|one business day|يوم عمل|24 ساعة/i.test(document.body.innerText),
        method: has(/méthode|étapes|process|how we work|منهج|مراحل/i),
        differentiation: has(/pourquoi hooked|why hooked|لماذا hooked|GEO|moteurs IA|AI engines/i),
      }
    }, Object.fromEntries(Object.entries(OBJECTIONS).map(([k, v]) => [k, v.source])))
    Object.assign(res, d)
    await p.close()
    const m = await mob.newPage()
    await m.goto(B + encodeURI(item.path), { waitUntil: 'networkidle', timeout: 60000 })
    Object.assign(res, await m.evaluate(() => {
      const vh = window.innerHeight
      const ctas = [...document.querySelectorAll('a,button')].filter((a) => /devis|quote|عرض|wa\.me|whatsapp|tel:/i.test((a.getAttribute('href') || '') + ' ' + a.innerText))
      const visible = ctas.filter((a) => { const r = a.getBoundingClientRect(); const st = getComputedStyle(a); return r.top < vh && r.bottom > 0 && r.width > 0 && st.visibility !== 'hidden' && st.display !== 'none' })
      const tooSmall = [...document.querySelectorAll('main a, main button')].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 32 && r.width < 32 }).length
      return { mobileCtaAboveFold: visible.length, mobileOverflowX: document.documentElement.scrollWidth > window.innerWidth + 2, mobileSmallTargets: tooSmall, mobileH1Visible: (() => { const h = document.querySelector('h1'); if (!h) return false; const r = h.getBoundingClientRect(); return r.top < vh })() }
    }))
    await m.close()
  } catch (e) {
    res.error = String(e).slice(0, 160)
  }
  out.push(res)
  process.stdout.write('.')
}
fs.mkdirSync('reports/cro', { recursive: true })
fs.writeFileSync('reports/cro/cro-signals.json', JSON.stringify(out, null, 1))
console.log(`\n${out.length} pages mesurées`)
await b.close()
