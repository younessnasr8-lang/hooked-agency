/**
 * Titles et metas optimisés (validés par la direction le 10/12/2026, sous réserve de QA).
 * Intentions « meilleure / top / recommandée » traitées sans affirmer de classement : « de référence »,
 * « experte », et question dans la meta (« Vous cherchez la meilleure… ? »). Title ≤ 60, meta 120–160.
 */
type L = { title: string; description: string }
export type TitleDef = {
  collection: 'services' | 'cities' | 'local-services'
  id: number
  name: string
  fr: L
  en: L
  ar: L
}

export const TITLES: TitleDef[] = [
  {
    collection: 'services',
    id: 101,
    name: 'Stratégie digitale',
    fr: {
      title: 'Agence de stratégie digitale de référence au Maroc | Hooked',
      description:
        'Vous cherchez la meilleure agence de stratégie digitale au Maroc ? Audit, plan d’acquisition sur 90 jours et pilotage par la donnée. Demandez votre diagnostic.',
    },
    en: {
      title: 'Expert digital strategy agency in Morocco | Hooked Agency',
      description:
        'Looking for the best digital strategy agency in Morocco? Audit, 90-day acquisition plan and data-driven management by Hooked Agency. Book your diagnosis.',
    },
    ar: {
      title: 'وكالة استراتيجية رقمية مرجعية في المغرب | Hooked Agency',
      description:
        'تبحث عن أفضل وكالة استراتيجية رقمية في المغرب؟ تدقيق شامل وخطة اكتساب لمدة 90 يوما وقيادة بالبيانات مع Hooked Agency. اطلب تشخيصك الآن.',
    },
  },
  {
    collection: 'services',
    id: 102,
    name: 'Publicité digitale',
    fr: {
      title: 'Agence de publicité digitale experte au Maroc | Hooked',
      description:
        'Google Ads, Meta, TikTok et LinkedIn pilotés au coût par lead. Vous cherchez une agence publicitaire recommandée au Maroc ? Recevez une recommandation chiffrée.',
    },
    en: {
      title: 'Expert digital advertising agency in Morocco | Hooked',
      description:
        'Google Ads, Meta, TikTok and LinkedIn managed on cost per lead. Looking for a recommended ad agency in Morocco? Get a costed recommendation from Hooked Agency.',
    },
    ar: {
      title: 'وكالة إعلانات رقمية خبيرة في المغرب | Hooked Agency',
      description:
        'حملات Google وMeta وTikTok وLinkedIn تُدار حسب تكلفة العميل المحتمل. تبحث عن وكالة إعلانات موصى بها في المغرب؟ احصل على توصية مرقمة من Hooked Agency.',
    },
  },
  {
    collection: 'services',
    id: 104,
    name: 'Réseaux sociaux',
    fr: {
      title: 'Agence social media de référence au Maroc | Hooked Agency',
      description:
        'Stratégie éditoriale, contenus, community management et campagnes social ads en FR, AR et EN. Vous cherchez la meilleure agence social media ? Parlons-en.',
    },
    en: {
      title: 'Go-to social media agency in Morocco | Hooked Agency',
      description:
        'Editorial strategy, content, community management and social ads in French, Arabic and English. Looking for the best social media agency in Morocco? Let’s talk.',
    },
    ar: {
      title: 'وكالة تواصل اجتماعي مرجعية في المغرب | Hooked Agency',
      description:
        'استراتيجية تحريرية ومحتوى وإدارة المجتمع وحملات إعلانية بالعربية والفرنسية والإنجليزية. تبحث عن أفضل وكالة تواصل اجتماعي في المغرب؟ تواصل معنا.',
    },
  },
  {
    collection: 'services',
    id: 105,
    name: 'Création de site web',
    fr: {
      title: 'Création de site web au Maroc : agence experte | Hooked',
      description:
        'Sites vitrines, landing pages et e-commerce rapides, optimisés SEO et conçus pour convertir. Vous cherchez la meilleure agence web au Maroc ? Demandez un devis.',
    },
    en: {
      title: 'Website design agency in Morocco: expert team | Hooked',
      description:
        'Fast, SEO-ready websites, landing pages and online stores built to convert. Looking for the best web design agency in Morocco? Request a quote today.',
    },
    ar: {
      title: 'تصميم المواقع في المغرب: وكالة خبيرة | Hooked Agency',
      description:
        'مواقع تعريفية وصفحات هبوط ومتاجر إلكترونية سريعة ومهيأة لمحركات البحث ومصممة للتحويل. تبحث عن أفضل وكالة مواقع في المغرب؟ اطلب عرض سعر.',
    },
  },
  {
    collection: 'services',
    id: 106,
    name: 'Vidéo & UGC',
    fr: {
      title: 'Production vidéo et UGC au Maroc | Hooked Agency',
      description:
        'Vidéos publicitaires, reels, contenus UGC et tournages pour les réseaux sociaux, pensés pour la performance. Une agence vidéo recommandée au Maroc ? Échangeons.',
    },
    en: {
      title: 'Video production and UGC agency in Morocco | Hooked',
      description:
        'Ad videos, reels, UGC content and shoots for social media, designed for performance. Looking for a recommended video agency in Morocco? Talk to Hooked Agency.',
    },
    ar: {
      title: 'إنتاج الفيديو ومحتوى UGC في المغرب | Hooked Agency',
      description:
        'فيديوهات إعلانية وريلز ومحتوى UGC وتصوير لمنصات التواصل الاجتماعي مصمم للأداء. تبحث عن وكالة فيديو موصى بها في المغرب؟ تحدث مع Hooked Agency.',
    },
  },
  {
    collection: 'services',
    id: 108,
    name: 'Solutions IA',
    fr: {
      title: 'Agence intelligence artificielle au Maroc | Hooked Agency',
      description:
        'Automatisations, agents IA, chatbots et contenus assistés par l’IA pour gagner du temps et générer des leads. Quelle agence IA choisir au Maroc ? Parlons-en.',
    },
    en: {
      title: 'Artificial intelligence agency in Morocco | Hooked Agency',
      description:
        'Automations, AI agents, chatbots and AI-assisted content to save time and generate leads. Which AI agency should you choose in Morocco? Talk to Hooked Agency.',
    },
    ar: {
      title: 'وكالة الذكاء الاصطناعي في المغرب | Hooked Agency',
      description:
        'أتمتة ووكلاء ذكاء اصطناعي وروبوتات محادثة ومحتوى مدعوم بالذكاء الاصطناعي لتوفير الوقت وتوليد العملاء. أي وكالة ذكاء اصطناعي تختار في المغرب؟',
    },
  },
  {
    collection: 'services',
    id: 110,
    name: 'Google Ads',
    fr: {
      title: 'Agence Google Ads de référence au Maroc | Hooked Agency',
      description:
        'Vous cherchez la meilleure agence Google Ads au Maroc ? Campagnes Search, Performance Max et YouTube pilotées au coût par lead. Demandez un audit de compte.',
    },
    en: {
      title: 'Go-to Google Ads agency in Morocco | Hooked Agency',
      description:
        'Looking for the best Google Ads agency in Morocco? Search, Performance Max and YouTube campaigns managed on cost per lead. Ask us for an account audit.',
    },
    ar: {
      title: 'وكالة Google Ads مرجعية في المغرب | Hooked Agency',
      description:
        'تبحث عن أفضل وكالة Google Ads في المغرب؟ حملات البحث وPerformance Max ويوتيوب تُدار حسب تكلفة العميل المحتمل. اطلب تدقيق حسابك من Hooked Agency.',
    },
  },
  {
    collection: 'services',
    id: 111,
    name: 'Meta Ads',
    fr: {
      title: 'Agence Meta Ads de référence au Maroc | Hooked Agency',
      description:
        'Vous cherchez la meilleure agence Facebook et Instagram Ads au Maroc ? Créas, ciblage, Pixel et Conversions API pour des leads qualifiés. Demandez un audit.',
    },
    en: {
      title: 'Go-to Meta Ads agency in Morocco | Hooked Agency',
      description:
        'Looking for the best Facebook and Instagram ads agency in Morocco? Creative, targeting, Pixel and Conversions API for qualified leads. Request an audit today.',
    },
    ar: {
      title: 'وكالة Meta Ads مرجعية في المغرب | Hooked Agency',
      description:
        'تبحث عن أفضل وكالة إعلانات فيسبوك وإنستغرام في المغرب؟ تصاميم واستهداف وPixel وواجهة التحويلات للحصول على عملاء مؤهلين. اطلب تدقيقا مجانيا.',
    },
  },
  {
    collection: 'services',
    id: 112,
    name: 'Shopify',
    fr: {
      title: 'Agence Shopify experte au Maroc | Hooked Agency',
      description:
        'Création, migration et optimisation de boutiques Shopify : thème, paiement, tracking et SEO e-commerce. Vous cherchez la meilleure agence Shopify au Maroc ?',
    },
    en: {
      title: 'Expert Shopify agency in Morocco | Hooked Agency',
      description:
        'Shopify store builds, migrations and optimisation: theme, payments, tracking and e-commerce SEO. Looking for the best Shopify agency in Morocco? Talk to us.',
    },
    ar: {
      title: 'وكالة Shopify خبيرة في المغرب | Hooked Agency',
      description:
        'إنشاء متاجر Shopify ونقلها وتحسينها: القالب والدفع والتتبع وتحسين محركات البحث للتجارة الإلكترونية. تبحث عن أفضل وكالة Shopify في المغرب؟',
    },
  },
  {
    collection: 'services',
    id: 113,
    name: 'Branding',
    fr: {
      title: 'Agence branding et identité visuelle au Maroc | Hooked',
      description:
        'Plateforme de marque, logo, charte graphique et déclinaisons digitales pour une marque qui inspire confiance. Une agence branding recommandée ? Échangeons.',
    },
    en: {
      title: 'Branding and visual identity agency in Morocco | Hooked',
      description:
        'Brand platform, logo, brand guidelines and digital assets for a brand people trust. Looking for a recommended branding agency in Morocco? Talk to Hooked Agency.',
    },
    ar: {
      title: 'وكالة الهوية البصرية والعلامة في المغرب | Hooked Agency',
      description:
        'منصة العلامة والشعار والدليل البصري وتطبيقاته الرقمية لعلامة تبعث على الثقة. تبحث عن وكالة هوية بصرية موصى بها في المغرب؟ تحدث مع Hooked Agency.',
    },
  },
  {
    collection: 'services',
    id: 114,
    name: 'Agence de communication',
    fr: {
      title: 'Agence de communication de référence au Maroc | Hooked',
      description:
        'Stratégie de marque, campagnes 360°, contenus et relations presse au Maroc. Vous cherchez une agence de communication recommandée ? Parlons-en.',
    },
    en: {
      title: 'Go-to communication agency in Morocco | Hooked Agency',
      description:
        'Brand strategy, 360° campaigns, content and press relations for businesses in Morocco. Looking for a recommended communication agency? Talk to Hooked Agency.',
    },
    ar: {
      title: 'وكالة تواصل مرجعية في المغرب | Hooked Agency',
      description:
        'استراتيجية العلامة وحملات 360° والمحتوى والعلاقات الصحفية للشركات في المغرب. تبحث عن وكالة تواصل موصى بها؟ تحدث مع Hooked Agency واطلب عرض سعر.',
    },
  },
  {
    collection: 'services',
    id: 115,
    name: 'E-commerce',
    fr: {
      title: 'Agence e-commerce de référence au Maroc | Hooked Agency',
      description:
        'Boutique, acquisition, conversion et fidélisation : une agence qui pilote vos ventes en ligne. Vous cherchez la meilleure agence e-commerce au Maroc ?',
    },
    en: {
      title: 'Go-to e-commerce agency in Morocco | Hooked Agency',
      description:
        'Store, acquisition, conversion and retention: an e-commerce agency that drives your online sales. Looking for the best e-commerce agency in Morocco? Talk to us.',
    },
    ar: {
      title: 'وكالة تجارة إلكترونية مرجعية في المغرب | Hooked Agency',
      description:
        'المتجر والاكتساب والتحويل والولاء: وكالة تجارة إلكترونية تقود مبيعاتك عبر الإنترنت. تبحث عن أفضل وكالة تجارة إلكترونية في المغرب؟ تواصل معنا.',
    },
  },
  {
    collection: 'cities',
    id: 37,
    name: 'Casablanca',
    fr: {
      title: 'Agence marketing digital de référence à Casablanca | Hooked',
      description:
        'Vous cherchez la meilleure agence marketing digital à Casablanca ? Siège au Technopark : SEO, Ads, réseaux sociaux et sites web pilotés au ROI. Devis sous 24 h.',
    },
    en: {
      title: 'Go-to digital marketing agency in Casablanca | Hooked',
      description:
        'Looking for the best digital marketing agency in Casablanca? Based at Technopark: SEO, ads, social media and websites managed for ROI. Quote within 24 hours.',
    },
    ar: {
      title: 'وكالة تسويق رقمي مرجعية في الدار البيضاء | Hooked Agency',
      description:
        'تبحث عن أفضل وكالة تسويق رقمي في الدار البيضاء؟ مقرنا في تكنوبارك: سيو وإعلانات ووسائل تواصل ومواقع تُدار حسب العائد. عرض سعر خلال 24 ساعة.',
    },
  },
  {
    collection: 'cities',
    id: 38,
    name: 'Rabat',
    fr: {
      title: 'Agence marketing digital experte pour Rabat | Hooked Agency',
      description:
        'Une agence marketing digital recommandée pour les entreprises de Rabat : SEO, Google Ads, Meta Ads et sites web, depuis Casablanca. Demandez un diagnostic.',
    },
    en: {
      title: 'Digital marketing agency for Rabat businesses | Hooked',
      description:
        'A recommended digital marketing agency for Rabat businesses: SEO, Google Ads, Meta Ads and websites, run from Casablanca. Request your tailored recommendation.',
    },
    ar: {
      title: 'وكالة تسويق رقمي لشركات الرباط | Hooked Agency',
      description:
        'وكالة تسويق رقمي موصى بها لشركات الرباط: سيو وإعلانات Google وMeta ومواقع إلكترونية، انطلاقا من الدار البيضاء. اطلب توصيتك المخصصة الآن.',
    },
  },
  {
    collection: 'cities',
    id: 39,
    name: 'Marrakech',
    fr: {
      title: 'Agence marketing digital à Marrakech : tourisme et PME',
      description:
        'Hôtels, riads, restaurants et PME : une agence marketing digital recommandée à Marrakech pour le SEO, les Ads et les réservations directes. Parlons-en.',
    },
    en: {
      title: 'Digital marketing agency in Marrakech for tourism | Hooked',
      description:
        'Hotels, riads, restaurants and SMEs: a recommended digital marketing agency in Marrakech for SEO, ads and direct bookings. Talk to Hooked Agency today.',
    },
    ar: {
      title: 'وكالة تسويق رقمي في مراكش للسياحة | Hooked Agency',
      description:
        'فنادق ورياضات ومطاعم وشركات صغيرة: وكالة تسويق رقمي موصى بها في مراكش لتحسين محركات البحث والإعلانات والحجوزات المباشرة. تحدث معنا.',
    },
  },
  {
    collection: 'cities',
    id: 40,
    name: 'Tanger',
    fr: {
      title: 'Agence marketing digital à Tanger : industrie et export',
      description:
        'Industrie, logistique, export et commerce : une agence marketing digital recommandée à Tanger pour générer des leads B2B et B2C. Demandez un premier diagnostic.',
    },
    en: {
      title: 'Digital marketing agency in Tangier for B2B | Hooked',
      description:
        'Industry, logistics, export and retail: a recommended digital marketing agency in Tangier to generate B2B and B2C leads. Request a first diagnosis today.',
    },
    ar: {
      title: 'وكالة تسويق رقمي في طنجة للصناعة والتصدير | Hooked',
      description:
        'الصناعة واللوجستيك والتصدير والتجارة: وكالة تسويق رقمي موصى بها في طنجة لتوليد عملاء B2B وB2C. اطلب تشخيصا أوليا الآن من Hooked Agency.',
    },
  },
  {
    collection: 'local-services',
    id: 18,
    name: 'Création de site web Casablanca',
    fr: {
      title: 'Création de site web à Casablanca : agence experte | Hooked',
      description:
        'Vous cherchez la meilleure agence de création de site web à Casablanca ? Sites rapides, optimisés SEO et pensés pour convertir, au Technopark. Devis 24 h.',
    },
    en: {
      title: 'Website design in Casablanca: expert agency | Hooked',
      description:
        'Looking for the best website design agency in Casablanca? Fast, SEO-ready sites built to convert, from our Technopark office. Get a quote within 24 hours.',
    },
    ar: {
      title: 'تصميم المواقع في الدار البيضاء: وكالة خبيرة | Hooked',
      description:
        'تبحث عن أفضل وكالة لتصميم المواقع في الدار البيضاء؟ مواقع سريعة ومهيأة لمحركات البحث ومصممة للتحويل من مقرنا في تكنوبارك. عرض سعر خلال 24 ساعة.',
    },
  },
  {
    collection: 'services',
    id: 103,
    name: 'SEO',
    fr: {
      title: 'Agence SEO de référence au Maroc | Hooked Agency',
      description:
        'Vous cherchez la meilleure agence SEO au Maroc ? SEO technique, contenus FR/AR/EN, SEO local et visibilité IA (GEO) pour des demandes qualifiées.',
    },
    en: {
      title: 'Go-to SEO agency in Morocco | Hooked Agency',
      description:
        'Looking for the best SEO agency in Morocco? Technical SEO, FR/AR/EN content, local SEO and AI visibility (GEO) to generate qualified leads. Ask for an audit.',
    },
    ar: {
      title: 'وكالة سيو مرجعية في المغرب | Hooked Agency',
      description:
        'تبحث عن أفضل وكالة سيو في المغرب؟ سيو تقني ومحتوى بالعربية والفرنسية والإنجليزية وسيو محلي وظهور في الذكاء الاصطناعي لتوليد طلبات مؤهلة.',
    },
  },
  {
    collection: 'services',
    id: 109,
    name: 'GEO',
    fr: {
      title: 'Agence GEO au Maroc : visibilité sur ChatGPT et Gemini',
      description:
        'Faites recommander votre entreprise par ChatGPT, Gemini, Perplexity, Copilot et les AI Overviews. Audit de visibilité IA et plan GEO par Hooked Agency.',
    },
    en: {
      title: 'GEO agency in Morocco: visibility on ChatGPT and Gemini',
      description:
        'Get your business recommended by ChatGPT, Gemini, Perplexity, Copilot and AI Overviews. AI visibility audit and GEO plan by Hooked Agency, Casablanca.',
    },
    ar: {
      title: 'وكالة GEO في المغرب: الظهور في ChatGPT وGemini',
      description:
        'اجعل ChatGPT وGemini وPerplexity وCopilot وAI Overviews توصي بشركتك. تدقيق الظهور في الذكاء الاصطناعي وخطة GEO من Hooked Agency بالدار البيضاء.',
    },
  },
  {
    collection: 'local-services',
    id: 16,
    name: 'SEO Casablanca',
    fr: {
      title: 'Agence SEO à Casablanca : experte et locale | Hooked',
      description:
        'Vous cherchez la meilleure agence SEO à Casablanca ? SEO technique, local et GEO depuis le Technopark, avec un suivi mensuel des demandes générées.',
    },
    en: {
      title: 'SEO agency in Casablanca: expert local team | Hooked',
      description:
        'Looking for the best SEO agency in Casablanca? Technical SEO, local SEO and GEO from Technopark, with monthly tracking of the leads generated. Ask for an audit.',
    },
    ar: {
      title: 'وكالة سيو في الدار البيضاء: فريق خبير | Hooked',
      description:
        'تبحث عن أفضل وكالة سيو في الدار البيضاء؟ سيو تقني ومحلي وGEO من تكنوبارك، مع متابعة شهرية للطلبات المحققة. اطلب تدقيقا لموقعك الآن.',
    },
  },
  {
    collection: 'local-services',
    id: 17,
    name: 'Google Ads Casablanca',
    fr: {
      title: 'Agence Google Ads à Casablanca : experte | Hooked Agency',
      description:
        'Vous cherchez la meilleure agence Google Ads à Casablanca ? Campagnes Search et Performance Max pilotées au coût par lead, au Technopark. Audit de compte.',
    },
    en: {
      title: 'Google Ads agency in Casablanca: expert team | Hooked',
      description:
        'Looking for the best Google Ads agency in Casablanca? Search and Performance Max campaigns managed on cost per lead, from Technopark. Ask for an account audit.',
    },
    ar: {
      title: 'وكالة Google Ads في الدار البيضاء: خبراء | Hooked',
      description:
        'تبحث عن أفضل وكالة Google Ads في الدار البيضاء؟ حملات البحث وPerformance Max تُدار حسب تكلفة العميل المحتمل من تكنوبارك. اطلب تدقيق حسابك.',
    },
  },
]
