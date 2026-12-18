/**
 * Accueil : quatre carrousels (Google Ads & Meta Ads, SEO & GEO, sites web, branding), dans cet ordre.
 *
 *   npx tsx scripts/home-showcase-set.ts [--apply]
 *
 * Remplace les blocs seulement s'ils ne sont pas déjà ces quatre carrousels (idempotent ; un réglage fait ensuite dans
 * Hooked OS n'est jamais écrasé). Les projets et preuves choisis à la main pour ces expertises sont conservés.
 * Textes descriptifs uniquement : aucun chiffre, aucun client.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const apply = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (apply && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') throw new Error('Production : PHASE2_PRODUCTION=confirme requis.')

type L = { fr: string; en: string; ar: string }
const B: { category: string; services: string[]; title: L; description: L; cta: L }[] = [
  { category: 'ads', services: ['agence-google-ads', 'google-ads', 'agence-sea'],
    title: { fr: 'Google Ads & Meta Ads', en: 'Google Ads & Meta Ads', ar: 'إعلانات Google وMeta' },
    description: { fr: 'Campagnes pilotées sur des conversions mesurées : captures authentiques des comptes publicitaires et résultats vérifiés, avec période et source.', en: 'Campaigns managed on measured conversions: authentic ad account screenshots and verified results, with period and source.', ar: 'حملات تُدار على أساس تحويلات مقاسة: لقطات حقيقية من الحسابات الإعلانية ونتائج موثقة مع الفترة والمصدر.' },
    cta: { fr: 'Découvrir Google Ads & Meta Ads', en: 'Explore Google Ads & Meta Ads', ar: 'اكتشف إعلانات Google وMeta' } },
  { category: 'seo-geo', services: ['agence-seo', 'referencement-naturel-seo'],
    title: { fr: 'SEO & GEO', en: 'SEO & GEO', ar: 'SEO و GEO' },
    description: { fr: 'Trafic organique, positions, Google Search Console, Ahrefs et visibilité dans les moteurs IA : uniquement des données réelles et datées.', en: 'Organic traffic, rankings, Google Search Console, Ahrefs and AI search visibility: real, dated data only.', ar: 'الزيارات العضوية والمراتب وGoogle Search Console وAhrefs والظهور في محركات الذكاء الاصطناعي: بيانات حقيقية ومؤرخة فقط.' },
    cta: { fr: 'Découvrir le SEO & GEO', en: 'Explore SEO & GEO', ar: 'اكتشف SEO و GEO' } },
  { category: 'web', services: ['creation-site-web', 'agence-web'],
    title: { fr: 'Sites web & e-commerce', en: 'Websites & e-commerce', ar: 'المواقع والتجارة الإلكترونية' },
    description: { fr: 'Sites vitrines et boutiques en ligne livrés pour nos clients, en version ordinateur et mobile.', en: 'Brochure websites and online stores delivered for our clients, on desktop and mobile.', ar: 'مواقع تعريفية ومتاجر إلكترونية أنجزناها لعملائنا، على الحاسوب والهاتف.' },
    cta: { fr: 'Découvrir la création de site web', en: 'Explore website design', ar: 'اكتشف إنشاء المواقع' } },
  { category: 'branding', services: ['branding-identite-visuelle', 'creation-logo'],
    title: { fr: 'Branding & identité visuelle', en: 'Branding & visual identity', ar: 'العلامة التجارية والهوية البصرية' },
    description: { fr: 'Logos, chartes graphiques, packaging et déclinaisons créatives réalisés pour nos clients.', en: 'Logos, brand guidelines, packaging and creative applications designed for our clients.', ar: 'شعارات ودلائل هوية وتغليف وتطبيقات إبداعية صممناها لعملائنا.' },
    cta: { fr: 'Découvrir le branding', en: 'Explore branding', ar: 'اكتشف الهوية البصرية' } },
]

const payload = await getPayload({ config })
type Blk = { id: string; category: string; projects?: unknown[]; visuals?: unknown[] }
const cur = (await payload.findGlobal({ slug: 'home-expertise' as never, locale: 'fr', depth: 0, overrideAccess: true })) as { blocks?: Blk[] }
const cats = (cur.blocks ?? []).map((b) => b.category).join(',')
if (cats === B.map((b) => b.category).join(',')) { console.log('= les quatre carrousels sont déjà en place : rien n’est modifié.'); process.exit(0) }
async function serviceId(slugs: string[]) {
  for (const s of slugs) {
    const r = await payload.find({ collection: 'services', where: { slug: { equals: s } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true })
    if (r.docs[0]) return { id: r.docs[0].id as number, slug: s }
  }
  return null
}
const keep = (c: string) => (cur.blocks ?? []).find((b) => b.category === c)
const blocks: Record<string, unknown>[] = []
for (const b of B) {
  const s = await serviceId(b.services)
  const k = keep(b.category)
  console.log(`${b.category.padEnd(9)} service : ${s ? `${s.slug} (${s.id})` : '— aucun lien'}${k?.projects?.length || k?.visuals?.length ? ' · sélection conservée' : ''}`)
  blocks.push({ category: b.category, enabled: true, title: b.title.fr, description: b.description.fr, ctaLabel: b.cta.fr, ...(s ? { service: s.id } : {}), projects: k?.projects ?? [], visuals: k?.visuals ?? [] })
}
console.log(`avant : ${cats || '(aucun)'} → après : ${B.map((b) => b.category).join(',')}`)
if (!apply) { console.log('(simulation : relancer avec --apply)'); process.exit(0) }
let doc = (await payload.updateGlobal({ slug: 'home-expertise' as never, locale: 'fr', depth: 0, data: { enabled: true, blocks } as never, overrideAccess: true })) as { blocks: Record<string, unknown>[] }
for (const l of ['en', 'ar'] as const) {
  doc = (await payload.updateGlobal({
    slug: 'home-expertise' as never, locale: l, depth: 0, overrideAccess: true,
    data: { blocks: doc.blocks.map((x, i) => ({ ...x, title: B[i].title[l], description: B[i].description[l], ctaLabel: B[i].cta[l] })) } as never,
  })) as { blocks: Record<string, unknown>[] }
}
console.log('✔ 4 carrousels en place (FR/EN/AR).')
await new Promise((r) => setTimeout(r, 3000))
process.exit(0)
