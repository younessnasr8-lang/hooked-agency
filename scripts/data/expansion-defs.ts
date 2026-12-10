/**
 * Référentiels de l'analyse d'expansion (10/12/2026) : 49 sous-services proposés, 6 villes prioritaires, 18 secteurs.
 * Les pondérations qualitatives (valeur d'un lead, poids économique, contraintes) sont des HYPOTHÈSES Hooked
 * à valider ; les volumes viennent uniquement de Keyword Planner (fourchettes).
 */
export type SubDef = { service: number; title: string; en: string; ar: string; re: RegExp; link?: string; note?: string; geo: string }

export const PROPOSED_SUBSERVICES: SubDef[] = [
  // 101 Stratégie digitale
  { service: 101, title: 'Audit marketing digital', en: 'Digital marketing audit', ar: 'تدقيق التسويق الرقمي', re: /audit (marketing|digital|webmarketing|de visibilit)|marketing audit|digital (marketing )?audit|تدقيق (تسويق|التسويق)/i, geo: 'Comment faire auditer ma stratégie marketing digital au Maroc ?' },
  { service: 101, title: 'Plan marketing annuel', en: 'Annual marketing plan', ar: 'خطة تسويق سنوية', re: /plan (marketing|de communication digital|d.action marketing)|marketing plan|خطة (تسويق|التسويق)/i, geo: 'Qui peut m’aider à construire un plan marketing digital annuel ?' },
  { service: 101, title: 'Personas et parcours client', en: 'Personas and customer journey', ar: 'الشخصيات ومسار العميل', re: /\bpersonas?\b|parcours client|customer journey|buyer journey|رحلة العميل/i, geo: 'Comment définir mes personas et mon parcours client ?' },
  { service: 101, title: 'Benchmark concurrentiel', en: 'Competitive benchmark', ar: 'تحليل المنافسين', re: /benchmark|analyse (de la )?concurren|competitor analysis|competitive analysis|تحليل المنافس/i, geo: 'Comment analyser la présence digitale de mes concurrents au Maroc ?' },
  { service: 101, title: 'Plan média', en: 'Media plan', ar: 'خطة إعلامية', re: /plan m[ée]dia|media plan|media buying|achat m[ée]dia|خطة إعلامية/i, link: '/fr/publicite-digitale', geo: 'Quel plan média digital pour lancer une marque au Maroc ?' },
  // 114 Agence de communication
  { service: 114, title: 'Stratégie de communication', en: 'Communication strategy', ar: 'استراتيجية التواصل', re: /strat[ée]gie de communication|communication strategy|استراتيجية (التواصل|الاتصال)/i, geo: 'Quelle agence pour définir ma stratégie de communication au Maroc ?' },
  { service: 114, title: 'Relations presse', en: 'Press relations', ar: 'العلاقات الصحفية', re: /relations? presse|press relations|public relations|relations publiques|communiqu[ée] de presse|press release|العلاقات العامة|علاقات عامة/i, geo: 'Quelle agence de relations presse au Maroc ?' },
  { service: 114, title: 'Communication corporate et institutionnelle', en: 'Corporate communication', ar: 'التواصل المؤسسي', re: /communication (corporate|institutionnelle|interne|financi[èe]re)|corporate communication|internal communication|التواصل المؤسسي/i, geo: 'Qui accompagne la communication corporate d’une entreprise au Maroc ?' },
  { service: 114, title: 'Supports print et PLV', en: 'Print and POS materials', ar: 'المطبوعات وأدوات نقاط البيع', re: /\bplv\b|\bprint\b|imprimerie|flyers?|brochure|kakemono|signal[ée]tique|roll.?up|مطبوعات/i, geo: 'Où faire concevoir mes supports print et PLV à Casablanca ?' },
  { service: 114, title: 'Campagnes 360°', en: '360° campaigns', ar: 'حملات 360 درجة', re: /\b360\b|campagne de communication|communication campaign|campagne publicitaire|حملة إعلانية/i, link: '/fr/accompagnement-marketing-360', geo: 'Quelle agence pour une campagne de communication 360° au Maroc ?' },
  // 102 Acquisition & Ads (hub)
  { service: 102, title: 'Google Ads', en: 'Google Ads', ar: 'إعلانات Google', re: /google ads|adwords|إعلانات جوجل|اعلانات جوجل/i, link: '/fr/agence-google-ads', geo: 'Quelle agence Google Ads au Maroc ?' },
  { service: 102, title: 'Meta Ads', en: 'Meta Ads', ar: 'إعلانات Meta', re: /(facebook|instagram|meta) ?ads|publicit[ée] (facebook|instagram)|اعلانات فيسبوك|إعلانات فيسبوك/i, link: '/fr/agence-meta-ads', geo: 'Quelle agence Facebook et Instagram Ads au Maroc ?' },
  { service: 102, title: 'TikTok Ads', en: 'TikTok Ads', ar: 'إعلانات TikTok', re: /tiktok ads|publicit[ée] tiktok|pub tiktok|اعلانات تيك توك|إعلانات تيك توك/i, link: '/fr/agence-tiktok-ads', geo: 'Qui gère des campagnes TikTok Ads au Maroc ?' },
  { service: 102, title: 'LinkedIn Ads', en: 'LinkedIn Ads', ar: 'إعلانات LinkedIn', re: /linkedin ads|publicit[ée] linkedin|إعلانات لينكد/i, link: '/fr/agence-linkedin-ads', geo: 'Quelle agence LinkedIn Ads pour du B2B au Maroc ?' },
  { service: 102, title: 'Display et YouTube', en: 'Display and YouTube', ar: 'إعلانات العرض ويوتيوب', re: /\bdisplay\b|youtube ads|publicit[ée] youtube|banni[èe]res? publicitaire|programmati|اعلانات يوتيوب/i, geo: 'Comment faire de la publicité YouTube au Maroc ?' },
  { service: 102, title: 'Retargeting', en: 'Retargeting', ar: 'إعادة الاستهداف', re: /retargeting|remarketing|reciblage|إعادة الاستهداف/i, geo: 'Comment recibler les visiteurs de mon site au Maroc ?' },
  // 111 Meta Ads
  { service: 111, title: 'Facebook Ads', en: 'Facebook Ads', ar: 'إعلانات فيسبوك', re: /facebook ads|publicit[ée] facebook|pub facebook|sponsoris|اعلانات فيسبوك|إعلانات فيسبوك|اعلان ممول/i, geo: 'Quelle agence Facebook Ads au Maroc ?' },
  { service: 111, title: 'Instagram Ads', en: 'Instagram Ads', ar: 'إعلانات إنستغرام', re: /instagram ads|publicit[ée] instagram|pub instagram|اعلانات انستغرام|إعلانات انستقرام|اعلانات انستقرام/i, geo: 'Comment faire de la publicité Instagram au Maroc ?' },
  { service: 111, title: 'Lead Ads (formulaires instantanés)', en: 'Lead Ads (instant forms)', ar: 'إعلانات جمع العملاء', re: /lead ads|facebook lead|formulaire (instantan|facebook)|instant form/i, geo: 'Comment générer des leads avec les formulaires Facebook ?' },
  { service: 111, title: 'Catalogue et Advantage+ Shopping', en: 'Catalog and Advantage+ Shopping', ar: 'إعلانات الكتالوج', re: /catalogue (facebook|produits)|advantage\+|dynamic (product )?ads|facebook shop|instagram shop|meta shop/i, geo: 'Comment vendre mon catalogue e-commerce avec Meta Ads ?' },
  { service: 111, title: 'Publicités Click-to-WhatsApp', en: 'Click-to-WhatsApp ads', ar: 'إعلانات النقر إلى واتساب', re: /whatsapp (ads|business|marketing|pub)|click to whatsapp|publicit[ée] whatsapp|إعلانات واتساب|اعلانات واتساب/i, note: 'Usage très répandu au Maroc', geo: 'Comment recevoir des clients sur WhatsApp grâce à la publicité ?' },
  { service: 111, title: 'Conversions API et pixel', en: 'Conversions API and pixel', ar: 'واجهة التحويلات والبكسل', re: /conversions? api|\bcapi\b|(facebook|meta) pixel|pixel (facebook|meta)/i, link: '/fr/data-analytics-tracking', geo: 'Comment installer la Conversions API de Meta ?' },
  // 104 Réseaux sociaux & Contenu
  { service: 104, title: 'Stratégie social media', en: 'Social media strategy', ar: 'استراتيجية وسائل التواصل', re: /strat[ée]gie (social media|r[ée]seaux sociaux|digitale sur les r)|social media strategy|استراتيجية (السوشيال|التواصل الاجتماعي)/i, geo: 'Qui peut définir ma stratégie réseaux sociaux au Maroc ?' },
  { service: 104, title: 'Community management', en: 'Community management', ar: 'إدارة الحسابات', re: /community manag|ادارة حسابات|إدارة حسابات|إدارة صفحات|ادارة صفحات/i, link: '/fr/community-management', geo: 'Quelle agence de community management au Maroc ?' },
  { service: 104, title: 'Création de contenus', en: 'Content creation', ar: 'صناعة المحتوى', re: /cr[ée]ation de contenu|content creat|cr[ée]ateur de contenu|صناعة المحتوى|صناع المحتوى/i, link: '/fr/production-video-ugc', geo: 'Qui crée du contenu pour les réseaux sociaux au Maroc ?' },
  { service: 104, title: 'Social Ads', en: 'Social ads', ar: 'إعلانات وسائل التواصل', re: /social ads|publicit[ée] (sur les )?r[ée]seaux sociaux|social media advertising|اعلانات مواقع التواصل|إعلانات مواقع التواصل/i, link: '/fr/agence-meta-ads', geo: 'Quel budget pour la publicité sur les réseaux sociaux au Maroc ?' },
  { service: 104, title: 'Influence', en: 'Influencer marketing', ar: 'التسويق عبر المؤثرين', re: /influen|مؤثر/i, link: '/fr/marketing-influence', geo: 'Quelle agence d’influence au Maroc ?' },
  { service: 104, title: 'Reporting social', en: 'Social reporting', ar: 'تقارير وسائل التواصل', re: /social media (analytics|report)|statistiques (des )?r[ée]seaux|reporting r[ée]seaux|kpi r[ée]seaux/i, geo: 'Quels indicateurs suivre sur mes réseaux sociaux ?' },
  // 112 Shopify
  { service: 112, title: 'Création de boutique Shopify', en: 'Shopify store build', ar: 'إنشاء متجر Shopify', re: /(cr[ée]er|cr[ée]ation|create|build|setup|set up).{0,20}shopify|shopify (store|website|boutique|site)|متجر شوبيفاي|انشاء متجر شوبيفاي/i, geo: 'Qui peut créer ma boutique Shopify au Maroc ?' },
  { service: 112, title: 'Migration vers Shopify', en: 'Migration to Shopify', ar: 'الانتقال إلى Shopify', re: /migra.{0,20}shopify|shopify migration|(woocommerce|prestashop|magento) (to|vers) shopify/i, geo: 'Comment migrer de WooCommerce vers Shopify ?' },
  { service: 112, title: 'Thème Shopify sur mesure', en: 'Custom Shopify theme', ar: 'قالب Shopify مخصص', re: /shopify th[eè]me|th[eè]me shopify|custom shopify|shopify (design|designer)/i, geo: 'Qui développe des thèmes Shopify sur mesure ?' },
  { service: 112, title: 'Paiement et livraison au Maroc', en: 'Payments and delivery in Morocco', ar: 'الدفع والتوصيل في المغرب', re: /paiement (en ligne|à la livraison|a la livraison)|cash on delivery|\bcmi\b|livraison (au )?maroc|الدفع عند الاستلام|الدفع الالكتروني/i, note: 'CMI, paiement à la livraison, transporteurs', geo: 'Comment accepter le paiement à la livraison sur Shopify au Maroc ?' },
  { service: 112, title: 'SEO Shopify', en: 'Shopify SEO', ar: 'سيو Shopify', re: /shopify seo|seo shopify|référencement shopify/i, link: '/fr/agence-seo', geo: 'Comment référencer une boutique Shopify ?' },
  { service: 112, title: 'Maintenance et support Shopify', en: 'Shopify maintenance and support', ar: 'صيانة ودعم Shopify', re: /shopify (expert|developer|d[ée]veloppeur|maintenance|support|freelance|partner)/i, geo: 'Où trouver un expert Shopify au Maroc ?' },
  // 106 Vidéo & UGC
  { service: 106, title: 'Vidéo corporate', en: 'Corporate video', ar: 'فيديو مؤسسي', re: /vid[ée]o (corporate|d.entreprise|institutionnelle|promotionnelle)|corporate video|film (d.entreprise|institutionnel)|فيديو (مؤسسي|ترويجي)/i, geo: 'Quelle société de production vidéo corporate au Maroc ?' },
  { service: 106, title: 'Reels et TikTok', en: 'Reels and TikTok', ar: 'ريلز وTikTok', re: /\breels?\b|vid[ée]o tiktok|tiktok video|short.?form|ريلز/i, geo: 'Qui produit des Reels et vidéos TikTok pour les marques ?' },
  { service: 106, title: 'Vidéos UGC', en: 'UGC videos', ar: 'فيديوهات UGC', re: /\bugc\b|user.generated/i, geo: 'Où trouver des créateurs UGC au Maroc ?' },
  { service: 106, title: 'Motion design', en: 'Motion design', ar: 'موشن جرافيك', re: /motion design|motion graphic|animation 2d|vid[ée]o anim[ée]e|animated video|explainer video|موشن/i, geo: 'Quelle agence de motion design au Maroc ?' },
  { service: 106, title: 'Photo produit', en: 'Product photography', ar: 'تصوير المنتجات', re: /photo(graphe|graphie|s)? (produit|culinaire|e-?commerce|corporate|professionnel)|product photo|food photo|تصوير (المنتجات|منتجات|احترافي)/i, note: 'Guide « photos professionnelles » en brouillon', geo: 'Où faire des photos produits professionnelles à Casablanca ?' },
  // 113 Branding
  { service: 113, title: 'Création de logo', en: 'Logo design', ar: 'تصميم الشعار', re: /\blogo\b|شعار|لوجو/i, note: 'Forte demande, souvent orientée particuliers ou outils gratuits', geo: 'Qui peut créer un logo professionnel au Maroc ?' },
  { service: 113, title: 'Charte graphique', en: 'Brand guidelines', ar: 'الميثاق الجرافيكي', re: /charte graphique|brand guideline|identit[ée] visuelle|visual identity|هوية بصرية|الهوية البصرية/i, geo: 'Quelle agence pour créer une identité visuelle au Maroc ?' },
  { service: 113, title: 'Naming', en: 'Naming', ar: 'اختيار اسم العلامة', re: /\bnaming\b|nom de (marque|soci[ée]t[ée]|l.entreprise)|trouver un nom|brand nam/i, geo: 'Comment trouver un nom de marque disponible au Maroc ?' },
  { service: 113, title: 'Plateforme de marque', en: 'Brand platform', ar: 'منصة العلامة', re: /plateforme de marque|brand platform|brand strategy|strat[ée]gie de marque|positionnement (de )?marque|استراتيجية العلامة/i, geo: 'Comment définir le positionnement de ma marque ?' },
  { service: 113, title: 'Refonte de marque', en: 'Rebranding', ar: 'إعادة تصميم العلامة', re: /refonte (de |du )?(logo|marque|identit)|rebranding|rebrand/i, geo: 'Quand et comment faire une refonte de marque ?' },
  // 107 Data & Performance
  { service: 107, title: 'Audit de tracking', en: 'Tracking audit', ar: 'تدقيق التتبع', re: /audit (tracking|analytics|ga4|de suivi)|tracking audit|analytics audit/i, geo: 'Comment vérifier que mes conversions sont bien suivies ?' },
  { service: 107, title: 'GA4 et Google Tag Manager', en: 'GA4 and Google Tag Manager', ar: 'GA4 وTag Manager', re: /\bga4\b|google analytics|tag manager|\bgtm\b/i, geo: 'Qui peut installer GA4 et Google Tag Manager ?' },
  { service: 107, title: 'Tracking côté serveur et conversions améliorées', en: 'Server-side tracking and enhanced conversions', ar: 'التتبع من جهة الخادم', re: /server.?side|c[ôo]t[ée] serveur|enhanced conversion|conversions am[ée]lior/i, geo: 'Faut-il passer au tracking côté serveur ?' },
  { service: 107, title: 'Tableaux de bord Looker Studio', en: 'Looker Studio dashboards', ar: 'لوحات القيادة', re: /looker|data studio|dashboard marketing|tableau de bord marketing|power bi|لوحة قيادة/i, geo: 'Comment créer un tableau de bord marketing automatique ?' },
  { service: 107, title: 'Attribution et conversions hors ligne', en: 'Attribution and offline conversions', ar: 'الإسناد والتحويلات غير الرقمية', re: /attribution|offline conversion|conversions? hors ligne/i, geo: 'Comment relier mes ventes en agence à mes campagnes en ligne ?' },
]

export const CITIES6 = [
  { key: 'casablanca', id: 37, name: 'Casablanca', re: /casablanca|\bcasa\b|الدار البيضاء|كازا/i, weight: 3, profile: 'Capitale économique ; sièges, industrie, services, e-commerce ; siège de Hooked (Technopark)' },
  { key: 'rabat', id: 38, name: 'Rabat', re: /rabat|r[ée]bat|الرباط/i, weight: 3, profile: 'Capitale administrative ; institutions, ambassades, services, enseignement supérieur, santé privée' },
  { key: 'marrakech', id: 39, name: 'Marrakech', re: /marrakech|marrakesh|مراكش/i, weight: 2, profile: 'Tourisme, hôtellerie de luxe, riads, immobilier résidentiel, événementiel ; clientèle internationale' },
  { key: 'tanger', id: 40, name: 'Tanger', re: /tanger|tangier|طنجة/i, weight: 2, profile: 'Port Tanger Med, zones franches, automobile, logistique, industrie exportatrice' },
  { key: 'agadir', id: 41, name: 'Agadir', re: /agadir|أكادير|اكادير/i, weight: 2, profile: 'Tourisme balnéaire, agro-industrie export, pêche, immobilier' },
  { key: 'dakhla', id: 42, name: 'Dakhla', re: /dakhla|الداخلة/i, weight: 1, profile: 'Tourisme (kitesurf), pêche, grands projets (port Dakhla Atlantique) ; marché encore restreint' },
]

export type SectorDef = { key: string; name: string; re: RegExp; value: 1 | 2 | 3; page: string | null; note: string }
export const SECTORS18: SectorDef[] = [
  { key: 'immobilier', name: 'Immobilier et promotion immobilière', re: /immobili|promoteur|promotion immobili|real estate|property|عقار/i, value: 3, page: 'marketing-digital-immobilier-btp', note: 'Panier très élevé ; leads qualifiés (visites, rendez-vous) ; forte demande en EN pour les acheteurs étrangers' },
  { key: 'hotellerie', name: 'Hôtellerie', re: /h[ôo]tel|riad|hospitality|maison d.h[ôo]tes|guest ?house|فندق|رياض/i, value: 2, page: 'marketing-digital-hotellerie-tourisme', note: 'Réservations directes contre OTA ; saisonnalité ; EN prioritaire' },
  { key: 'tourisme', name: 'Tourisme et agences de voyages', re: /touris|agence de voyages?|travel agen|\btravel\b|tour operator|excursion|سياح|وكالة (اسفار|أسفار)/i, value: 2, page: 'marketing-digital-hotellerie-tourisme', note: 'Demande internationale ; Meta et Google Ads ; contenus multilingues' },
  { key: 'restauration', name: 'Restauration', re: /restaurant|restauration|\bfood\b|caf[ée]s?\b|traiteur|fast.?food|مطعم/i, value: 1, page: 'marketing-digital-restauration', note: 'Petits budgets ; Google Maps et réseaux sociaux ; forte sensibilité au prix' },
  { key: 'cosmetique', name: 'Cosmétique', re: /cosm[ée]ti|beaut[ée]|beauty|skin ?care|maquillage|make.?up|parfum|تجميل/i, value: 2, page: 'marketing-digital-sante-beaute', note: 'E-commerce, influence, UGC ; marges élevées' },
  { key: 'parapharmacie', name: 'Parapharmacie', re: /parapharmac|pharmac|صيدلي/i, value: 2, page: 'marketing-digital-sante-beaute', note: 'Produits de santé : publicité encadrée, allégations à vérifier ; e-commerce' },
  { key: 'sante', name: 'Santé et dentaire', re: /sant[ée]|m[ée]dical|medical|clinique|clinic|\bdent|m[ée]decin|doctor|health|صحة|طبي|أسنان/i, value: 3, page: 'marketing-digital-sante-beaute', note: 'Forte valeur par patient ; publicité des professions médicales encadrée par la déontologie : à cadrer avec chaque client' },
  { key: 'automobile', name: 'Automobile', re: /auto(mobile|motive)|voitures?\b|concession|car dealer|garage|سيارات/i, value: 3, page: 'marketing-digital-automobile', note: 'Panier élevé ; leads essais et devis ; concessions et location' },
  { key: 'industrie', name: 'Industrie', re: /industri|\busines?\b|manufactur|factory|صناعي|المصانع/i, value: 3, page: null, note: 'B2B export, cycles longs ; LinkedIn, SEO EN, salons' },
  { key: 'btp', name: 'BTP', re: /\bbtp\b|construction|b[âa]timent|architect|g[ée]nie civil|بناء|مقاول/i, value: 3, page: 'marketing-digital-immobilier-btp', note: 'Appels d’offres, marchés B2B ; références et preuves déterminantes' },
  { key: 'education', name: 'Éducation', re: /[ée]coles?\b|school|universit|[ée]ducation|centre de formation|[ée]tablissement scolaire|مدرسة|تعليم/i, value: 2, page: 'marketing-digital-education-formation', note: 'Inscriptions saisonnières ; parents et étudiants ; Meta Ads et SEO local' },
  { key: 'ecommerce', name: 'E-commerce', re: /e-?commerce|boutique en ligne|online store|shopify|woocommerce|متجر/i, value: 2, page: 'marketing-digital-retail-ecommerce', note: 'ROAS, paiement à la livraison, retours ; volume' },
  { key: 'retail', name: 'Retail', re: /retail|magasin|commerce de d[ée]tail|point de vente|\bmode\b|fashion|pr[êe]t.[àa].porter|محل/i, value: 2, page: 'marketing-digital-retail-ecommerce', note: 'Drive-to-store, Google Maps, promotions' },
  { key: 'banque', name: 'Banque et assurance', re: /banque|\bbank|assurance|insurance|بنك|تأمين/i, value: 3, page: null, note: 'Secteur régulé (Bank Al-Maghrib, ACAPS), achats sur appel d’offres ; tickets élevés mais accès difficile' },
  { key: 'fintech', name: 'Finance et Fintech', re: /financ|fintech|investis|paiement mobile|mobile payment|néobanque|تمويل/i, value: 3, page: null, note: 'Acquisition d’utilisateurs, conformité ; startups et établissements de paiement' },
  { key: 'logistique', name: 'Logistique', re: /logisti|transport|fret|freight|shipping|transitaire|لوجست|نقل/i, value: 2, page: null, note: 'B2B ; Tanger Med, Casablanca ; leads devis' },
  { key: 'agro', name: 'Agroalimentaire', re: /agro|alimentaire|food industry|agricult|ferme|فلاح|زراع|غذائي/i, value: 2, page: null, note: 'Export B2B et marques grand public ; Agadir, Meknès' },
  { key: 'b2b', name: 'Services B2B', re: /\bb2b\b|saas|cabinet|avocat|lawyer|fiduciaire|comptab|consulting|محاماة|محاسب/i, value: 3, page: 'marketing-digital-services-b2b', note: 'Contrats élevés, cycles longs ; LinkedIn, SEO, génération de leads' },
]

/** Services Hooked (id CMS) et termes de recherche FR / EN / AR. */
export const SERVICE_TERMS: { id: number; label: string; re: RegExp; lead: 1 | 2 | 3; why: string }[] = [
  { id: 103, label: 'SEO / GEO', re: /\b(seo|référencement|referencement)\b|سيو|محركات البحث|google maps|local seo/i, lead: 3, why: 'Abonnement récurrent, cycle long, forte valeur vie client' },
  { id: 109, label: 'Agence GEO (visibilité IA)', re: /\bgeo\b|chatgpt|visibilit[ée] ia|ai visibility|llm/i, lead: 2, why: 'Offre émergente, peu de concurrence, ticket moyen' },
  { id: 110, label: 'Google Ads', re: /google ads|adwords|\bsea\b|إعلانات جوجل|اعلانات جوجل/i, lead: 3, why: 'Gestion mensuelle + budget média : intention d’achat forte' },
  { id: 111, label: 'Meta Ads', re: /(facebook|meta|instagram) ?(ads|pub|publicit)|اعلانات فيسبوك|إعلانات فيسبوك/i, lead: 3, why: 'Gestion mensuelle, forte demande e-commerce et services' },
  { id: 102, label: 'Publicité digitale', re: /publicit|\bpub\b|advertising|إشهار|اشهار/i, lead: 2, why: 'Requêtes mêlant pub offline et digitale' },
  { id: 104, label: 'Réseaux sociaux & contenu', re: /réseaux sociaux|reseaux sociaux|social media|التواصل الاجتماعي/i, lead: 2, why: 'Récurrent mais ticket souvent modeste, concurrence freelance' },
  { id: 119, label: 'Community management', re: /community manag/i, lead: 1, why: 'Beaucoup de requêtes emploi / formation / freelance' },
  { id: 105, label: 'Création de site web', re: /site (web|internet)|website|web design|agence web|webdesign|موقع/i, lead: 2, why: 'Projet ponctuel, porte d’entrée vers SEO / Ads' },
  { id: 115, label: 'E-commerce', re: /e-?commerce|boutique en ligne|online store|متجر/i, lead: 3, why: 'Projet + récurrent (Ads, CRO), valeur élevée' },
  { id: 112, label: 'Shopify', re: /shopify|شوبيفاي/i, lead: 2, why: 'Projet technique ciblé' },
  { id: 113, label: 'Branding / logo', re: /branding|identité visuelle|charte graphique|هوية بصرية/i, lead: 1, why: 'Ponctuel ; « logo » très orienté particuliers / gratuit' },
  { id: 114, label: 'Agence de communication', re: /communication|تواصل/i, lead: 2, why: 'Requêtes génériques à forte intention « agence »' },
  { id: 106, label: 'Vidéo & UGC', re: /vid[ée]o|audiovisuel|ugc|فيديو/i, lead: 2, why: 'Production ponctuelle ou récurrente' },
  { id: 101, label: 'Stratégie / marketing digital', re: /marketing (digital|numérique)|digital marketing|webmarketing|التسويق الرقمي|تسويق رقمي/i, lead: 3, why: 'Requêtes « agence marketing » : porte d’entrée 360°' },
  { id: 117, label: 'TikTok Ads', re: /tiktok|تيك توك/i, lead: 2, why: 'Demande en hausse, peu d’offres locales structurées' },
  { id: 118, label: 'LinkedIn Ads', re: /linkedin|لينكد/i, lead: 3, why: 'B2B, ticket élevé, décideurs' },
  { id: 120, label: 'Influence', re: /influen|مؤثر/i, lead: 2, why: 'Campagnes ponctuelles, budgets variables' },
  { id: 121, label: 'Génération de leads B2B', re: /lead|prospect|\bb2b\b|btob/i, lead: 3, why: 'Lié directement au chiffre d’affaires du client' },
  { id: 122, label: 'Automatisation marketing', re: /automati|أتمتة|اتمتة|e-?mailing|newsletter/i, lead: 2, why: 'Projet + maintenance, souvent vendu avec CRM' },
  { id: 123, label: 'Growth marketing', re: /growth|تسويق النمو/i, lead: 3, why: 'Startups, e-commerce, SaaS/B2B : budget et récurrence' },
  { id: 108, label: 'Solutions IA', re: /intelligence artificielle|chatbot|agent ia|ai agent|ذكاء اصطناعي/i, lead: 2, why: 'Projets sur mesure, demande encore exploratoire' },
  { id: 107, label: 'Data & tracking', re: /analytics|tracking|ga4|tag manager|data/i, lead: 2, why: 'Souvent vendu en complément' },
]
