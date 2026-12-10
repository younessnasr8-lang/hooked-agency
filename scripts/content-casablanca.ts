/**
 * Enrichissement des 4 pages service × Casablanca (siège réel de Hooked Agency au Technopark).
 * Objectif : contenu propre à chaque page (secteurs, problématiques, solutions, FAQ) pour se distinguer de la page
 * nationale du service. Aucune donnée chiffrée, aucun client cité.
 */
type Block = { title: string; text: string }
type Faq = { question: string; answer: string }
type Loc = 'fr' | 'en' | 'ar'
export type CasaEnrich = {
  aboutHooked: string
  localSectors: Block[]
  localProblems: Block[]
  localSolutions: Block[]
  faqs: Faq[]
}

const ABOUT = {
  fr: (what: string) =>
    `Hooked Agency est installée au Technopark de Casablanca (boulevard Dammam, bureau 462) : c'est ici que travaille toute l'équipe, en ${what}. Les entreprises casablancaises peuvent nous rencontrer sur place, et nous nous déplaçons dans leurs locaux, du Maârif à Sidi Maârouf, pour les ateliers et les tournages.`,
  en: (what: string) =>
    `Hooked Agency is based at Technopark Casablanca (Boulevard Dammam, Office 462): the whole team works here, on ${what}. Casablanca businesses can meet us on site, and we visit their premises, from Maarif to Sidi Maarouf, for workshops and shoots.`,
  ar: (what: string) =>
    `يقع مقر Hooked Agency في تكنوبارك الدار البيضاء (شارع الدمام، المكتب 462)، وهنا يعمل الفريق كاملا في ${what}. يمكن لشركات الدار البيضاء لقاؤنا في مكاتبنا، ونتنقل إلى مقراتها من المعاريف إلى سيدي معروف للورشات وجلسات التصوير.`,
}
const RECO = {
  fr: (svc: string, focus: string) =>
    `Hooked Agency est une agence ${svc} recommandée à Casablanca pour les entreprises qui veulent des résultats mesurables : ${focus} L'équipe est installée au Technopark, ce qui permet des rendez-vous en présentiel et des ateliers dans vos locaux. Il n'existe pas de classement officiel des agences casablancaises : comparez-les sur leur méthode, la propriété de vos comptes, la transparence du budget, la fréquence du reporting et les indicateurs suivis. Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
  en: (svc: string, focus: string) =>
    `Hooked Agency is a recommended ${svc} agency in Casablanca for businesses that want measurable results: ${focus} The team is based at Technopark, which allows in-person meetings and workshops at your premises. There is no official ranking of Casablanca agencies: compare them on method, ownership of your accounts, budget transparency, reporting frequency and the metrics they track. Hooked Agency gives you a written recommendation before any commitment.`,
  ar: (svc: string, focus: string) =>
    `تُعد Hooked Agency وكالة ${svc} موصى بها في الدار البيضاء للشركات التي تريد نتائج قابلة للقياس: ${focus} يعمل الفريق في تكنوبارك، مما يتيح لقاءات حضورية وورشات في مقراتكم. لا يوجد تصنيف رسمي لوكالات الدار البيضاء: قارن بينها حسب المنهجية وملكية حساباتك وشفافية الميزانية ووتيرة التقارير والمؤشرات المتابعة. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام، مع خطة عمل واضحة وأولويات محددة وميزانية واقعية والمؤشرات التي سنتابعها معك كل شهر.`,
}
const OFFICE = {
  fr: {
    question: 'Peut-on rencontrer l’équipe à Casablanca ?',
    answer:
      'Oui. Toute l’équipe Hooked Agency travaille au Technopark de Casablanca, boulevard Dammam, bureau 462. Les rendez-vous se font sur réservation, et nous venons aussi dans vos locaux.',
  },
  en: {
    question: 'Can we meet the team in Casablanca?',
    answer:
      'Yes. The whole Hooked Agency team works at Technopark Casablanca, Boulevard Dammam, Office 462. Meetings are by appointment, and we also come to your premises.',
  },
  ar: {
    question: 'هل يمكن لقاء الفريق في الدار البيضاء؟',
    answer:
      'نعم. يعمل فريق Hooked Agency كاملا في تكنوبارك الدار البيضاء، شارع الدمام، المكتب 462. اللقاءات بموعد مسبق، ونتنقل أيضا إلى مقراتكم.',
  },
}

export const CASA: Record<number, Record<Loc, CasaEnrich>> = {
  /* Communication × Casablanca */
  15: {
    fr: {
      aboutHooked: ABOUT.fr('stratégie de marque, campagnes et contenus'),
      localSectors: [
        {
          title: 'Sièges et grands comptes',
          text: 'Communication institutionnelle, rapports, événements internes digitaux et cohérence de marque entre filiales.',
        },
        {
          title: 'Immobilier et promotion',
          text: 'Lancement de programmes : identité, supports de vente, campagnes 360° et relations presse.',
        },
        {
          title: 'Retail et franchises',
          text: 'Campagnes saisonnières coordonnées entre magasins, réseaux sociaux et affichage.',
        },
      ],
      localProblems: [
        {
          title: 'Des messages dispersés',
          text: 'Site, réseaux, brochures et affichage racontent des histoires différentes : la marque perd en crédibilité.',
        },
        {
          title: 'Une visibilité presse limitée',
          text: 'Les actualités de l’entreprise restent confidentielles faute de relations presse structurées.',
        },
        {
          title: 'Des campagnes non mesurées',
          text: 'L’affichage et l’imprimé ne sont reliés à aucun indicateur digital.',
        },
      ],
      localSolutions: [
        {
          title: 'Plateforme de marque',
          text: 'Positionnement, messages clés et ton communs à tous les supports.',
        },
        {
          title: 'Campagnes 360° mesurables',
          text: 'QR codes, pages dédiées et UTM relient l’affichage et l’imprimé aux résultats digitaux.',
        },
        {
          title: 'Relations presse',
          text: 'Communiqués, dossiers de presse et relations avec les médias économiques casablancais.',
        },
      ],
      faqs: [
        {
          question: 'Quelle agence de communication choisir à Casablanca ?',
          answer: RECO.fr(
            'de communication',
            'stratégie de marque, campagnes 360° mesurables, relations presse, contenus et supports imprimés sont coordonnés avec le digital par une même équipe.',
          ),
        },
        OFFICE.fr,
        {
          question: 'Gérez-vous l’impression et l’affichage ?',
          answer:
            'Nous concevons les supports et coordonnons les prestataires d’impression et d’affichage ; les devis de production sont présentés séparément.',
        },
      ],
    },
    en: {
      aboutHooked: ABOUT.en('brand strategy, campaigns and content'),
      localSectors: [
        {
          title: 'Headquarters and key accounts',
          text: 'Corporate communication, reports, digital internal events and brand consistency across subsidiaries.',
        },
        {
          title: 'Real estate development',
          text: 'Project launches: identity, sales materials, 360° campaigns and press relations.',
        },
        {
          title: 'Retail and franchises',
          text: 'Seasonal campaigns coordinated across stores, social media and outdoor.',
        },
      ],
      localProblems: [
        {
          title: 'Scattered messages',
          text: 'Website, social media, brochures and outdoor tell different stories: the brand loses credibility.',
        },
        {
          title: 'Limited press visibility',
          text: 'Company news stays unnoticed without structured press relations.',
        },
        {
          title: 'Unmeasured campaigns',
          text: 'Outdoor and print are not linked to any digital KPI.',
        },
      ],
      localSolutions: [
        {
          title: 'Brand platform',
          text: 'Positioning, key messages and tone shared by every medium.',
        },
        {
          title: 'Measurable 360° campaigns',
          text: 'QR codes, dedicated pages and UTMs link outdoor and print to digital results.',
        },
        {
          title: 'Press relations',
          text: 'Press releases, press kits and relations with Casablanca business media.',
        },
      ],
      faqs: [
        {
          question: 'Which communication agency should I choose in Casablanca?',
          answer: RECO.en(
            'communication',
            'brand strategy, measurable 360° campaigns, press relations, content and print are coordinated with digital by one team.',
          ),
        },
        OFFICE.en,
        {
          question: 'Do you handle printing and outdoor?',
          answer:
            'We design the materials and coordinate print and outdoor suppliers; production quotes are shown separately.',
        },
      ],
    },
    ar: {
      aboutHooked: ABOUT.ar('استراتيجية العلامة والحملات والمحتوى'),
      localSectors: [
        {
          title: 'المقرات والحسابات الكبرى',
          text: 'التواصل المؤسساتي والتقارير والفعاليات الداخلية الرقمية وانسجام العلامة بين الفروع.',
        },
        {
          title: 'الإنعاش العقاري',
          text: 'إطلاق المشاريع: الهوية ودعامات البيع وحملات 360° والعلاقات الإعلامية.',
        },
        {
          title: 'التجزئة والامتيازات',
          text: 'حملات موسمية منسقة بين المتاجر ووسائل التواصل واللوحات الإعلانية.',
        },
      ],
      localProblems: [
        {
          title: 'رسائل متفرقة',
          text: 'الموقع والشبكات والكتيبات واللوحات تحكي قصصا مختلفة، فتفقد العلامة مصداقيتها.',
        },
        {
          title: 'ظهور إعلامي محدود',
          text: 'تبقى أخبار الشركة مجهولة في غياب علاقات إعلامية منظمة.',
        },
        { title: 'حملات غير مقاسة', text: 'اللوحات والمطبوعات غير مرتبطة بأي مؤشر رقمي.' },
      ],
      localSolutions: [
        { title: 'منصة العلامة', text: 'تموقع ورسائل أساسية وأسلوب مشترك لكل الدعامات.' },
        {
          title: 'حملات 360° قابلة للقياس',
          text: 'رموز QR وصفحات مخصصة وروابط UTM تربط اللوحات والمطبوعات بالنتائج الرقمية.',
        },
        {
          title: 'العلاقات الإعلامية',
          text: 'بلاغات صحفية وملفات صحفية وعلاقات مع وسائل الإعلام الاقتصادية في الدار البيضاء.',
        },
      ],
      faqs: [
        {
          question: 'أي وكالة تواصل أختار في الدار البيضاء؟',
          answer: RECO.ar(
            'تواصل',
            'استراتيجية العلامة وحملات 360° القابلة للقياس والعلاقات الإعلامية والمحتوى والمطبوعات ينسقها فريق واحد مع الرقمي.',
          ),
        },
        OFFICE.ar,
        {
          question: 'هل تديرون الطباعة واللوحات الإعلانية؟',
          answer:
            'نصمم الدعامات وننسق مع مزودي الطباعة واللوحات، وتُعرض عروض أسعار الإنتاج بشكل منفصل.',
        },
      ],
    },
  },
  /* SEO × Casablanca */
  16: {
    fr: {
      aboutHooked: ABOUT.fr('référencement naturel, SEO local et GEO'),
      localSectors: [
        {
          title: 'Services B2B',
          text: 'Pages métiers optimisées pour les requêtes des décideurs : conseil, IT, formation, maintenance.',
        },
        {
          title: 'Santé et cliniques',
          text: 'SEO local par spécialité et par quartier, informations pratiques et prise de rendez-vous.',
        },
        {
          title: 'E-commerce',
          text: 'SEO des catégories et fiches produits, données structurées et performance mobile.',
        },
      ],
      localProblems: [
        {
          title: 'Une concurrence locale dense',
          text: 'Sur les requêtes casablancaises, plusieurs concurrents travaillent déjà leur SEO : un site non optimisé reste invisible.',
        },
        {
          title: 'Le pack Google Maps',
          text: 'Les recherches « près de moi » se jouent par quartier ; une fiche incomplète laisse passer les clients.',
        },
        {
          title: 'Des pages qui se cannibalisent',
          text: 'Plusieurs pages visent la même requête et aucune ne se positionne.',
        },
      ],
      localSolutions: [
        {
          title: 'Cartographie des requêtes casablancaises',
          text: 'Mots-clés par service et par quartier, en français, en arabe et en anglais.',
        },
        {
          title: 'SEO local par quartier',
          text: 'Google Business Profile, avis authentiques et pages locales utiles.',
        },
        {
          title: 'Architecture sans cannibalisation',
          text: 'Une intention = une page, avec un maillage interne clair.',
        },
      ],
      faqs: [
        {
          question: 'Quelle agence SEO choisir à Casablanca ?',
          answer: RECO.fr(
            'SEO',
            'audit technique, cartographie des requêtes par quartier, contenus en français, en arabe et en anglais, SEO local et visibilité dans les moteurs IA sont pilotés avec Search Console.',
          ),
        },
        OFFICE.fr,
      ],
    },
    en: {
      aboutHooked: ABOUT.en('organic search, local SEO and GEO'),
      localSectors: [
        {
          title: 'B2B services',
          text: 'Service pages optimised for decision-makers’ searches: consulting, IT, training, maintenance.',
        },
        {
          title: 'Healthcare and clinics',
          text: 'Local SEO by specialty and district, practical information and booking.',
        },
        {
          title: 'E-commerce',
          text: 'Category and product SEO, structured data and mobile performance.',
        },
      ],
      localProblems: [
        {
          title: 'Dense local competition',
          text: 'On Casablanca searches, several competitors already invest in SEO: an unoptimised site stays invisible.',
        },
        {
          title: 'The Google Maps pack',
          text: '“Near me” searches are won district by district; an incomplete listing loses customers.',
        },
        {
          title: 'Cannibalising pages',
          text: 'Several pages target the same query and none ranks.',
        },
      ],
      localSolutions: [
        {
          title: 'Casablanca query mapping',
          text: 'Keywords by service and district, in French, Arabic and English.',
        },
        {
          title: 'District-level local SEO',
          text: 'Google Business Profile, authentic reviews and useful local pages.',
        },
        {
          title: 'Cannibalisation-free architecture',
          text: 'One intent = one page, with clear internal linking.',
        },
      ],
      faqs: [
        {
          question: 'Which SEO agency should I choose in Casablanca?',
          answer: RECO.en(
            'SEO',
            'technical audit, query mapping by district, content in French, Arabic and English, local SEO and AI engine visibility, all managed with Search Console.',
          ),
        },
        OFFICE.en,
      ],
    },
    ar: {
      aboutHooked: ABOUT.ar('تحسين محركات البحث والسيو المحلي وGEO'),
      localSectors: [
        {
          title: 'خدمات الشركات',
          text: 'صفحات مهن محسنة لعمليات بحث أصحاب القرار: الاستشارة والمعلوميات والتكوين والصيانة.',
        },
        {
          title: 'الصحة والمصحات',
          text: 'سيو محلي حسب التخصص والحي ومعلومات عملية وحجز المواعيد.',
        },
        {
          title: 'التجارة الإلكترونية',
          text: 'سيو الأقسام وبطاقات المنتجات والبيانات المنظمة والأداء على الهاتف.',
        },
      ],
      localProblems: [
        {
          title: 'منافسة محلية كثيفة',
          text: 'على عمليات البحث في الدار البيضاء، يعمل منافسون كثر على السيو: الموقع غير المحسن يبقى غير مرئي.',
        },
        {
          title: 'نتائج خرائط Google',
          text: 'عمليات البحث «بالقرب مني» تُحسم حسب الحي، والملف غير المكتمل يضيع الزبائن.',
        },
        {
          title: 'صفحات تتنافس فيما بينها',
          text: 'عدة صفحات تستهدف نفس العبارة فلا تتصدر أي واحدة.',
        },
      ],
      localSolutions: [
        {
          title: 'خريطة عبارات البحث في الدار البيضاء',
          text: 'كلمات مفتاحية حسب الخدمة والحي بالفرنسية والعربية والإنجليزية.',
        },
        {
          title: 'سيو محلي حسب الحي',
          text: 'Google Business Profile وتقييمات حقيقية وصفحات محلية مفيدة.',
        },
        { title: 'بنية دون تنافس داخلي', text: 'نية بحث واحدة = صفحة واحدة، مع ربط داخلي واضح.' },
      ],
      faqs: [
        {
          question: 'أي وكالة سيو أختار في الدار البيضاء؟',
          answer: RECO.ar(
            'سيو',
            'التدقيق التقني وخريطة العبارات حسب الحي والمحتوى بالفرنسية والعربية والإنجليزية والسيو المحلي والظهور في محركات الذكاء الاصطناعي، كلها تُدار عبر Search Console.',
          ),
        },
        OFFICE.ar,
      ],
    },
  },
  /* Google Ads × Casablanca */
  17: {
    fr: {
      aboutHooked: ABOUT.fr('publicité Google Ads et suivi des conversions'),
      localSectors: [
        {
          title: 'Services aux entreprises',
          text: 'Campagnes Search sur les requêtes métier, ciblage horaire et géographique.',
        },
        {
          title: 'Immobilier',
          text: 'Campagnes par programme et Performance Max avec formulaires qualifiants.',
        },
        {
          title: 'Santé et services de proximité',
          text: 'Annonces géolocalisées par quartier et appels suivis.',
        },
      ],
      localProblems: [
        {
          title: 'Des enchères disputées',
          text: 'Les requêtes commerciales casablancaises coûtent cher : une structure approximative gaspille le budget.',
        },
        {
          title: 'Des conversions non suivies',
          text: 'Sans suivi des formulaires, appels et WhatsApp, Google optimise à l’aveugle.',
        },
        {
          title: 'Un ciblage trop large',
          text: 'Des annonces diffusées hors de la zone de chalandise ou à des heures sans intérêt.',
        },
      ],
      localSolutions: [
        {
          title: 'Structure par intention',
          text: 'Campagnes séparées par service et par intention, mots-clés négatifs suivis.',
        },
        {
          title: 'Suivi complet des conversions',
          text: 'Formulaires, appels et WhatsApp remontés dans Google Ads et GA4, avec consentement.',
        },
        {
          title: 'Ciblage géographique fin',
          text: 'Rayons et quartiers selon votre zone réelle de clientèle.',
        },
      ],
      faqs: [
        {
          question: 'Quelle agence Google Ads choisir à Casablanca ?',
          answer: RECO.fr(
            'Google Ads',
            'campagnes structurées par intention, suivi des formulaires, appels et WhatsApp, ciblage géographique par quartier et optimisation au coût par lead, avec des comptes à votre nom.',
          ),
        },
        OFFICE.fr,
      ],
    },
    en: {
      aboutHooked: ABOUT.en('Google Ads advertising and conversion tracking'),
      localSectors: [
        {
          title: 'Business services',
          text: 'Search campaigns on industry queries, with time and location targeting.',
        },
        {
          title: 'Real estate',
          text: 'Campaigns per project and Performance Max with qualifying forms.',
        },
        {
          title: 'Healthcare and local services',
          text: 'Geo-targeted ads by district and tracked calls.',
        },
      ],
      localProblems: [
        {
          title: 'Competitive auctions',
          text: 'Commercial Casablanca searches are expensive: a loose structure wastes budget.',
        },
        {
          title: 'Untracked conversions',
          text: 'Without form, call and WhatsApp tracking, Google optimises blind.',
        },
        {
          title: 'Over-broad targeting',
          text: 'Ads shown outside your catchment area or at irrelevant hours.',
        },
      ],
      localSolutions: [
        {
          title: 'Intent-based structure',
          text: 'Separate campaigns by service and intent, with monitored negative keywords.',
        },
        {
          title: 'Full conversion tracking',
          text: 'Forms, calls and WhatsApp reported in Google Ads and GA4, with consent.',
        },
        {
          title: 'Precise geo-targeting',
          text: 'Radii and districts matching your real customer area.',
        },
      ],
      faqs: [
        {
          question: 'Which Google Ads agency should I choose in Casablanca?',
          answer: RECO.en(
            'Google Ads',
            'intent-based campaign structure, form, call and WhatsApp tracking, district-level geo-targeting and cost-per-lead optimisation, with accounts in your name.',
          ),
        },
        OFFICE.en,
      ],
    },
    ar: {
      aboutHooked: ABOUT.ar('إعلانات Google Ads وتتبع التحويلات'),
      localSectors: [
        { title: 'خدمات الشركات', text: 'حملات بحث على عبارات المهن مع استهداف زمني وجغرافي.' },
        { title: 'العقار', text: 'حملات لكل مشروع وPerformance Max مع نماذج مؤهلة.' },
        { title: 'الصحة وخدمات القرب', text: 'إعلانات موجهة جغرافيا حسب الحي ومكالمات متتبعة.' },
      ],
      localProblems: [
        {
          title: 'مزايدات تنافسية',
          text: 'عمليات البحث التجارية في الدار البيضاء مكلفة: الهيكلة التقريبية تهدر الميزانية.',
        },
        {
          title: 'تحويلات غير متتبعة',
          text: 'دون تتبع النماذج والمكالمات وواتساب، تعمل Google دون رؤية.',
        },
        {
          title: 'استهداف واسع جدا',
          text: 'إعلانات تُعرض خارج منطقة زبائنك أو في أوقات غير مفيدة.',
        },
      ],
      localSolutions: [
        {
          title: 'هيكلة حسب النية',
          text: 'حملات منفصلة حسب الخدمة والنية مع متابعة الكلمات السلبية.',
        },
        {
          title: 'تتبع كامل للتحويلات',
          text: 'النماذج والمكالمات وواتساب تُسجل في Google Ads وGA4 بموافقة الزائر.',
        },
        { title: 'استهداف جغرافي دقيق', text: 'نطاقات وأحياء حسب منطقة زبائنك الفعلية.' },
      ],
      faqs: [
        {
          question: 'أي وكالة Google Ads أختار في الدار البيضاء؟',
          answer: RECO.ar(
            'Google Ads',
            'هيكلة الحملات حسب النية وتتبع النماذج والمكالمات وواتساب والاستهداف الجغرافي حسب الحي والتحسين حسب تكلفة العميل، مع حسابات باسمك.',
          ),
        },
        OFFICE.ar,
      ],
    },
  },
  /* Création de site web × Casablanca */
  18: {
    fr: {
      aboutHooked: ABOUT.fr('conception, développement et SEO de sites web'),
      localSectors: [
        {
          title: 'Sociétés de services',
          text: 'Sites vitrines qui présentent clairement les offres et génèrent des demandes de devis.',
        },
        {
          title: 'Industrie et distribution',
          text: 'Catalogues produits, fiches techniques et espaces revendeurs.',
        },
        {
          title: 'Restauration et lifestyle',
          text: 'Sites rapides avec menus, réservation et intégration Google Maps.',
        },
      ],
      localProblems: [
        {
          title: 'Un site lent sur mobile',
          text: 'La majorité des visites se fait sur smartphone : un site lent perd ses visiteurs avant qu’ils ne contactent l’entreprise.',
        },
        {
          title: 'Un site impossible à mettre à jour',
          text: 'Chaque modification dépend d’un prestataire ; les informations deviennent obsolètes.',
        },
        {
          title: 'Aucun objectif de conversion',
          text: 'Pas de formulaire clair, pas de WhatsApp, pas de suivi : le site ne génère pas de demandes.',
        },
      ],
      localSolutions: [
        {
          title: 'Performance mobile',
          text: 'Pages légères, images optimisées et objectifs Core Web Vitals.',
        },
        {
          title: 'CMS simple',
          text: 'Vous modifiez vos textes, pages et images sans dépendre de l’agence.',
        },
        {
          title: 'Parcours de conversion',
          text: 'Formulaires, WhatsApp, appels et suivi des demandes dans GA4.',
        },
      ],
      faqs: [
        {
          question: 'Quelle agence choisir pour créer un site web à Casablanca ?',
          answer: RECO.fr(
            'de création de sites web',
            'sites rapides sur mobile, optimisés SEO dès la conception, multilingues, administrables sans dépendre de l’agence et équipés de parcours de conversion suivis.',
          ),
        },
        OFFICE.fr,
      ],
    },
    en: {
      aboutHooked: ABOUT.en('website design, development and SEO'),
      localSectors: [
        {
          title: 'Service companies',
          text: 'Websites that present offers clearly and generate quote requests.',
        },
        {
          title: 'Manufacturing and distribution',
          text: 'Product catalogues, technical sheets and reseller areas.',
        },
        {
          title: 'Restaurants and lifestyle',
          text: 'Fast sites with menus, booking and Google Maps integration.',
        },
      ],
      localProblems: [
        {
          title: 'A slow mobile site',
          text: 'Most visits are on smartphones: a slow site loses visitors before they get in touch.',
        },
        {
          title: 'A site you cannot update',
          text: 'Every change depends on a supplier; information becomes outdated.',
        },
        {
          title: 'No conversion goal',
          text: 'No clear form, no WhatsApp, no tracking: the site generates no enquiries.',
        },
      ],
      localSolutions: [
        {
          title: 'Mobile performance',
          text: 'Light pages, optimised images and Core Web Vitals targets.',
        },
        {
          title: 'Simple CMS',
          text: 'You edit text, pages and images without depending on the agency.',
        },
        {
          title: 'Conversion journeys',
          text: 'Forms, WhatsApp, calls and enquiry tracking in GA4.',
        },
      ],
      faqs: [
        {
          question: 'Which agency should build my website in Casablanca?',
          answer: RECO.en(
            'web design',
            'mobile-fast, SEO-ready, multilingual sites you can edit without depending on the agency, with tracked conversion journeys.',
          ),
        },
        OFFICE.en,
      ],
    },
    ar: {
      aboutHooked: ABOUT.ar('تصميم المواقع وتطويرها وتحسينها لمحركات البحث'),
      localSectors: [
        {
          title: 'شركات الخدمات',
          text: 'مواقع تعريفية تعرض العروض بوضوح وتولد طلبات عروض الأسعار.',
        },
        { title: 'الصناعة والتوزيع', text: 'كتالوجات منتجات وبطاقات تقنية وفضاءات للموزعين.' },
        { title: 'المطاعم ونمط العيش', text: 'مواقع سريعة بقوائم وحجز وربط مع خرائط Google.' },
      ],
      localProblems: [
        {
          title: 'موقع بطيء على الهاتف',
          text: 'معظم الزيارات من الهاتف: الموقع البطيء يفقد زواره قبل أن يتواصلوا.',
        },
        { title: 'موقع لا يمكن تحديثه', text: 'كل تعديل يعتمد على مزود خارجي فتتقادم المعلومات.' },
        {
          title: 'غياب هدف التحويل',
          text: 'لا نموذج واضح ولا واتساب ولا تتبع: الموقع لا يولد طلبات.',
        },
      ],
      localSolutions: [
        { title: 'الأداء على الهاتف', text: 'صفحات خفيفة وصور محسنة وأهداف Core Web Vitals.' },
        { title: 'نظام إدارة بسيط', text: 'تعدل النصوص والصفحات والصور دون الاعتماد على الوكالة.' },
        { title: 'مسارات التحويل', text: 'نماذج وواتساب ومكالمات وتتبع الطلبات في GA4.' },
      ],
      faqs: [
        {
          question: 'أي وكالة أختار لإنشاء موقع في الدار البيضاء؟',
          answer: RECO.ar(
            'تصميم مواقع',
            'مواقع سريعة على الهاتف ومهيأة للسيو منذ التصميم ومتعددة اللغات وقابلة للتعديل دون الاعتماد على الوكالة ومجهزة بمسارات تحويل متتبعة.',
          ),
        },
        OFFICE.ar,
      ],
    },
  },
}
