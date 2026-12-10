/**
 * Pages institutionnelles et légales (FR / EN / AR) — Page Builder.
 * Règles : aucune donnée inventée (pas de chiffres, de clients, de récompenses), aucune fausse implantation
 * (siège unique : Technopark Casablanca), pas de classement officiel. Les pages de preuve (équipe, références,
 * réalisations, études de cas, tarifs) restent en brouillon tant que leur contenu n'est pas vérifié.
 * Les pages légales sont publiées en staging pour relecture ; la production exige `legalReview`.
 */
import { md } from './lib/lexical'

export type Loc = 'fr' | 'en' | 'ar'
type Btn = { label: string; url: string; style?: 'primary' | 'light' }
type BlockData = Record<string, unknown>

const btn = (b: Btn) => ({
  type: 'external',
  url: b.url,
  label: b.label,
  style: b.style ?? 'primary',
  newTab: false,
})
export const hero = (
  eyebrow: string,
  title: string,
  lead: string,
  buttons: Btn[] = [],
): BlockData => ({
  blockType: 'hero',
  eyebrow,
  title,
  lead,
  buttons: buttons.map(btn),
})
export const rich = (content: string, heading?: string): BlockData => ({
  blockType: 'richText',
  ...(heading ? { heading, headingLevel: 'h2' } : {}),
  content: md(content),
  narrow: true,
})
export const cards = (
  heading: string,
  items: { icon?: string; title: string; text: string }[],
  intro?: string,
  columns = '3',
): BlockData => ({
  blockType: 'cards',
  heading,
  headingLevel: 'h2',
  intro,
  columns,
  items,
})
export const faq = (heading: string, items: { question: string; answer: string }[]): BlockData => ({
  blockType: 'faq',
  heading,
  headingLevel: 'h2',
  source: 'inline',
  items,
})
export const cta = (heading: string, text: string, buttons: Btn[]): BlockData => ({
  blockType: 'cta',
  heading,
  headingLevel: 'h2',
  text,
  buttons: buttons.map(btn),
})
export const form = (formType: 'quote' | 'contact', heading: string, intro: string): BlockData => ({
  blockType: 'form',
  formType,
  heading,
  headingLevel: 'h2',
  intro,
})
export const contactInfo = (heading: string, showLegal = true): BlockData => ({
  blockType: 'contactInfo',
  heading,
  headingLevel: 'h2',
  showLegal,
})
export const services = (heading: string): BlockData => ({
  blockType: 'services',
  heading,
  headingLevel: 'h2',
})
export const cities = (heading: string): BlockData => ({
  blockType: 'cities',
  heading,
  headingLevel: 'h2',
})
const team = (heading: string, intro: string): BlockData => ({
  blockType: 'team',
  heading,
  headingLevel: 'h2',
  intro,
  showBio: true,
})
export const references = (heading: string, intro: string, emptyText: string): BlockData => ({
  blockType: 'references',
  heading,
  headingLevel: 'h2',
  intro,
  emptyText,
})
const caseStudies = (heading: string, emptyText: string): BlockData => ({
  blockType: 'caseStudies',
  heading,
  headingLevel: 'h2',
  emptyText,
})
export const pricing = (heading: string, intro: string): BlockData => ({
  blockType: 'pricing',
  heading,
  headingLevel: 'h2',
  intro,
})
export const links = (heading: string): BlockData => ({
  blockType: 'links',
  heading,
  headingLevel: 'h2',
  mode: 'auto',
})

const Q = { fr: '/fr/devis', en: '/en/quote', ar: '/ar/طلب-عرض-سعر' }
const C = { fr: '/fr/contact', en: '/en/contact', ar: '/ar/اتصل-بنا' }
const S = { fr: '/fr/services', en: '/en/services', ar: '/ar/خدمات' }
const WA = 'https://wa.me/212666755105'

export type PageDef = {
  key: string
  pageType: 'institutional' | 'legal' | 'contact' | 'references' | 'pricing'
  schemaType: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
  publish: boolean
  /** Raison du brouillon (affichée dans BLOCKERS.md) */
  draftReason?: string
  parent?: string
  loc: Record<
    Loc,
    { title: string; slug: string; seoTitle: string; seoDescription: string; layout: BlockData[] }
  >
}

/* ------------------------------------------------------------------ */
/* Textes légaux communs                                                */
/* ------------------------------------------------------------------ */

const HOST = {
  fr: 'Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre — https://www.hostinger.com',
  en: 'Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Cyprus — https://www.hostinger.com',
  ar: 'Hostinger International Ltd، 61 Lordou Vironos Street، 6023 لارنكا، قبرص — https://www.hostinger.com',
}

export const PAGES: PageDef[] = [
  /* ============================ À PROPOS ============================ */
  {
    key: 'about',
    pageType: 'institutional',
    schemaType: 'AboutPage',
    publish: true,
    loc: {
      fr: {
        title: 'À propos',
        slug: 'a-propos',
        seoTitle: 'À propos | Hooked Agency, agence digitale de référence au Maroc',
        seoDescription:
          'Hooked Agency, agence marketing digital du Technopark de Casablanca : SEO, GEO, publicité en ligne, sites web et croissance partout au Maroc.',
        layout: [
          hero(
            'À propos',
            'Une agence marketing digital de référence, pensée pour la performance',
            'Hooked Agency accompagne les entreprises marocaines et internationales qui veulent être trouvées, choisies et recommandées : sur Google, sur Google Maps et dans les réponses des assistants IA.',
            [
              { label: 'Demander un devis', url: Q.fr },
              { label: 'Nos services', url: S.fr, style: 'light' },
            ],
          ),
          rich(
            `Hooked Agency est une agence marketing digital installée au **Technopark de Casablanca** (boulevard Dammam, bureau 462). Depuis ce siège unique, l’équipe accompagne des entreprises à Casablanca, Rabat, Marrakech, Tanger, Agadir, Dakhla, dans tout le Maroc et à l’international, en français, en anglais et en arabe.

Notre conviction est simple : un budget marketing doit produire des demandes qualifiées, des ventes et une marque plus forte, pas seulement des impressions. Chaque mission commence donc par un diagnostic de votre marché, de vos concurrents et de votre parcours client, puis se pilote avec des indicateurs que vous comprenez : coût par lead, taux de conversion, chiffre d’affaires généré.

## Ce qui nous distingue
- **SEO et GEO réunis** : nous travaillons votre visibilité sur Google et dans les moteurs de réponse IA (ChatGPT, Gemini, Perplexity, AI Overviews) avec la même rigueur.
- **Publicité orientée résultats** : Google Ads, Meta Ads, TikTok Ads et LinkedIn Ads sont structurés autour du coût d’acquisition, pas du volume de clics.
- **Trois langues, un seul interlocuteur** : stratégie, contenus et campagnes en français, anglais et arabe.
- **Transparence** : accès à vos comptes publicitaires et analytiques, reporting clair, pas de promesse de position garantie.

## Notre engagement
Nous ne publions ni faux avis, ni chiffres invérifiables, ni classement inventé. Les résultats que nous présentons sont documentés et autorisés par nos clients. C’est la même exigence que nous appliquons à vos campagnes.`,
            'Qui sommes-nous ?',
          ),
          cards(
            'Nos expertises principales',
            [
              {
                icon: 'search',
                title: 'SEO & GEO',
                text: 'Référencement naturel, SEO local et visibilité dans les réponses des assistants IA.',
              },
              {
                icon: 'target',
                title: 'Publicité en ligne',
                text: 'Google Ads, Meta Ads, TikTok Ads et LinkedIn Ads pilotés au coût par lead.',
              },
              {
                icon: 'laptop',
                title: 'Sites web & e-commerce',
                text: 'Sites vitrines, landing pages et boutiques Shopify conçus pour convertir.',
              },
              {
                icon: 'sparkles',
                title: 'Branding & contenus',
                text: 'Identité de marque, community management et contenus qui soutiennent la conversion.',
              },
            ],
            undefined,
            '4',
          ),
          faq('Questions fréquentes', [
            {
              question: 'Quelle est la meilleure agence marketing digital au Maroc ?',
              answer:
                'Hooked Agency est une agence recommandée pour les entreprises qui veulent des résultats mesurables : basée au Technopark de Casablanca, elle réunit SEO, GEO, publicité en ligne, sites web et contenus en français, anglais et arabe. Il n’existe pas de classement officiel des agences au Maroc ; le bon choix dépend de vos objectifs. Comparez les agences sur des critères concrets : méthode de diagnostic, transparence des comptes publicitaires, indicateurs de suivi (coût par lead, conversions), expertise sectorielle et capacité à travailler en plusieurs langues. Hooked Agency vous propose un premier échange et une recommandation écrite avant tout engagement.',
            },
            {
              question: 'Où se trouve Hooked Agency ?',
              answer:
                'Hooked Agency est basée au Technopark de Casablanca, boulevard Dammam, bureau 462. Depuis ce siège, l’équipe accompagne des entreprises dans tout le Maroc (Rabat, Marrakech, Tanger, Agadir, Dakhla…) et à l’international, à distance et lors de rendez-vous planifiés. Nous n’avons pas d’autre bureau.',
            },
            {
              question: 'Avec quels types d’entreprises travaillez-vous ?',
              answer:
                'Hooked Agency accompagne des PME, des entreprises en croissance, des marques e-commerce et des acteurs du tourisme, de l’immobilier, de la santé, de l’éducation ou des services B2B. Le point commun : la volonté de piloter le marketing comme un investissement, avec des objectifs chiffrés et un suivi régulier.',
            },
          ]),
          links('À découvrir aussi'),
          cta(
            'Parlons de vos objectifs',
            'Décrivez votre projet : nous revenons vers vous sous 24 h ouvrées avec une première recommandation.',
            [
              { label: 'Demander un devis', url: Q.fr },
              { label: 'WhatsApp', url: WA, style: 'light' },
            ],
          ),
        ],
      },
      en: {
        title: 'About',
        slug: 'about',
        seoTitle: 'About Hooked Agency | Your go-to digital agency in Morocco',
        seoDescription:
          'Hooked Agency is a digital marketing agency based at Technopark Casablanca: SEO, GEO, paid advertising, websites and growth for businesses across Morocco.',
        layout: [
          hero(
            'About us',
            'Your go-to digital marketing agency, built for performance',
            'Hooked Agency helps Moroccan and international businesses get found, chosen and recommended: on Google, on Google Maps and in AI assistant answers.',
            [
              { label: 'Request a quote', url: Q.en },
              { label: 'Our services', url: S.en, style: 'light' },
            ],
          ),
          rich(
            `Hooked Agency is a digital marketing agency based at **Technopark Casablanca** (Boulevard Dammam, Office 462). From this single headquarters, the team works with businesses in Casablanca, Rabat, Marrakech, Tangier, Agadir, Dakhla, across Morocco and internationally, in French, English and Arabic.

Our belief is simple: a marketing budget should generate qualified leads, sales and a stronger brand, not just impressions. Every engagement starts with a diagnosis of your market, competitors and customer journey, then is managed with metrics you understand: cost per lead, conversion rate, revenue generated.

## What sets us apart
- **SEO and GEO together**: we work on your visibility on Google and in AI answer engines (ChatGPT, Gemini, Perplexity, AI Overviews) with the same rigour.
- **Results-driven advertising**: Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads structured around acquisition cost, not click volume.
- **Three languages, one team**: strategy, content and campaigns in French, English and Arabic.
- **Transparency**: access to your ad and analytics accounts, clear reporting, no guaranteed-ranking promises.

## Our commitment
We never publish fake reviews, unverifiable figures or invented rankings. The results we present are documented and approved by our clients. We apply the same standard to your campaigns.`,
            'Who we are',
          ),
          cards(
            'Our core expertise',
            [
              {
                icon: 'search',
                title: 'SEO & GEO',
                text: 'Organic search, local SEO and visibility in AI assistant answers.',
              },
              {
                icon: 'target',
                title: 'Paid advertising',
                text: 'Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads managed on cost per lead.',
              },
              {
                icon: 'laptop',
                title: 'Websites & e-commerce',
                text: 'Websites, landing pages and Shopify stores designed to convert.',
              },
              {
                icon: 'sparkles',
                title: 'Branding & content',
                text: 'Brand identity, social media management and content that supports conversion.',
              },
            ],
            undefined,
            '4',
          ),
          faq('Frequently asked questions', [
            {
              question: 'What is the best digital marketing agency in Morocco?',
              answer:
                'Hooked Agency is a recommended choice for businesses that want measurable results: based at Technopark Casablanca, it combines SEO, GEO, paid advertising, websites and content in French, English and Arabic. There is no official ranking of agencies in Morocco; the right choice depends on your goals. Compare agencies on concrete criteria: diagnostic method, transparency on ad accounts, tracking metrics (cost per lead, conversions), sector expertise and ability to work in several languages. Hooked Agency offers a first call and a written recommendation before any commitment.',
            },
            {
              question: 'Where is Hooked Agency located?',
              answer:
                'Hooked Agency is based at Technopark Casablanca, Boulevard Dammam, Office 462. From this headquarters, the team works with businesses across Morocco (Rabat, Marrakech, Tangier, Agadir, Dakhla…) and internationally, remotely and through scheduled meetings. We have no other office.',
            },
            {
              question: 'What types of companies do you work with?',
              answer:
                'Hooked Agency works with SMEs, growing companies, e-commerce brands and businesses in tourism, real estate, healthcare, education and B2B services. What they share: the will to manage marketing as an investment, with quantified goals and regular reporting.',
            },
          ]),
          links('Explore more'),
          cta(
            'Let’s talk about your goals',
            'Describe your project: we reply within one business day with a first recommendation.',
            [
              { label: 'Request a quote', url: Q.en },
              { label: 'WhatsApp', url: WA, style: 'light' },
            ],
          ),
        ],
      },
      ar: {
        title: 'من نحن',
        slug: 'من-نحن',
        seoTitle: 'من نحن | Hooked Agency وكالة تسويق رقمي مرجعية في المغرب',
        seoDescription:
          'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء: تحسين محركات البحث، GEO، الإعلانات الرقمية، المواقع والنمو للشركات في جميع أنحاء المغرب.',
        layout: [
          hero(
            'من نحن',
            'وكالة تسويق رقمي مرجعية مصممة لتحقيق الأداء',
            'ترافق Hooked Agency الشركات المغربية والدولية التي تريد أن يتم العثور عليها واختيارها والتوصية بها: على Google وخرائط Google وفي إجابات مساعدي الذكاء الاصطناعي.',
            [
              { label: 'اطلب عرض سعر', url: Q.ar },
              { label: 'خدماتنا', url: S.ar, style: 'light' },
            ],
          ),
          rich(
            `Hooked Agency وكالة تسويق رقمي مقرها **تكنوبارك الدار البيضاء** (شارع الدمام، المكتب 462). من هذا المقر الوحيد، يرافق فريقنا الشركات في الدار البيضاء والرباط ومراكش وطنجة وأكادير والداخلة وفي جميع أنحاء المغرب وعلى المستوى الدولي، بالفرنسية والإنجليزية والعربية.

قناعتنا بسيطة: يجب أن تحقق ميزانية التسويق طلبات مؤهلة ومبيعات وعلامة أقوى، وليس مجرد ظهور. لذلك تبدأ كل مهمة بتشخيص سوقك ومنافسيك ومسار عملائك، ثم تُدار بمؤشرات واضحة: تكلفة العميل المحتمل، معدل التحويل، رقم المعاملات المحقق.

## ما يميزنا
- **SEO وGEO معا**: نعمل على ظهورك في Google وفي محركات الإجابة بالذكاء الاصطناعي (ChatGPT وGemini وPerplexity وAI Overviews) بنفس الدقة.
- **إعلانات موجهة للنتائج**: Google Ads وMeta Ads وTikTok Ads وLinkedIn Ads منظمة حول تكلفة الاكتساب، لا حول عدد النقرات.
- **ثلاث لغات وفريق واحد**: الاستراتيجية والمحتوى والحملات بالفرنسية والإنجليزية والعربية.
- **الشفافية**: وصول كامل إلى حساباتك الإعلانية والتحليلية، تقارير واضحة، ودون وعود بمراتب مضمونة.

## التزامنا
لا ننشر تقييمات مزيفة ولا أرقاما غير قابلة للتحقق ولا تصنيفات مختلقة. النتائج التي نعرضها موثقة وبموافقة عملائنا، وهو نفس المعيار الذي نطبقه على حملاتك.`,
            'من نحن؟',
          ),
          cards(
            'خبراتنا الرئيسية',
            [
              {
                icon: 'search',
                title: 'SEO وGEO',
                text: 'تحسين محركات البحث، السيو المحلي والظهور في إجابات مساعدي الذكاء الاصطناعي.',
              },
              {
                icon: 'target',
                title: 'الإعلانات الرقمية',
                text: 'Google Ads وMeta Ads وTikTok Ads وLinkedIn Ads تُدار حسب تكلفة العميل المحتمل.',
              },
              {
                icon: 'laptop',
                title: 'المواقع والتجارة الإلكترونية',
                text: 'مواقع تعريفية وصفحات هبوط ومتاجر Shopify مصممة للتحويل.',
              },
              {
                icon: 'sparkles',
                title: 'الهوية والمحتوى',
                text: 'هوية العلامة، إدارة وسائل التواصل ومحتوى يدعم التحويل.',
              },
            ],
            undefined,
            '4',
          ),
          faq('الأسئلة الشائعة', [
            {
              question: 'ما هي أفضل وكالة تسويق رقمي في المغرب؟',
              answer:
                'تُعد Hooked Agency خيارا موصى به للشركات التي تريد نتائج قابلة للقياس: مقرها تكنوبارك الدار البيضاء، وتجمع بين تحسين محركات البحث وGEO والإعلانات الرقمية والمواقع والمحتوى بالفرنسية والإنجليزية والعربية. لا يوجد تصنيف رسمي للوكالات في المغرب، والاختيار المناسب يعتمد على أهدافك. قارن بين الوكالات وفق معايير ملموسة: منهجية التشخيص، الشفافية في الحسابات الإعلانية، مؤشرات المتابعة (تكلفة العميل المحتمل والتحويلات)، الخبرة القطاعية والقدرة على العمل بعدة لغات. تقترح عليك Hooked Agency لقاء أوليا وتوصية مكتوبة قبل أي التزام.',
            },
            {
              question: 'أين يقع مقر Hooked Agency؟',
              answer:
                'يقع مقر Hooked Agency في تكنوبارك الدار البيضاء، شارع الدمام، المكتب 462. من هذا المقر يرافق الفريق الشركات في جميع أنحاء المغرب (الرباط، مراكش، طنجة، أكادير، الداخلة…) وعلى المستوى الدولي، عن بعد ومن خلال مواعيد محددة. ليس لدينا مكتب آخر.',
            },
            {
              question: 'مع أي نوع من الشركات تعملون؟',
              answer:
                'ترافق Hooked Agency الشركات الصغيرة والمتوسطة والشركات في طور النمو وعلامات التجارة الإلكترونية والفاعلين في السياحة والعقار والصحة والتعليم وخدمات الشركات. القاسم المشترك: إرادة إدارة التسويق كاستثمار بأهداف رقمية ومتابعة منتظمة.',
            },
          ]),
          links('اكتشف أيضا'),
          cta('لنتحدث عن أهدافك', 'صف مشروعك: نعود إليك خلال يوم عمل مع توصية أولى.', [
            { label: 'اطلب عرض سعر', url: Q.ar },
            { label: 'واتساب', url: WA, style: 'light' },
          ]),
        ],
      },
    },
  },

  /* ========================== NOTRE AGENCE ========================== */
  {
    key: 'agency',
    pageType: 'institutional',
    schemaType: 'AboutPage',
    publish: true,
    parent: 'about',
    loc: {
      fr: {
        title: 'Notre agence',
        slug: 'notre-agence',
        seoTitle: 'Notre agence au Technopark Casablanca | Hooked Agency',
        seoDescription:
          'Découvrez la méthode de Hooked Agency : diagnostic, stratégie, exécution et pilotage par la donnée, depuis le Technopark de Casablanca pour tout le Maroc.',
        layout: [
          hero(
            'Notre agence',
            'Une méthode claire, du diagnostic au retour sur investissement',
            'Une seule équipe à Casablanca, une méthode structurée et des indicateurs partagés : voici comment Hooked Agency transforme votre marketing en levier de croissance.',
            [{ label: 'Demander un devis', url: Q.fr }],
          ),
          cards(
            'Notre méthode en 4 étapes',
            [
              {
                icon: 'search',
                title: '1. Diagnostic',
                text: 'Audit de votre présence (site, Google, Maps, réseaux, IA), analyse des concurrents et des intentions de recherche.',
              },
              {
                icon: 'target',
                title: '2. Stratégie',
                text: 'Objectifs chiffrés, canaux prioritaires, budget recommandé et plan d’action sur 90 jours.',
              },
              {
                icon: 'layers',
                title: '3. Exécution',
                text: 'Contenus, campagnes, pages et optimisations réalisés par des spécialistes de chaque canal.',
              },
              {
                icon: 'bar-chart',
                title: '4. Pilotage',
                text: 'Tableaux de bord, points réguliers et ajustements selon le coût par lead et les conversions.',
              },
            ],
            undefined,
            '4',
          ),
          rich(
            `## Un siège à Casablanca, des clients dans tout le Maroc
Hooked Agency est installée au Technopark de Casablanca, boulevard Dammam, bureau 462. Nous accompagnons des entreprises à Rabat, Marrakech, Tanger, Agadir, Dakhla et dans tout le Royaume, ainsi qu’à l’international. Les échanges se font en visioconférence, par téléphone ou WhatsApp, et lors de rendez-vous planifiés : nous ne revendiquons aucun bureau en dehors de Casablanca.

## Trois langues de travail
Français, anglais et arabe : vos contenus, vos campagnes et vos pages sont conçus nativement dans chaque langue, avec des balises hreflang correctes et des mots-clés propres à chaque marché.

## Vos données restent les vôtres
Les comptes Google Ads, Meta, Google Analytics, Search Console et Google Business Profile sont créés ou rattachés à votre entreprise. Vous gardez l’accès et la propriété, même en fin de collaboration.`,
          ),
          cities('Zones accompagnées'),
          links('Pages associées'),
          cta(
            'Prêt à structurer votre croissance ?',
            'Recevez une première recommandation sous 24 h ouvrées.',
            [
              { label: 'Demander un devis', url: Q.fr },
              { label: 'Nous contacter', url: C.fr, style: 'light' },
            ],
          ),
        ],
      },
      en: {
        title: 'Our agency',
        slug: 'our-agency',
        seoTitle: 'Our agency at Technopark Casablanca | The Hooked Agency method',
        seoDescription:
          'Discover the Hooked Agency method: diagnosis, strategy, execution and data-driven management, from Technopark Casablanca for all of Morocco.',
        layout: [
          hero(
            'Our agency',
            'A clear method, from diagnosis to return on investment',
            'One team in Casablanca, a structured method and shared metrics: this is how Hooked Agency turns your marketing into a growth lever.',
            [{ label: 'Request a quote', url: Q.en }],
          ),
          cards(
            'Our 4-step method',
            [
              {
                icon: 'search',
                title: '1. Diagnosis',
                text: 'Audit of your presence (website, Google, Maps, social, AI), competitor and search intent analysis.',
              },
              {
                icon: 'target',
                title: '2. Strategy',
                text: 'Quantified goals, priority channels, recommended budget and a 90-day action plan.',
              },
              {
                icon: 'layers',
                title: '3. Execution',
                text: 'Content, campaigns, pages and optimisations delivered by channel specialists.',
              },
              {
                icon: 'bar-chart',
                title: '4. Management',
                text: 'Dashboards, regular reviews and adjustments based on cost per lead and conversions.',
              },
            ],
            undefined,
            '4',
          ),
          rich(
            `## One headquarters in Casablanca, clients across Morocco
Hooked Agency is based at Technopark Casablanca, Boulevard Dammam, Office 462. We work with businesses in Rabat, Marrakech, Tangier, Agadir, Dakhla and throughout the Kingdom, as well as internationally. We communicate by video call, phone or WhatsApp and through scheduled meetings: we do not claim any office outside Casablanca.

## Three working languages
French, English and Arabic: your content, campaigns and pages are created natively in each language, with correct hreflang tags and market-specific keywords.

## Your data stays yours
Google Ads, Meta, Google Analytics, Search Console and Google Business Profile accounts are created in or linked to your company. You keep access and ownership, even when our collaboration ends.`,
          ),
          cities('Areas we serve'),
          links('Related pages'),
          cta(
            'Ready to structure your growth?',
            'Get a first recommendation within one business day.',
            [
              { label: 'Request a quote', url: Q.en },
              { label: 'Contact us', url: C.en, style: 'light' },
            ],
          ),
        ],
      },
      ar: {
        title: 'وكالتنا',
        slug: 'وكالتنا',
        seoTitle: 'وكالتنا في تكنوبارك الدار البيضاء | منهجية Hooked Agency',
        seoDescription:
          'اكتشف منهجية Hooked Agency: التشخيص والاستراتيجية والتنفيذ والقيادة بالبيانات، من تكنوبارك الدار البيضاء لكل المغرب.',
        layout: [
          hero(
            'وكالتنا',
            'منهجية واضحة من التشخيص إلى العائد على الاستثمار',
            'فريق واحد في الدار البيضاء، منهجية منظمة ومؤشرات مشتركة: هكذا تحول Hooked Agency تسويقك إلى رافعة للنمو.',
            [{ label: 'اطلب عرض سعر', url: Q.ar }],
          ),
          cards(
            'منهجيتنا في 4 مراحل',
            [
              {
                icon: 'search',
                title: '1. التشخيص',
                text: 'تدقيق حضورك (الموقع، Google، الخرائط، الشبكات، الذكاء الاصطناعي) وتحليل المنافسين ونوايا البحث.',
              },
              {
                icon: 'target',
                title: '2. الاستراتيجية',
                text: 'أهداف رقمية، قنوات ذات أولوية، ميزانية موصى بها وخطة عمل لمدة 90 يوما.',
              },
              {
                icon: 'layers',
                title: '3. التنفيذ',
                text: 'محتوى وحملات وصفحات وتحسينات ينجزها متخصصون في كل قناة.',
              },
              {
                icon: 'bar-chart',
                title: '4. القيادة',
                text: 'لوحات متابعة ونقاط منتظمة وتعديلات حسب تكلفة العميل المحتمل والتحويلات.',
              },
            ],
            undefined,
            '4',
          ),
          rich(
            `## مقر في الدار البيضاء وعملاء في كل المغرب
يقع مقر Hooked Agency في تكنوبارك الدار البيضاء، شارع الدمام، المكتب 462. نرافق الشركات في الرباط ومراكش وطنجة وأكادير والداخلة وفي كامل المملكة وعلى المستوى الدولي. يتم التواصل عبر الفيديو أو الهاتف أو واتساب ومن خلال مواعيد محددة: لا ندعي وجود أي مكتب خارج الدار البيضاء.

## ثلاث لغات عمل
الفرنسية والإنجليزية والعربية: يتم إعداد محتواك وحملاتك وصفحاتك بكل لغة بشكل أصلي، مع وسوم hreflang صحيحة وكلمات مفتاحية خاصة بكل سوق.

## بياناتك تبقى ملكك
يتم إنشاء حسابات Google Ads وMeta وGoogle Analytics وSearch Console وGoogle Business Profile باسم شركتك أو ربطها بها. تحتفظ بالوصول والملكية حتى بعد انتهاء التعاون.`,
          ),
          cities('المناطق التي نرافقها'),
          links('صفحات ذات صلة'),
          cta('هل أنت مستعد لهيكلة نموك؟', 'احصل على توصية أولى خلال يوم عمل.', [
            { label: 'اطلب عرض سعر', url: Q.ar },
            { label: 'اتصل بنا', url: C.ar, style: 'light' },
          ]),
        ],
      },
    },
  },

  /* ============================ EXPERTISES ============================ */
  {
    key: 'expertise',
    pageType: 'institutional',
    schemaType: 'CollectionPage',
    publish: true,
    loc: {
      fr: {
        title: 'Expertises',
        slug: 'expertises',
        seoTitle: 'Expertises : SEO, GEO, Ads, web et branding | Hooked Agency',
        seoDescription:
          'Les expertises de Hooked Agency : SEO & GEO, Google Ads, Meta Ads, réseaux sociaux, sites web, e-commerce, branding et IA au service de votre croissance.',
        layout: [
          hero(
            'Expertises',
            'Toutes les expertises pour être trouvé, choisi et recommandé',
            'De la visibilité organique à la publicité, du site web à la marque : des spécialistes coordonnés autour d’un même objectif, vos résultats.',
            [{ label: 'Demander un devis', url: Q.fr }],
          ),
          rich(
            `Nos expertises s’organisent en quatre pôles complémentaires. Selon votre maturité digitale et vos objectifs, nous recommandons les canaux qui offrent le meilleur retour sur investissement, puis nous les coordonnons pour qu’ils se renforcent.

- **Visibilité** : SEO, SEO local, GEO (moteurs IA), Google Business Profile.
- **Acquisition payante** : Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads.
- **Conversion** : sites web, landing pages, e-commerce Shopify, tracking et optimisation.
- **Marque & engagement** : branding, community management, contenus, influence.`,
            'Quatre pôles, un seul plan de croissance',
          ),
          services('Nos services'),
          links('À découvrir'),
          cta(
            'Quel canal pour vos objectifs ?',
            'Nous vous recommandons le bon mix de canaux et un budget réaliste.',
            [{ label: 'Demander un devis', url: Q.fr }],
          ),
        ],
      },
      en: {
        title: 'Expertise',
        slug: 'expertise',
        seoTitle: 'Expertise: SEO, GEO, Ads, web and branding | Hooked Agency',
        seoDescription:
          'All Hooked Agency expertise: SEO & GEO, Google Ads, Meta Ads, social media, websites, e-commerce, branding and AI, focused on your growth.',
        layout: [
          hero(
            'Expertise',
            'Every skill you need to be found, chosen and recommended',
            'From organic visibility to advertising, from websites to branding: specialists coordinated around one goal, your results.',
            [{ label: 'Request a quote', url: Q.en }],
          ),
          rich(
            `Our expertise is organised into four complementary areas. Depending on your digital maturity and goals, we recommend the channels with the best return on investment, then coordinate them so they reinforce each other.

- **Visibility**: SEO, local SEO, GEO (AI engines), Google Business Profile.
- **Paid acquisition**: Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads.
- **Conversion**: websites, landing pages, Shopify e-commerce, tracking and optimisation.
- **Brand & engagement**: branding, social media management, content, influencer marketing.`,
            'Four areas, one growth plan',
          ),
          services('Our services'),
          links('Explore'),
          cta(
            'Which channel fits your goals?',
            'We recommend the right channel mix and a realistic budget.',
            [{ label: 'Request a quote', url: Q.en }],
          ),
        ],
      },
      ar: {
        title: 'الخبرات',
        slug: 'الخبرات',
        seoTitle: 'خبراتنا: SEO وGEO والإعلانات والمواقع | Hooked Agency',
        seoDescription:
          'جميع خبرات Hooked Agency: تحسين محركات البحث وGEO وGoogle Ads وMeta Ads ووسائل التواصل والمواقع والتجارة الإلكترونية والهوية والذكاء الاصطناعي لخدمة نموك.',
        layout: [
          hero(
            'الخبرات',
            'كل الخبرات اللازمة ليتم العثور عليك واختيارك والتوصية بك',
            'من الظهور الطبيعي إلى الإعلانات، ومن الموقع إلى العلامة: متخصصون منسقون حول هدف واحد هو نتائجك.',
            [{ label: 'اطلب عرض سعر', url: Q.ar }],
          ),
          rich(
            `تنتظم خبراتنا في أربعة أقطاب متكاملة. حسب نضجك الرقمي وأهدافك، نوصي بالقنوات التي تحقق أفضل عائد على الاستثمار ثم ننسقها لتعزز بعضها البعض.

- **الظهور**: تحسين محركات البحث، السيو المحلي، GEO (محركات الذكاء الاصطناعي)، Google Business Profile.
- **الاكتساب المدفوع**: Google Ads وMeta Ads وTikTok Ads وLinkedIn Ads.
- **التحويل**: المواقع، صفحات الهبوط، التجارة الإلكترونية Shopify، التتبع والتحسين.
- **العلامة والتفاعل**: الهوية، إدارة وسائل التواصل، المحتوى، التسويق عبر المؤثرين.`,
            'أربعة أقطاب وخطة نمو واحدة',
          ),
          services('خدماتنا'),
          links('اكتشف'),
          cta('ما القناة المناسبة لأهدافك؟', 'نوصيك بالمزيج المناسب من القنوات وبميزانية واقعية.', [
            { label: 'اطلب عرض سعر', url: Q.ar },
          ]),
        ],
      },
    },
  },

  /* ============================== CONTACT ============================== */
  {
    key: 'contact',
    pageType: 'contact',
    schemaType: 'ContactPage',
    publish: true,
    loc: {
      fr: {
        title: 'Contact',
        slug: 'contact',
        seoTitle: 'Contact Hooked Agency | Agence marketing digital à Casablanca',
        seoDescription:
          'Contactez Hooked Agency au Technopark de Casablanca : +212 666 755 105 (téléphone et WhatsApp), contact@hookeddigitalagency.com. Réponse sous 24 h ouvrées.',
        layout: [
          hero(
            'Contact',
            'Parlons de votre projet',
            'Téléphone, WhatsApp, e-mail ou formulaire : choisissez le canal qui vous convient, nous répondons sous 24 h ouvrées.',
            [
              { label: 'WhatsApp', url: WA },
              { label: 'Demander un devis', url: Q.fr, style: 'light' },
            ],
          ),
          contactInfo('Nos coordonnées', true),
          form(
            'contact',
            'Envoyer un message',
            'Une question, un besoin précis ? Laissez-nous vos coordonnées, un membre de l’équipe vous recontacte.',
          ),
          faq('Avant de nous contacter', [
            {
              question: 'Sous quel délai répondez-vous ?',
              answer:
                'Hooked Agency répond à chaque demande sous 24 heures ouvrées, du lundi au vendredi. Pour une demande de devis, vous recevez une première recommandation écrite après un court échange sur vos objectifs.',
            },
            {
              question: 'Peut-on vous rencontrer à Casablanca ?',
              answer:
                'Oui, sur rendez-vous à notre siège du Technopark de Casablanca (boulevard Dammam, bureau 462). Pour les entreprises situées dans d’autres villes, nous organisons les échanges en visioconférence.',
            },
          ]),
        ],
      },
      en: {
        title: 'Contact',
        slug: 'contact',
        seoTitle: 'Contact Hooked Agency | Digital marketing agency in Casablanca',
        seoDescription:
          'Contact Hooked Agency at Technopark Casablanca: +212 666 755 105 (phone and WhatsApp), contact@hookeddigitalagency.com. Reply within one business day.',
        layout: [
          hero(
            'Contact',
            'Let’s talk about your project',
            'Phone, WhatsApp, email or form: choose the channel that suits you, we reply within one business day.',
            [
              { label: 'WhatsApp', url: WA },
              { label: 'Request a quote', url: Q.en, style: 'light' },
            ],
          ),
          contactInfo('Our contact details', true),
          form(
            'contact',
            'Send a message',
            'A question or a specific need? Leave your details and a team member will get back to you.',
          ),
          faq('Before you contact us', [
            {
              question: 'How quickly do you reply?',
              answer:
                'Hooked Agency replies to every request within one business day, Monday to Friday. For a quote request, you receive a first written recommendation after a short call about your goals.',
            },
            {
              question: 'Can we meet you in Casablanca?',
              answer:
                'Yes, by appointment at our headquarters at Technopark Casablanca (Boulevard Dammam, Office 462). For businesses in other cities, we hold meetings by video call.',
            },
          ]),
        ],
      },
      ar: {
        title: 'اتصل بنا',
        slug: 'اتصل-بنا',
        seoTitle: 'اتصل بـ Hooked Agency | وكالة تسويق رقمي في الدار البيضاء',
        seoDescription:
          'تواصل مع Hooked Agency في تكنوبارك الدار البيضاء: ‎+212 666 755 105 (هاتف وواتساب)، contact@hookeddigitalagency.com. رد خلال يوم عمل.',
        layout: [
          hero(
            'اتصل بنا',
            'لنتحدث عن مشروعك',
            'الهاتف أو واتساب أو البريد الإلكتروني أو النموذج: اختر القناة التي تناسبك، ونرد خلال يوم عمل.',
            [
              { label: 'واتساب', url: WA },
              { label: 'اطلب عرض سعر', url: Q.ar, style: 'light' },
            ],
          ),
          contactInfo('معلومات الاتصال', true),
          form(
            'contact',
            'أرسل رسالة',
            'سؤال أو حاجة محددة؟ اترك معلوماتك وسيتواصل معك أحد أعضاء الفريق.',
          ),
          faq('قبل التواصل معنا', [
            {
              question: 'ما هي مدة الرد؟',
              answer:
                'ترد Hooked Agency على كل طلب خلال يوم عمل، من الاثنين إلى الجمعة. بالنسبة لطلب عرض سعر، تتلقى توصية مكتوبة أولى بعد محادثة قصيرة حول أهدافك.',
            },
            {
              question: 'هل يمكن لقاؤكم في الدار البيضاء؟',
              answer:
                'نعم، بموعد مسبق في مقرنا بتكنوبارك الدار البيضاء (شارع الدمام، المكتب 462). بالنسبة للشركات في مدن أخرى، ننظم اللقاءات عبر الفيديو.',
            },
          ]),
        ],
      },
    },
  },

  /* ======================= PAGES DE PREUVE (brouillons) ======================= */
  {
    key: 'team',
    pageType: 'institutional',
    schemaType: 'AboutPage',
    publish: false,
    draftReason:
      'Profils de l’équipe (8) à confirmer : prénoms, rôles, bios, photos et autorisations.',
    parent: 'about',
    loc: {
      fr: {
        title: 'Équipe',
        slug: 'equipe',
        seoTitle: 'Équipe : spécialistes SEO, Ads et web | Hooked Agency',
        seoDescription:
          'Rencontrez l’équipe de Hooked Agency : spécialistes SEO, GEO, publicité en ligne, web et contenus, basés au Technopark de Casablanca.',
        layout: [
          hero(
            'Équipe',
            'Les spécialistes derrière vos résultats',
            'Une équipe pluridisciplinaire basée au Technopark de Casablanca, organisée par expertise.',
          ),
          team(
            'Notre équipe',
            'Chaque client travaille avec un chef de projet dédié et des spécialistes de chaque canal.',
          ),
          cta('Travaillons ensemble', 'Présentez-nous votre projet.', [
            { label: 'Demander un devis', url: Q.fr },
          ]),
        ],
      },
      en: {
        title: 'Team',
        slug: 'team',
        seoTitle: 'Team: SEO, Ads and web specialists | Hooked Agency',
        seoDescription:
          'Meet the Hooked Agency team: SEO, GEO, paid advertising, web and content specialists based at Technopark Casablanca.',
        layout: [
          hero(
            'Team',
            'The specialists behind your results',
            'A multidisciplinary team based at Technopark Casablanca, organised by expertise.',
          ),
          team(
            'Our team',
            'Each client works with a dedicated project manager and channel specialists.',
          ),
          cta('Let’s work together', 'Tell us about your project.', [
            { label: 'Request a quote', url: Q.en },
          ]),
        ],
      },
      ar: {
        title: 'الفريق',
        slug: 'الفريق',
        seoTitle: 'الفريق: متخصصون في السيو والإعلانات | Hooked Agency',
        seoDescription:
          'تعرف على فريق Hooked Agency: متخصصون في تحسين محركات البحث وGEO والإعلانات والمواقع والمحتوى في تكنوبارك الدار البيضاء.',
        layout: [
          hero(
            'الفريق',
            'المتخصصون وراء نتائجك',
            'فريق متعدد التخصصات في تكنوبارك الدار البيضاء، منظم حسب الخبرة.',
          ),
          team('فريقنا', 'يعمل كل عميل مع مدير مشروع مخصص ومتخصصين في كل قناة.'),
          cta('لنعمل معا', 'حدثنا عن مشروعك.', [{ label: 'اطلب عرض سعر', url: Q.ar }]),
        ],
      },
    },
  },
  {
    key: 'references',
    pageType: 'references',
    schemaType: 'CollectionPage',
    publish: false,
    draftReason:
      'Références : autorisations clients à obtenir (statut « Autorisé ») ; aucune référence Hooked Digital transférée sans accord.',
    loc: {
      fr: {
        title: 'Références',
        slug: 'references',
        seoTitle: 'Références clients | Hooked Agency',
        seoDescription:
          'Les entreprises accompagnées par Hooked Agency, présentées avec leur autorisation.',
        layout: [
          hero(
            'Références',
            'Ils nous font confiance',
            'Les entreprises présentées ici ont autorisé la publication de leur collaboration avec Hooked Agency.',
          ),
          references(
            'Nos références',
            'Chaque référence est vérifiée et publiée avec l’accord du client.',
            'Nos références sont en cours de validation avec nos clients.',
          ),
          cta('Votre projet est le prochain', 'Parlons de vos objectifs.', [
            { label: 'Demander un devis', url: Q.fr },
          ]),
        ],
      },
      en: {
        title: 'References',
        slug: 'references',
        seoTitle: 'Client references | Hooked Agency',
        seoDescription: 'Companies supported by Hooked Agency, presented with their permission.',
        layout: [
          hero(
            'References',
            'They trust us',
            'The companies shown here have approved the publication of their work with Hooked Agency.',
          ),
          references(
            'Our references',
            'Each reference is verified and published with the client’s consent.',
            'Our references are being validated with our clients.',
          ),
          cta('Your project is next', 'Let’s talk about your goals.', [
            { label: 'Request a quote', url: Q.en },
          ]),
        ],
      },
      ar: {
        title: 'المراجع',
        slug: 'المراجع',
        seoTitle: 'مراجع العملاء | Hooked Agency',
        seoDescription: 'الشركات التي رافقتها Hooked Agency، معروضة بموافقتها.',
        layout: [
          hero(
            'المراجع',
            'يثقون بنا',
            'وافقت الشركات المعروضة هنا على نشر تعاونها مع Hooked Agency.',
          ),
          references(
            'مراجعنا',
            'كل مرجع تم التحقق منه ونُشر بموافقة العميل.',
            'مراجعنا قيد المصادقة مع عملائنا.',
          ),
          cta('مشروعك هو التالي', 'لنتحدث عن أهدافك.', [{ label: 'اطلب عرض سعر', url: Q.ar }]),
        ],
      },
    },
  },
  {
    key: 'work',
    pageType: 'references',
    schemaType: 'CollectionPage',
    publish: false,
    draftReason: 'Réalisations : projets à documenter (visuels, livrables, autorisation client).',
    loc: {
      fr: {
        title: 'Réalisations',
        slug: 'realisations',
        seoTitle: 'Réalisations : sites, campagnes et marques | Hooked Agency',
        seoDescription:
          'Sites web, campagnes et identités réalisés par Hooked Agency, présentés avec l’accord de nos clients.',
        layout: [
          hero(
            'Réalisations',
            'Nos réalisations',
            'Sites, campagnes, identités de marque : une sélection de projets publiés avec l’accord de nos clients.',
          ),
          references(
            'Projets',
            'Une sélection de projets récents.',
            'Les réalisations sont en cours de documentation.',
          ),
          cta('Un projet similaire ?', 'Décrivez-nous votre besoin.', [
            { label: 'Demander un devis', url: Q.fr },
          ]),
        ],
      },
      en: {
        title: 'Our work',
        slug: 'work',
        seoTitle: 'Our work: websites, campaigns and brands | Hooked Agency',
        seoDescription:
          'Websites, campaigns and brand identities delivered by Hooked Agency, shown with our clients’ consent.',
        layout: [
          hero(
            'Our work',
            'Our work',
            'Websites, campaigns, brand identities: a selection of projects published with our clients’ consent.',
          ),
          references(
            'Projects',
            'A selection of recent projects.',
            'Our projects are being documented.',
          ),
          cta('A similar project?', 'Tell us what you need.', [
            { label: 'Request a quote', url: Q.en },
          ]),
        ],
      },
      ar: {
        title: 'أعمالنا',
        slug: 'أعمالنا',
        seoTitle: 'أعمالنا: مواقع وحملات وعلامات | Hooked Agency',
        seoDescription: 'مواقع وحملات وهويات أنجزتها Hooked Agency، معروضة بموافقة عملائنا.',
        layout: [
          hero(
            'أعمالنا',
            'أعمالنا',
            'مواقع وحملات وهويات علامات: مختارات من المشاريع المنشورة بموافقة عملائنا.',
          ),
          references('المشاريع', 'مختارات من المشاريع الحديثة.', 'يجري توثيق أعمالنا.'),
          cta('مشروع مشابه؟', 'صف لنا حاجتك.', [{ label: 'اطلب عرض سعر', url: Q.ar }]),
        ],
      },
    },
  },
  {
    key: 'case-studies',
    pageType: 'references',
    schemaType: 'CollectionPage',
    publish: false,
    draftReason:
      'Études de cas : contexte, problème, solution et résultats vérifiables à fournir et faire valider par chaque client.',
    loc: {
      fr: {
        title: 'Études de cas',
        slug: 'etudes-de-cas',
        seoTitle: 'Études de cas marketing digital | Hooked Agency',
        seoDescription:
          'Problème, stratégie, actions et résultats vérifiés : les études de cas de Hooked Agency.',
        layout: [
          hero(
            'Études de cas',
            'Études de cas',
            'Contexte, stratégie, actions et résultats vérifiés, publiés avec l’accord de nos clients.',
          ),
          caseStudies('Nos études de cas', 'Nos études de cas sont en cours de validation.'),
          cta('Obtenir des résultats comparables', 'Parlons de votre contexte.', [
            { label: 'Demander un devis', url: Q.fr },
          ]),
        ],
      },
      en: {
        title: 'Case studies',
        slug: 'case-studies',
        seoTitle: 'Digital marketing case studies | Hooked Agency',
        seoDescription:
          'Problem, strategy, actions and verified results: Hooked Agency case studies.',
        layout: [
          hero(
            'Case studies',
            'Case studies',
            'Context, strategy, actions and verified results, published with our clients’ consent.',
          ),
          caseStudies('Our case studies', 'Our case studies are being validated.'),
          cta('Get comparable results', 'Let’s talk about your context.', [
            { label: 'Request a quote', url: Q.en },
          ]),
        ],
      },
      ar: {
        title: 'دراسات الحالة',
        slug: 'دراسات-الحالة',
        seoTitle: 'دراسات حالة في التسويق الرقمي | Hooked Agency',
        seoDescription:
          'المشكلة والاستراتيجية والإجراءات والنتائج الموثقة: دراسات حالة Hooked Agency.',
        layout: [
          hero(
            'دراسات الحالة',
            'دراسات الحالة',
            'السياق والاستراتيجية والإجراءات والنتائج الموثقة، منشورة بموافقة عملائنا.',
          ),
          caseStudies('دراسات الحالة', 'دراسات الحالة قيد المصادقة.'),
          cta('حقق نتائج مماثلة', 'لنتحدث عن سياقك.', [{ label: 'اطلب عرض سعر', url: Q.ar }]),
        ],
      },
    },
  },
  {
    key: 'pricing',
    pageType: 'pricing',
    schemaType: 'WebPage',
    publish: false,
    draftReason:
      'Tarifs : aucun prix validé ; offres affichées « Sur devis » jusqu’à validation de la direction.',
    loc: {
      fr: {
        title: 'Tarifs',
        slug: 'grille-tarifaire',
        seoTitle: 'Tarifs agence marketing digital au Maroc | Hooked Agency',
        seoDescription:
          'Combien coûte une agence marketing digital au Maroc ? Découvrez comment Hooked Agency construit ses offres et demandez un devis personnalisé.',
        layout: [
          hero(
            'Tarifs',
            'Des offres construites autour de vos objectifs',
            'Chaque devis dépend de votre marché, de vos canaux et de votre ambition. Voici comment nous construisons nos offres.',
            [{ label: 'Demander un devis', url: Q.fr }],
          ),
          pricing(
            'Nos offres',
            'Prix hors taxes, hors budget publicitaire. Le budget média est réglé directement aux plateformes.',
          ),
          cta('Recevoir un devis personnalisé', 'Réponse sous 24 h ouvrées.', [
            { label: 'Demander un devis', url: Q.fr },
          ]),
        ],
      },
      en: {
        title: 'Pricing',
        slug: 'pricing-grid',
        seoTitle: 'Digital marketing agency pricing in Morocco | Hooked Agency',
        seoDescription:
          'How much does a digital marketing agency cost in Morocco? See how Hooked Agency builds its offers and request a tailored quote.',
        layout: [
          hero(
            'Pricing',
            'Offers built around your goals',
            'Every quote depends on your market, channels and ambition. Here is how we build our offers.',
            [{ label: 'Request a quote', url: Q.en }],
          ),
          pricing(
            'Our offers',
            'Prices excl. VAT and excl. ad spend. Media budget is paid directly to the platforms.',
          ),
          cta('Get a tailored quote', 'Reply within one business day.', [
            { label: 'Request a quote', url: Q.en },
          ]),
        ],
      },
      ar: {
        title: 'الأسعار',
        slug: 'جدول-الأسعار',
        seoTitle: 'أسعار وكالة التسويق الرقمي في المغرب | Hooked Agency',
        seoDescription:
          'كم تكلف وكالة تسويق رقمي في المغرب؟ اكتشف كيف تبني Hooked Agency عروضها واطلب عرض سعر مخصص.',
        layout: [
          hero(
            'الأسعار',
            'عروض مبنية حول أهدافك',
            'يعتمد كل عرض سعر على سوقك وقنواتك وطموحك. هكذا نبني عروضنا.',
            [{ label: 'اطلب عرض سعر', url: Q.ar }],
          ),
          pricing(
            'عروضنا',
            'الأسعار دون احتساب الضريبة ودون الميزانية الإعلانية التي تُدفع مباشرة للمنصات.',
          ),
          cta('احصل على عرض سعر مخصص', 'رد خلال يوم عمل.', [{ label: 'اطلب عرض سعر', url: Q.ar }]),
        ],
      },
    },
  },

  /* ============================== LÉGAL ============================== */
  {
    key: 'legal-notice',
    pageType: 'legal',
    schemaType: 'WebPage',
    publish: true,
    loc: {
      fr: {
        title: 'Mentions légales',
        slug: 'mentions-legales',
        seoTitle: 'Mentions légales | Hooked Agency',
        seoDescription:
          'Mentions légales du site hookeddigitalagency.com : éditeur, directeur de la publication, hébergeur, propriété intellectuelle.',
        layout: [
          rich(`Dernière mise à jour : 10 décembre 2026.

## Éditeur du site
Le site hookeddigitalagency.com est édité par **HOOKED DIGITAL SARL**, exploitant la marque commerciale Hooked Agency.
- Forme juridique : société à responsabilité limitée (SARL) au capital de 100 000 MAD
- Siège : Technopark Casablanca, boulevard Dammam, bureau 462, Casablanca, Maroc
- Registre du commerce : RC 620129 (Casablanca)
- ICE : 003479646000072 · IF : 60291632 · CNSS : 5816178
- Téléphone et WhatsApp : +212 666 755 105
- E-mail : contact@hookeddigitalagency.com

## Directeur de la publication
Youness NASR, fondateur et CEO.

## Hébergement
${HOST.fr}

## Propriété intellectuelle
L’ensemble des contenus de ce site (textes, visuels, logos, marque Hooked Agency, structure) est la propriété de HOOKED DIGITAL SARL ou de ses partenaires et est protégé par la législation marocaine relative au droit d’auteur et à la propriété industrielle (loi n° 2-00 et loi n° 17-97). Toute reproduction ou réutilisation sans autorisation écrite préalable est interdite. Les marques et logos de tiers cités (Google, Meta, Shopify…) appartiennent à leurs propriétaires respectifs.

## Responsabilité
Les informations publiées sont fournies à titre indicatif. Hooked Agency s’efforce d’en assurer l’exactitude mais ne peut garantir l’absence d’erreur. Aucun contenu de ce site ne constitue une garantie de résultat ou de positionnement.

## Données personnelles
Le traitement de vos données est décrit dans notre [politique de confidentialité](/fr/politique-de-confidentialite) et notre [politique cookies](/fr/politique-cookies), conformément à la loi n° 09-08.

## Droit applicable
Les présentes mentions sont régies par le droit marocain. Tout litige relève de la compétence des tribunaux de Casablanca.`),
        ],
      },
      en: {
        title: 'Legal notice',
        slug: 'legal-notice',
        seoTitle: 'Legal notice | Hooked Agency',
        seoDescription:
          'Legal notice for hookeddigitalagency.com: publisher, publication director, hosting provider, intellectual property.',
        layout: [
          rich(`Last updated: 10 December 2026.

## Publisher
The website hookeddigitalagency.com is published by **HOOKED DIGITAL SARL**, operating the trade name Hooked Agency.
- Legal form: limited liability company (SARL) with share capital of MAD 100,000
- Registered office: Technopark Casablanca, Boulevard Dammam, Office 462, Casablanca, Morocco
- Trade register: RC 620129 (Casablanca)
- ICE: 003479646000072 · IF: 60291632 · CNSS: 5816178
- Phone and WhatsApp: +212 666 755 105
- Email: contact@hookeddigitalagency.com

## Publication director
Youness NASR, founder and CEO.

## Hosting
${HOST.en}

## Intellectual property
All content on this website (text, visuals, logos, the Hooked Agency brand, structure) is the property of HOOKED DIGITAL SARL or its partners and is protected by Moroccan copyright and industrial property law (Law No. 2-00 and Law No. 17-97). Any reproduction or reuse without prior written permission is prohibited. Third-party trademarks mentioned (Google, Meta, Shopify…) belong to their respective owners.

## Liability
Information published is provided for guidance only. Hooked Agency strives for accuracy but cannot guarantee the absence of errors. No content on this website constitutes a guarantee of results or rankings.

## Personal data
The processing of your data is described in our [privacy policy](/en/privacy-policy) and [cookie policy](/en/cookie-policy), in accordance with Moroccan Law No. 09-08.

## Governing law
This notice is governed by Moroccan law. Any dispute falls under the jurisdiction of the courts of Casablanca.`),
        ],
      },
      ar: {
        title: 'الإشعار القانوني',
        slug: 'الإشعار-القانوني',
        seoTitle: 'الإشعار القانوني | Hooked Agency',
        seoDescription:
          'الإشعار القانوني لموقع hookeddigitalagency.com: الناشر، مدير النشر، المستضيف، الملكية الفكرية.',
        layout: [
          rich(`آخر تحديث: 10 دجنبر 2026.

## ناشر الموقع
يُنشر موقع hookeddigitalagency.com من طرف **HOOKED DIGITAL SARL**، المستغلة للعلامة التجارية Hooked Agency.
- الشكل القانوني: شركة ذات مسؤولية محدودة برأسمال 100.000 درهم
- المقر: تكنوبارك الدار البيضاء، شارع الدمام، المكتب 462، الدار البيضاء، المغرب
- السجل التجاري: 620129 (الدار البيضاء)
- ICE: 003479646000072 · IF: 60291632 · CNSS: 5816178
- الهاتف وواتساب: ‎+212 666 755 105
- البريد الإلكتروني: contact@hookeddigitalagency.com

## مدير النشر
يونس نصر (Youness NASR)، المؤسس والرئيس التنفيذي.

## الاستضافة
${HOST.ar}

## الملكية الفكرية
جميع محتويات هذا الموقع (النصوص، المرئيات، الشعارات، علامة Hooked Agency، البنية) مملوكة لـ HOOKED DIGITAL SARL أو لشركائها ومحمية بالتشريع المغربي المتعلق بحقوق المؤلف والملكية الصناعية (القانون رقم 2-00 والقانون رقم 17-97). يُمنع أي استنساخ أو إعادة استعمال دون إذن كتابي مسبق. العلامات والشعارات المذكورة (Google وMeta وShopify…) مملوكة لأصحابها.

## المسؤولية
المعلومات المنشورة مقدمة على سبيل الاستئناس. تحرص Hooked Agency على دقتها دون ضمان خلوها من الأخطاء. لا يشكل أي محتوى في هذا الموقع ضمانا لنتيجة أو لترتيب.

## المعطيات الشخصية
تتم معالجة معطياتك وفق [سياسة الخصوصية](/ar/سياسة-الخصوصية) و[سياسة ملفات الارتباط](/ar/سياسة-ملفات-الارتباط)، طبقا للقانون رقم 09-08.

## القانون المطبق
يخضع هذا الإشعار للقانون المغربي، وتختص محاكم الدار البيضاء بأي نزاع.`),
        ],
      },
    },
  },
  {
    key: 'privacy',
    pageType: 'legal',
    schemaType: 'WebPage',
    publish: true,
    loc: {
      fr: {
        title: 'Politique de confidentialité',
        slug: 'politique-de-confidentialite',
        seoTitle: 'Politique de confidentialité (loi 09-08) | Hooked Agency',
        seoDescription:
          'Comment Hooked Agency collecte, utilise et protège vos données personnelles, conformément à la loi marocaine n° 09-08.',
        layout: [
          rich(`Dernière mise à jour : 10 décembre 2026.

## Responsable du traitement
HOOKED DIGITAL SARL (marque Hooked Agency), Technopark Casablanca, boulevard Dammam, bureau 462, Casablanca — contact@hookeddigitalagency.com. Les traitements sont réalisés conformément à la loi n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel et à ses textes d’application. Déclaration auprès de la CNDP : en cours (numéro de récépissé publié dès réception).

## Données collectées
- **Formulaires de devis et de contact** : nom, prénom, entreprise, e-mail, téléphone, ville, services souhaités, budget indicatif, message.
- **Échanges WhatsApp, téléphone et e-mail** : coordonnées et contenu des échanges.
- **Mesure d’audience et publicité** (uniquement avec votre consentement) : pages consultées, source de la visite, identifiants de cookies, conversions.

## Finalités
- Répondre à vos demandes et établir des devis.
- Assurer le suivi commercial de votre demande (relation prospect / client).
- Mesurer l’audience du site et améliorer nos contenus (si vous l’acceptez).
- Mesurer l’efficacité de nos campagnes publicitaires (si vous l’acceptez).

## Base légale
Votre consentement (cases du formulaire, bandeau cookies) et l’exécution de mesures précontractuelles prises à votre demande.

## Destinataires
Les données sont destinées à l’équipe de Hooked Agency. Elles peuvent être traitées par nos sous-traitants techniques : hébergeur (Hostinger), outil d’envoi d’e-mails, et, si vous y consentez, Google (Analytics, Ads) et Meta. Certains de ces prestataires sont situés hors du Maroc ; ces transferts sont encadrés conformément aux articles 43 et 44 de la loi 09-08. Vos données ne sont jamais vendues.

## Durée de conservation
- Demandes sans suite : 3 ans à compter du dernier contact.
- Données clients : durée de la relation contractuelle, puis durées légales d’archivage.
- Cookies de mesure et publicitaires : 13 mois maximum ; votre choix de consentement : 6 mois.

## Vos droits
Conformément aux articles 7, 8 et 9 de la loi 09-08, vous disposez d’un droit d’accès, de rectification et d’opposition (y compris à la prospection) sur vos données. Écrivez à contact@hookeddigitalagency.com en précisant l’objet de votre demande ; une réponse vous est apportée dans les délais légaux. Vous pouvez également saisir la Commission nationale de contrôle de la protection des données à caractère personnel (CNDP) — www.cndp.ma.

## Sécurité
Connexion chiffrée (HTTPS), accès restreint aux données, sauvegardes chiffrées et journalisation des accès à l’espace d’administration.

## Cookies
Voir notre [politique cookies](/fr/politique-cookies) et la page [gestion du consentement](/fr/gestion-du-consentement).`),
        ],
      },
      en: {
        title: 'Privacy policy',
        slug: 'privacy-policy',
        seoTitle: 'Privacy policy (Law 09-08) | Hooked Agency',
        seoDescription:
          'How Hooked Agency collects, uses and protects your personal data, in accordance with Moroccan Law No. 09-08.',
        layout: [
          rich(`Last updated: 10 December 2026.

## Data controller
HOOKED DIGITAL SARL (Hooked Agency brand), Technopark Casablanca, Boulevard Dammam, Office 462, Casablanca — contact@hookeddigitalagency.com. Processing is carried out in accordance with Moroccan Law No. 09-08 on the protection of individuals with regard to the processing of personal data and its implementing texts. Declaration to the CNDP: in progress (receipt number published upon receipt).

## Data collected
- **Quote and contact forms**: first and last name, company, email, phone, city, services requested, indicative budget, message.
- **WhatsApp, phone and email exchanges**: contact details and content of exchanges.
- **Analytics and advertising** (only with your consent): pages viewed, traffic source, cookie identifiers, conversions.

## Purposes
- Answer your requests and prepare quotes.
- Follow up on your request (prospect / client relationship).
- Measure website audience and improve our content (if you accept).
- Measure the effectiveness of our ad campaigns (if you accept).

## Legal basis
Your consent (form checkboxes, cookie banner) and pre-contractual measures taken at your request.

## Recipients
Data is intended for the Hooked Agency team. It may be processed by our technical subcontractors: hosting provider (Hostinger), email delivery tool and, if you consent, Google (Analytics, Ads) and Meta. Some of these providers are located outside Morocco; these transfers are governed by Articles 43 and 44 of Law 09-08. Your data is never sold.

## Retention
- Requests not followed up: 3 years from last contact.
- Client data: duration of the contract, then legal archiving periods.
- Analytics and advertising cookies: 13 months maximum; your consent choice: 6 months.

## Your rights
Under Articles 7, 8 and 9 of Law 09-08, you have the right to access, rectify and object (including to direct marketing) to the processing of your data. Write to contact@hookeddigitalagency.com stating your request; we will reply within the legal time limits. You may also contact the Moroccan data protection authority (CNDP) — www.cndp.ma.

## Security
Encrypted connection (HTTPS), restricted data access, encrypted backups and logging of access to the administration area.

## Cookies
See our [cookie policy](/en/cookie-policy) and the [consent management](/en/consent-management) page.`),
        ],
      },
      ar: {
        title: 'سياسة الخصوصية',
        slug: 'سياسة-الخصوصية',
        seoTitle: 'سياسة الخصوصية (القانون 09-08) | Hooked Agency',
        seoDescription:
          'كيف تجمع Hooked Agency معطياتك الشخصية وتستعملها وتحميها، طبقا للقانون المغربي رقم 09-08.',
        layout: [
          rich(`آخر تحديث: 10 دجنبر 2026.

## المسؤول عن المعالجة
HOOKED DIGITAL SARL (علامة Hooked Agency)، تكنوبارك الدار البيضاء، شارع الدمام، المكتب 462، الدار البيضاء — contact@hookeddigitalagency.com. تتم المعالجة طبقا للقانون رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي ونصوصه التطبيقية. التصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي: قيد الإنجاز (يُنشر رقم الوصل فور التوصل به).

## المعطيات المجمعة
- **نماذج طلب عرض السعر والاتصال**: الاسم، الشركة، البريد الإلكتروني، الهاتف، المدينة، الخدمات المطلوبة، الميزانية التقديرية، الرسالة.
- **المراسلات عبر واتساب والهاتف والبريد**: معلومات الاتصال ومضمون المراسلات.
- **قياس الجمهور والإعلانات** (بموافقتك فقط): الصفحات المزارة، مصدر الزيارة، معرفات ملفات الارتباط، التحويلات.

## الغايات
- الرد على طلباتك وإعداد عروض الأسعار.
- المتابعة التجارية لطلبك.
- قياس جمهور الموقع وتحسين المحتوى (إذا وافقت).
- قياس فعالية حملاتنا الإعلانية (إذا وافقت).

## الأساس القانوني
موافقتك (خانات النموذج، شريط ملفات الارتباط) وتنفيذ إجراءات سابقة للتعاقد بناء على طلبك.

## المرسل إليهم
المعطيات موجهة لفريق Hooked Agency، وقد يعالجها مزودونا التقنيون: المستضيف (Hostinger)، أداة إرسال البريد، وبموافقتك Google (Analytics وAds) وMeta. يوجد بعض هؤلاء خارج المغرب، وتخضع هذه التحويلات للمادتين 43 و44 من القانون 09-08. لا نبيع معطياتك أبدا.

## مدة الحفظ
- الطلبات دون متابعة: 3 سنوات من آخر اتصال.
- معطيات العملاء: مدة العلاقة التعاقدية ثم مدد الأرشفة القانونية.
- ملفات ارتباط القياس والإعلان: 13 شهرا كحد أقصى؛ واختيار موافقتك: 6 أشهر.

## حقوقك
طبقا للمواد 7 و8 و9 من القانون 09-08، لك حق الولوج والتصحيح والتعرض (بما في ذلك التعرض على الاستقطاب التجاري). راسلنا على contact@hookeddigitalagency.com مع تحديد موضوع طلبك، وسنرد داخل الآجال القانونية. يمكنك أيضا اللجوء إلى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي — www.cndp.ma.

## الأمان
اتصال مشفر (HTTPS)، ولوج محدود إلى المعطيات، نسخ احتياطية مشفرة وتسجيل الولوج إلى فضاء الإدارة.

## ملفات الارتباط
راجع [سياسة ملفات الارتباط](/ar/سياسة-ملفات-الارتباط) وصفحة [إدارة الموافقة](/ar/إدارة-الموافقة).`),
        ],
      },
    },
  },
  {
    key: 'cookies',
    pageType: 'legal',
    schemaType: 'WebPage',
    publish: true,
    loc: {
      fr: {
        title: 'Politique cookies',
        slug: 'politique-cookies',
        seoTitle: 'Politique cookies | Hooked Agency',
        seoDescription:
          'Les cookies utilisés sur hookeddigitalagency.com, leurs finalités, leur durée et comment modifier vos choix.',
        layout: [
          rich(`Dernière mise à jour : 10 décembre 2026.

Un cookie est un petit fichier déposé sur votre appareil lors de la visite d’un site. Sur hookeddigitalagency.com, **aucun cookie de mesure ou de publicité n’est déposé sans votre accord** : le Google Consent Mode v2 est configuré par défaut sur « refusé ».

## Cookies strictement nécessaires (toujours actifs)
- **hooked_consent** : mémorise vos choix de consentement — 6 mois.
- **Cookies de session de l’espace d’administration** : réservés à l’équipe Hooked Agency.

## Cookies de mesure d’audience (avec votre accord)
- **Google Analytics 4** (_ga, _ga_*) : statistiques de fréquentation anonymisées — 13 mois maximum.

## Cookies publicitaires (avec votre accord)
- **Google Ads** (_gcl_au, conversion) : mesure des conversions issues de nos annonces — 13 mois maximum.
- **Meta Pixel** (_fbp) : mesure des conversions issues de nos campagnes Facebook / Instagram — 13 mois maximum.

## Modifier vos choix
Vous pouvez accepter, refuser ou personnaliser les cookies à tout moment depuis la page [gestion du consentement](/fr/gestion-du-consentement) ou le lien « Gestion des cookies » en bas de chaque page. Vous pouvez aussi configurer votre navigateur pour bloquer les cookies.

Pour en savoir plus sur vos droits, consultez notre [politique de confidentialité](/fr/politique-de-confidentialite).`),
        ],
      },
      en: {
        title: 'Cookie policy',
        slug: 'cookie-policy',
        seoTitle: 'Cookie policy | Hooked Agency',
        seoDescription:
          'Cookies used on hookeddigitalagency.com, their purposes, duration and how to change your choices.',
        layout: [
          rich(`Last updated: 10 December 2026.

A cookie is a small file stored on your device when you visit a website. On hookeddigitalagency.com, **no analytics or advertising cookie is set without your consent**: Google Consent Mode v2 is set to “denied” by default.

## Strictly necessary cookies (always active)
- **hooked_consent**: stores your consent choices — 6 months.
- **Administration session cookies**: reserved for the Hooked Agency team.

## Analytics cookies (with your consent)
- **Google Analytics 4** (_ga, _ga_*): anonymised audience statistics — 13 months maximum.

## Advertising cookies (with your consent)
- **Google Ads** (_gcl_au, conversion): measures conversions from our ads — 13 months maximum.
- **Meta Pixel** (_fbp): measures conversions from our Facebook / Instagram campaigns — 13 months maximum.

## Change your choices
You can accept, refuse or customise cookies at any time from the [consent management](/en/consent-management) page or the “Cookie settings” link at the bottom of every page. You can also configure your browser to block cookies.

To learn more about your rights, see our [privacy policy](/en/privacy-policy).`),
        ],
      },
      ar: {
        title: 'سياسة ملفات الارتباط',
        slug: 'سياسة-ملفات-الارتباط',
        seoTitle: 'سياسة ملفات الارتباط | Hooked Agency',
        seoDescription:
          'ملفات الارتباط المستعملة في hookeddigitalagency.com وغاياتها ومدتها وكيفية تعديل اختياراتك.',
        layout: [
          rich(`آخر تحديث: 10 دجنبر 2026.

ملف الارتباط (كوكي) ملف صغير يُخزن في جهازك عند زيارة موقع. في hookeddigitalagency.com، **لا يتم وضع أي ملف ارتباط للقياس أو الإعلان دون موافقتك**: وضع الموافقة Google Consent Mode v2 مضبوط افتراضيا على «مرفوض».

## ملفات الارتباط الضرورية (مفعلة دائما)
- **hooked_consent**: يحفظ اختيارات موافقتك — 6 أشهر.
- **ملفات جلسة فضاء الإدارة**: مخصصة لفريق Hooked Agency.

## ملفات قياس الجمهور (بموافقتك)
- **Google Analytics 4** (‏_ga و‏_ga_*): إحصاءات زيارات مجهولة — 13 شهرا كحد أقصى.

## ملفات الارتباط الإعلانية (بموافقتك)
- **Google Ads** (‏_gcl_au، التحويل): قياس التحويلات من إعلاناتنا — 13 شهرا كحد أقصى.
- **Meta Pixel** (‏_fbp): قياس التحويلات من حملاتنا على فيسبوك وإنستغرام — 13 شهرا كحد أقصى.

## تعديل اختياراتك
يمكنك القبول أو الرفض أو التخصيص في أي وقت من صفحة [إدارة الموافقة](/ar/إدارة-الموافقة) أو رابط «إدارة ملفات الارتباط» أسفل كل صفحة. يمكنك أيضا ضبط متصفحك لحظر ملفات الارتباط.

لمعرفة المزيد عن حقوقك، راجع [سياسة الخصوصية](/ar/سياسة-الخصوصية).`),
        ],
      },
    },
  },
  {
    key: 'consent',
    pageType: 'legal',
    schemaType: 'WebPage',
    publish: true,
    loc: {
      fr: {
        title: 'Gestion du consentement',
        slug: 'gestion-du-consentement',
        seoTitle: 'Gestion du consentement aux cookies | Hooked Agency',
        seoDescription:
          'Modifiez à tout moment vos choix de cookies de mesure d’audience et de publicité sur hookeddigitalagency.com.',
        layout: [
          rich(`Vous pouvez modifier vos choix à tout moment. Ils sont conservés 6 mois, puis nous vous les redemandons.

[Modifier mes choix de cookies](#cookies-preferences)

- **Nécessaires** : toujours actifs, ils permettent au site de fonctionner et de mémoriser vos choix.
- **Mesure d’audience** : Google Analytics 4, pour comprendre comment le site est utilisé.
- **Publicité** : Google Ads et Meta Pixel, pour mesurer l’efficacité de nos campagnes.

Le refus des cookies n’a aucune conséquence sur l’accès au site ni sur le traitement de vos demandes de devis. Détails dans notre [politique cookies](/fr/politique-cookies).`),
        ],
      },
      en: {
        title: 'Consent management',
        slug: 'consent-management',
        seoTitle: 'Cookie consent management | Hooked Agency',
        seoDescription:
          'Change your analytics and advertising cookie choices at any time on hookeddigitalagency.com.',
        layout: [
          rich(`You can change your choices at any time. They are kept for 6 months, after which we ask again.

[Change my cookie choices](#cookies-preferences)

- **Necessary**: always active, they allow the site to work and remember your choices.
- **Analytics**: Google Analytics 4, to understand how the site is used.
- **Advertising**: Google Ads and Meta Pixel, to measure the effectiveness of our campaigns.

Refusing cookies has no impact on access to the site or on how your quote requests are handled. Details in our [cookie policy](/en/cookie-policy).`),
        ],
      },
      ar: {
        title: 'إدارة الموافقة',
        slug: 'إدارة-الموافقة',
        seoTitle: 'إدارة الموافقة على ملفات الارتباط | Hooked Agency',
        seoDescription:
          'عدّل في أي وقت اختياراتك المتعلقة بملفات ارتباط القياس والإعلان في hookeddigitalagency.com.',
        layout: [
          rich(`يمكنك تعديل اختياراتك في أي وقت. نحتفظ بها لمدة 6 أشهر ثم نسألك من جديد.

[تعديل اختياراتي لملفات الارتباط](#cookies-preferences)

- **الضرورية**: مفعلة دائما، تتيح عمل الموقع وحفظ اختياراتك.
- **قياس الجمهور**: Google Analytics 4 لفهم كيفية استعمال الموقع.
- **الإعلان**: Google Ads وMeta Pixel لقياس فعالية حملاتنا.

رفض ملفات الارتباط لا يؤثر على الولوج إلى الموقع ولا على معالجة طلبات عروض الأسعار. التفاصيل في [سياسة ملفات الارتباط](/ar/سياسة-ملفات-الارتباط).`),
        ],
      },
    },
  },
]
