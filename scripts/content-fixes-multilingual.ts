/**
 * Compléments FR / EN / AR relevés par check-multilingual (10/12/2026) : réponses directes GEO manquantes,
 * mots-clés principaux, SEO de la page Data, SEO des villes Agadir et Dakhla, page locale communication
 * Casablanca, metas AR des pages Références / Réalisations. Aucun chiffre, aucune promesse, aucune implantation
 * locale prétendue (Hooked est basée à Casablanca).
 */
type L3 = { fr: string; en: string; ar: string }
const L = (fr: string, en: string, ar: string): L3 => ({ fr, en, ar })

export const SERVICE_DIRECT_ANSWER: Record<number, L3> = {
  101: L(
    'La stratégie digitale de Hooked Agency, agence basée à Casablanca et active dans tout le Maroc, part de vos objectifs commerciaux pour fixer les priorités : canaux, budget, messages et indicateurs. Vous recevez un diagnostic, un plan d’action chiffré en effort et un tableau de bord pour piloter les résultats.',
    'Hooked Agency, based in Casablanca and working across Morocco, builds your digital strategy from your business goals: channels, budget, messages and KPIs. You receive a diagnosis, a prioritised action plan and a dashboard to steer results.',
    'تنطلق الاستراتيجية الرقمية لدى Hooked Agency، الوكالة المقيمة في الدار البيضاء والعاملة في كل المغرب، من أهدافك التجارية لتحديد الأولويات: القنوات والميزانية والرسائل والمؤشرات. تحصل على تشخيص وخطة عمل مرتبة حسب الأولوية ولوحة قيادة لمتابعة النتائج.',
  ),
  102: L(
    'Hooked Agency gère vos campagnes publicitaires digitales au Maroc sur Google, Meta, TikTok et LinkedIn, pilotées au coût par lead et au retour sur investissement. Le suivi des conversions est installé avant le lancement, et un rapport mensuel montre ce que chaque dirham investi a produit.',
    'Hooked Agency runs your digital advertising in Morocco on Google, Meta, TikTok and LinkedIn, managed on cost per lead and return on investment. Conversion tracking is set up before launch, and a monthly report shows what each dirham invested produced.',
    'تدير Hooked Agency حملاتك الإعلانية الرقمية في المغرب على Google وMeta وTikTok وLinkedIn، بقيادة تكلفة العميل المحتمل والعائد على الاستثمار. يُثبَّت تتبع التحويلات قبل الإطلاق، ويُظهر تقرير شهري ما حققه كل درهم مستثمر.',
  ),
  104: L(
    'Hooked Agency prend en charge vos réseaux sociaux au Maroc : stratégie, ligne éditoriale, création de visuels et de vidéos, publicité sociale et reporting. Les contenus sont validés avant publication, en français, en arabe et en darija, et vos comptes restent à votre nom.',
    'Hooked Agency handles your social media in Morocco: strategy, editorial line, visual and video creation, social advertising and reporting. Content is approved before publishing, in French, Arabic and Darija, and your accounts stay in your name.',
    'تتولى Hooked Agency حساباتك على وسائل التواصل الاجتماعي في المغرب: الاستراتيجية والخط التحريري وإنتاج التصاميم والفيديوهات والإعلانات الاجتماعية والتقارير. يُصادق على المحتوى قبل النشر، بالفرنسية والعربية والدارجة، وتبقى حساباتك باسمك.',
  ),
  106: L(
    'Hooked Agency produit vos vidéos au Maroc : films d’entreprise, Reels, contenus UGC et formats publicitaires courts. Chaque vidéo est conçue pour son canal de diffusion, du script au montage, avec des déclinaisons adaptées aux réseaux sociaux et aux campagnes.',
    'Hooked Agency produces your videos in Morocco: corporate films, Reels, UGC content and short ad formats. Each video is designed for its channel, from script to edit, with versions adapted to social media and campaigns.',
    'تنتج Hooked Agency فيديوهاتك في المغرب: أفلام مؤسسية وReels ومحتوى UGC وصيغ إعلانية قصيرة. يُصمم كل فيديو لقناة نشره، من السيناريو إلى المونتاج، مع نسخ ملائمة لوسائل التواصل والحملات.',
  ),
  107: L(
    'Hooked Agency installe et fiabilise votre mesure : GA4, Google Tag Manager, conversions Google Ads et Meta, suivi des leads jusqu’à la vente et tableaux de bord. Vous savez quels canaux génèrent réellement des demandes et des ventes, avec des données que vous possédez.',
    'Hooked Agency sets up and secures your measurement: GA4, Google Tag Manager, Google Ads and Meta conversions, lead tracking through to sale, and dashboards. You know which channels really generate enquiries and sales, with data you own.',
    'تُثبّت Hooked Agency قياس أدائك وتضمن موثوقيته: GA4 وGoogle Tag Manager وتحويلات Google Ads وMeta وتتبع العملاء حتى البيع ولوحات القيادة. تعرف أي القنوات تجلب فعلا الطلبات والمبيعات، ببيانات تملكها.',
  ),
  111: L(
    'Hooked Agency gère vos campagnes Facebook et Instagram Ads au Maroc pour générer des leads et des ventes : ciblage, créations, formulaires instantanés, publicités vers WhatsApp et API de conversions. Les campagnes sont optimisées sur le coût par résultat et suivies dans un rapport mensuel.',
    'Hooked Agency runs your Facebook and Instagram Ads in Morocco to generate leads and sales: targeting, creatives, instant forms, click-to-WhatsApp ads and the Conversions API. Campaigns are optimised on cost per result and tracked in a monthly report.',
    'تدير Hooked Agency حملاتك على فيسبوك وإنستغرام في المغرب لجلب العملاء والمبيعات: الاستهداف والتصاميم والنماذج الفورية والإعلانات نحو واتساب وواجهة التحويلات. تُحسَّن الحملات حسب تكلفة النتيجة وتُتابع في تقرير شهري.',
  ),
  112: L(
    'Hooked Agency crée, migre et optimise vos boutiques Shopify pour le Maroc et l’international : thème, paiement et livraison, SEO, vitesse et tunnel de commande. Vous recevez une boutique prête à vendre, documentée et administrable par votre équipe.',
    'Hooked Agency builds, migrates and optimises Shopify stores for Morocco and international markets: theme, payment and delivery, SEO, speed and checkout. You get a store ready to sell, documented and manageable by your team.',
    'تنشئ Hooked Agency متاجر Shopify وتنقلها وتحسنها للمغرب وللأسواق الدولية: القالب والدفع والتوصيل والسيو والسرعة ومسار الطلب. تحصل على متجر جاهز للبيع وموثق ويمكن لفريقك إدارته.',
  ),
  113: L(
    'Hooked Agency construit votre identité de marque : plateforme de marque, logo, charte graphique et déclinaisons sur le site, les réseaux sociaux et les supports imprimés. Vous recevez les fichiers sources et un guide d’utilisation pour garder une image cohérente.',
    'Hooked Agency builds your brand identity: brand platform, logo, visual guidelines and applications on your website, social media and print. You receive the source files and a usage guide to keep a consistent image.',
    'تبني Hooked Agency هوية علامتك: منصة العلامة والشعار والميثاق الجرافيكي وتطبيقاتها على الموقع ووسائل التواصل والمطبوعات. تحصل على الملفات الأصلية ودليل استعمال للحفاظ على صورة منسجمة.',
  ),
}

export const SERVICE_PRIMARY_KEYWORD: Record<number, L3> = {
  101: L('stratégie digitale', 'digital strategy agency morocco', 'استراتيجية رقمية'),
  102: L('agence de publicité digitale', 'digital advertising agency morocco', 'وكالة إعلانات رقمية'),
  103: L('agence seo maroc', 'seo agency morocco', 'وكالة سيو المغرب'),
  104: L('gestion réseaux sociaux', 'social media management morocco', 'إدارة وسائل التواصل الاجتماعي'),
  105: L('création site web maroc', 'web design agency morocco', 'تصميم مواقع الانترنت المغرب'),
  106: L('production vidéo maroc', 'video production morocco', 'إنتاج فيديو المغرب'),
  107: L('tracking ga4', 'analytics tracking agency', 'تتبع التحويلات'),
  108: L('agence intelligence artificielle maroc', 'ai agency morocco', 'وكالة ذكاء اصطناعي'),
  109: L('agence geo', 'geo agency', 'الظهور في محركات الذكاء الاصطناعي'),
  110: L('agence google ads maroc', 'google ads agency morocco', 'وكالة إعلانات جوجل'),
  111: L('agence facebook ads maroc', 'facebook ads agency morocco', 'وكالة إعلانات فيسبوك'),
  112: L('agence shopify maroc', 'shopify agency morocco', 'وكالة شوبيفاي'),
  113: L('agence branding maroc', 'branding agency morocco', 'وكالة هوية بصرية'),
  114: L('agence de communication maroc', 'communication agency morocco', 'وكالة تواصل المغرب'),
  115: L('agence e-commerce maroc', 'ecommerce agency morocco', 'وكالة تجارة إلكترونية'),
}

export const SERVICE_SEO: Record<number, { title: L3; description: L3 }> = {
  107: {
    title: L('Tracking GA4, GTM et attribution au Maroc | Hooked Agency', 'GA4, GTM tracking and attribution in Morocco | Hooked', 'تتبع GA4 وGTM وإسناد النتائج في المغرب | Hooked Agency'),
    description: L(
      'Installation et audit GA4, Google Tag Manager, conversions Google Ads et Meta, suivi des leads jusqu’à la vente et tableaux de bord. Demandez un diagnostic.',
      'GA4 and Google Tag Manager set-up and audit, Google Ads and Meta conversions, lead tracking through to sale and dashboards. Request a diagnosis today.',
      'تثبيت وتدقيق GA4 وGoogle Tag Manager وتحويلات Google Ads وMeta وتتبع العملاء حتى البيع ولوحات القيادة مع Hooked Agency. اطلب تشخيصا لقياس أدائك.',
    ),
  },
}

export const CITY_SEO: Record<string, { title: L3; description: L3 }> = {
  'agence-marketing-agadir': {
    title: L('Agence marketing digital à Agadir | Hooked Agency', 'Digital marketing agency in Agadir | Hooked Agency', 'وكالة تسويق رقمي في أكادير | Hooked Agency'),
    description: L(
      'Hooked Agency, basée à Casablanca, accompagne les entreprises d’Agadir : SEO, Google Ads, réseaux sociaux et sites web pour le tourisme et l’agro-industrie.',
      'Hooked Agency, based in Casablanca, supports Agadir businesses: SEO, Google Ads, social media and websites for tourism and agribusiness companies.',
      'ترافق Hooked Agency، المقيمة في الدار البيضاء، شركات أكادير: السيو وإعلانات Google ووسائل التواصل والمواقع لقطاعي السياحة والصناعة الفلاحية.',
    ),
  },
  'agence-marketing-dakhla': {
    title: L('Agence marketing digital pour Dakhla | Hooked Agency', 'Digital marketing agency for Dakhla | Hooked Agency', 'وكالة تسويق رقمي للداخلة | Hooked Agency'),
    description: L(
      'Hooked Agency, basée à Casablanca, accompagne à distance les entreprises de Dakhla : visibilité Google, réseaux sociaux et sites pour le tourisme et la pêche.',
      'Hooked Agency, based in Casablanca, supports Dakhla businesses remotely: Google visibility, social media and websites for tourism and fisheries.',
      'ترافق Hooked Agency، المقيمة في الدار البيضاء، شركات الداخلة عن بعد: الظهور على Google ووسائل التواصل والمواقع لقطاعي السياحة والصيد البحري.',
    ),
  },
}

export const LOCAL_FIXES: Record<string, { directAnswer: L3; title: L3; description: L3 }> = {
  'agence-de-communication-casablanca': {
    directAnswer: L(
      'Hooked Agency est une agence de communication basée au Technopark de Casablanca. Elle accompagne les entreprises casablancaises sur la stratégie de communication, l’identité de marque, les contenus, les réseaux sociaux et les campagnes digitales, avec une équipe joignable sur place et un reporting mensuel.',
      'Hooked Agency is a communication agency based at the Casablanca Technopark. It supports Casablanca businesses with communication strategy, brand identity, content, social media and digital campaigns, with a team you can meet locally and monthly reporting.',
      'Hooked Agency وكالة تواصل مقرها تكنوبارك الدار البيضاء. ترافق شركات الدار البيضاء في استراتيجية التواصل والهوية البصرية والمحتوى ووسائل التواصل الاجتماعي والحملات الرقمية، مع فريق يمكن لقاؤه في عين المكان وتقرير شهري.',
    ),
    title: L('Agence de communication à Casablanca | Hooked Agency', 'Communication agency in Casablanca | Hooked Agency', 'وكالة تواصل في الدار البيضاء | Hooked Agency'),
    description: L(
      'Agence de communication au Technopark de Casablanca : stratégie, identité de marque, contenus, réseaux sociaux et campagnes digitales. Demandez un devis.',
      'Communication agency at the Casablanca Technopark: strategy, brand identity, content, social media and digital campaigns. Request a quote from our team.',
      'وكالة تواصل في تكنوبارك الدار البيضاء: الاستراتيجية والهوية البصرية والمحتوى ووسائل التواصل الاجتماعي والحملات الرقمية. اطلب عرض سعر من Hooked Agency.',
    ),
  },
}

export const PAGE_AR_META: Record<string, string> = {
  realisations: 'أعمال Hooked Agency: مشاريع في التسويق الرقمي والمواقع والمحتوى تُنشر بعد موافقة كل عميل كتابيا. اكتشف طريقة عملنا واطلب عرض سعر.',
  references: 'مراجع Hooked Agency: الشركات التي رافقناها في التسويق الرقمي، تُنشر فقط بعد موافقتها الكتابية. تعرف على قطاعاتنا واطلب عرض سعر.',
}
