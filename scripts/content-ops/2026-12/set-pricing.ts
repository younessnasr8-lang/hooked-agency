import { getPayload } from 'payload'
import config from './src/payload.config'
import fs from 'node:fs'
// Grille de travail 2027 validée par la direction le 27/12/2026 comme base rédactionnelle (staging).
// Uniquement services.pricing.ranges (FR, EN, AR). rangesValidated reste false : aucun montant n'est affiché publiquement.
// Doublons harmonisés : même montant pour un même service sur toutes les pages (Ads, CM, e-commerce, Shopify, audit).
type R = [string, string, string, number | null, number | null, 'm' | 'p' | 'q']
const fr = (a: number | null, b: number | null, u: string) => (a == null ? 'Sur devis' : `${n(a, ' ')} à ${n(b!, ' ')} DH${u === 'm' ? '/mois' : u === 'p' ? '/projet' : ''}`)
const en = (a: number | null, b: number | null, u: string) => (a == null ? 'On quote' : `${n(a, ',')}–${n(b!, ',')} MAD${u === 'm' ? '/month' : u === 'p' ? '/project' : ''}`)
const ar = (a: number | null, b: number | null, u: string) => (a == null ? 'حسب عرض السعر' : `من ${n(a, ' ')} إلى ${n(b!, ' ')} درهم${u === 'm' ? ' شهرياً' : u === 'p' ? ' للمشروع' : ''}`)
const n = (x: number, sep: string) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, sep)
const IND = ['Tarif indicatif HT', 'Indicative price (excl. VAT)', 'السعر التقديري دون احتساب الضريبة']
const GADS: R = ['Google Ads : honoraires de gestion (hors budget média)', 'Google Ads: management fees (excl. media budget)', 'إعلانات Google: أتعاب التدبير (دون ميزانية الإعلان)', 3000, 15000, 'm']
const META: R = ['Meta Ads : honoraires de gestion (hors budget média)', 'Meta Ads: management fees (excl. media budget)', 'إعلانات Meta: أتعاب التدبير (دون ميزانية الإعلان)', 3000, 15000, 'm']
const TIKTOK: R = ['TikTok Ads : honoraires de gestion (hors budget média)', 'TikTok Ads: management fees (excl. media budget)', 'إعلانات TikTok: أتعاب التدبير (دون ميزانية الإعلان)', 3000, 12000, 'm']
const LINKEDIN: R = ['LinkedIn Ads : honoraires de gestion (hors budget média)', 'LinkedIn Ads: management fees (excl. media budget)', 'إعلانات LinkedIn: أتعاب التدبير (دون ميزانية الإعلان)', 5000, 15000, 'm']
const SEO: R = ['SEO : accompagnement mensuel', 'SEO: monthly retainer', 'السيو: مواكبة شهرية', 3000, 15000, 'm']
const GEO: R = ['GEO / AEO : accompagnement mensuel', 'GEO / AEO: monthly retainer', 'GEO / AEO: مواكبة شهرية', 4000, 15000, 'm']
const AUDIT: R = ['Audit SEO / GEO (ponctuel)', 'SEO / GEO audit (one-off)', 'تدقيق السيو / GEO (مرة واحدة)', 3000, 12000, 'q']
const CM: R = ['Community management', 'Community management', 'تنشيط المجتمع', 4500, 15000, 'm']
const SMM: R = ['Social media management (contenus, animation et campagnes associées)', 'Social media management (content, community and related campaigns)', 'إدارة وسائل التواصل (محتوى وتنشيط وحملات مرتبطة)', 6000, 25000, 'm']
const VITRINE: R = ['Site vitrine', 'Showcase website', 'موقع تعريفي', 6000, 35000, 'q']
const ECOM: R = ['Site e-commerce', 'E-commerce website', 'متجر إلكتروني', 12000, 60000, 'q']
const SHOPIFY: R = ['Boutique Shopify', 'Shopify store', 'متجر شوبيفاي', 15000, 60000, 'q']
const one = (a: number | null, b: number | null, u: 'm' | 'p' | 'q'): R => [IND[0], IND[1], IND[2], a, b, u]
const T: Record<number, R[]> = {
  101: [one(5000, 25000, 'p')],
  102: [GADS, META, TIKTOK, LINKEDIN],
  103: [SEO, GEO, AUDIT],
  104: [SMM, CM],
  105: [VITRINE, ECOM, SHOPIFY],
  106: [one(3000, 40000, 'p')],
  108: [one(null, null, 'q')],
  109: [GEO, AUDIT],
  110: [GADS],
  111: [META],
  112: [SHOPIFY],
  113: [one(5000, 35000, 'p')],
  115: [ECOM, SHOPIFY],
  116: [one(10000, 50000, 'm')],
  117: [TIKTOK],
  118: [LINKEDIN],
  119: [CM],
  120: [one(null, null, 'q')],
  121: [one(5000, 30000, 'm')],
  122: [one(null, null, 'q')],
}
const L = ['fr', 'en', 'ar'] as const
const build = (rows: R[], i: number) => rows.map((r) => ({ label: r[i], price: (i === 0 ? fr : i === 1 ? en : ar)(r[3], r[4], r[5]) }))
async function main() {
  const payload = await getPayload({ config })
  const apply = process.argv.includes('--apply')
  const snap: any = {}
  for (const id of Object.keys(T).map(Number)) {
    for (const l of L) {
      const d: any = await payload.findByID({ collection: 'services', id, locale: l, fallbackLocale: false as never, depth: 0, draft: true, overrideAccess: true })
      snap[`${id}-${l}`] = { status: d._status, pricing: d.pricing, slug: d.slug, title: d.title, pricingNote: d.pricingNote }
      if (d.pricing?.rangesValidated) throw new Error(`rangesValidated déjà vrai sur ${id}`)
      if (d._status !== 'published') throw new Error(`service ${id} non publié (${d._status})`)
    }
    console.log(id, snap[`${id}-fr`].slug, '|', (snap[`${id}-fr`].pricing?.ranges || []).map((r: any) => r.price).join(' ; '), '->', build(T[id], 0).map((r) => r.price).join(' ; '))
  }
  const f = '/out/pricing-avant.json'
  if (!fs.existsSync(f)) fs.writeFileSync(f, JSON.stringify(snap))
  if (!apply) { console.log('FIN OK (simulation)'); process.exit(0) }
  let ok = true
  for (const id of Object.keys(T).map(Number)) {
    for (const [i, l] of L.entries()) {
      const s = snap[`${id}-${l}`]
      await payload.update({ collection: 'services', id, locale: l, depth: 0, overrideAccess: true, data: { pricing: { ...s.pricing, ranges: build(T[id], i) } } as any })
      const a: any = await payload.findByID({ collection: 'services', id, locale: l, fallbackLocale: false as never, depth: 0, draft: true, overrideAccess: true })
      const g = JSON.stringify((a.pricing?.ranges || []).map((r: any) => [r.label, r.price])) === JSON.stringify(build(T[id], i).map((r) => [r.label, r.price])) &&
        a.pricing?.rangesValidated === s.pricing?.rangesValidated && a._status === 'published' && a.slug === s.slug && a.title === s.title && a.pricingNote === s.pricingNote &&
        JSON.stringify(a.pricing?.factors) === JSON.stringify(s.pricing?.factors) && JSON.stringify(a.pricing?.included) === JSON.stringify(s.pricing?.included)
      if (!g) { console.log(id, l, '⚠ ÉCART'); ok = false }
    }
    console.log(id, 'OK')
  }
  if (!ok) throw new Error('vérification échouée')
  console.log('FIN OK'); process.exit(0)
}
main().catch((e) => { console.error(e); process.exit(1) })
