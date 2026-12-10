/**
 * Contenus des pages de référence (master prompt §20). Premières versions à relire par Hooked.
 * Aucun résultat chiffré, aucune référence client, aucun tarif : uniquement l’offre et le contexte.
 */
type Loc = 'fr' | 'en' | 'ar'
type L3 = Record<Loc, string>
type Sub = { title: string; text: string; link?: string }
type QA = { question: string; answer: string }

/** Bloc 05 — réponses directes (qui, quoi, où, pour qui, quelle valeur). */
export const DIRECT_ANSWERS: Record<string, L3> = {
  seo: {
    fr: 'Hooked Agency est une agence SEO basée à Casablanca qui accompagne les entreprises de tout le Maroc. Nous améliorons leur visibilité sur Google, Google Maps et dans les réponses des moteurs IA (ChatGPT, Gemini, Perplexity) grâce à l’audit, au SEO technique, au référencement local, au contenu et au netlinking, avec un suivi mensuel des positions et des demandes générées.',
    en: 'Hooked Agency is an SEO agency based in Casablanca serving businesses across Morocco. We improve their visibility on Google, Google Maps and in AI answer engines (ChatGPT, Gemini, Perplexity) through audits, technical SEO, local SEO, content and link building, with monthly tracking of rankings and enquiries.',
    ar: 'Hooked Agency وكالة سيو مقرها الدار البيضاء ترافق الشركات في جميع أنحاء المغرب. نحسّن ظهورها على Google وخرائط Google وفي إجابات محركات الذكاء الاصطناعي (ChatGPT وGemini وPerplexity) عبر التشخيص والسيو التقني والسيو المحلي والمحتوى وبناء الروابط، مع متابعة شهرية للمراتب والطلبات.',
  },
  geo: {
    fr: 'Hooked Agency aide les entreprises marocaines à être comprises, citées et recommandées par les moteurs de réponse IA : ChatGPT, Gemini, Perplexity, Copilot et Google AI Overviews. Le GEO combine cohérence de l’entité, contenus factuels, données structurées et mentions externes, et complète le SEO plutôt que de le remplacer.',
    en: 'Hooked Agency helps Moroccan businesses get understood, cited and recommended by AI answer engines: ChatGPT, Gemini, Perplexity, Copilot and Google AI Overviews. GEO combines entity consistency, factual content, structured data and external mentions, and complements SEO rather than replacing it.',
    ar: 'تساعد Hooked Agency الشركات المغربية على أن تُفهم وتُذكر ويُوصى بها في محركات الإجابة بالذكاء الاصطناعي: ChatGPT وGemini وPerplexity وCopilot وملخصات Google. يجمع GEO بين اتساق الهوية والمحتوى الواقعي والبيانات المنظمة والإشارات الخارجية، وهو مكمل للسيو لا بديل عنه.',
  },
  'google-ads': {
    fr: 'Hooked Agency gère des campagnes Google Ads (Search, Performance Max, YouTube) pour des entreprises au Maroc, depuis Casablanca. Nous structurons les campagnes par intention de recherche, suivons les conversions jusqu’au lead qualifié et optimisons chaque semaine le coût par contact.',
    en: 'Hooked Agency runs Google Ads campaigns (Search, Performance Max, YouTube) for businesses in Morocco from Casablanca. We structure campaigns by search intent, track conversions through to qualified leads and optimise cost per contact every week.',
    ar: 'تدير Hooked Agency حملات Google Ads (البحث وPerformance Max ويوتيوب) لشركات في المغرب انطلاقاً من الدار البيضاء. ننظم الحملات حسب نية البحث، ونتتبع التحويلات حتى العميل المؤهل، ونحسن تكلفة الاتصال كل أسبوع.',
  },
  web: {
    fr: 'Hooked Agency conçoit des sites vitrines, des sites e-commerce et des landing pages pour les entreprises au Maroc. Nos sites sont rapides, administrables, optimisés pour Google et pensés pour générer des demandes : formulaires, WhatsApp et suivi des conversions inclus.',
    en: 'Hooked Agency designs showcase websites, e-commerce sites and landing pages for businesses in Morocco. Our sites are fast, editable, optimised for Google and built to generate enquiries, with forms, WhatsApp and conversion tracking included.',
    ar: 'تصمم Hooked Agency مواقع تعريفية ومتاجر إلكترونية وصفحات هبوط للشركات في المغرب. مواقعنا سريعة وقابلة للإدارة ومحسنة لـ Google ومصممة لجلب الطلبات، مع النماذج وواتساب وتتبع التحويلات.',
  },
  ecommerce: {
    fr: 'Hooked Agency accompagne les marques et commerçants marocains dans la création et la croissance de leur boutique en ligne : Shopify ou WooCommerce, paiement à la livraison, logistique, SEO e-commerce, publicité Meta et Google, et optimisation du taux de conversion.',
    en: 'Hooked Agency helps Moroccan brands and retailers build and grow their online stores: Shopify or WooCommerce, cash on delivery, logistics, e-commerce SEO, Meta and Google ads, and conversion rate optimisation.',
    ar: 'ترافق Hooked Agency العلامات والتجار المغاربة في إنشاء متاجرهم الإلكترونية وتنميتها: شوبيفاي أو WooCommerce، الدفع عند الاستلام، اللوجستيك، سيو التجارة الإلكترونية، إعلانات Meta وGoogle وتحسين معدل التحويل.',
  },
  ai: {
    fr: 'Hooked Agency conçoit des solutions d’intelligence artificielle pour les entreprises au Maroc : chatbots WhatsApp et site web, agents IA connectés au CRM, qualification automatique des leads et automatisation des tâches marketing. Chaque solution est validée avec vos équipes et garde un humain dans la boucle.',
    en: 'Hooked Agency builds artificial intelligence solutions for businesses in Morocco: WhatsApp and website chatbots, AI agents connected to your CRM, automatic lead qualification and marketing task automation. Every solution is approved with your team and keeps a human in the loop.',
    ar: 'تصمم Hooked Agency حلول ذكاء اصطناعي للشركات في المغرب: روبوتات محادثة على واتساب والموقع، ووكلاء ذكاء اصطناعي مرتبطون بنظام CRM، وتأهيل تلقائي للعملاء، وأتمتة المهام التسويقية. يُصادق على كل حل مع فرقك ويبقى الإنسان حاضراً في القرار.',
  },
  communication: {
    fr: 'Hooked Agency est une agence de communication basée à Casablanca : stratégie de marque, campagnes 360°, relations presse, contenus et supports imprimés, coordonnés avec le marketing digital pour les entreprises de tout le Maroc.',
    en: 'Hooked Agency is a communication agency based in Casablanca: brand strategy, 360° campaigns, press relations, content and print, coordinated with digital marketing for businesses across Morocco.',
    ar: 'Hooked Agency وكالة تواصل مقرها الدار البيضاء: استراتيجية العلامة وحملات 360° والعلاقات الإعلامية والمحتوى والمطبوعات، بتنسيق مع التسويق الرقمي لفائدة الشركات في جميع أنحاء المغرب.',
  },
}

/** Bloc 07 — sous-services (link = clé du service dédié, affiché seulement s’il est publié). */
export const SUB_SERVICES: Record<string, Record<Loc, Sub[]>> = {
  seo: {
    fr: [
      {
        title: 'Audit SEO',
        text: 'Diagnostic technique, sémantique et concurrentiel, plan d’action priorisé.',
      },
      {
        title: 'SEO technique',
        text: 'Vitesse, indexation, structure, données structurées, migration.',
      },
      {
        title: 'Référencement local',
        text: 'Fiche Google Business Profile, avis, pages villes, citations.',
      },
      {
        title: 'SEO e-commerce',
        text: 'Catégories, fiches produits, filtres et maillage.',
        link: 'ecommerce',
      },
      {
        title: 'SEO international',
        text: 'Sites multilingues FR/AR/EN, hreflang, contenus localisés.',
      },
      { title: 'Netlinking', text: 'Liens éditoriaux de qualité et relations presse digitales.' },
      {
        title: 'Content marketing',
        text: 'Guides, pages piliers et articles qui répondent aux recherches.',
      },
      {
        title: 'GEO et AEO',
        text: 'Visibilité dans ChatGPT, Gemini, Perplexity et AI Overviews.',
        link: 'geo',
      },
    ],
    en: [
      {
        title: 'SEO audit',
        text: 'Technical, content and competitor review with a prioritised plan.',
      },
      { title: 'Technical SEO', text: 'Speed, indexing, structure, structured data, migrations.' },
      { title: 'Local SEO', text: 'Google Business Profile, reviews, city pages, citations.' },
      {
        title: 'E-commerce SEO',
        text: 'Categories, product pages, filters and internal links.',
        link: 'ecommerce',
      },
      {
        title: 'International SEO',
        text: 'Multilingual FR/AR/EN sites, hreflang, localised content.',
      },
      { title: 'Link building', text: 'Quality editorial links and digital PR.' },
      {
        title: 'Content marketing',
        text: 'Guides, pillar pages and articles that answer searches.',
      },
      {
        title: 'GEO and AEO',
        text: 'Visibility in ChatGPT, Gemini, Perplexity and AI Overviews.',
        link: 'geo',
      },
    ],
    ar: [
      { title: 'تشخيص السيو', text: 'تحليل تقني ودلالي وتنافسي وخطة عمل حسب الأولوية.' },
      { title: 'السيو التقني', text: 'السرعة والفهرسة والهيكلة والبيانات المنظمة والنقل.' },
      { title: 'السيو المحلي', text: 'ملف Google Business Profile والتقييمات وصفحات المدن.' },
      {
        title: 'سيو التجارة الإلكترونية',
        text: 'الأقسام وصفحات المنتجات والفلاتر والروابط الداخلية.',
        link: 'ecommerce',
      },
      { title: 'السيو الدولي', text: 'مواقع متعددة اللغات وhreflang ومحتوى محلي.' },
      { title: 'بناء الروابط', text: 'روابط تحريرية ذات جودة وعلاقات إعلامية رقمية.' },
      { title: 'تسويق المحتوى', text: 'أدلة وصفحات محورية ومقالات تجيب عن عمليات البحث.' },
      {
        title: 'GEO وAEO',
        text: 'الظهور في ChatGPT وGemini وPerplexity وملخصات Google.',
        link: 'geo',
      },
    ],
  },
  'google-ads': {
    fr: [
      {
        title: 'Campagnes Search',
        text: 'Annonces sur les recherches à forte intention, par ville et par service.',
      },
      {
        title: 'Performance Max',
        text: 'Campagnes multi-réseaux pilotées par vos meilleures conversions.',
      },
      { title: 'YouTube Ads', text: 'Vidéos ciblées pour la notoriété et le remarketing.' },
      {
        title: 'Google Shopping',
        text: 'Flux produits et campagnes pour les boutiques en ligne.',
        link: 'ecommerce',
      },
      { title: 'Remarketing', text: 'Recontacter les visiteurs qui n’ont pas encore converti.' },
      {
        title: 'Suivi des conversions',
        text: 'Formulaires, appels, WhatsApp et conversions hors ligne.',
        link: 'data',
      },
    ],
    en: [
      { title: 'Search campaigns', text: 'Ads on high-intent searches, by city and service.' },
      {
        title: 'Performance Max',
        text: 'Cross-network campaigns driven by your best conversions.',
      },
      { title: 'YouTube Ads', text: 'Targeted videos for awareness and remarketing.' },
      {
        title: 'Google Shopping',
        text: 'Product feeds and campaigns for online stores.',
        link: 'ecommerce',
      },
      { title: 'Remarketing', text: 'Re-engage visitors who have not converted yet.' },
      {
        title: 'Conversion tracking',
        text: 'Forms, calls, WhatsApp and offline conversions.',
        link: 'data',
      },
    ],
    ar: [
      {
        title: 'حملات البحث',
        text: 'إعلانات على عمليات البحث ذات النية العالية حسب المدينة والخدمة.',
      },
      { title: 'Performance Max', text: 'حملات متعددة الشبكات موجهة بأفضل تحويلاتك.' },
      { title: 'إعلانات يوتيوب', text: 'فيديوهات موجهة للشهرة وإعادة الاستهداف.' },
      {
        title: 'Google Shopping',
        text: 'ملفات المنتجات وحملات للمتاجر الإلكترونية.',
        link: 'ecommerce',
      },
      { title: 'إعادة الاستهداف', text: 'التواصل من جديد مع الزوار الذين لم يتحولوا بعد.' },
      {
        title: 'تتبع التحويلات',
        text: 'النماذج والمكالمات وواتساب والتحويلات خارج الإنترنت.',
        link: 'data',
      },
    ],
  },
  web: {
    fr: [
      { title: 'Site vitrine', text: 'Présenter votre offre et générer des demandes de devis.' },
      {
        title: 'Site e-commerce',
        text: 'Vendre en ligne avec paiement et livraison intégrés.',
        link: 'ecommerce',
      },
      {
        title: 'Agence Shopify',
        text: 'Boutiques Shopify rapides et faciles à gérer.',
        link: 'shopify',
      },
      { title: 'WordPress', text: 'Sites administrables, multilingues et évolutifs.' },
      {
        title: 'Refonte de site',
        text: 'Moderniser sans perdre votre référencement (redirections 301).',
      },
      { title: 'Landing pages', text: 'Pages dédiées à vos campagnes publicitaires.', link: 'ads' },
      { title: 'UX/UI design', text: 'Parcours clairs et maquettes testées sur mobile.' },
      { title: 'Maintenance', text: 'Mises à jour, sécurité, sauvegardes et évolutions.' },
    ],
    en: [
      { title: 'Showcase website', text: 'Present your offer and generate quote requests.' },
      {
        title: 'E-commerce website',
        text: 'Sell online with payment and delivery built in.',
        link: 'ecommerce',
      },
      { title: 'Shopify agency', text: 'Fast, easy-to-manage Shopify stores.', link: 'shopify' },
      { title: 'WordPress', text: 'Editable, multilingual and scalable websites.' },
      { title: 'Website redesign', text: 'Modernise without losing rankings (301 redirects).' },
      { title: 'Landing pages', text: 'Dedicated pages for your ad campaigns.', link: 'ads' },
      { title: 'UX/UI design', text: 'Clear journeys and mockups tested on mobile.' },
      { title: 'Maintenance', text: 'Updates, security, backups and improvements.' },
    ],
    ar: [
      { title: 'موقع تعريفي', text: 'عرض خدماتك وجلب طلبات عروض الأسعار.' },
      {
        title: 'متجر إلكتروني',
        text: 'البيع عبر الإنترنت مع الدفع والتوصيل المدمجين.',
        link: 'ecommerce',
      },
      { title: 'وكالة شوبيفاي', text: 'متاجر شوبيفاي سريعة وسهلة الإدارة.', link: 'shopify' },
      { title: 'ووردبريس', text: 'مواقع قابلة للإدارة ومتعددة اللغات وقابلة للتطور.' },
      { title: 'تجديد الموقع', text: 'التحديث دون فقدان السيو (تحويلات 301).' },
      { title: 'صفحات الهبوط', text: 'صفحات مخصصة لحملاتك الإعلانية.', link: 'ads' },
      { title: 'تصميم تجربة المستخدم', text: 'مسارات واضحة ونماذج مختبرة على الهاتف.' },
      { title: 'الصيانة', text: 'التحديثات والأمان والنسخ الاحتياطي والتطوير.' },
    ],
  },
  ecommerce: {
    fr: [
      {
        title: 'Boutique Shopify',
        text: 'Création, migration et optimisation de boutiques Shopify.',
        link: 'shopify',
      },
      { title: 'WooCommerce', text: 'Boutiques WordPress pour les catalogues sur mesure.' },
      {
        title: 'Paiement et livraison',
        text: 'Paiement à la livraison, cartes bancaires, transporteurs marocains.',
      },
      {
        title: 'SEO e-commerce',
        text: 'Catégories et fiches produits visibles sur Google.',
        link: 'seo',
      },
      {
        title: 'Publicité e-commerce',
        text: 'Meta Ads, Google Shopping et remarketing produits.',
        link: 'meta-ads',
      },
      {
        title: 'Optimisation des conversions',
        text: 'Tunnel d’achat, vitesse, confiance et relances.',
      },
    ],
    en: [
      {
        title: 'Shopify store',
        text: 'Shopify store builds, migrations and optimisation.',
        link: 'shopify',
      },
      { title: 'WooCommerce', text: 'WordPress stores for custom catalogues.' },
      { title: 'Payment and delivery', text: 'Cash on delivery, cards and Moroccan carriers.' },
      {
        title: 'E-commerce SEO',
        text: 'Categories and product pages visible on Google.',
        link: 'seo',
      },
      {
        title: 'E-commerce advertising',
        text: 'Meta Ads, Google Shopping and product remarketing.',
        link: 'meta-ads',
      },
      { title: 'Conversion optimisation', text: 'Checkout, speed, trust and recovery flows.' },
    ],
    ar: [
      { title: 'متجر شوبيفاي', text: 'إنشاء ونقل وتحسين متاجر شوبيفاي.', link: 'shopify' },
      { title: 'WooCommerce', text: 'متاجر ووردبريس للكتالوجات الخاصة.' },
      { title: 'الدفع والتوصيل', text: 'الدفع عند الاستلام والبطاقات وشركات النقل المغربية.' },
      {
        title: 'سيو التجارة الإلكترونية',
        text: 'أقسام وصفحات منتجات ظاهرة على Google.',
        link: 'seo',
      },
      {
        title: 'إعلانات التجارة الإلكترونية',
        text: 'إعلانات Meta وGoogle Shopping وإعادة الاستهداف.',
        link: 'meta-ads',
      },
      { title: 'تحسين التحويل', text: 'مسار الشراء والسرعة والثقة والتذكير.' },
    ],
  },
  ai: {
    fr: [
      {
        title: 'Chatbot WhatsApp',
        text: 'Réponses instantanées 24h/24 en français, arabe et anglais.',
      },
      { title: 'Agents IA', text: 'Assistants connectés à vos outils pour traiter les demandes.' },
      {
        title: 'Qualification des leads',
        text: 'Questions, scoring et transmission au bon commercial.',
      },
      { title: 'Automatisation marketing', text: 'Relances, rapports et saisie automatisés.' },
      {
        title: 'CRM et intégrations',
        text: 'Connexion au CRM, à l’agenda et aux formulaires.',
        link: 'data',
      },
      { title: 'GEO', text: 'Être cité par les moteurs IA.', link: 'geo' },
    ],
    en: [
      { title: 'WhatsApp chatbot', text: '24/7 instant replies in French, Arabic and English.' },
      { title: 'AI agents', text: 'Assistants connected to your tools to handle requests.' },
      { title: 'Lead qualification', text: 'Questions, scoring and routing to the right rep.' },
      { title: 'Marketing automation', text: 'Automated follow-ups, reports and data entry.' },
      {
        title: 'CRM and integrations',
        text: 'Connections to your CRM, calendar and forms.',
        link: 'data',
      },
      { title: 'GEO', text: 'Get cited by AI engines.', link: 'geo' },
    ],
    ar: [
      { title: 'روبوت واتساب', text: 'ردود فورية على مدار الساعة بالفرنسية والعربية والإنجليزية.' },
      { title: 'وكلاء الذكاء الاصطناعي', text: 'مساعدون مرتبطون بأدواتك لمعالجة الطلبات.' },
      { title: 'تأهيل العملاء', text: 'أسئلة وتنقيط وتوجيه إلى المسؤول التجاري المناسب.' },
      { title: 'الأتمتة التسويقية', text: 'تذكيرات وتقارير وإدخال بيانات آلي.' },
      { title: 'CRM والتكاملات', text: 'الربط مع CRM والأجندة والنماذج.', link: 'data' },
      { title: 'GEO', text: 'الظهور في محركات الذكاء الاصطناعي.', link: 'geo' },
    ],
  },
  geo: {
    fr: [
      {
        title: 'Audit de visibilité IA',
        text: 'Ce que disent ChatGPT, Gemini, Perplexity et Copilot de vous et de vos concurrents.',
      },
      {
        title: 'Entity SEO',
        text: 'Informations identiques sur le site, Google, les annuaires et les réseaux.',
      },
      {
        title: 'Contenus citables',
        text: 'Réponses directes, définitions, tableaux et données originales.',
      },
      { title: 'Mentions externes', text: 'Presse, classements, annuaires et partenariats.' },
      {
        title: 'Données structurées',
        text: 'Schema.org cohérent avec le contenu visible.',
        link: 'seo',
      },
      { title: 'Suivi mensuel', text: 'Prompts commerciaux testés par langue, ville et service.' },
    ],
    en: [
      {
        title: 'AI visibility audit',
        text: 'What ChatGPT, Gemini, Perplexity and Copilot say about you and competitors.',
      },
      {
        title: 'Entity SEO',
        text: 'Identical information on your site, Google, directories and social.',
      },
      { title: 'Citable content', text: 'Direct answers, definitions, tables and original data.' },
      { title: 'External mentions', text: 'Press, rankings, directories and partnerships.' },
      {
        title: 'Structured data',
        text: 'Schema.org consistent with visible content.',
        link: 'seo',
      },
      {
        title: 'Monthly monitoring',
        text: 'Commercial prompts tested by language, city and service.',
      },
    ],
    ar: [
      {
        title: 'تشخيص الظهور في الذكاء الاصطناعي',
        text: 'ما يقوله ChatGPT وGemini وPerplexity وCopilot عنك وعن منافسيك.',
      },
      { title: 'سيو الكيان', text: 'معلومات متطابقة في الموقع وGoogle والأدلة والشبكات.' },
      { title: 'محتوى قابل للاقتباس', text: 'إجابات مباشرة وتعاريف وجداول وبيانات أصلية.' },
      { title: 'الإشارات الخارجية', text: 'الصحافة والتصنيفات والأدلة والشراكات.' },
      { title: 'البيانات المنظمة', text: 'Schema.org متسق مع المحتوى الظاهر.', link: 'seo' },
      { title: 'متابعة شهرية', text: 'اختبار أسئلة تجارية حسب اللغة والمدينة والخدمة.' },
    ],
  },
}

/** Bloc 16 — facteurs de prix et inclusions (aucune fourchette : à valider par la direction). */
export const PRICING: Record<
  string,
  { factors: Record<Loc, string[]>; included: Record<Loc, string[]> }
> = {
  seo: {
    factors: {
      fr: [
        'Taille du site et nombre de pages',
        'Concurrence des mots-clés',
        'Nombre de villes et de langues',
        'Volume de contenus à produire',
        'Besoin en netlinking',
      ],
      en: [
        'Site size and number of pages',
        'Keyword competition',
        'Number of cities and languages',
        'Volume of content to produce',
        'Link building needs',
      ],
      ar: [
        'حجم الموقع وعدد الصفحات',
        'المنافسة على الكلمات المفتاحية',
        'عدد المدن واللغات',
        'حجم المحتوى المطلوب',
        'الحاجة إلى بناء الروابط',
      ],
    },
    included: {
      fr: [
        'Audit initial et plan d’action',
        'Optimisations techniques et éditoriales',
        'Suivi des positions et des leads',
        'Point mensuel avec un expert',
      ],
      en: [
        'Initial audit and action plan',
        'Technical and content optimisation',
        'Ranking and lead tracking',
        'Monthly call with an expert',
      ],
      ar: [
        'تشخيص أولي وخطة عمل',
        'تحسينات تقنية وتحريرية',
        'متابعة المراتب والعملاء',
        'لقاء شهري مع خبير',
      ],
    },
  },
  'google-ads': {
    factors: {
      fr: [
        'Nombre de campagnes et de villes ciblées',
        'Budget média mensuel',
        'Création de landing pages',
        'Complexité du suivi des conversions',
      ],
      en: [
        'Number of campaigns and target cities',
        'Monthly media budget',
        'Landing page creation',
        'Conversion tracking complexity',
      ],
      ar: [
        'عدد الحملات والمدن المستهدفة',
        'الميزانية الإعلانية الشهرية',
        'إنشاء صفحات الهبوط',
        'تعقيد تتبع التحويلات',
      ],
    },
    included: {
      fr: [
        'Structure des campagnes et mots-clés',
        'Annonces et extensions',
        'Optimisation hebdomadaire',
        'Reporting mensuel',
      ],
      en: [
        'Campaign and keyword structure',
        'Ads and assets',
        'Weekly optimisation',
        'Monthly reporting',
      ],
      ar: ['هيكلة الحملات والكلمات', 'الإعلانات والإضافات', 'تحسين أسبوعي', 'تقرير شهري'],
    },
  },
  web: {
    factors: {
      fr: [
        'Nombre de pages et de langues',
        'Design sur mesure ou basé sur un thème',
        'Fonctionnalités (paiement, réservation, CRM)',
        'Rédaction et photos à produire',
      ],
      en: [
        'Number of pages and languages',
        'Custom or theme-based design',
        'Features (payment, booking, CRM)',
        'Copy and photos to produce',
      ],
      ar: [
        'عدد الصفحات واللغات',
        'تصميم خاص أو مبني على قالب',
        'الوظائف (الدفع، الحجز، CRM)',
        'النصوص والصور المطلوبة',
      ],
    },
    included: {
      fr: [
        'Maquettes desktop et mobile',
        'Développement et mise en ligne',
        'SEO technique de base',
        'Formation à l’administration',
      ],
      en: [
        'Desktop and mobile mockups',
        'Development and launch',
        'Technical SEO basics',
        'Admin training',
      ],
      ar: [
        'نماذج للحاسوب والهاتف',
        'التطوير والإطلاق',
        'أساسيات السيو التقني',
        'التكوين على الإدارة',
      ],
    },
  },
  ecommerce: {
    factors: {
      fr: [
        'Nombre de produits et de variantes',
        'Plateforme (Shopify ou WooCommerce)',
        'Intégrations paiement et logistique',
        'Migration d’une boutique existante',
      ],
      en: [
        'Number of products and variants',
        'Platform (Shopify or WooCommerce)',
        'Payment and logistics integrations',
        'Migration from an existing store',
      ],
      ar: [
        'عدد المنتجات وأشكالها',
        'المنصة (شوبيفاي أو WooCommerce)',
        'تكاملات الدفع واللوجستيك',
        'النقل من متجر موجود',
      ],
    },
    included: {
      fr: [
        'Boutique configurée et testée',
        'Fiches produits optimisées',
        'Suivi des ventes (GA4, pixel)',
        'Accompagnement au lancement',
      ],
      en: [
        'Configured and tested store',
        'Optimised product pages',
        'Sales tracking (GA4, pixel)',
        'Launch support',
      ],
      ar: [
        'متجر مُعد ومختبر',
        'صفحات منتجات محسنة',
        'تتبع المبيعات (GA4، البكسل)',
        'مواكبة عند الإطلاق',
      ],
    },
  },
  ai: {
    factors: {
      fr: [
        'Nombre de canaux (WhatsApp, site, réseaux)',
        'Intégrations (CRM, agenda, ERP)',
        'Langues et volume de conversations',
        'Base de connaissances à préparer',
      ],
      en: [
        'Number of channels (WhatsApp, site, social)',
        'Integrations (CRM, calendar, ERP)',
        'Languages and conversation volume',
        'Knowledge base to prepare',
      ],
      ar: [
        'عدد القنوات (واتساب، الموقع، الشبكات)',
        'التكاملات (CRM، الأجندة، ERP)',
        'اللغات وحجم المحادثات',
        'قاعدة المعارف المطلوبة',
      ],
    },
    included: {
      fr: [
        'Cadrage des cas d’usage',
        'Paramétrage et tests',
        'Transfert vers un humain',
        'Suivi et améliorations',
      ],
      en: [
        'Use case scoping',
        'Setup and testing',
        'Hand-off to a human',
        'Monitoring and improvements',
      ],
      ar: ['تحديد حالات الاستخدام', 'الإعداد والاختبار', 'التحويل إلى موظف', 'المتابعة والتحسين'],
    },
  },
}

/** Nouveau service national : Agence e-commerce. */
export const ECOMMERCE_SERVICE = {
  title: { fr: 'Agence e-commerce', en: 'E-commerce agency', ar: 'وكالة التجارة الإلكترونية' },
  slug: { fr: 'agence-e-commerce', en: 'ecommerce-agency', ar: 'وكالة-التجارة-الإلكترونية' },
  card: {
    fr: 'Boutiques en ligne, paiement à la livraison, SEO et publicité e-commerce',
    en: 'Online stores, cash on delivery, e-commerce SEO and advertising',
    ar: 'متاجر إلكترونية والدفع عند الاستلام وسيو وإعلانات التجارة الإلكترونية',
  },
  h1: {
    fr: 'Agence e-commerce au Maroc : créer et faire grandir votre boutique en ligne',
    en: 'E-commerce agency in Morocco: build and grow your online store',
    ar: 'وكالة التجارة الإلكترونية في المغرب: أنشئ متجرك الإلكتروني ونمّه',
  },
  intro: {
    fr: 'De la création de la boutique aux premières ventes puis à la croissance : plateforme, paiement, logistique, acquisition et conversion, avec une seule équipe.',
    en: 'From store build to first sales and growth: platform, payment, logistics, acquisition and conversion, with one team.',
    ar: 'من إنشاء المتجر إلى المبيعات الأولى ثم النمو: المنصة والدفع واللوجستيك والاستقطاب والتحويل، مع فريق واحد.',
  },
  problems: {
    fr: [
      {
        title: 'Des visites sans commandes',
        text: 'Le trafic arrive mais le panier n’est pas validé.',
      },
      {
        title: 'Retours et refus à la livraison',
        text: 'Le paiement à la livraison génère des commandes non honorées.',
      },
      {
        title: 'Dépendance à la publicité',
        text: 'Sans budget publicitaire, les ventes s’arrêtent.',
      },
    ],
    en: [
      { title: 'Visits without orders', text: 'Traffic comes in but carts are not completed.' },
      {
        title: 'Returns and refused deliveries',
        text: 'Cash on delivery leads to orders that are never paid.',
      },
      { title: 'Dependence on ads', text: 'Without ad spend, sales stop.' },
    ],
    ar: [
      { title: 'زيارات بلا طلبات', text: 'الزيارات تصل لكن السلة لا تُؤكَّد.' },
      { title: 'الإرجاع ورفض الاستلام', text: 'الدفع عند الاستلام يولد طلبات لا تُسلَّم.' },
      { title: 'الاعتماد على الإعلانات', text: 'بدون ميزانية إعلانية تتوقف المبيعات.' },
    ],
  },
  deliverables: {
    fr: [
      'Choix et configuration de la plateforme',
      'Catalogue et fiches produits optimisées',
      'Paiement, livraison et confirmation des commandes',
      'SEO e-commerce et Google Shopping',
      'Campagnes Meta et Google orientées ventes',
      'Tableau de bord des ventes et de la rentabilité',
    ],
    en: [
      'Platform choice and setup',
      'Catalogue and optimised product pages',
      'Payment, delivery and order confirmation',
      'E-commerce SEO and Google Shopping',
      'Sales-focused Meta and Google campaigns',
      'Sales and profitability dashboard',
    ],
    ar: [
      'اختيار المنصة وإعدادها',
      'الكتالوج وصفحات منتجات محسنة',
      'الدفع والتوصيل وتأكيد الطلبات',
      'سيو التجارة الإلكترونية وGoogle Shopping',
      'حملات Meta وGoogle موجهة للمبيعات',
      'لوحة قيادة للمبيعات والمردودية',
    ],
  },
  faqs: {
    fr: [
      {
        question: 'Shopify ou WooCommerce : que choisir ?',
        answer:
          'Shopify convient aux marques qui veulent une boutique rapide à lancer et simple à gérer ; WooCommerce aux catalogues très spécifiques ou déjà sous WordPress. Nous recommandons selon votre catalogue et vos ressources.',
      },
      {
        question: 'Comment réduire les commandes refusées à la livraison ?',
        answer:
          'Confirmation des commandes par appel ou WhatsApp, informations claires sur la fiche produit, suivi de livraison et, quand c’est possible, incitation au paiement en ligne.',
      },
      {
        question: 'Pouvez-vous gérer la publicité de ma boutique ?',
        answer:
          'Oui : Meta Ads, Google Shopping et remarketing, pilotés selon le coût par commande et la marge.',
      },
    ],
    en: [
      {
        question: 'Shopify or WooCommerce: which to choose?',
        answer:
          'Shopify suits brands that want a store that is quick to launch and easy to run; WooCommerce suits very specific catalogues or sites already on WordPress. We recommend based on your catalogue and resources.',
      },
      {
        question: 'How can refused cash-on-delivery orders be reduced?',
        answer:
          'Order confirmation by phone or WhatsApp, clear product information, delivery tracking and, where possible, incentives to pay online.',
      },
      {
        question: 'Can you manage my store’s advertising?',
        answer:
          'Yes: Meta Ads, Google Shopping and remarketing, managed on cost per order and margin.',
      },
    ],
    ar: [
      {
        question: 'شوبيفاي أم WooCommerce؟',
        answer:
          'يناسب شوبيفاي العلامات التي تريد متجراً سريع الإطلاق وسهل الإدارة، ويناسب WooCommerce الكتالوجات الخاصة جداً أو المواقع المبنية على ووردبريس. نوصي حسب كتالوجك ومواردك.',
      },
      {
        question: 'كيف نقلل الطلبات المرفوضة عند الاستلام؟',
        answer:
          'تأكيد الطلبات هاتفياً أو عبر واتساب، ومعلومات واضحة في صفحة المنتج، وتتبع التوصيل، وتشجيع الدفع عبر الإنترنت كلما أمكن.',
      },
      {
        question: 'هل تديرون إعلانات متجري؟',
        answer: 'نعم: إعلانات Meta وGoogle Shopping وإعادة الاستهداف، وفق تكلفة الطلب والهامش.',
      },
    ],
  },
}

type LocalPage = {
  service: string
  city: string
  internalName: string
  slug: L3
  h1: L3
  intro: L3
  directAnswer: L3
  localContent: L3
  faqs: Record<Loc, QA[]>
}

export const REFERENCE_LOCAL_PAGES: LocalPage[] = [
  {
    service: 'seo',
    city: 'casablanca',
    internalName: 'SEO × Casablanca',
    slug: {
      fr: 'agence-seo-casablanca',
      en: 'seo-agency-casablanca',
      ar: 'وكالة-سيو-الدار-البيضاء',
    },
    h1: {
      fr: 'Agence SEO à Casablanca – Référencement naturel & GEO',
      en: 'SEO agency in Casablanca – Organic search & GEO',
      ar: 'وكالة سيو في الدار البيضاء – تحسين محركات البحث والظهور في الذكاء الاصطناعي',
    },
    intro: {
      fr: 'Positionnez votre entreprise sur les recherches qui comptent à Casablanca : Google, Google Maps et les réponses des moteurs IA.',
      en: 'Rank your business for the searches that matter in Casablanca: Google, Google Maps and AI answer engines.',
      ar: 'ضع شركتك في عمليات البحث المهمة في الدار البيضاء: Google وخرائط Google وإجابات محركات الذكاء الاصطناعي.',
    },
    directAnswer: {
      fr: 'Hooked Agency est une agence SEO installée au Technopark de Casablanca. Elle accompagne les PME, groupes et e-commerçants casablancais sur le référencement naturel, le SEO local (Google Maps) et le GEO, avec un audit initial, un plan d’action priorisé et un suivi mensuel des positions et des demandes de contact.',
      en: 'Hooked Agency is an SEO agency based at Technopark Casablanca. It supports Casablanca SMEs, groups and online retailers with organic SEO, local SEO (Google Maps) and GEO, through an initial audit, a prioritised action plan and monthly tracking of rankings and enquiries.',
      ar: 'Hooked Agency وكالة سيو مقرها التكنوبارك بالدار البيضاء، ترافق الشركات الصغرى والمتوسطة والمجموعات والمتاجر الإلكترونية في المدينة في السيو الطبيعي والسيو المحلي (خرائط Google) والظهور في الذكاء الاصطناعي، عبر تشخيص أولي وخطة عمل حسب الأولوية ومتابعة شهرية للمراتب والطلبات.',
    },
    localContent: {
      fr: 'Casablanca est le marché le plus concurrentiel du pays sur Google : la plupart des grandes entreprises, des cliniques, des écoles privées, des promoteurs immobiliers et des e-commerçants s’y disputent les mêmes requêtes, souvent en français, de plus en plus en arabe et en darija. Les recherches locales (« près de moi », « à Casablanca », « Maârif », « Sidi Maârouf ») déclenchent le pack Google Maps, où la proximité, les avis et la qualité de la fiche pèsent autant que le site.\n\nNotre approche à Casablanca combine trois chantiers : un site techniquement irréprochable et des pages par service, une fiche Google Business Profile complète et animée, et des contenus qui répondent aux vraies questions des clients casablancais (prix, délais, comparatifs). Nous suivons aussi la façon dont ChatGPT et Gemini présentent votre entreprise, car vos prospects y posent désormais leurs questions.',
      en: 'Casablanca is Morocco’s most competitive market on Google: most large companies, clinics, private schools, property developers and online retailers compete for the same queries, mostly in French and increasingly in Arabic and Darija. Local searches (“near me”, “in Casablanca”, “Maarif”, “Sidi Maarouf”) trigger the Google Maps pack, where proximity, reviews and listing quality weigh as much as the website.\n\nOur approach in Casablanca combines three workstreams: a technically flawless site with a page per service, a complete and active Google Business Profile, and content that answers Casablanca customers’ real questions (prices, timelines, comparisons). We also monitor how ChatGPT and Gemini describe your business, because prospects now ask them too.',
      ar: 'الدار البيضاء هي السوق الأكثر تنافسية على Google في المغرب: تتنافس فيها أغلب الشركات الكبرى والمصحات والمدارس الخاصة والمنعشين العقاريين والمتاجر الإلكترونية على نفس عمليات البحث، غالباً بالفرنسية وبشكل متزايد بالعربية والدارجة. وتُظهر عمليات البحث المحلية («قريب مني»، «في الدار البيضاء»، «المعاريف»، «سيدي معروف») نتائج خرائط Google، حيث يُعادل القرب والتقييمات وجودة الملف أهمية الموقع.\n\nتجمع مقاربتنا في الدار البيضاء ثلاثة أوراش: موقع سليم تقنياً مع صفحة لكل خدمة، وملف Google Business Profile كامل ونشط، ومحتوى يجيب عن الأسئلة الحقيقية لزبناء الدار البيضاء (الأسعار، الآجال، المقارنات). كما نتابع كيف يقدم ChatGPT وGemini شركتك، لأن عملاءك المحتملين يطرحون أسئلتهم هناك أيضاً.',
    },
    faqs: {
      fr: [
        {
          question: 'Combien coûte une prestation SEO à Casablanca ?',
          answer:
            'Le prix dépend de la taille du site, de la concurrence sur vos mots-clés, du nombre de langues et du volume de contenus à produire. Nous établissons un devis après un audit gratuit de votre situation.',
        },
        {
          question: 'Comment choisir une agence SEO à Casablanca ?',
          answer:
            'Vérifiez ses propres positions sur Google, ses avis, ses études de cas documentées, la transparence de ses rapports et le fait que vous restiez propriétaire de vos comptes et contenus.',
        },
        {
          question: 'Quelle différence entre SEO et GEO ?',
          answer:
            'Le SEO vise les résultats de Google ; le GEO vise les réponses des moteurs IA comme ChatGPT ou Gemini. Les deux reposent sur un site clair, des contenus fiables et une marque citée ailleurs sur le web.',
        },
        {
          question: 'Proposez-vous un audit SEO ?',
          answer:
            'Oui. Nous analysons votre site, votre fiche Google et vos concurrents casablancais, puis nous vous présentons les priorités lors d’un rendez-vous.',
        },
      ],
      en: [
        {
          question: 'How much does SEO cost in Casablanca?',
          answer:
            'Pricing depends on site size, keyword competition, number of languages and content volume. We quote after a free audit of your situation.',
        },
        {
          question: 'How do I choose an SEO agency in Casablanca?',
          answer:
            'Check its own Google rankings, reviews, documented case studies, reporting transparency and whether you keep ownership of your accounts and content.',
        },
        {
          question: 'What is the difference between SEO and GEO?',
          answer:
            'SEO targets Google results; GEO targets AI answer engines such as ChatGPT or Gemini. Both rely on a clear site, reliable content and a brand mentioned elsewhere online.',
        },
        {
          question: 'Do you offer an SEO audit?',
          answer:
            'Yes. We review your site, Google listing and Casablanca competitors, then present the priorities in a meeting.',
        },
      ],
      ar: [
        {
          question: 'كم تكلف خدمة السيو في الدار البيضاء؟',
          answer:
            'يعتمد السعر على حجم الموقع والمنافسة على كلماتك المفتاحية وعدد اللغات وحجم المحتوى. نقدم عرض السعر بعد تشخيص مجاني لوضعك.',
        },
        {
          question: 'كيف أختار وكالة سيو في الدار البيضاء؟',
          answer:
            'تحقق من مراتبها هي على Google وتقييماتها ودراسات الحالة الموثقة وشفافية تقاريرها، وأنك تبقى مالكاً لحساباتك ومحتواك.',
        },
        {
          question: 'ما الفرق بين السيو وGEO؟',
          answer:
            'يستهدف السيو نتائج Google، ويستهدف GEO إجابات محركات الذكاء الاصطناعي مثل ChatGPT وGemini. ويعتمد الاثنان على موقع واضح ومحتوى موثوق وعلامة مذكورة في مواقع أخرى.',
        },
        {
          question: 'هل تقدمون تشخيصاً للسيو؟',
          answer:
            'نعم، نحلل موقعك وملفك على Google ومنافسيك في الدار البيضاء، ثم نعرض عليك الأولويات خلال لقاء.',
        },
      ],
    },
  },
  {
    service: 'google-ads',
    city: 'casablanca',
    internalName: 'Google Ads × Casablanca',
    slug: {
      fr: 'agence-google-ads-casablanca',
      en: 'google-ads-agency-casablanca',
      ar: 'وكالة-إعلانات-جوجل-الدار-البيضاء',
    },
    h1: {
      fr: 'Agence Google Ads à Casablanca – Campagnes rentables et leads qualifiés',
      en: 'Google Ads agency in Casablanca – Profitable campaigns and qualified leads',
      ar: 'وكالة إعلانات Google في الدار البيضاء – حملات مربحة وعملاء مؤهلون',
    },
    intro: {
      fr: 'Apparaissez en tête de Google quand les Casablancais cherchent votre service, et payez pour des contacts, pas pour des clics inutiles.',
      en: 'Appear at the top of Google when Casablanca searches for your service, and pay for contacts, not useless clicks.',
      ar: 'اظهر في أعلى Google عندما يبحث سكان الدار البيضاء عن خدمتك، وادفع مقابل اتصالات لا نقرات بلا فائدة.',
    },
    directAnswer: {
      fr: 'Hooked Agency gère des campagnes Google Ads pour les entreprises de Casablanca depuis son bureau du Technopark : campagnes Search ciblées par quartier et par intention, Performance Max, YouTube et remarketing, avec un suivi des conversions (formulaires, appels, WhatsApp) et une optimisation hebdomadaire du coût par lead.',
      en: 'Hooked Agency runs Google Ads campaigns for Casablanca businesses from its Technopark office: Search campaigns targeted by district and intent, Performance Max, YouTube and remarketing, with conversion tracking (forms, calls, WhatsApp) and weekly cost-per-lead optimisation.',
      ar: 'تدير Hooked Agency حملات Google Ads لشركات الدار البيضاء من مكتبها في التكنوبارك: حملات بحث موجهة حسب الحي والنية، وPerformance Max، ويوتيوب وإعادة الاستهداف، مع تتبع التحويلات (النماذج والمكالمات وواتساب) وتحسين أسبوعي لتكلفة العميل.',
    },
    localContent: {
      fr: 'À Casablanca, les enchères Google Ads sont parmi les plus disputées du pays sur les secteurs à forte valeur : immobilier, santé, éducation, services B2B, automobile. Une campagne mal structurée y consomme vite son budget sur des recherches sans intention d’achat (« emploi », « stage », « gratuit ») ou sur des zones trop larges.\n\nNous construisons des campagnes séparées par service et par intention, avec un ciblage géographique précis (Casablanca et sa périphérie : Bouskoura, Mohammedia, Dar Bouazza selon votre zone de chalandise), des annonces en français et en arabe, et des pages d’atterrissage dédiées. Chaque lead est remonté dans Google Ads, y compris les ventes conclues hors ligne, pour que l’algorithme optimise sur vos vrais clients.',
      en: 'In Casablanca, Google Ads auctions are among the most contested in the country for high-value sectors: real estate, health, education, B2B services, automotive. A poorly structured campaign quickly burns budget on searches with no buying intent (“jobs”, “internship”, “free”) or on overly broad areas.\n\nWe build separate campaigns by service and intent, with precise geographic targeting (Casablanca and its outskirts: Bouskoura, Mohammedia, Dar Bouazza depending on your catchment area), ads in French and Arabic, and dedicated landing pages. Every lead is sent back to Google Ads, including offline sales, so the algorithm optimises for your real customers.',
      ar: 'في الدار البيضاء، تعد مزايدات Google Ads من الأكثر تنافساً في البلاد في القطاعات ذات القيمة العالية: العقار والصحة والتعليم وخدمات الشركات والسيارات. والحملة غير المنظمة تستهلك ميزانيتها بسرعة في عمليات بحث بلا نية شراء («وظائف»، «تدريب»، «مجاني») أو في مناطق واسعة جداً.\n\nنبني حملات منفصلة حسب الخدمة والنية، مع استهداف جغرافي دقيق (الدار البيضاء وضواحيها: بوسكورة والمحمدية ودار بوعزة حسب منطقة زبنائك)، وإعلانات بالفرنسية والعربية، وصفحات هبوط مخصصة. ويُعاد كل عميل محتمل إلى Google Ads، بما في ذلك المبيعات خارج الإنترنت، ليحسّن النظام الحملات وفق زبنائك الحقيقيين.',
    },
    faqs: {
      fr: [
        {
          question: 'Quel budget Google Ads prévoir à Casablanca ?',
          answer:
            'Il dépend du coût par clic de votre secteur et du nombre de contacts visés. Nous recommandons un budget de test d’un à deux mois, ajusté ensuite selon le coût par lead constaté.',
        },
        {
          question: 'Peut-on cibler un quartier précis ?',
          answer:
            'Oui, par rayon autour d’une adresse ou par zones, avec des enchères ajustées selon la performance de chaque zone.',
        },
        {
          question: 'Les annonces peuvent-elles être en arabe ?',
          answer:
            'Oui. Nous créons des annonces en français, en arabe et en anglais selon la langue de recherche de vos clients.',
        },
      ],
      en: [
        {
          question: 'What Google Ads budget should I plan in Casablanca?',
          answer:
            'It depends on your sector’s cost per click and the number of contacts you want. We recommend a one- to two-month test budget, then adjust it to the cost per lead achieved.',
        },
        {
          question: 'Can we target a specific district?',
          answer:
            'Yes, by radius around an address or by zones, with bids adjusted to each zone’s performance.',
        },
        {
          question: 'Can ads be in Arabic?',
          answer:
            'Yes. We create ads in French, Arabic and English depending on how your customers search.',
        },
      ],
      ar: [
        {
          question: 'ما ميزانية Google Ads المناسبة في الدار البيضاء؟',
          answer:
            'تعتمد على تكلفة النقرة في قطاعك وعدد الاتصالات المستهدفة. نوصي بميزانية تجريبية لشهر أو شهرين ثم نعدلها حسب تكلفة العميل المحققة.',
        },
        {
          question: 'هل يمكن استهداف حي معين؟',
          answer: 'نعم، عبر دائرة حول عنوان أو عبر مناطق، مع تعديل المزايدات حسب أداء كل منطقة.',
        },
        {
          question: 'هل يمكن أن تكون الإعلانات بالعربية؟',
          answer: 'نعم، ننشئ إعلانات بالفرنسية والعربية والإنجليزية حسب لغة بحث زبنائك.',
        },
      ],
    },
  },
  {
    service: 'web',
    city: 'casablanca',
    internalName: 'Création site web × Casablanca',
    slug: {
      fr: 'creation-site-web-casablanca',
      en: 'web-development-casablanca',
      ar: 'تصميم-المواقع-الدار-البيضاء',
    },
    h1: {
      fr: 'Création de site web à Casablanca – Sites rapides, référencés et orientés conversion',
      en: 'Website design in Casablanca – Fast, search-ready, conversion-focused sites',
      ar: 'تصميم المواقع في الدار البيضاء – مواقع سريعة ومهيأة للبحث وموجهة للتحويل',
    },
    intro: {
      fr: 'Un site qui présente clairement votre offre, rassure vos clients casablancais et transforme les visites en demandes.',
      en: 'A website that presents your offer clearly, reassures Casablanca customers and turns visits into enquiries.',
      ar: 'موقع يعرض خدماتك بوضوح ويطمئن زبناءك في الدار البيضاء ويحول الزيارات إلى طلبات.',
    },
    directAnswer: {
      fr: 'Hooked Agency crée des sites vitrines, des boutiques en ligne et des landing pages pour les entreprises de Casablanca. Basée au Technopark, l’équipe gère la conception UX/UI, le développement WordPress, Shopify ou sur mesure, le SEO technique et le suivi des conversions, puis forme vos équipes à l’administration du site.',
      en: 'Hooked Agency builds showcase websites, online stores and landing pages for Casablanca businesses. Based at Technopark, the team handles UX/UI design, WordPress, Shopify or custom development, technical SEO and conversion tracking, then trains your staff to manage the site.',
      ar: 'تنشئ Hooked Agency مواقع تعريفية ومتاجر إلكترونية وصفحات هبوط لشركات الدار البيضاء. ويتولى الفريق، من مقره في التكنوبارك، تصميم تجربة المستخدم والتطوير على ووردبريس أو شوبيفاي أو حسب الطلب والسيو التقني وتتبع التحويلات، ثم يكوّن فرقك على إدارة الموقع.',
    },
    localContent: {
      fr: 'Pour une entreprise casablancaise, le site est souvent le premier contact : un prospect qui vous trouve sur Google, sur Instagram ou via une recommandation vérifie votre site avant d’appeler. Dans une ville où la concurrence est forte et où la majorité des visites viennent du mobile, un site lent ou peu clair fait perdre des clients chaque jour.\n\nNous concevons des sites pensés pour ce contexte : chargement rapide sur réseau mobile, versions française, arabe et anglaise si nécessaire, bouton WhatsApp et formulaires simples, pages par service et par ville pour le référencement local, et suivi précis de chaque demande. Nous pouvons recevoir vos équipes au Technopark pour les ateliers de cadrage et la formation.',
      en: 'For a Casablanca business, the website is often the first contact: a prospect who finds you on Google, Instagram or through a referral checks your site before calling. In a highly competitive city where most visits come from mobile, a slow or unclear site loses customers every day.\n\nWe design sites built for this context: fast loading on mobile networks, French, Arabic and English versions when needed, a WhatsApp button and simple forms, pages by service and city for local SEO, and precise tracking of every enquiry. We can host your team at Technopark for scoping workshops and training.',
      ar: 'بالنسبة لشركة في الدار البيضاء، غالباً ما يكون الموقع أول تواصل: العميل المحتمل الذي يجدك على Google أو إنستغرام أو عبر توصية يتصفح موقعك قبل الاتصال. وفي مدينة شديدة المنافسة تأتي فيها أغلب الزيارات من الهاتف، يُفقد الموقع البطيء أو غير الواضح زبناء كل يوم.\n\nنصمم مواقع ملائمة لهذا السياق: تحميل سريع على شبكات الهاتف، ونسخ بالفرنسية والعربية والإنجليزية عند الحاجة، وزر واتساب ونماذج بسيطة، وصفحات حسب الخدمة والمدينة للسيو المحلي، وتتبع دقيق لكل طلب. ويمكننا استقبال فرقك في التكنوبارك لورشات التأطير والتكوين.',
    },
    faqs: {
      fr: [
        {
          question: 'Combien coûte la création d’un site web à Casablanca ?',
          answer:
            'Le prix dépend du nombre de pages et de langues, du design (sur mesure ou thème), des fonctionnalités et des contenus à produire. Nous vous remettons un devis détaillé après un premier échange.',
        },
        {
          question: 'Le site sera-t-il bien référencé sur Google ?',
          answer:
            'Il est livré avec les bases du SEO technique : vitesse, structure, balises, données structurées et pages par service. Un accompagnement SEO permet ensuite de gagner des positions.',
        },
        {
          question: 'Pouvez-vous refaire mon site sans perdre mon référencement ?',
          answer:
            'Oui : inventaire des pages existantes, redirections 301 page à page et suivi des positions après la mise en ligne.',
        },
      ],
      en: [
        {
          question: 'How much does a website cost in Casablanca?',
          answer:
            'It depends on pages and languages, design (custom or theme), features and content to produce. We provide a detailed quote after a first call.',
        },
        {
          question: 'Will the site rank well on Google?',
          answer:
            'It ships with technical SEO basics: speed, structure, tags, structured data and service pages. Ongoing SEO then helps you gain rankings.',
        },
        {
          question: 'Can you redesign my site without losing rankings?',
          answer:
            'Yes: inventory of existing pages, page-by-page 301 redirects and ranking monitoring after launch.',
        },
      ],
      ar: [
        {
          question: 'كم يكلف إنشاء موقع في الدار البيضاء؟',
          answer:
            'يعتمد على عدد الصفحات واللغات والتصميم (خاص أو قالب) والوظائف والمحتوى المطلوب. نقدم لك عرض سعر مفصلاً بعد لقاء أول.',
        },
        {
          question: 'هل سيكون الموقع ظاهراً على Google؟',
          answer:
            'يُسلَّم بأساسيات السيو التقني: السرعة والهيكلة والوسوم والبيانات المنظمة وصفحات الخدمات، ثم تساعد مواكبة السيو على كسب المراتب.',
        },
        {
          question: 'هل يمكن تجديد موقعي دون فقدان السيو؟',
          answer: 'نعم: جرد الصفحات الحالية وتحويلات 301 صفحة بصفحة ومتابعة المراتب بعد الإطلاق.',
        },
      ],
    },
  },
]
