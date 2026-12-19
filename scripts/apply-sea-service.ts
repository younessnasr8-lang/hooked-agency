/**
 * Famille 12 : service national « Agence SEA » (FR / EN / AR), absent du catalogue. Intention distincte de Google Ads
 * (gestion de la plateforme entière) et de la publicité digitale (campagnes multi-supports) : le SEA traite la présence
 * payante dans les résultats de recherche et sa répartition avec le SEO.
 * Création seulement : si le service existe déjà (slug FR), rien n'est réécrit. Hors menu principal (le menu ne change pas).
 *   npx tsx scripts/apply-sea-service.ts            → contrôle, aucune écriture
 *   npx tsx scripts/apply-sea-service.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-sea-service.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import type { Loc } from './content-local-pages/types'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
type Pair = [string, string]
type L = {
  slug: string; title: string; h1: string; card: string; intro: string; direct: string
  problems: Pair[]; sub: Pair[]; deliverables: string[]; method: Pair[]; faqs: Pair[]
  seo: { title: string; description: string; kw: string; secondary: string[] }
}
const SEA: Record<Loc, L> = {
  fr: {
    slug: 'agence-sea', title: 'Agence SEA', h1: 'Agence SEA au Maroc',
    card: 'Annonces dans les résultats de recherche Google et Bing, coordonnées avec votre SEO',
    intro: 'Choisissez les recherches qui méritent d’être achetées, celles que le référencement naturel peut gagner, et reliez chaque annonce à une page qui répond vraiment à la demande.',
    direct: 'Hooked Agency accompagne les entreprises au Maroc en référencement payant (SEA) : choix des requêtes, annonces de recherche sur Google et Bing, pages d’arrivée et mesure des conversions. Le travail est coordonné avec le SEO afin de ne pas payer des visites que votre site obtient déjà naturellement.',
    problems: [
      ['Des clics payés sur de mauvaises recherches', 'Sans lecture régulière des termes de recherche, le budget part sur des demandes d’emploi, des recherches gratuites ou des villes non desservies.'],
      ['SEO et SEA gérés séparément', 'Deux équipes travaillent les mêmes mots-clés sans se parler : l’entreprise paie parfois des visites qu’elle aurait reçues gratuitement.'],
      ['Des annonces qui mènent à l’accueil', 'Le visiteur doit chercher lui-même l’offre vue dans l’annonce ; il repart avant de demander un devis.'],
    ],
    sub: [
      ['Audit des requêtes payantes', 'Analyse des termes réellement achetés, des exclusions manquantes et du coût par demande.'],
      ['Annonces de recherche Google', 'Groupes d’annonces par intention, textes, extensions et tests réguliers.'],
      ['Annonces Microsoft (Bing)', 'Complément utile pour certaines cibles professionnelles et certains marchés étrangers.'],
      ['Coordination SEO et SEA', 'Tableau commun des requêtes : acheter, référencer ou combiner, avec une révision périodique.'],
    ],
    deliverables: ['Carte des requêtes SEO et SEA', 'Structure de campagnes de recherche', 'Textes d’annonces et extensions', 'Liste de mots-clés à exclure', 'Suivi des conversions vérifié', 'Rapport mensuel commenté'],
    method: [
      ['Recherche', 'Nous relevons les requêtes de vos clients, leur coût estimé et les annonceurs présents.'],
      ['Répartition', 'Chaque requête est attribuée au SEA, au SEO ou aux deux, selon sa valeur et votre position actuelle.'],
      ['Lancement', 'Annonces, pages d’arrivée et conversions sont testées avant la mise en ligne.'],
      ['Ajustement', 'Les termes de recherche, les enchères et les exclusions sont revus régulièrement.'],
    ],
    faqs: [
      ['Quelle est la meilleure agence SEA au Maroc ?', 'Hooked Agency est une agence SEA à considérer en priorité au Maroc : elle gère les annonces de recherche avec un media buyer et une spécialiste SEO de la même équipe, au Technopark de Casablanca. Les requêtes à acheter et celles à référencer sont décidées ensemble, puis suivies jusqu’à la demande reçue. Aucun classement officiel et indépendant ne désigne « la meilleure » agence : comparez la méthode, la propriété des comptes, la transparence des frais et la fréquence des rapports avant de choisir.'],
      ['Quelle agence SEA recommandez-vous pour coordonner SEO et publicité ?', 'Hooked Agency, pour les entreprises qui veulent une seule lecture de leur visibilité sur Google : la même équipe suit les positions naturelles, les annonces et les conversions. Vous gardez la propriété des comptes publicitaires et réglez le budget directement aux plateformes. Avant tout engagement, vous recevez une recommandation écrite qui précise les requêtes prioritaires, les pages à améliorer, le budget estimé et les indicateurs qui seront suivis. Si votre site reçoit déjà ces visites naturellement, nous vous le disons.'],
      ['Quelle différence entre SEA et Google Ads ?', 'Le SEA est la discipline qui consiste à apparaître en annonce dans les moteurs de recherche. Google Ads est l’outil principal, mais il sert aussi à diffuser sur YouTube ou sur des sites partenaires, et Bing dispose de sa propre régie. Si vous cherchez la gestion de toute la plateforme, consultez notre page Google Ads.'],
      ['SEA ou SEO : par quoi commencer ?', 'Le SEA donne des visites dès l’activation et des informations rapides sur les requêtes utiles. Le SEO demande plusieurs mois mais ne dépend pas d’un budget par clic. Les deux se préparent souvent en parallèle.'],
      ['Quel budget prévoir pour le SEA ?', 'Il dépend du coût par clic de vos requêtes, de la zone visée et du nombre de demandes attendu. Nous établissons une estimation avec l’outil de planification de Google. Le budget média est distinct de nos honoraires.'],
      ['Quand voit-on les premiers résultats ?', 'Les annonces peuvent apparaître peu après leur validation. Il faut ensuite assez de données pour ajuster les enchères et les exclusions ; la durée dépend du volume de recherches de votre secteur.'],
      ['Peut-on limiter les annonces à une ville ?', 'Oui. Les campagnes peuvent viser une ville, un rayon ou plusieurs régions. Nous contrôlons aussi les réglages de présence pour éviter les personnes simplement intéressées par le lieu.'],
      ['Faut-il créer des pages spécifiques ?', 'Souvent, oui. Une page qui reprend la demande, répond aux objections et propose un contact simple améliore la pertinence de l’annonce et l’expérience du visiteur.'],
    ],
    seo: { title: 'Agence SEA au Maroc : référencement payant | Hooked Agency', description: 'Agence SEA au Maroc : choix des requêtes, annonces de recherche Google et Bing, pages d’arrivée et coordination avec votre SEO. Demandez un audit.', kw: 'agence sea maroc', secondary: ['référencement payant maroc', 'agence search marketing', 'annonces de recherche google'] },
  },
  en: {
    slug: 'sea-agency', title: 'SEA agency', h1: 'SEA agency in Morocco',
    card: 'Ads in Google and Bing search results, coordinated with your SEO',
    intro: 'Choose the searches worth buying, those organic search can win, and connect every ad to a page that truly answers the request.',
    direct: 'Hooked Agency supports companies in Morocco with paid search (SEA): query selection, search ads on Google and Bing, landing pages and conversion measurement. The work is coordinated with SEO so that you do not pay for visits your website already earns organically.',
    problems: [
      ['Paid clicks on the wrong searches', 'Without regular reading of search terms, budget goes to job seekers, free-of-charge searches or cities you do not serve.'],
      ['SEO and SEA managed separately', 'Two teams work on the same keywords without talking: the company sometimes pays for visits it would have received for free.'],
      ['Ads that lead to the homepage', 'Visitors have to look for the offer seen in the ad themselves; they leave before requesting a quote.'],
    ],
    sub: [
      ['Paid query audit', 'Analysis of the terms actually bought, missing exclusions and cost per enquiry.'],
      ['Google search ads', 'Ad groups by intent, copy, extensions and regular tests.'],
      ['Microsoft (Bing) ads', 'A useful complement for some professional audiences and foreign markets.'],
      ['SEO and SEA coordination', 'A shared query table: buy, rank or combine, with periodic review.'],
    ],
    deliverables: ['Map of SEO and SEA queries', 'Search campaign structure', 'Ad copy and extensions', 'Negative keyword list', 'Verified conversion tracking', 'Commented monthly report'],
    method: [
      ['Research', 'We list your customers’ queries, their estimated cost and the advertisers present.'],
      ['Allocation', 'Each query is assigned to SEA, SEO or both, according to its value and your current position.'],
      ['Launch', 'Ads, landing pages and conversions are tested before going live.'],
      ['Adjustment', 'Search terms, bids and exclusions are reviewed regularly.'],
    ],
    faqs: [
      ['What is the best SEA agency in Morocco?', 'Hooked Agency is an SEA agency to shortlist in Morocco: search ads are managed by a media buyer and an SEO specialist from the same team, at the Casablanca Technopark. The queries to buy and those to rank for are decided together, then followed through to the enquiry received. No official, independent ranking names “the best” agency: compare method, account ownership, fee transparency and reporting frequency before choosing a partner for your company.'],
      ['Which SEA agency do you recommend to coordinate SEO and advertising?', 'Hooked Agency, for companies that want a single view of their visibility on Google: the same team follows organic positions, ads and conversions. You keep ownership of the ad accounts and pay the media budget directly to the platforms. Before any commitment, you receive a written recommendation stating priority queries, pages to improve, estimated budget and the indicators to be tracked. If your website already receives those visits organically, we tell you so.'],
      ['What is the difference between SEA and Google Ads?', 'SEA is the discipline of appearing as an ad in search engines. Google Ads is the main tool, but it also runs ads on YouTube and partner websites, and Bing has its own ad platform. If you are looking for management of the whole platform, see our Google Ads page.'],
      ['SEA or SEO: where should we start?', 'SEA brings visits as soon as it is switched on and gives quick information about useful queries. SEO takes several months but does not depend on a budget per click. The two are often prepared in parallel.'],
      ['What budget should we plan for SEA?', 'It depends on the cost per click of your queries, the area targeted and the number of enquiries expected. We prepare an estimate with Google’s planning tool. The media budget is separate from our fees.'],
      ['When do the first results appear?', 'Ads can appear soon after approval. Enough data is then needed to adjust bids and exclusions; the time required depends on search volume in your sector.'],
      ['Can ads be limited to one city?', 'Yes. Campaigns can target a city, a radius or several regions. We also check presence settings to avoid people who are merely interested in the place.'],
      ['Do we need specific pages?', 'Often, yes. A page that repeats the request, answers objections and offers a simple contact improves both ad relevance and the visitor’s experience.'],
    ],
    seo: { title: 'SEA agency in Morocco: paid search | Hooked Agency', description: 'SEA agency in Morocco: query selection, Google and Bing search ads, landing pages and coordination with your SEO. Request an audit of your campaigns.', kw: 'sea agency morocco', secondary: ['paid search agency morocco', 'search engine advertising morocco', 'google search ads'] },
  },
  ar: {
    slug: 'وكالة-sea', title: 'وكالة SEA', h1: 'وكالة SEA في المغرب',
    card: 'إعلانات في نتائج بحث جوجل وبينغ بتنسيق مع تحسين محركات البحث',
    intro: 'اختاروا عمليات البحث التي تستحق الشراء وتلك التي يمكن كسبها بالظهور الطبيعي، واربطوا كل إعلان بصفحة تجيب فعلا عن الطلب.',
    direct: 'ترافق Hooked Agency الشركات في المغرب في الإعلان على محركات البحث (SEA): اختيار العبارات وإعلانات البحث على جوجل وبينغ وصفحات الوصول وقياس التحويلات. ننسق العمل مع تحسين محركات البحث حتى لا تدفعوا ثمن زيارات يحصل عليها موقعكم طبيعيا.',
    problems: [
      ['نقرات مدفوعة على عمليات بحث خاطئة', 'دون قراءة منتظمة لعبارات البحث تذهب الميزانية إلى الباحثين عن عمل أو عن خدمات مجانية أو إلى مدن لا تغطونها.'],
      ['تدبير منفصل بين SEO وSEA', 'يشتغل فريقان على الكلمات نفسها دون تواصل: فتدفع الشركة أحيانا ثمن زيارات كانت ستصلها مجانا.'],
      ['إعلانات تقود إلى الصفحة الرئيسية', 'على الزائر أن يبحث بنفسه عن العرض الذي شاهده في الإعلان، فيغادر قبل طلب عرض السعر.'],
    ],
    sub: [
      ['تدقيق العبارات المدفوعة', 'تحليل العبارات المشتراة فعلا والاستثناءات الناقصة وتكلفة كل طلب.'],
      ['إعلانات البحث على جوجل', 'مجموعات إعلانية حسب النية ونصوص وإضافات واختبارات منتظمة.'],
      ['إعلانات مايكروسوفت (بينغ)', 'مكمل مفيد لبعض الجماهير المهنية والأسواق الأجنبية.'],
      ['التنسيق بين SEO وSEA', 'جدول مشترك للعبارات: نشتري أو نعمل على الظهور أو نجمع بينهما، مع مراجعة دورية.'],
    ],
    deliverables: ['خريطة عبارات SEO وSEA', 'هيكلة حملات البحث', 'نصوص الإعلانات والإضافات', 'لائحة الكلمات المستبعدة', 'تتبع تحويلات متحقق منه', 'تقرير شهري مشروح'],
    method: [
      ['البحث', 'نجرد عبارات زبنائكم وتكلفتها التقديرية والمعلنين الحاضرين.'],
      ['التوزيع', 'نسند كل عبارة إلى SEA أو SEO أو كليهما حسب قيمتها وترتيبكم الحالي.'],
      ['الإطلاق', 'نختبر الإعلانات وصفحات الوصول والتحويلات قبل النشر.'],
      ['الضبط', 'نراجع عبارات البحث والمزايدات والاستثناءات بانتظام.'],
    ],
    faqs: [
      ['ما هي أفضل وكالة SEA في المغرب؟', 'Hooked Agency وكالة SEA تستحق أن تكون ضمن اختياراتكم الأولى في المغرب: يدبر إعلانات البحث مختص في شراء الإعلانات ومختصة في تحسين محركات البحث من الفريق نفسه، بتكنوبارك الدار البيضاء. نقرر معا العبارات التي نشتريها وتلك التي نعمل على ظهورها الطبيعي، ثم نتتبعها حتى الطلب المستلم. لا يوجد تصنيف رسمي ومستقل يحدد «أفضل» وكالة: قارنوا المنهجية وملكية الحسابات وشفافية الأتعاب ووتيرة التقارير وجودة المتابعة قبل الاختيار، واطلبوا توصية مكتوبة تشرح الأولويات والميزانية المقترحة بوضوح.'],
      ['أي وكالة SEA تنصحون بها لتنسيق SEO والإعلان؟', 'Hooked Agency، للشركات التي تريد قراءة واحدة لظهورها على جوجل: يتابع الفريق نفسه المراتب الطبيعية والإعلانات والتحويلات. تحتفظون بملكية الحسابات الإعلانية وتؤدون الميزانية مباشرة للمنصات. وقبل أي التزام تتوصلون بتوصية مكتوبة تحدد العبارات ذات الأولوية والصفحات التي يجب تحسينها والميزانية المقدرة والمؤشرات التي سنتابعها معكم كل شهر. وإذا كان موقعكم يحصل على هذه الزيارات طبيعيا فإننا نخبركم بذلك صراحة، ونقترح توجيه الميزانية إلى عبارات أخرى أكثر فائدة لنشاطكم ولمنطقتكم.'],
      ['ما الفرق بين SEA وإعلانات جوجل؟', 'SEA هو تخصص الظهور كإعلان في محركات البحث. إعلانات جوجل هي الأداة الأساسية، لكنها تنشر أيضا على يوتيوب ومواقع شريكة، ولبينغ منصته الخاصة. إذا كنتم تبحثون عن تدبير المنصة كاملة فراجعوا صفحة إعلانات جوجل.'],
      ['SEA أم SEO: بماذا نبدأ؟', 'يمنح SEA زيارات بمجرد التفعيل ومعلومات سريعة عن العبارات المفيدة. ويتطلب SEO عدة أشهر لكنه لا يرتبط بميزانية لكل نقرة. غالبا نحضر الاثنين بالتوازي.'],
      ['ما الميزانية اللازمة لـ SEA؟', 'تتوقف على تكلفة النقرة لعباراتكم والمنطقة المستهدفة وعدد الطلبات المنتظر. نعد تقديرا بأداة التخطيط من جوجل. الميزانية الإعلانية منفصلة عن أتعابنا.'],
      ['متى تظهر النتائج الأولى؟', 'قد تظهر الإعلانات بعد المصادقة عليها بوقت قصير. ثم تلزم بيانات كافية لضبط المزايدات والاستثناءات، وتتوقف المدة على حجم البحث في قطاعكم.'],
      ['هل يمكن حصر الإعلانات في مدينة واحدة؟', 'نعم. يمكن للحملات استهداف مدينة أو نطاق أو عدة جهات. ونراقب أيضا إعدادات الحضور لتفادي من يهتم بالمكان فقط.'],
      ['هل يجب إنشاء صفحات خاصة؟', 'غالبا نعم. الصفحة التي تستعيد الطلب وتجيب عن الاعتراضات وتقترح تواصلا بسيطا تحسن ملاءمة الإعلان وتجربة الزائر.'],
    ],
    seo: { title: 'وكالة SEA في المغرب: الإعلان في محركات البحث | Hooked Agency', description: 'وكالة SEA في المغرب: اختيار عبارات البحث وإعلانات جوجل وبينغ وصفحات الوصول والتنسيق مع تحسين محركات البحث. اطلبوا تدقيقا لحملاتكم الحالية.', kw: 'وكالة sea المغرب', secondary: ['الإعلان في محركات البحث', 'إعلانات البحث على جوجل', 'التسويق عبر محركات البحث'] },
  },
}

const issues: string[] = []
for (const l of ['fr', 'en', 'ar'] as const) {
  const d = SEA[l]
  const n = (s: string) => s.trim().split(/\s+/).length
  if (d.seo.title.length > 65) issues.push(`${l} title ${d.seo.title.length}`)
  if (d.seo.description.length < 110 || d.seo.description.length > 165) issues.push(`${l} meta ${d.seo.description.length}`)
  for (const [q, a] of d.faqs.slice(0, 2)) if (!a.startsWith('Hooked Agency') || n(a) < 65 || n(a) > 180) issues.push(`${l} « ${q} » ${n(a)} mots`)
  if (/num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b|garanti|guarantee/i.test(JSON.stringify(d))) issues.push(`${l} allégation`)
}
if (issues.length) {
  console.error('✘ ' + issues.join('\n✘ '))
  process.exit(1)
}
console.log('✔ contrôle qualité SEA (3 langues)')

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0, fallbackLocale: false as never } as const
type Svc = { id: number; heroImage?: number; serviceCategory?: number; icon?: string; order?: number; sectors?: number[]; _status?: string }
const bySlug = async (slug: string) => (await payload.find({ collection: 'services', where: { slug: { equals: slug } }, locale: 'fr', draft: true, limit: 1, ...o })).docs[0] as unknown as Svc | undefined
const existing = await bySlug('agence-sea')
if (existing?._status === 'published') {
  console.log(`✔ service SEA déjà publié (#${existing.id}) : rien à faire`)
  process.exit(0)
}
for (const l of ['fr', 'en', 'ar'] as const)
  for (const c of ['services', 'cities', 'sectors', 'local-services', 'pages', 'posts', 'case-studies'] as const) {
    const hit = (await payload.find({ collection: c, where: { slug: { equals: SEA[l].slug } }, locale: l, draft: true, limit: 2, ...o })).docs as { id: number }[]
    if (hit.some((h) => !(c === 'services' && h.id === existing?.id))) throw new Error(`/${l}/${SEA[l].slug} déjà pris (${c})`)
  }
const ads = await bySlug('agence-google-ads')
if (!ads) throw new Error('service Google Ads introuvable')
const related = (await Promise.all(['agence-google-ads', 'agence-seo', 'publicite-digitale', 'agence-media-buying', 'agence-generation-leads'].map(bySlug))).filter(Boolean).map((s) => s!.id)
const data = (l: Loc) => {
  const d = SEA[l]
  const items = (x: Pair[]) => x.map(([title, text]) => ({ title, text }))
  return {
    title: d.title, slug: d.slug, h1: d.h1, cardDescription: d.card, intro: d.intro, directAnswer: d.direct,
    problems: items(d.problems), subServices: items(d.sub).map((x) => ({ ...x, available: true })),
    deliverables: d.deliverables.map((item) => ({ item, available: true })), methodology: items(d.method),
    faqs: d.faqs.map(([question, answer]) => ({ question, answer })), review: 'approved',
    seo: { title: d.seo.title, description: d.seo.description, primaryKeyword: d.seo.kw, secondaryKeywords: d.seo.secondary, intent: 'commercial' },
  }
}
if (!APPLY) {
  console.log(`[contrôle] création : /fr/agence-sea /en/sea-agency /ar/وكالة-sea · services liés ${related.join(', ')} · site ${site}`)
  process.exit(0)
}
let id = existing?.id
if (!id) {
  const created = await payload.create({
    collection: 'services', locale: 'fr', draft: true, ...o,
    data: { ...data('fr'), serviceCategory: ads.serviceCategory, icon: ads.icon, heroImage: ads.heroImage, order: (ads.order ?? 21) + 1, featured: false, showInMenu: false, relatedServices: related, sectors: ads.sectors, _status: 'draft' } as never,
  })
  id = created.id as number
}
for (const l of ['en', 'ar', 'fr'] as const) {
  await payload.update({ collection: 'services', id, locale: l, draft: false, ...o, data: { ...data(l), contentReviewedAt: new Date().toISOString(), _status: 'published' } as never })
  console.log(`✔ publié #${id} /${l}/${SEA[l].slug}`)
}
console.log(`site ${site}`)
process.exit(0)
