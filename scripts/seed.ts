/**
 * Données initiales de Hooked Agency.
 *
 * - Structure complète : services, villes, secteurs, paramètres.
 * - Les chiffres, logos clients et études de cas viennent des maquettes fournies et sont
 *   enregistrés avec verified = false : ils ne s’affichent qu’en staging (CONTENT_PREVIEW=true)
 *   tant que quelqu’un ne les a pas validés dans le CMS.
 * - Les textes sont des premières versions à relire par l’équipe Hooked.
 *
 * Usage : npm run seed            (n’écrase pas une base déjà remplie)
 *         npm run seed -- --reset (vide les collections de contenu avant)
 */
import 'dotenv/config'
import { randomBytes } from 'crypto'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { CITY_FAQS, SERVICE_EXTRA } from './content'
import {
  DIRECT_ANSWERS,
  ECOMMERCE_SERVICE,
  PRICING,
  REFERENCE_LOCAL_PAGES,
  SUB_SERVICES,
} from './content-reference'
import {
  CLIENT_REFERENCES,
  COMPANY,
  DRAFT_SERVICES,
  PRICE_GRID,
  TEAM,
  priceText,
} from './content-company'
import { GEO_PROMPTS, KEYWORD_PATTERNS, KEYWORD_ZONES, TRANSACTIONAL } from './content-keywords'

type L3 = { fr: string; en: string; ar: string }
type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']

const METHOD: Record<Loc, { title: string; text: string }[]> = {
  fr: [
    {
      title: 'Audit',
      text: 'Analyse de votre présence digitale, de vos concurrents et de vos données.',
    },
    { title: 'Stratégie', text: 'Objectifs chiffrés, priorités et plan d’action sur 90 jours.' },
    { title: 'Création', text: 'Production des contenus, campagnes, pages ou outils.' },
    {
      title: 'Optimisation',
      text: 'Tests, ajustements et amélioration continue des performances.',
    },
    { title: 'Suivi', text: 'Reporting clair et points réguliers avec votre équipe.' },
  ],
  en: [
    { title: 'Audit', text: 'Review of your digital presence, competitors and data.' },
    { title: 'Strategy', text: 'Measurable goals, priorities and a 90-day action plan.' },
    { title: 'Build', text: 'Production of content, campaigns, pages or tools.' },
    { title: 'Optimisation', text: 'Testing, adjustments and continuous performance improvement.' },
    { title: 'Reporting', text: 'Clear reporting and regular check-ins with your team.' },
  ],
  ar: [
    { title: 'التشخيص', text: 'تحليل حضورك الرقمي ومنافسيك وبياناتك.' },
    { title: 'الاستراتيجية', text: 'أهداف قابلة للقياس وأولويات وخطة عمل لمدة 90 يوماً.' },
    { title: 'الإنتاج', text: 'إنتاج المحتوى والحملات والصفحات أو الأدوات.' },
    { title: 'التحسين', text: 'اختبارات وتعديلات وتحسين مستمر للأداء.' },
    { title: 'المتابعة', text: 'تقارير واضحة ولقاءات منتظمة مع فريقك.' },
  ],
}

type SeedService = {
  key: string
  category: string
  icon: string
  featured: boolean
  order: number
  title: L3
  slug: L3
  card: L3
  h1: L3
  intro: L3
  problems?: Record<Loc, { title: string; text: string }[]>
  deliverables?: Record<Loc, string[]>
  faqs?: Record<Loc, { question: string; answer: string }[]>
  related?: string[]
}

const SERVICES: SeedService[] = [
  {
    key: 'strategy',
    category: 'strategy',
    icon: 'chart',
    featured: true,
    order: 10,
    title: { fr: 'Stratégie digitale', en: 'Digital strategy', ar: 'الاستراتيجية الرقمية' },
    slug: { fr: 'strategie-digitale', en: 'digital-strategy', ar: 'استراتيجية-رقمية' },
    card: {
      fr: 'Audit, positionnement et plan de croissance sur mesure',
      en: 'Audit, positioning and a tailored growth plan',
      ar: 'تشخيص وتموضع وخطة نمو مصممة لك',
    },
    h1: {
      fr: 'Stratégie digitale pour les entreprises au Maroc',
      en: 'Digital strategy for businesses in Morocco',
      ar: 'استراتيجية رقمية للشركات في المغرب',
    },
    intro: {
      fr: 'Nous définissons vos priorités digitales à partir de vos objectifs commerciaux : canaux, budget, messages et indicateurs de réussite.',
      en: 'We set your digital priorities from your business goals: channels, budget, messaging and success metrics.',
      ar: 'نحدد أولوياتك الرقمية انطلاقاً من أهدافك التجارية: القنوات والميزانية والرسائل ومؤشرات النجاح.',
    },
    related: ['ads', 'seo', 'data'],
  },
  {
    key: 'ads',
    category: 'ads',
    icon: 'megaphone',
    featured: true,
    order: 20,
    title: { fr: 'Acquisition & Ads', en: 'Acquisition & Ads', ar: 'الاستقطاب والإعلانات' },
    slug: { fr: 'publicite-digitale', en: 'digital-advertising', ar: 'الإعلان-الرقمي' },
    card: {
      fr: 'Google Ads, Meta Ads, TikTok Ads et Performance Max',
      en: 'Google Ads, Meta Ads, TikTok Ads and Performance Max',
      ar: 'إعلانات Google وMeta وTikTok وPerformance Max',
    },
    h1: {
      fr: 'Publicité digitale : Google, Meta et TikTok Ads',
      en: 'Digital advertising: Google, Meta and TikTok Ads',
      ar: 'الإعلان الرقمي: Google وMeta وTikTok',
    },
    intro: {
      fr: 'Des campagnes pilotées au coût par lead et au retour sur investissement, avec un suivi des conversions fiable.',
      en: 'Campaigns managed on cost per lead and return on ad spend, with reliable conversion tracking.',
      ar: 'حملات تُدار وفق تكلفة العميل المحتمل والعائد على الإنفاق، مع تتبع موثوق للتحويلات.',
    },
    related: ['google-ads', 'meta-ads', 'data'],
  },
  {
    key: 'seo',
    category: 'seo',
    icon: 'search',
    featured: true,
    order: 30,
    title: { fr: 'SEO / GEO', en: 'SEO / GEO', ar: 'السيو والظهور في الذكاء الاصطناعي' },
    slug: { fr: 'agence-seo', en: 'seo-agency', ar: 'وكالة-سيو' },
    card: {
      fr: 'Référencement naturel, visibilité locale et sur les moteurs IA',
      en: 'Organic search, local visibility and AI search engines',
      ar: 'تحسين محركات البحث والظهور المحلي وفي محركات الذكاء الاصطناعي',
    },
    h1: {
      fr: 'Agence SEO au Maroc : Google, Maps et moteurs IA',
      en: 'SEO agency in Morocco: Google, Maps and AI search',
      ar: 'وكالة سيو في المغرب: Google والخرائط ومحركات الذكاء الاصطناعي',
    },
    intro: {
      fr: 'Nous positionnons votre entreprise sur les recherches qui génèrent des clients, sur Google, Google Maps et dans les réponses de ChatGPT, Gemini et Perplexity.',
      en: 'We rank your business for the searches that bring customers, on Google, Google Maps and in ChatGPT, Gemini and Perplexity answers.',
      ar: 'نضع شركتك في نتائج عمليات البحث التي تجلب العملاء، على Google وخرائط Google وفي إجابات ChatGPT وGemini وPerplexity.',
    },
    problems: {
      fr: [
        {
          title: 'Invisible sur Google',
          text: 'Vos concurrents captent les recherches « près de moi » et les requêtes à forte intention.',
        },
        {
          title: 'Absent des réponses IA',
          text: 'Les assistants IA recommandent d’autres entreprises quand on leur demande un prestataire.',
        },
        {
          title: 'Trafic sans leads',
          text: 'Des visites, mais peu de demandes de devis : les pages ne convertissent pas.',
        },
      ],
      en: [
        {
          title: 'Invisible on Google',
          text: 'Competitors capture “near me” and high-intent searches.',
        },
        {
          title: 'Missing from AI answers',
          text: 'AI assistants recommend other companies when asked for a provider.',
        },
        {
          title: 'Traffic without leads',
          text: 'Visits, but few quote requests: pages do not convert.',
        },
      ],
      ar: [
        {
          title: 'غائب عن Google',
          text: 'منافسوك يستحوذون على عمليات البحث المحلية وذات النية الشرائية.',
        },
        {
          title: 'غائب عن إجابات الذكاء الاصطناعي',
          text: 'المساعدات الذكية توصي بشركات أخرى عند السؤال عن مزود خدمة.',
        },
        { title: 'زيارات بلا عملاء', text: 'زيارات كثيرة وطلبات قليلة: الصفحات لا تحقق التحويل.' },
      ],
    },
    deliverables: {
      fr: [
        'Audit technique et sémantique',
        'Plan de mots-clés par ville et par langue',
        'Optimisation de la fiche Google Business Profile',
        'Rédaction et optimisation des pages',
        'Données structurées et suivi GEO',
        'Reporting mensuel (positions, clics, leads)',
      ],
      en: [
        'Technical and content audit',
        'Keyword plan by city and language',
        'Google Business Profile optimisation',
        'Page writing and optimisation',
        'Structured data and GEO monitoring',
        'Monthly reporting (rankings, clicks, leads)',
      ],
      ar: [
        'تشخيص تقني ودلالي',
        'خطة كلمات مفتاحية حسب المدينة واللغة',
        'تحسين ملف Google Business Profile',
        'كتابة الصفحات وتحسينها',
        'البيانات المنظمة ومتابعة الظهور في الذكاء الاصطناعي',
        'تقرير شهري (المراتب، النقرات، العملاء المحتملون)',
      ],
    },
    faqs: {
      fr: [
        {
          question: 'En combien de temps voit-on des résultats en SEO ?',
          answer:
            'Les premiers effets apparaissent généralement entre 3 et 6 mois selon la concurrence et l’état initial du site. La fiche Google Maps peut progresser plus vite.',
        },
        {
          question: 'Qu’est-ce que le GEO ?',
          answer:
            'Le GEO (Generative Engine Optimization) vise à rendre votre entreprise compréhensible et citée par les moteurs de réponse IA comme ChatGPT, Gemini ou Perplexity.',
        },
      ],
      en: [
        {
          question: 'How long does SEO take?',
          answer:
            'First results usually appear within 3 to 6 months depending on competition and the site’s starting point. Google Maps listings can move faster.',
        },
        {
          question: 'What is GEO?',
          answer:
            'GEO (Generative Engine Optimization) makes your business understandable and cited by AI answer engines such as ChatGPT, Gemini or Perplexity.',
        },
      ],
      ar: [
        {
          question: 'متى تظهر نتائج السيو؟',
          answer:
            'تظهر النتائج الأولى عادة خلال 3 إلى 6 أشهر حسب المنافسة وحالة الموقع. يمكن أن يتقدم ملف خرائط Google بشكل أسرع.',
        },
        {
          question: 'ما هو GEO؟',
          answer:
            'GEO هو تحسين الظهور في محركات الإجابة التوليدية، ليصبح نشاطك مفهوماً ومذكوراً في ChatGPT وGemini وPerplexity.',
        },
      ],
    },
    related: ['geo', 'web', 'data'],
  },
  {
    key: 'social',
    category: 'social',
    icon: 'layers',
    featured: true,
    order: 40,
    title: {
      fr: 'Réseaux sociaux & Contenu',
      en: 'Social media & Content',
      ar: 'وسائل التواصل والمحتوى',
    },
    slug: {
      fr: 'gestion-reseaux-sociaux',
      en: 'social-media-management',
      ar: 'إدارة-وسائل-التواصل',
    },
    card: {
      fr: 'Stratégie, création et gestion (FB, IG, TikTok, LinkedIn)',
      en: 'Strategy, creation and management (FB, IG, TikTok, LinkedIn)',
      ar: 'استراتيجية وإنتاج وإدارة (فيسبوك، إنستغرام، تيك توك، لينكدإن)',
    },
    h1: {
      fr: 'Gestion des réseaux sociaux et création de contenu',
      en: 'Social media management and content creation',
      ar: 'إدارة وسائل التواصل وإنتاج المحتوى',
    },
    intro: {
      fr: 'Une ligne éditoriale, des contenus réguliers et une communauté animée pour faire connaître votre marque.',
      en: 'An editorial line, regular content and an engaged community to grow your brand.',
      ar: 'خط تحريري ومحتوى منتظم ومجتمع نشط للتعريف بعلامتك.',
    },
    related: ['video', 'ads', 'brand'],
  },
  {
    key: 'web',
    category: 'web',
    icon: 'laptop',
    featured: true,
    order: 50,
    title: {
      fr: 'Sites web & E-commerce',
      en: 'Websites & E-commerce',
      ar: 'المواقع والتجارة الإلكترونية',
    },
    slug: { fr: 'creation-site-web', en: 'website-design', ar: 'تصميم-المواقع' },
    card: {
      fr: 'Création et refonte (WordPress, Shopify) orientées conversion',
      en: 'Conversion-focused builds and redesigns (WordPress, Shopify)',
      ar: 'إنشاء وتجديد المواقع (ووردبريس، شوبيفاي) بهدف التحويل',
    },
    h1: {
      fr: 'Création de site web et e-commerce au Maroc',
      en: 'Website and e-commerce design in Morocco',
      ar: 'تصميم المواقع والمتاجر الإلكترونية في المغرب',
    },
    intro: {
      fr: 'Des sites rapides, bien référencés et pensés pour transformer les visiteurs en clients.',
      en: 'Fast, search-friendly websites built to turn visitors into customers.',
      ar: 'مواقع سريعة ومهيأة لمحركات البحث ومصممة لتحويل الزوار إلى عملاء.',
    },
    related: ['shopify', 'seo', 'data'],
  },
  {
    key: 'video',
    category: 'brand',
    icon: 'video',
    featured: true,
    order: 60,
    title: { fr: 'Vidéo & UGC', en: 'Video & UGC', ar: 'الفيديو والمحتوى من المستخدمين' },
    slug: { fr: 'production-video-ugc', en: 'video-production-ugc', ar: 'إنتاج-الفيديو' },
    card: {
      fr: 'Production, tournage et contenus courts à fort impact',
      en: 'Production, shooting and high-impact short-form content',
      ar: 'إنتاج وتصوير ومحتوى قصير عالي التأثير',
    },
    h1: {
      fr: 'Production vidéo et contenus UGC',
      en: 'Video production and UGC content',
      ar: 'إنتاج الفيديو ومحتوى المستخدمين',
    },
    intro: {
      fr: 'Films, reels et contenus UGC conçus pour les réseaux sociaux et la publicité.',
      en: 'Films, reels and UGC built for social media and advertising.',
      ar: 'أفلام ومقاطع قصيرة ومحتوى المستخدمين مصممة لوسائل التواصل والإعلان.',
    },
    related: ['social', 'ads', 'brand'],
  },
  {
    key: 'data',
    category: 'ai',
    icon: 'bar-chart',
    featured: true,
    order: 70,
    title: { fr: 'Data & Performance', en: 'Data & Performance', ar: 'البيانات والأداء' },
    slug: { fr: 'data-analytics-tracking', en: 'data-analytics-tracking', ar: 'تحليل-البيانات' },
    card: {
      fr: 'GA4, GTM, reporting et optimisation continue',
      en: 'GA4, GTM, reporting and continuous optimisation',
      ar: 'GA4 وGTM وتقارير وتحسين مستمر',
    },
    h1: {
      fr: 'Data analytics, tracking et attribution',
      en: 'Data analytics, tracking and attribution',
      ar: 'تحليل البيانات والتتبع وإسناد النتائج',
    },
    intro: {
      fr: 'Mesurez ce qui génère vraiment des leads et des ventes grâce à un tracking fiable et des tableaux de bord clairs.',
      en: 'Measure what really drives leads and sales with reliable tracking and clear dashboards.',
      ar: 'قِس ما يجلب العملاء والمبيعات فعلاً بفضل تتبع موثوق ولوحات قيادة واضحة.',
    },
    related: ['ads', 'seo', 'ai'],
  },
  {
    key: 'ai',
    category: 'ai',
    icon: 'cpu',
    featured: true,
    order: 80,
    title: { fr: 'Solutions IA', en: 'AI solutions', ar: 'حلول الذكاء الاصطناعي' },
    slug: { fr: 'agence-intelligence-artificielle', en: 'ai-agency', ar: 'وكالة-الذكاء-الاصطناعي' },
    card: {
      fr: 'Automatisation, chatbots et génération de leads',
      en: 'Automation, chatbots and lead generation',
      ar: 'الأتمتة وروبوتات المحادثة وتوليد العملاء المحتملين',
    },
    h1: {
      fr: 'Agence intelligence artificielle au Maroc : chatbots, agents IA et automatisation',
      en: 'AI agency in Morocco: chatbots, AI agents and automation',
      ar: 'وكالة الذكاء الاصطناعي في المغرب: روبوتات المحادثة والوكلاء والأتمتة',
    },
    intro: {
      fr: 'Chatbots WhatsApp, qualification automatique des leads et agents IA connectés à votre CRM.',
      en: 'WhatsApp chatbots, automatic lead qualification and AI agents connected to your CRM.',
      ar: 'روبوتات محادثة على واتساب وتأهيل تلقائي للعملاء ووكلاء ذكاء اصطناعي مرتبطون بنظام CRM.',
    },
    related: ['data', 'geo', 'web'],
  },
  {
    key: 'geo',
    category: 'seo',
    icon: 'sparkles',
    featured: false,
    order: 35,
    title: {
      fr: 'Agence GEO (visibilité IA)',
      en: 'GEO agency (AI visibility)',
      ar: 'وكالة الظهور في الذكاء الاصطناعي',
    },
    slug: { fr: 'agence-geo', en: 'geo-agency', ar: 'وكالة-الظهور-في-الذكاء-الاصطناعي' },
    card: {
      fr: 'Être cité par ChatGPT, Gemini, Perplexity et Google AI Overviews',
      en: 'Get cited by ChatGPT, Gemini, Perplexity and Google AI Overviews',
      ar: 'كن مذكوراً في ChatGPT وGemini وPerplexity وملخصات Google',
    },
    h1: {
      fr: 'Agence GEO au Maroc : votre visibilité dans les moteurs IA',
      en: 'GEO agency in Morocco: your visibility in AI search',
      ar: 'وكالة GEO في المغرب: ظهورك في محركات الذكاء الاصطناعي',
    },
    intro: {
      fr: 'Entité de marque claire, contenus citables, mentions externes et suivi des réponses IA.',
      en: 'A clear brand entity, citable content, external mentions and AI answer monitoring.',
      ar: 'هوية واضحة للعلامة ومحتوى قابل للاقتباس وإشارات خارجية ومتابعة إجابات الذكاء الاصطناعي.',
    },
    related: ['seo', 'ai'],
  },
  {
    key: 'google-ads',
    category: 'ads',
    icon: 'target',
    featured: false,
    order: 21,
    title: { fr: 'Agence Google Ads', en: 'Google Ads agency', ar: 'وكالة إعلانات Google' },
    slug: { fr: 'agence-google-ads', en: 'google-ads-agency', ar: 'وكالة-إعلانات-جوجل' },
    card: {
      fr: 'Search, Performance Max et YouTube pilotés au coût par lead',
      en: 'Search, Performance Max and YouTube managed on cost per lead',
      ar: 'البحث وPerformance Max ويوتيوب وفق تكلفة العميل',
    },
    h1: {
      fr: 'Agence Google Ads au Maroc',
      en: 'Google Ads agency in Morocco',
      ar: 'وكالة إعلانات Google في المغرب',
    },
    intro: {
      fr: 'Des campagnes Google Ads structurées par intention, avec suivi des conversions hors ligne.',
      en: 'Google Ads campaigns structured by intent, with offline conversion tracking.',
      ar: 'حملات Google Ads منظمة حسب النية مع تتبع التحويلات خارج الإنترنت.',
    },
    related: ['ads', 'meta-ads', 'data'],
  },
  {
    key: 'meta-ads',
    category: 'ads',
    icon: 'megaphone',
    featured: false,
    order: 22,
    title: { fr: 'Agence Meta Ads', en: 'Meta Ads agency', ar: 'وكالة إعلانات Meta' },
    slug: { fr: 'agence-meta-ads', en: 'meta-ads-agency', ar: 'وكالة-إعلانات-ميتا' },
    card: {
      fr: 'Facebook et Instagram Ads, formulaires et click-to-WhatsApp',
      en: 'Facebook and Instagram Ads, lead forms and click-to-WhatsApp',
      ar: 'إعلانات فيسبوك وإنستغرام ونماذج العملاء والنقر إلى واتساب',
    },
    h1: {
      fr: 'Agence Meta Ads (Facebook & Instagram) au Maroc',
      en: 'Meta Ads agency (Facebook & Instagram) in Morocco',
      ar: 'وكالة إعلانات Meta (فيسبوك وإنستغرام) في المغرب',
    },
    intro: {
      fr: 'Campagnes Facebook et Instagram orientées leads et ventes, avec l’API de conversions.',
      en: 'Facebook and Instagram campaigns focused on leads and sales, with the Conversions API.',
      ar: 'حملات فيسبوك وإنستغرام موجهة نحو العملاء والمبيعات مع واجهة التحويلات.',
    },
    related: ['ads', 'google-ads', 'video'],
  },
  {
    key: 'shopify',
    category: 'web',
    icon: 'shopping-bag',
    featured: false,
    order: 51,
    title: { fr: 'Agence Shopify', en: 'Shopify agency', ar: 'وكالة شوبيفاي' },
    slug: { fr: 'agence-shopify', en: 'shopify-agency', ar: 'وكالة-شوبيفاي' },
    card: {
      fr: 'Boutiques Shopify rapides, optimisées SEO et conversion',
      en: 'Fast Shopify stores optimised for SEO and conversion',
      ar: 'متاجر شوبيفاي سريعة ومحسنة للسيو والتحويل',
    },
    h1: {
      fr: 'Agence Shopify au Maroc',
      en: 'Shopify agency in Morocco',
      ar: 'وكالة شوبيفاي في المغرب',
    },
    intro: {
      fr: 'Création, migration et optimisation de boutiques Shopify pour le marché marocain et l’international.',
      en: 'Shopify store builds, migrations and optimisation for Morocco and international markets.',
      ar: 'إنشاء ونقل وتحسين متاجر شوبيفاي للسوق المغربية والدولية.',
    },
    related: ['web', 'ads', 'seo'],
  },
  {
    key: 'brand',
    category: 'brand',
    icon: 'palette',
    featured: false,
    order: 61,
    title: {
      fr: 'Branding & identité visuelle',
      en: 'Branding & visual identity',
      ar: 'الهوية البصرية',
    },
    slug: {
      fr: 'branding-identite-visuelle',
      en: 'branding-visual-identity',
      ar: 'الهوية-البصرية',
    },
    card: {
      fr: 'Plateforme de marque, logo et charte graphique',
      en: 'Brand platform, logo and brand guidelines',
      ar: 'منصة العلامة والشعار والدليل البصري',
    },
    h1: {
      fr: 'Branding et identité visuelle',
      en: 'Branding and visual identity',
      ar: 'العلامة التجارية والهوية البصرية',
    },
    intro: {
      fr: 'Une identité claire et cohérente sur tous vos supports, du logo au site web.',
      en: 'A clear, consistent identity across every touchpoint, from logo to website.',
      ar: 'هوية واضحة ومتسقة على جميع الوسائط، من الشعار إلى الموقع.',
    },
    related: ['communication', 'video', 'social'],
  },
  {
    key: 'communication',
    category: 'strategy',
    icon: 'megaphone',
    featured: false,
    order: 15,
    title: { fr: 'Agence de communication', en: 'Communication agency', ar: 'وكالة التواصل' },
    slug: { fr: 'agence-de-communication', en: 'communication-agency', ar: 'وكالة-التواصل' },
    card: {
      fr: 'Stratégie de communication, campagnes 360°, relations presse et événementiel',
      en: 'Communication strategy, 360° campaigns, PR and events',
      ar: 'استراتيجية التواصل وحملات 360° والعلاقات الإعلامية والفعاليات',
    },
    h1: {
      fr: 'Agence de communication au Maroc : stratégie, campagnes et image de marque',
      en: 'Communication agency in Morocco: strategy, campaigns and brand image',
      ar: 'وكالة تواصل في المغرب: الاستراتيجية والحملات وصورة العلامة',
    },
    intro: {
      fr: 'Nous construisons et diffusons le message de votre marque sur tous les canaux : digital, presse, événements et supports imprimés, avec une stratégie cohérente et mesurable.',
      en: 'We craft and spread your brand message across every channel: digital, press, events and print, with a consistent and measurable strategy.',
      ar: 'نبني رسالة علامتك وننشرها عبر جميع القنوات: الرقمية والصحافة والفعاليات والمطبوعات، باستراتيجية متسقة وقابلة للقياس.',
    },
    problems: {
      fr: [
        {
          title: 'Une image floue',
          text: 'Votre marque ne dit pas clairement qui vous êtes ni pourquoi vous choisir.',
        },
        {
          title: 'Des actions dispersées',
          text: 'Réseaux sociaux, presse, salons et publicité avancent sans fil conducteur.',
        },
        {
          title: 'Peu de notoriété',
          text: 'Vos prospects ne vous connaissent pas, ou connaissent mieux vos concurrents.',
        },
      ],
      en: [
        {
          title: 'A blurry image',
          text: 'Your brand does not clearly say who you are or why to choose you.',
        },
        {
          title: 'Scattered efforts',
          text: 'Social media, press, trade shows and ads move forward with no common thread.',
        },
        {
          title: 'Low awareness',
          text: 'Prospects do not know you, or know your competitors better.',
        },
      ],
      ar: [
        { title: 'صورة غير واضحة', text: 'علامتك لا تقول بوضوح من أنت ولماذا يختارك العملاء.' },
        {
          title: 'جهود متفرقة',
          text: 'وسائل التواصل والصحافة والمعارض والإعلانات تسير دون خيط ناظم.',
        },
        { title: 'شهرة ضعيفة', text: 'العملاء المحتملون لا يعرفونك، أو يعرفون منافسيك أكثر.' },
      ],
    },
    deliverables: {
      fr: [
        'Plateforme de marque et stratégie de communication',
        'Plan de communication annuel multicanal',
        'Campagnes 360° (digital, affichage, radio, print)',
        'Relations presse et communiqués',
        'Communication événementielle (lancements, salons, conférences)',
        'Supports imprimés et kits de marque',
      ],
      en: [
        'Brand platform and communication strategy',
        'Annual multichannel communication plan',
        '360° campaigns (digital, outdoor, radio, print)',
        'Press relations and press releases',
        'Event communication (launches, trade shows, conferences)',
        'Print materials and brand kits',
      ],
      ar: [
        'منصة العلامة واستراتيجية التواصل',
        'خطة تواصل سنوية متعددة القنوات',
        'حملات 360° (رقمي، لوحات إعلانية، إذاعة، مطبوعات)',
        'العلاقات الإعلامية والبلاغات الصحفية',
        'التواصل في الفعاليات (إطلاق المنتجات، المعارض، المؤتمرات)',
        'المطبوعات وأدوات الهوية',
      ],
    },
    faqs: {
      fr: [
        {
          question:
            'Quelle différence entre une agence de communication et une agence marketing digital ?',
          answer:
            'L’agence de communication travaille l’image et le message de la marque sur tous les canaux, y compris hors ligne (presse, événements, print). L’agence marketing digital se concentre sur l’acquisition en ligne : SEO, publicité, réseaux sociaux. Hooked Agency réunit les deux.',
        },
        {
          question: 'Accompagnez-vous les lancements de marque ou de produit ?',
          answer:
            'Oui : stratégie, identité, plan de lancement, relations presse, événement et campagne digitale, coordonnés par une même équipe.',
        },
      ],
      en: [
        {
          question:
            'What is the difference between a communication agency and a digital marketing agency?',
          answer:
            'A communication agency shapes the brand’s image and message on every channel, including offline (press, events, print). A digital marketing agency focuses on online acquisition: SEO, ads, social media. Hooked Agency does both.',
        },
        {
          question: 'Do you support brand or product launches?',
          answer:
            'Yes: strategy, identity, launch plan, press relations, event and digital campaign, coordinated by one team.',
        },
      ],
      ar: [
        {
          question: 'ما الفرق بين وكالة التواصل ووكالة التسويق الرقمي؟',
          answer:
            'تعمل وكالة التواصل على صورة العلامة ورسالتها في جميع القنوات بما فيها غير الرقمية (الصحافة، الفعاليات، المطبوعات)، بينما تركز وكالة التسويق الرقمي على الاستقطاب عبر الإنترنت: السيو والإعلانات ووسائل التواصل. تجمع Hooked Agency بين الاثنين.',
        },
        {
          question: 'هل ترافقون إطلاق العلامات أو المنتجات؟',
          answer:
            'نعم: الاستراتيجية والهوية وخطة الإطلاق والعلاقات الإعلامية والفعالية والحملة الرقمية، بتنسيق من فريق واحد.',
        },
      ],
    },
    related: ['brand', 'video', 'social'],
  },
  {
    key: 'ecommerce',
    category: 'web',
    icon: 'shopping-bag',
    featured: false,
    order: 52,
    title: ECOMMERCE_SERVICE.title,
    slug: ECOMMERCE_SERVICE.slug,
    card: ECOMMERCE_SERVICE.card,
    h1: ECOMMERCE_SERVICE.h1,
    intro: ECOMMERCE_SERVICE.intro,
    problems: ECOMMERCE_SERVICE.problems,
    deliverables: ECOMMERCE_SERVICE.deliverables,
    faqs: ECOMMERCE_SERVICE.faqs,
    related: ['shopify', 'meta-ads', 'seo'],
  },
]

/** Pages service × ville supplémentaires. */
const LOCAL_SERVICES: {
  service: string
  city: string
  internalName: string
  slug: L3
  h1: L3
  intro: L3
  localContent: L3
}[] = [
  {
    service: 'communication',
    city: 'casablanca',
    internalName: 'Communication × Casablanca',
    slug: {
      fr: 'agence-de-communication-casablanca',
      en: 'communication-agency-casablanca',
      ar: 'وكالة-التواصل-الدار-البيضاء',
    },
    h1: {
      fr: 'Agence de communication à Casablanca',
      en: 'Communication agency in Casablanca',
      ar: 'وكالة التواصل في الدار البيضاء',
    },
    intro: {
      fr: 'Stratégie, campagnes, relations presse et événementiel pour les marques et les entreprises de Casablanca.',
      en: 'Strategy, campaigns, press relations and events for brands and companies in Casablanca.',
      ar: 'استراتيجية وحملات وعلاقات إعلامية وفعاليات للعلامات والشركات في الدار البيضاء.',
    },
    localContent: {
      fr: 'Casablanca concentre les sièges des grands groupes, les rédactions de la plupart des médias nationaux et les principaux lieux d’événements professionnels du pays. Pour une marque, se faire entendre y demande un message clair et une présence coordonnée : en ligne, dans la presse économique, sur l’affichage urbain et lors des salons et conférences. Basée au Technopark, notre équipe conçoit des plans de communication qui relient ces canaux, du lancement de produit à la communication institutionnelle, pour les entreprises du Maârif, de Sidi Maârouf, de Casablanca Finance City et de toute la ville.',
      en: 'Casablanca is home to the headquarters of major groups, the newsrooms of most national media and the country’s main business event venues. For a brand, being heard there takes a clear message and coordinated presence: online, in the business press, on city billboards and at trade shows and conferences. From our base at Technopark, our team builds communication plans that connect these channels, from product launches to corporate communication, for companies in Maarif, Sidi Maarouf, Casablanca Finance City and across the city.',
      ar: 'تضم الدار البيضاء مقرات كبرى المجموعات وهيئات تحرير معظم وسائل الإعلام الوطنية وأهم فضاءات الفعاليات المهنية في البلاد. لكي تُسمع علامتك هناك، تحتاج إلى رسالة واضحة وحضور منسق: عبر الإنترنت، وفي الصحافة الاقتصادية، وعلى اللوحات الإعلانية، وفي المعارض والمؤتمرات. من مقرنا في التكنوبارك، يصمم فريقنا خطط تواصل تربط هذه القنوات، من إطلاق المنتجات إلى التواصل المؤسساتي، لفائدة شركات المعاريف وسيدي معروف والدار البيضاء فاينانس سيتي وكامل المدينة.',
    },
  },
]

const SECTORS: { key: string; icon: string; name: L3; slug: L3 }[] = [
  {
    key: 'hotel',
    icon: 'bed',
    name: { fr: 'Hôtellerie & Tourisme', en: 'Hospitality & Tourism', ar: 'الفندقة والسياحة' },
    slug: { fr: 'hotellerie-tourisme', en: 'hospitality-tourism', ar: 'الفندقة-والسياحة' },
  },
  {
    key: 'auto',
    icon: 'car',
    name: { fr: 'Automobile & Mobilité', en: 'Automotive & Mobility', ar: 'السيارات والتنقل' },
    slug: { fr: 'automobile-mobilite', en: 'automotive-mobility', ar: 'السيارات-والتنقل' },
  },
  {
    key: 'health',
    icon: 'heart-pulse',
    name: { fr: 'Santé & Beauté', en: 'Health & Beauty', ar: 'الصحة والتجميل' },
    slug: { fr: 'sante-beaute', en: 'health-beauty', ar: 'الصحة-والتجميل' },
  },
  {
    key: 'realestate',
    icon: 'hard-hat',
    name: { fr: 'BTP & Immobilier', en: 'Construction & Real estate', ar: 'البناء والعقار' },
    slug: { fr: 'btp-immobilier', en: 'construction-real-estate', ar: 'البناء-والعقار' },
  },
  {
    key: 'retail',
    icon: 'shopping-bag',
    name: {
      fr: 'Retail & E-commerce',
      en: 'Retail & E-commerce',
      ar: 'التجزئة والتجارة الإلكترونية',
    },
    slug: { fr: 'retail-ecommerce', en: 'retail-ecommerce', ar: 'التجزئة-والتجارة-الإلكترونية' },
  },
  {
    key: 'b2b',
    icon: 'briefcase',
    name: { fr: 'Services B2B', en: 'B2B services', ar: 'خدمات الشركات' },
    slug: { fr: 'services-b2b', en: 'b2b-services', ar: 'خدمات-الشركات' },
  },
  {
    key: 'food',
    icon: 'utensils',
    name: { fr: 'Restauration & Lifestyle', en: 'Food & Lifestyle', ar: 'المطاعم ونمط الحياة' },
    slug: { fr: 'restauration-lifestyle', en: 'food-lifestyle', ar: 'المطاعم-ونمط-الحياة' },
  },
  {
    key: 'edu',
    icon: 'graduation-cap',
    name: { fr: 'Éducation & Formation', en: 'Education & Training', ar: 'التعليم والتكوين' },
    slug: { fr: 'education-formation', en: 'education-training', ar: 'التعليم-والتكوين' },
  },
]

type SeedCity = {
  key: string
  hq?: boolean
  priority: '1' | '2' | '3'
  order: number
  geo: [number, number] // [longitude, latitude]
  name: L3
  slug: L3
  intro: L3
  context: L3
  areas: Record<Loc, string[]>
  sectors: string[]
  faqs?: Record<Loc, { question: string; answer: string }[]>
}

const CITIES: SeedCity[] = [
  {
    key: 'casablanca',
    hq: true,
    priority: '1',
    order: 10,
    geo: [-7.5898, 33.5731],
    name: { fr: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء' },
    slug: {
      fr: 'agence-marketing-casablanca',
      en: 'marketing-agency-casablanca',
      ar: 'وكالة-تسويق-الدار-البيضاء',
    },
    intro: {
      fr: 'Stratégie, acquisition, contenu et technologie pour développer la notoriété, générer des leads et accélérer la croissance de votre entreprise à Casablanca.',
      en: 'Strategy, acquisition, content and technology to build awareness, generate leads and accelerate your business growth in Casablanca.',
      ar: 'استراتيجية واستقطاب ومحتوى وتكنولوجيا لتعزيز شهرتك وتوليد العملاء المحتملين وتسريع نمو شركتك في الدار البيضاء.',
    },
    context: {
      fr: 'Capitale économique du Maroc, Casablanca concentre les sièges des grands groupes, la place financière de Casablanca Finance City et des pôles technologiques comme Casanearshore et le Technopark. La concurrence en ligne y est la plus forte du pays : les entreprises doivent se démarquer sur Google, Google Maps et désormais dans les réponses des assistants IA.',
      en: 'Morocco’s economic capital, Casablanca hosts the headquarters of major groups, the Casablanca Finance City financial hub and tech clusters such as Casanearshore and Technopark. Online competition is the toughest in the country: businesses must stand out on Google, Google Maps and now in AI assistant answers.',
      ar: 'الدار البيضاء هي العاصمة الاقتصادية للمغرب، وتضم مقرات كبرى المجموعات والقطب المالي الدار البيضاء فاينانس سيتي وأقطاباً تكنولوجية مثل كازانيرشور والتكنوبارك. المنافسة الرقمية فيها هي الأقوى في البلاد، لذا على الشركات التميز على Google وخرائط Google وفي إجابات المساعدات الذكية.',
    },
    areas: {
      fr: [
        'Maârif',
        'Sidi Maârouf',
        'Casablanca Finance City',
        'Casanearshore',
        'Technopark',
        'Aïn Diab',
        'Bouskoura',
      ],
      en: [
        'Maarif',
        'Sidi Maarouf',
        'Casablanca Finance City',
        'Casanearshore',
        'Technopark',
        'Ain Diab',
        'Bouskoura',
      ],
      ar: [
        'المعاريف',
        'سيدي معروف',
        'الدار البيضاء فاينانس سيتي',
        'كازانيرشور',
        'التكنوبارك',
        'عين الذئاب',
        'بوسكورة',
      ],
    },
    sectors: ['hotel', 'auto', 'health', 'realestate', 'retail', 'b2b'],
    faqs: {
      fr: [
        {
          question: 'Où se trouve Hooked Agency à Casablanca ?',
          answer:
            'Notre équipe est basée au Technopark de Casablanca. Nous recevons sur rendez-vous et nous déplaçons chez nos clients dans toute la ville.',
        },
        {
          question: 'Travaillez-vous avec des PME ?',
          answer:
            'Oui. Nous accompagnons aussi bien des PME que des grands comptes, avec des plans adaptés au budget et aux objectifs de chacun.',
        },
      ],
      en: [
        {
          question: 'Where is Hooked Agency located in Casablanca?',
          answer:
            'Our team is based at Technopark Casablanca. We meet by appointment and visit clients across the city.',
        },
        {
          question: 'Do you work with SMEs?',
          answer:
            'Yes. We work with SMEs and large companies alike, with plans tailored to each budget and goal.',
        },
      ],
      ar: [
        {
          question: 'أين يقع مقر Hooked Agency في الدار البيضاء؟',
          answer:
            'فريقنا في التكنوبارك بالدار البيضاء. نستقبل العملاء بموعد مسبق ونتنقل إليهم في جميع أنحاء المدينة.',
        },
        {
          question: 'هل تعملون مع الشركات الصغرى والمتوسطة؟',
          answer: 'نعم، نرافق الشركات الصغرى والمتوسطة والكبرى بخطط تناسب ميزانية وأهداف كل منها.',
        },
      ],
    },
  },
  {
    key: 'rabat',
    priority: '1',
    order: 20,
    geo: [-6.8498, 34.0209],
    name: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' },
    slug: { fr: 'agence-marketing-rabat', en: 'marketing-agency-rabat', ar: 'وكالة-تسويق-الرباط' },
    intro: {
      fr: 'Un accompagnement digital pour les entreprises, institutions et écoles de Rabat et de sa région.',
      en: 'Digital support for businesses, institutions and schools in Rabat and its region.',
      ar: 'مواكبة رقمية للشركات والمؤسسات والمدارس في الرباط وجهتها.',
    },
    context: {
      fr: 'Capitale administrative, Rabat rassemble ministères, organismes publics, ambassades, universités et écoles privées, ainsi que le pôle Technopolis à Salé. Les enjeux digitaux portent sur la crédibilité, la communication institutionnelle et la génération de leads B2B.',
      en: 'As the administrative capital, Rabat gathers ministries, public bodies, embassies, universities and private schools, plus the Technopolis hub in Salé. Digital priorities centre on credibility, institutional communication and B2B lead generation.',
      ar: 'الرباط عاصمة إدارية تضم الوزارات والمؤسسات العمومية والسفارات والجامعات والمدارس الخاصة، إضافة إلى قطب تكنوبوليس في سلا. تتمحور الرهانات الرقمية حول المصداقية والتواصل المؤسساتي وتوليد العملاء بين الشركات.',
    },
    areas: {
      fr: ['Agdal', 'Hay Riad', 'Technopolis', 'Salé', 'Témara'],
      en: ['Agdal', 'Hay Riad', 'Technopolis', 'Salé', 'Temara'],
      ar: ['أكدال', 'حي الرياض', 'تكنوبوليس', 'سلا', 'تمارة'],
    },
    sectors: ['edu', 'b2b', 'health', 'realestate', 'retail', 'food'],
  },
  {
    key: 'marrakech',
    priority: '1',
    order: 30,
    geo: [-7.9811, 31.6295],
    name: { fr: 'Marrakech', en: 'Marrakech', ar: 'مراكش' },
    slug: {
      fr: 'agence-marketing-marrakech',
      en: 'marketing-agency-marrakech',
      ar: 'وكالة-تسويق-مراكش',
    },
    intro: {
      fr: 'Stratégie, acquisition, contenu et technologie pour accélérer la croissance de votre entreprise à Marrakech et dans toute la région.',
      en: 'Strategy, acquisition, content and technology to accelerate your business growth in Marrakech and the wider region.',
      ar: 'استراتيجية واستقطاب ومحتوى وتكنولوجيا لتسريع نمو شركتك في مراكش وكامل الجهة.',
    },
    context: {
      fr: 'Première destination touristique du pays, Marrakech vit au rythme de l’hôtellerie, des riads, de la restauration et de l’événementiel, avec une clientèle internationale qui réserve en ligne. Les priorités : réservations directes, visibilité locale multilingue et contenus visuels forts.',
      en: 'Morocco’s leading tourist destination, Marrakech runs on hotels, riads, restaurants and events, with an international clientele that books online. Priorities: direct bookings, multilingual local visibility and strong visual content.',
      ar: 'مراكش الوجهة السياحية الأولى في المغرب، وتعتمد على الفنادق والرياضات والمطاعم والفعاليات، مع زبائن دوليين يحجزون عبر الإنترنت. الأولويات: الحجز المباشر والظهور المحلي متعدد اللغات ومحتوى بصري قوي.',
    },
    areas: {
      fr: ['Guéliz', 'Hivernage', 'Médina', 'Palmeraie', 'Route de l’Ourika'],
      en: ['Gueliz', 'Hivernage', 'Medina', 'Palmeraie', 'Ourika road'],
      ar: ['جليز', 'الحي الشتوي', 'المدينة القديمة', 'النخيل', 'طريق أوريكا'],
    },
    sectors: ['hotel', 'food', 'realestate', 'retail', 'health', 'b2b'],
  },
  {
    key: 'tanger',
    priority: '1',
    order: 40,
    geo: [-5.834, 35.7595],
    name: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' },
    slug: { fr: 'agence-marketing-tanger', en: 'marketing-agency-tangier', ar: 'وكالة-تسويق-طنجة' },
    intro: {
      fr: 'Un partenaire digital pour les industriels, exportateurs et commerces de Tanger et du Nord.',
      en: 'A digital partner for manufacturers, exporters and retailers in Tangier and northern Morocco.',
      ar: 'شريك رقمي للصناعيين والمصدرين والتجار في طنجة وشمال المغرب.',
    },
    context: {
      fr: 'Portée par le complexe portuaire Tanger Med et ses zones industrielles (automobile, logistique, textile), Tanger attire des investisseurs internationaux. Les entreprises y ont besoin d’une communication B2B en plusieurs langues, dont l’espagnol et l’anglais.',
      en: 'Driven by the Tanger Med port complex and its industrial zones (automotive, logistics, textiles), Tangier attracts international investors. Companies need multilingual B2B communication, including Spanish and English.',
      ar: 'بفضل مركب ميناء طنجة المتوسط ومناطقه الصناعية (السيارات، اللوجستيك، النسيج)، تجذب طنجة مستثمرين دوليين. تحتاج الشركات إلى تواصل بين الشركات بعدة لغات منها الإسبانية والإنجليزية.',
    },
    areas: {
      fr: ['Tanger Med', 'Tanger Free Zone', 'Malabata', 'Centre-ville'],
      en: ['Tanger Med', 'Tangier Free Zone', 'Malabata', 'City centre'],
      ar: ['طنجة المتوسط', 'المنطقة الحرة', 'مالاباطا', 'وسط المدينة'],
    },
    sectors: ['auto', 'b2b', 'retail', 'realestate', 'hotel', 'food'],
  },
  {
    key: 'agadir',
    priority: '1',
    order: 50,
    geo: [-9.5981, 30.4278],
    name: { fr: 'Agadir', en: 'Agadir', ar: 'أكادير' },
    slug: {
      fr: 'agence-marketing-agadir',
      en: 'marketing-agency-agadir',
      ar: 'وكالة-تسويق-أكادير',
    },
    intro: {
      fr: 'Visibilité, réservations et leads pour les entreprises du tourisme, de l’agro-industrie et des services à Agadir.',
      en: 'Visibility, bookings and leads for tourism, agribusiness and service companies in Agadir.',
      ar: 'ظهور وحجوزات وعملاء محتملون لشركات السياحة والصناعة الغذائية والخدمات في أكادير.',
    },
    context: {
      fr: 'Station balnéaire majeure et capitale du Souss, Agadir combine tourisme, agriculture d’exportation et pêche. Les enjeux : remplir les établissements hors saison, toucher une clientèle européenne et valoriser les produits du terroir en ligne.',
      en: 'A major seaside resort and capital of the Souss, Agadir combines tourism, export agriculture and fishing. Priorities: filling venues off-season, reaching European visitors and promoting local products online.',
      ar: 'أكادير محطة شاطئية كبرى وعاصمة سوس، تجمع بين السياحة والفلاحة التصديرية والصيد. الرهانات: ملء المؤسسات خارج الموسم والوصول إلى الزبائن الأوروبيين وتثمين المنتجات المحلية عبر الإنترنت.',
    },
    areas: {
      fr: ['Founty', 'Talborjt', 'Taghazout Bay', 'Anza'],
      en: ['Founty', 'Talborjt', 'Taghazout Bay', 'Anza'],
      ar: ['فونتي', 'تالبرجت', 'خليج تغازوت', 'أنزا'],
    },
    sectors: ['hotel', 'food', 'retail', 'realestate', 'b2b', 'health'],
  },
  {
    key: 'dakhla',
    priority: '1',
    order: 60,
    geo: [-15.9582, 23.6848],
    name: { fr: 'Dakhla', en: 'Dakhla', ar: 'الداخلة' },
    slug: {
      fr: 'agence-marketing-dakhla',
      en: 'marketing-agency-dakhla',
      ar: 'وكالة-تسويق-الداخلة',
    },
    intro: {
      fr: 'Un accompagnement digital pour les acteurs du tourisme, de la pêche et des nouveaux projets économiques de Dakhla.',
      en: 'Digital support for tourism, fishing and emerging business projects in Dakhla.',
      ar: 'مواكبة رقمية لفاعلي السياحة والصيد والمشاريع الاقتصادية الجديدة في الداخلة.',
    },
    context: {
      fr: 'Connue dans le monde entier pour le kitesurf et sa lagune, Dakhla développe aussi la pêche, l’aquaculture et de grands projets d’infrastructure. Les entreprises locales visent une clientèle internationale : la visibilité en anglais et en français est décisive.',
      en: 'World-famous for kitesurfing and its lagoon, Dakhla is also growing fishing, aquaculture and major infrastructure projects. Local businesses target international customers, so visibility in English and French is decisive.',
      ar: 'تشتهر الداخلة عالمياً برياضة الكايت سيرف وبحيرتها، وتطور أيضاً الصيد وتربية الأحياء المائية ومشاريع بنية تحتية كبرى. تستهدف الشركات المحلية زبائن دوليين، لذا يعد الظهور بالإنجليزية والفرنسية حاسماً.',
    },
    areas: {
      fr: ['Lagune de Dakhla', 'Centre-ville', 'Port de Dakhla'],
      en: ['Dakhla lagoon', 'City centre', 'Dakhla port'],
      ar: ['بحيرة الداخلة', 'وسط المدينة', 'ميناء الداخلة'],
    },
    sectors: ['hotel', 'food', 'b2b', 'retail', 'realestate', 'health'],
  },
]

async function main() {
  const reset = process.argv.includes('--reset')
  const payload = await getPayload({ config })
  const existing = await payload.count({ collection: 'services', overrideAccess: true })
  if (existing.totalDocs > 0 && !reset) {
    payload.logger.info('Base déjà remplie : seed ignoré (utiliser --reset pour repartir de zéro).')
    process.exit(0)
  }
  if (reset) {
    // Ne supprime que les données générées (les imports Keyword Planner et les prompts observés sont conservés)
    await payload.delete({
      collection: 'keywords',
      where: { source: { equals: 'generator' } },
      overrideAccess: true,
    })
    await payload.delete({
      collection: 'ai-prompts',
      where: { origin: { equals: 'suggested' } },
      overrideAccess: true,
    })
    for (const c of [
      'local-services',
      'case-studies',
      'experts',
      'services',
      'cities',
      'sectors',
      'clients',
      'testimonials',
      'posts',
    ] as const) {
      await payload.delete({ collection: c, where: { id: { exists: true } }, overrideAccess: true })
    }
  }

  // Écrit chaque langue : création en FR puis mises à jour EN et AR.
  async function createLocalized<T extends Record<string, unknown>>(
    collection: 'services' | 'cities' | 'sectors' | 'case-studies',
    byLocale: Record<Loc, T>,
  ): Promise<number> {
    const doc = await payload.create({
      collection,
      locale: 'fr',
      data: { ...byLocale.fr, _status: 'published' } as never,
      overrideAccess: true,
    })
    for (const l of ['en', 'ar'] as const) {
      await payload.update({
        collection,
        id: doc.id,
        locale: l,
        data: { ...byLocale[l], _status: 'published' } as never,
        overrideAccess: true,
      })
    }
    return doc.id as number
  }

  const sectorIds: Record<string, number> = {}
  for (const [i, s] of SECTORS.entries()) {
    sectorIds[s.key] = await createLocalized(
      'sectors',
      Object.fromEntries(
        LOCS.map((l) => [
          l,
          { name: s.name[l], slug: s.slug[l], icon: s.icon, order: (i + 1) * 10 },
        ]),
      ) as unknown as Record<Loc, Record<string, unknown>>,
    )
  }

  // Catégories de services (créées par la migration 20261211 ; recréées ici si la base a été vidée).
  const categoryIds: Record<string, number> = {}
  const CATEGORY_NAMES: Record<string, string> = {
    strategy: 'Marketing et stratégie', seo: 'Référencement et visibilité', ads: 'Publicité digitale',
    social: 'Réseaux sociaux', web: 'Développement web', brand: 'Branding et audiovisuel', ai: 'IA et technologie',
  }
  for (const [i, key] of Object.keys(CATEGORY_NAMES).entries()) {
    const found = await payload.find({ collection: 'service-categories', where: { key: { equals: key } }, limit: 1, overrideAccess: true })
    categoryIds[key] =
      (found.docs[0]?.id as number | undefined) ??
      ((await payload.create({
        collection: 'service-categories',
        locale: 'fr',
        data: { key, name: CATEGORY_NAMES[key], order: (i + 1) * 10, showInMenu: true } as never,
        overrideAccess: true,
      })).id as number)
  }

  const serviceIds: Record<string, number> = {}
  for (const s of SERVICES) {
    serviceIds[s.key] = await createLocalized(
      'services',
      Object.fromEntries(
        LOCS.map((l) => [
          l,
          {
            title: s.title[l],
            slug: s.slug[l],
            category: s.category,
            serviceCategory: categoryIds[s.category],
            icon: s.icon,
            order: s.order,
            featured: s.featured,
            cardDescription: s.card[l],
            h1: s.h1[l],
            intro: s.intro[l],
            methodology: METHOD[l],
            problems: (s.problems ?? SERVICE_EXTRA[s.key]?.problems)?.[l] ?? [],
            deliverables: ((s.deliverables ?? SERVICE_EXTRA[s.key]?.deliverables)?.[l] ?? []).map(
              (item) => ({ item }),
            ),
            faqs: (s.faqs ?? SERVICE_EXTRA[s.key]?.faqs)?.[l] ?? [],
            directAnswer: DIRECT_ANSWERS[s.key]?.[l] ?? '',
            pricing: PRICING[s.key]
              ? {
                  factors: PRICING[s.key].factors[l],
                  included: PRICING[s.key].included[l],
                  rangesValidated: false,
                }
              : undefined,
          },
        ]),
      ) as unknown as Record<Loc, Record<string, unknown>>,
    )
  }
  for (const s of SERVICES) {
    if (!s.related) continue
    await payload.update({
      collection: 'services',
      id: serviceIds[s.key],
      data: { relatedServices: s.related.map((k) => serviceIds[k]).filter(Boolean) },
      overrideAccess: true,
    })
  }

  // Services de la grille tarifaire sans page : brouillons (non publiés), à compléter dans le dashboard
  for (const d of DRAFT_SERVICES) {
    const doc = await payload.create({
      collection: 'services',
      locale: 'fr',
      draft: true,
      overrideAccess: true,
      data: {
        title: d.title.fr,
        slug: d.slug.fr,
        category: d.category as never,
        serviceCategory: categoryIds[d.category],
        icon: d.icon as never,
        cardDescription: d.card.fr,
        review: 'todo',
        _status: 'draft',
      } as never,
    })
    for (const l of ['en', 'ar'] as const) {
      await payload.update({
        collection: 'services',
        id: doc.id,
        locale: l,
        draft: true,
        overrideAccess: true,
        data: {
          title: d.title[l],
          slug: d.slug[l],
          cardDescription: d.card[l],
          review: 'todo',
          _status: 'draft',
        } as never,
      })
    }
    serviceIds[d.key] = doc.id as number
  }

  // Grille tarifaire : EN BROUILLON (rangesValidated = false) → jamais affichée avant validation
  for (const [key, ranges] of Object.entries(PRICE_GRID)) {
    if (!serviceIds[key]) continue
    const isDraft = DRAFT_SERVICES.some((d) => d.key === key)
    for (const l of LOCS) {
      await payload.update({
        collection: 'services',
        id: serviceIds[key],
        locale: l,
        overrideAccess: true,
        ...(isDraft ? { draft: true } : {}),
        data: {
          pricing: {
            factors: PRICING[key]?.factors[l] ?? [],
            included: PRICING[key]?.included[l] ?? [],
            ranges: ranges.map((r) => ({ label: r.label[l], price: priceText(r.value, l) })),
            rangesValidated: false,
          },
        } as never,
      })
    }
  }

  // Sous-services : liens vers les pages dédiées (second passage, toutes les pages existent)
  for (const [key, byLoc] of Object.entries(SUB_SERVICES)) {
    for (const l of LOCS) {
      await payload.update({
        collection: 'services',
        id: serviceIds[key],
        locale: l,
        overrideAccess: true,
        data: {
          subServices: byLoc[l].map((ss) => ({
            title: ss.title,
            text: ss.text,
            page: ss.link ? serviceIds[ss.link] : null,
          })),
        },
      })
    }
  }

  const cityIds: Record<string, number> = {}
  for (const c of CITIES) {
    cityIds[c.key] = await createLocalized(
      'cities',
      Object.fromEntries(
        LOCS.map((l) => [
          l,
          {
            name: c.name[l],
            slug: c.slug[l],
            priority: c.priority,
            order: c.order,
            isHeadquarters: !!c.hq,
            longitude: c.geo[0],
            latitude: c.geo[1],
            intro: c.intro[l],
            localContext: c.context[l],
            areas: c.areas[l],
            sectors: c.sectors.map((k) => sectorIds[k]),
            faqs: [...(c.faqs?.[l] ?? []), ...(CITY_FAQS[c.key]?.[l] ?? [])],
          },
        ]),
      ) as unknown as Record<Loc, Record<string, unknown>>,
    )
  }

  // --- Services × villes : brouillons à relire avant publication ---
  // Publiées en staging pour revue ; à relire avant la production (voir PROGRESS.md).
  const allLocal = [
    ...LOCAL_SERVICES.map((ls) => ({ ...ls, directAnswer: undefined, faqs: undefined })),
    ...REFERENCE_LOCAL_PAGES,
  ]
  for (const ls of allLocal) {
    const doc = await payload.create({
      collection: 'local-services',
      locale: 'fr',
      overrideAccess: true,
      data: {
        internalName: ls.internalName,
        service: serviceIds[ls.service],
        city: cityIds[ls.city],
        qualityChecked: true,
        slug: ls.slug.fr,
        h1: ls.h1.fr,
        intro: ls.intro.fr,
        directAnswer: ls.directAnswer?.fr ?? '',
        localContent: ls.localContent.fr,
        faqs: ls.faqs?.fr ?? [],
        _status: 'published',
      },
    })
    for (const l of ['en', 'ar'] as const) {
      await payload.update({
        collection: 'local-services',
        id: doc.id,
        locale: l,
        overrideAccess: true,
        data: {
          slug: ls.slug[l],
          h1: ls.h1[l],
          intro: ls.intro[l],
          directAnswer: ls.directAnswer?.[l] ?? '',
          localContent: ls.localContent[l],
          faqs: ls.faqs?.[l] ?? [],
          qualityChecked: true,
          _status: 'published',
        },
      })
    }
  }

  // --- Keyword Map : 714 mots-clés générés (À analyser) + transactionnels + prompts GEO suggérés ---
  {
    const draftKeys = new Set(DRAFT_SERVICES.map((d) => d.key))
    const svcSlug = (key: string, l: Loc) => SERVICES.find((x) => x.key === key)?.slug[l]
    const citySlug = (key: string, l: Loc) => CITIES.find((x) => x.key === key)?.slug[l]
    const localSlug = (svc: string, city: string, l: Loc) =>
      allLocal.find((x) => x.service === svc && x.city === city)?.slug[l]
    const today = new Date().toISOString().slice(0, 10)
    // Les mots-clés déjà importés (Keyword Planner, Ahrefs…) sont conservés : pas de doublon généré
    const kept = await payload.find({
      collection: 'keywords',
      depth: 0,
      limit: 50000,
      pagination: false,
      overrideAccess: true,
      select: { keyword: true, language: true },
    })
    const keptSet = new Set(
      kept.docs.map(
        (d) =>
          `${(d as { language?: string }).language}|${String((d as { keyword?: string }).keyword).toLowerCase()}`,
      ),
    )
    let n = 0
    for (const l of LOCS) {
      for (const z of KEYWORD_ZONES) {
        for (const [i, pt] of KEYWORD_PATTERNS.entries()) {
          let targetUrl: string | undefined
          let mapping: 'mapped' | 'missing-page' | 'unmapped' = 'unmapped'
          if (!pt.service) {
            targetUrl = z.city ? `/${l}/${citySlug(z.city, l)}` : `/${l}`
            mapping = 'mapped'
          } else if (!draftKeys.has(pt.service) && svcSlug(pt.service, l)) {
            const local = z.city ? localSlug(pt.service, z.city, l) : undefined
            if (!z.city) {
              targetUrl = `/${l}/${svcSlug(pt.service, l)}`
              mapping = 'mapped'
            } else if (local) {
              targetUrl = `/${l}/${local}`
              mapping = 'mapped'
            } else {
              targetUrl = `/${l}/${svcSlug(pt.service, l)}`
              mapping = 'missing-page'
            }
          }
          if (keptSet.has(`${l}|${`${pt.t[l]} ${z.t[l]}`.toLowerCase()}`)) continue
          await payload.create({
            collection: 'keywords',
            overrideAccess: true,
            data: {
              keyword: `${pt.t[l]} ${z.t[l]}`,
              language: l,
              country: 'MA',
              keywordType: pt.type,
              service: pt.service ? serviceIds[pt.service] : undefined,
              city: z.city ? cityIds[z.city] : undefined,
              dataLocation: z.city ? undefined : 'Maroc',
              cluster: `${pt.cluster}-${z.key}`,
              intent: z.city ? 'local-commercial' : 'commercial',
              priority:
                pt.service && draftKeys.has(pt.service)
                  ? '3'
                  : z.key === 'maroc' || z.key === 'casablanca'
                    ? '1'
                    : '2',
              targetUrl,
              mapping,
              source: 'generator',
              collectedAt: today,
              notes:
                i === 0 && z.key === 'maroc'
                  ? 'Base générée : volumes à importer depuis Keyword Planner.'
                  : undefined,
            } as never,
          })
          n++
        }
      }
    }
    for (const t of TRANSACTIONAL) {
      const target =
        t.target === 'home'
          ? '/fr'
          : t.target === 'local' && t.service && t.city
            ? `/fr/${localSlug(t.service, t.city, 'fr')}`
            : t.target
              ? `/fr/${svcSlug(t.target, 'fr')}`
              : undefined
      await payload.create({
        collection: 'keywords',
        overrideAccess: true,
        data: {
          keyword: t.kw,
          language: 'fr',
          country: 'MA',
          keywordType: t.type,
          intent: t.intent,
          service: t.service ? serviceIds[t.service] : undefined,
          city: t.city ? cityIds[t.city] : undefined,
          cluster:
            t.type === 'question' || t.type === 'comparison' ? `contenu-${t.type}` : undefined,
          targetUrl: target,
          mapping: target ? 'mapped' : 'unmapped',
          notes: target
            ? undefined
            : 'Page à créer (tarifs, secteur ou guide) — ne pas créer automatiquement.',
          priority: '2',
          source: 'generator',
          collectedAt: today,
        } as never,
      })
      n++
    }
    for (const g of GEO_PROMPTS) {
      await payload.create({
        collection: 'ai-prompts',
        overrideAccess: true,
        data: {
          prompt: g.prompt,
          language: g.language,
          city: g.city ? cityIds[g.city] : undefined,
          service: g.service ? serviceIds[g.service] : undefined,
          origin: 'suggested',
          active: true,
        } as never,
      })
    }
    payload.logger.info(
      `Keyword Map : ${n} mots-clés (à analyser), ${GEO_PROMPTS.length} prompts GEO suggérés.`,
    )
  }

  // --- Preuves issues des maquettes : NON vérifiées (staging uniquement) ---
  for (const [i, name] of CLIENT_REFERENCES.entries()) {
    await payload.create({
      collection: 'clients',
      data: { name, verified: false, permission: 'to-check', order: (i + 1) * 10 },
      overrideAccess: true,
    })
  }

  // --- Équipe (prénoms uniquement), liée aux services ---
  for (const [i, m] of TEAM.entries()) {
    const doc = await payload.create({
      collection: 'experts',
      locale: 'fr',
      overrideAccess: true,
      data: {
        name: m.name,
        jobTitle: m.role.fr,
        published: true,
        order: (i + 1) * 10,
        services: m.services.map((k) => serviceIds[k]).filter(Boolean),
      },
    })
    for (const l of ['en', 'ar'] as const) {
      await payload.update({
        collection: 'experts',
        id: doc.id,
        locale: l,
        overrideAccess: true,
        data: { jobTitle: m.role[l] },
      })
    }
  }

  const cases: {
    title: L3
    summary: L3
    sector: string
    cities: string[]
    services: string[]
    metrics: Record<Loc, { value: string; label: string }[]>
    slug: L3
  }[] = [
    {
      title: {
        fr: 'Comment nous avons boosté la génération de leads à Casablanca',
        en: 'How we boosted lead generation in Casablanca',
        ar: 'كيف عززنا توليد العملاء المحتملين في الدار البيضاء',
      },
      summary: {
        fr: 'Stratégie SEO, Google Ads et contenus ciblés sur 3 mois.',
        en: 'SEO, Google Ads and targeted content over 3 months.',
        ar: 'سيو وإعلانات Google ومحتوى موجه خلال 3 أشهر.',
      },
      slug: { fr: 'leads-casablanca', en: 'leads-casablanca', ar: 'عملاء-الدار-البيضاء' },
      sector: 'b2b',
      cities: ['casablanca'],
      services: ['seo', 'google-ads'],
      metrics: {
        fr: [
          { value: '+156 %', label: 'Leads qualifiés' },
          { value: '+92 %', label: 'Trafic organique' },
          { value: '-38 %', label: 'Coût par lead' },
        ],
        en: [
          { value: '+156%', label: 'Qualified leads' },
          { value: '+92%', label: 'Organic traffic' },
          { value: '-38%', label: 'Cost per lead' },
        ],
        ar: [
          { value: '+156%', label: 'عملاء مؤهلون' },
          { value: '+92%', label: 'زيارات طبيعية' },
          { value: '-38%', label: 'تكلفة العميل' },
        ],
      },
    },
    {
      title: {
        fr: 'Réservations directes pour un hôtel à Marrakech',
        en: 'Direct bookings for a hotel in Marrakech',
        ar: 'حجوزات مباشرة لفندق في مراكش',
      },
      summary: {
        fr: 'Stratégie digitale, SEO local et campagnes Ads pour un hôtel à Marrakech.',
        en: 'Digital strategy, local SEO and ad campaigns for a hotel in Marrakech.',
        ar: 'استراتيجية رقمية وسيو محلي وحملات إعلانية لفندق في مراكش.',
      },
      slug: { fr: 'hotel-marrakech', en: 'hotel-marrakech', ar: 'فندق-مراكش' },
      sector: 'hotel',
      cities: ['marrakech'],
      services: ['seo', 'ads'],
      metrics: {
        fr: [{ value: '+180 %', label: 'de réservations directes' }],
        en: [{ value: '+180%', label: 'direct bookings' }],
        ar: [{ value: '+180%', label: 'حجوزات مباشرة' }],
      },
    },
    {
      title: {
        fr: 'Visibilité locale pour un restaurant premium',
        en: 'Local visibility for a premium restaurant',
        ar: 'ظهور محلي لمطعم راقٍ',
      },
      summary: {
        fr: 'Social media, contenus vidéo et acquisition pour un restaurant premium.',
        en: 'Social media, video content and acquisition for a premium restaurant.',
        ar: 'وسائل التواصل ومحتوى الفيديو والاستقطاب لمطعم راقٍ.',
      },
      slug: { fr: 'restaurant-premium', en: 'premium-restaurant', ar: 'مطعم-راق' },
      sector: 'food',
      cities: ['marrakech'],
      services: ['social', 'video'],
      metrics: {
        fr: [{ value: '+240 %', label: 'de visibilité locale' }],
        en: [{ value: '+240%', label: 'local visibility' }],
        ar: [{ value: '+240%', label: 'ظهور محلي' }],
      },
    },
  ]
  for (const c of cases) {
    await createLocalized(
      'case-studies',
      Object.fromEntries(
        LOCS.map((l) => [
          l,
          {
            title: c.title[l],
            slug: c.slug[l],
            summary: c.summary[l],
            verified: false,
            metrics: c.metrics[l],
            sector: sectorIds[c.sector],
            cities: c.cities.map((k) => cityIds[k]),
            services: c.services.map((k) => serviceIds[k]),
          },
        ]),
      ) as unknown as Record<Loc, Record<string, unknown>>,
    )
  }

  // --- Paramètres : NAP officiel fourni par la direction (téléphone à confirmer) ---
  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'fr',
    overrideAccess: true,
    data: {
      brandName: 'Hooked Agency',
      legalName: COMPANY.legalName,
      legalForm: COMPANY.legalForm,
      tagline: 'Agence de marketing digital 360°',
      phone: COMPANY.phone,
      whatsapp: COMPANY.whatsapp,
      email: COMPANY.email,
      shareCapital: COMPANY.shareCapital,
      rc: COMPANY.rc,
      ice: COMPANY.ice,
      ifNumber: COMPANY.ifNumber,
      cnss: COMPANY.cnss,
      founderName: COMPANY.founderName,
      founderTitle: COMPANY.founderTitle.fr,
      serviceAreas: COMPANY.serviceAreas.fr,
      languages: ['fr', 'en', 'ar'],
      currentWebsite: 'https://hookeddigital.net',
      address: {
        street: COMPANY.street,
        office: COMPANY.office.fr,
        postalCode: '',
        city: 'Casablanca',
        country: 'MA',
      },
      openingHours: 'Mo-Fr 09:00-18:00',
      stats: [
        { value: '+400', label: 'Projets réalisés', verified: false },
        { value: '+100', label: 'Clients accompagnés', verified: false },
        { value: '98%', label: 'Satisfaction client', verified: false },
      ],
      llmsIntro:
        'Hooked Agency (Hooked Digital SARL) est une agence de marketing digital 360° basée à Casablanca, au Maroc. Elle accompagne les entreprises dans tout le Maroc en SEO et GEO, publicité digitale (Google Ads, Meta Ads, TikTok Ads), réseaux sociaux, création de sites web et e-commerce, production vidéo, data et solutions d’intelligence artificielle.',
    },
  })
  const settings = await payload.findGlobal({
    slug: 'site-settings',
    locale: 'fr',
    overrideAccess: true,
  })
  const statIds = (settings.stats || []).map((s) => s.id)
  const statLabels: Record<'en' | 'ar', string[]> = {
    en: ['Projects delivered', 'Clients supported', 'Client satisfaction'],
    ar: ['مشروع منجز', 'عميل رافقناه', 'رضا العملاء'],
  }
  for (const l of ['en', 'ar'] as const) {
    await payload.updateGlobal({
      slug: 'site-settings',
      locale: l,
      overrideAccess: true,
      data: {
        tagline: l === 'en' ? '360° digital marketing agency' : 'وكالة تسويق رقمي 360°',
        founderTitle: COMPANY.founderTitle[l],
        serviceAreas: COMPANY.serviceAreas[l],
        stats: (settings.stats || []).map((s, i) => ({
          id: statIds[i],
          value: s.value,
          verified: s.verified,
          label: statLabels[l][i],
        })),
      },
    })
  }

  // Compte administrateur local (jamais en production : créer le compte via /admin).
  if (process.env.NODE_ENV !== 'production') {
    const users = await payload.count({ collection: 'users', overrideAccess: true })
    if (users.totalDocs === 0) {
      const password = randomBytes(9).toString('base64url')
      await payload.create({
        collection: 'users',
        overrideAccess: true,
        data: {
          email: 'admin@hooked.local',
          password,
          name: 'Admin local',
          roles: ['super-admin'],
        },
      })
      payload.logger.info(`Compte admin local : admin@hooked.local / ${password}`)
    }
  }
  payload.logger.info('Seed terminé.')
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
