/**
 * Initialise les 8 blocs « expertises illustrées » de l'accueil (global home-expertise), une seule fois.
 *
 *   npx tsx scripts/home-expertise-seed.ts [--apply]
 *
 * - Ne fait rien si des blocs existent déjà (jamais d'écrasement d'un réglage fait dans Hooked OS).
 * - Textes descriptifs seulement : aucun chiffre, aucun client, aucune promesse de résultat.
 * - Aucun projet ni visuel imposé : chaque bloc choisit seul les projets APPROUVÉS de sa catégorie ; sans visuel
 *   approuvé, le bloc n'est pas affiché (rien n'est inventé pour une expertise sans preuve).
 * - Service lié : premier slug existant de la liste ; sinon pas de lien.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const apply = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (apply && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') throw new Error('Production : PHASE2_PRODUCTION=confirme requis.')

type L = { fr: string; en: string; ar: string }
const B: { category: string; services: string[]; title: L; description: L }[] = [
  { category: 'web', services: ['creation-site-web', 'agence-web'],
    title: { fr: 'Sites web et e-commerce', en: 'Websites and e-commerce', ar: 'المواقع الإلكترونية والتجارة الإلكترونية' },
    description: { fr: 'Sites vitrines, boutiques en ligne et sites multilingues conçus pour être rapides, lisibles sur mobile et faciles à faire évoluer.', en: 'Brochure websites, online stores and multilingual sites built to be fast, mobile-friendly and easy to grow.', ar: 'مواقع تعريفية ومتاجر إلكترونية ومواقع متعددة اللغات، سريعة وسهلة القراءة على الهاتف وقابلة للتطوير.' } },
  { category: 'seo-geo', services: ['agence-seo', 'referencement-naturel-seo', 'referencement-naturel'],
    title: { fr: 'SEO et visibilité dans les moteurs IA', en: 'SEO and AI search visibility', ar: 'تحسين محركات البحث والظهور في محركات الذكاء الاصطناعي' },
    description: { fr: 'Référencement naturel, SEO local et contenus structurés pour être trouvé sur Google, Google Maps et dans les réponses des assistants IA.', en: 'Organic search, local SEO and structured content to be found on Google, Google Maps and in AI assistant answers.', ar: 'السيو المحلي والمحتوى المنظم للظهور على Google وخرائط Google وفي إجابات مساعدي الذكاء الاصطناعي.' } },
  { category: 'ads', services: ['agence-google-ads', 'google-ads', 'publicite-en-ligne', 'agence-sea'],
    title: { fr: 'Publicité en ligne', en: 'Online advertising', ar: 'الإعلانات الرقمية' },
    description: { fr: 'Campagnes Google Ads et Meta Ads pilotées sur des conversions mesurées : demandes de devis, appels et ventes.', en: 'Google Ads and Meta Ads campaigns managed on measured conversions: quote requests, calls and sales.', ar: 'حملات Google Ads وMeta Ads تُدار على أساس تحويلات مقاسة: طلبات عروض الأسعار والمكالمات والمبيعات.' } },
  { category: 'social', services: ['gestion-reseaux-sociaux', 'community-management'],
    title: { fr: 'Réseaux sociaux et contenus', en: 'Social media and content', ar: 'وسائل التواصل الاجتماعي والمحتوى' },
    description: { fr: 'Ligne éditoriale, création de publications et animation des comptes de marque sur Instagram, Facebook, TikTok et LinkedIn.', en: 'Editorial line, post creation and brand account management on Instagram, Facebook, TikTok and LinkedIn.', ar: 'خط تحريري وإنشاء المنشورات وإدارة حسابات العلامة على Instagram وFacebook وTikTok وLinkedIn.' } },
  { category: 'branding', services: ['branding-identite-visuelle', 'creation-logo'],
    title: { fr: 'Branding et identité visuelle', en: 'Branding and visual identity', ar: 'العلامة التجارية والهوية البصرية' },
    description: { fr: 'Logos, chartes graphiques et déclinaisons (papeterie, packaging, signalétique, supports digitaux) qui rendent une marque reconnaissable.', en: 'Logos, brand guidelines and applications (stationery, packaging, signage, digital assets) that make a brand recognisable.', ar: 'شعارات ودلائل الهوية وتطبيقاتها (أدوات مكتبية، تغليف، لافتات، محتوى رقمي) لعلامة يسهل التعرف عليها.' } },
  { category: 'audiovisual', services: ['production-video', 'production-audiovisuelle'],
    title: { fr: 'Vidéo et photographie', en: 'Video and photography', ar: 'الفيديو والتصوير' },
    description: { fr: 'Tournages, montage, motion design, vidéos courtes pour les réseaux et photographie de produits.', en: 'Shoots, editing, motion design, short-form social videos and product photography.', ar: 'تصوير ومونتاج وموشن ديزاين وفيديوهات قصيرة لوسائل التواصل وتصوير المنتجات.' } },
  { category: 'ai-crm', services: ['automatisation-marketing', 'agence-ia', 'intelligence-artificielle-marketing', 'crm'],
    title: { fr: 'IA, automatisation et CRM', en: 'AI, automation and CRM', ar: 'الذكاء الاصطناعي والأتمتة وإدارة العملاء' },
    description: { fr: 'Suivi des demandes, automatisations et outils IA pour répondre plus vite aux prospects et mesurer ce qui génère des clients.', en: 'Lead tracking, automations and AI tools to answer prospects faster and measure what brings in customers.', ar: 'تتبع الطلبات والأتمتة وأدوات الذكاء الاصطناعي للرد على العملاء المحتملين بسرعة وقياس ما يجلب العملاء.' } },
  { category: 'strategy', services: ['strategie-digitale', 'strategie-marketing-digital', 'conseil-marketing-digital'],
    title: { fr: 'Stratégie marketing', en: 'Marketing strategy', ar: 'استراتيجية التسويق' },
    description: { fr: 'Audit, positionnement et plan d’action priorisé selon vos objectifs commerciaux et votre budget.', en: 'Audit, positioning and an action plan prioritised by your business goals and budget.', ar: 'تدقيق وتموضع وخطة عمل مرتبة حسب أهدافك التجارية وميزانيتك.' } },
]
const SECTION = { eyebrow: { fr: 'Nos expertises', en: 'Our expertise', ar: 'خبراتنا' }, title: { fr: 'Des expertises illustrées par de vraies réalisations', en: 'Expertise shown through real client work', ar: 'خبرات تُظهرها أعمال حقيقية لعملائنا' } }

const payload = await getPayload({ config })
const cur = (await payload.findGlobal({ slug: 'home-expertise' as never, locale: 'fr', depth: 0, overrideAccess: true })) as { blocks?: unknown[] }
if ((cur.blocks ?? []).length) {
  console.log(`= ${cur.blocks!.length} bloc(s) déjà présents : rien n'est modifié.`)
  process.exit(0)
}
async function serviceId(slugs: string[]) {
  for (const s of slugs) {
    const r = await payload.find({ collection: 'services', where: { slug: { equals: s } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true })
    if (r.docs[0]) return { id: r.docs[0].id as number, slug: s }
  }
  return null
}
const blocks: Record<string, unknown>[] = []
for (const b of B) {
  const s = await serviceId(b.services)
  console.log(`${b.category.padEnd(12)} service : ${s ? s.slug + ' (' + s.id + ')' : '— aucun lien'}`)
  blocks.push({ category: b.category, enabled: true, title: b.title.fr, description: b.description.fr, ...(s ? { service: s.id } : {}) })
}
if (!apply) { console.log('(simulation : relancer avec --apply)'); process.exit(0) }
let doc = (await payload.updateGlobal({ slug: 'home-expertise' as never, locale: 'fr', data: { enabled: true, eyebrow: SECTION.eyebrow.fr, title: SECTION.title.fr, blocks } as never, overrideAccess: true })) as { blocks: { id: string }[] }
for (const l of ['en', 'ar'] as const) {
  const ids = doc.blocks.map((x) => x.id)
  doc = (await payload.updateGlobal({
    slug: 'home-expertise' as never, locale: l, overrideAccess: true,
    data: { eyebrow: SECTION.eyebrow[l], title: SECTION.title[l], blocks: doc.blocks.map((x, i) => ({ ...x, id: ids[i], title: B[i].title[l], description: B[i].description[l] })) } as never,
  })) as { blocks: { id: string }[] }
}
console.log(`✔ ${blocks.length} blocs créés (FR/EN/AR). Affichés seulement quand un projet approuvé de la catégorie a un visuel autorisé.`)
process.exit(0)
