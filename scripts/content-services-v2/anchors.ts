/**
 * Ancres de maillage contextuel (services) : expressions naturelles qui, lorsqu'elles apparaissent dans un texte
 * du site (introductions, prestations, FAQ, pages villes et secteurs), renvoient vers la page du service.
 * Modifiables ensuite depuis le CMS : services → Intelligence → « Ancres de maillage ».
 * Règles du rendu : une seule fois par page et par cible, jamais vers la page elle-même, 2 liens maximum par bloc.
 */
type A = { fr: string[]; en: string[]; ar: string[] }
export const ANCHORS: Record<string, A> = {
  'strategie-digitale': { fr: ['stratégie digitale', 'stratégie marketing digital', 'plan marketing'], en: ['digital strategy', 'digital marketing strategy', 'marketing plan'], ar: ['الاستراتيجية الرقمية', 'استراتيجية التسويق الرقمي', 'خطة تسويقية'] },
  'publicite-digitale': { fr: ['publicité digitale', 'publicité en ligne', 'campagnes publicitaires'], en: ['digital advertising', 'online advertising', 'paid campaigns'], ar: ['الإعلانات الرقمية', 'الإعلان الرقمي', 'الحملات الإعلانية'] },
  'agence-seo': { fr: ['référencement naturel', 'agence SEO', 'audit SEO'], en: ['search engine optimization', 'SEO agency', 'SEO audit'], ar: ['تحسين محركات البحث', 'وكالة السيو', 'تدقيق السيو'] },
  'gestion-reseaux-sociaux': { fr: ['réseaux sociaux', 'social media'], en: ['social media management', 'social media'], ar: ['وسائل التواصل الاجتماعي', 'شبكات التواصل الاجتماعي'] },
  'creation-site-web': { fr: ['création de site web', 'site vitrine', 'refonte de site'], en: ['website design', 'website creation', 'website redesign'], ar: ['إنشاء موقع إلكتروني', 'تصميم المواقع', 'إعادة تصميم الموقع'] },
  'production-video-ugc': { fr: ['vidéos UGC', 'contenu UGC', 'Reels'], en: ['UGC videos', 'UGC content', 'Reels'], ar: ['فيديوهات UGC', 'محتوى UGC', 'مقاطع Reels'] },
  'data-analytics-tracking': { fr: ['tracking', 'suivi des conversions', 'Google Analytics 4'], en: ['conversion tracking', 'tracking', 'Google Analytics 4'], ar: ['تتبع التحويلات', 'التتبع', 'Google Analytics 4'] },
  'agence-intelligence-artificielle': { fr: ["intelligence artificielle", 'solutions IA'], en: ['artificial intelligence', 'AI solutions'], ar: ['الذكاء الاصطناعي', 'حلول الذكاء الاصطناعي'] },
  'agence-geo': { fr: ['GEO', 'moteurs IA', 'visibilité dans les moteurs IA'], en: ['GEO', 'AI engines', 'AI search visibility'], ar: ['GEO', 'محركات الذكاء الاصطناعي', 'الظهور في محركات الذكاء الاصطناعي'] },
  'agence-google-ads': { fr: ['Google Ads'], en: ['Google Ads'], ar: ['Google Ads', 'إعلانات Google'] },
  'agence-meta-ads': { fr: ['Meta Ads', 'publicité Facebook', 'publicité Instagram'], en: ['Meta Ads', 'Facebook ads', 'Instagram ads'], ar: ['إعلانات Meta', 'Meta Ads', 'إعلانات فيسبوك'] },
  'agence-shopify': { fr: ['Shopify'], en: ['Shopify'], ar: ['Shopify', 'شوبيفاي'] },
  'branding-identite-visuelle': { fr: ['identité visuelle', 'branding', 'charte graphique'], en: ['visual identity', 'branding', 'brand guidelines'], ar: ['الهوية البصرية', 'العلامة التجارية', 'دليل الهوية'] },
  'agence-de-communication': { fr: ['agence de communication', 'stratégie de communication'], en: ['communication agency', 'communication strategy'], ar: ['وكالة التواصل', 'استراتيجية التواصل'] },
  'agence-e-commerce': { fr: ['e-commerce', 'boutique en ligne'], en: ['e-commerce', 'online store'], ar: ['التجارة الإلكترونية', 'متجر إلكتروني'] },
  'accompagnement-marketing-360': { fr: ['accompagnement 360°', 'marketing 360°'], en: ['full-service marketing', '360° marketing'], ar: ['مرافقة شاملة', 'تسويق 360°'] },
  'agence-tiktok-ads': { fr: ['TikTok Ads', 'publicité TikTok'], en: ['TikTok Ads', 'TikTok advertising'], ar: ['إعلانات TikTok', 'TikTok Ads'] },
  'agence-linkedin-ads': { fr: ['LinkedIn Ads', 'publicité LinkedIn'], en: ['LinkedIn Ads', 'LinkedIn advertising'], ar: ['إعلانات LinkedIn', 'LinkedIn Ads'] },
  'community-management': { fr: ['community management', 'community manager'], en: ['community management', 'community manager'], ar: ['إدارة المجتمع', 'مدير المجتمع'] },
  'marketing-influence': { fr: ["marketing d'influence", 'marketing d’influence', 'influenceurs'], en: ['influencer marketing', 'influencers'], ar: ['التسويق عبر المؤثرين', 'المؤثرين'] },
  'generation-leads-b2b': { fr: ['leads B2B', 'prospection B2B', 'génération de leads B2B'], en: ['B2B leads', 'B2B prospecting', 'B2B lead generation'], ar: ['عملاء B2B', 'استقطاب عملاء الشركات'] },
  'automatisation-marketing': { fr: ['automatisation marketing', 'marketing automation'], en: ['marketing automation'], ar: ['أتمتة التسويق'] },
  'agence-growth-marketing': { fr: ['growth marketing', 'growth hacking'], en: ['growth marketing', 'growth hacking'], ar: ['تسويق النمو'] },
  'agence-referencement-local': { fr: ['référencement local', 'SEO local', 'Google Business Profile', 'fiche Google'], en: ['local SEO', 'Google Business Profile'], ar: ['السيو المحلي', 'Google Business Profile', 'ملف Google التجاري'] },
  'agence-agents-ia': { fr: ['agents IA', 'agent IA'], en: ['AI agents', 'AI agent'], ar: ['وكلاء الذكاء الاصطناعي', 'وكيل ذكاء اصطناعي'] },
  'agence-e-reputation': { fr: ['e-réputation', 'avis Google', 'réputation en ligne'], en: ['online reputation', 'reputation management', 'Google reviews'], ar: ['السمعة الرقمية', 'إدارة السمعة', 'تقييمات Google'] },
  'agence-email-marketing': { fr: ['email marketing', 'emailing', 'newsletter'], en: ['email marketing', 'newsletter', 'email campaigns'], ar: ['التسويق عبر البريد الإلكتروني', 'النشرة البريدية', 'حملات البريد الإلكتروني'] },
  'agence-generation-leads': { fr: ['génération de leads', 'prospects qualifiés', 'leads qualifiés'], en: ['lead generation', 'qualified leads', 'qualified prospects'], ar: ['توليد العملاء المحتملين', 'عملاء محتملين مؤهلين'] },
  'agence-inbound-marketing': { fr: ['inbound marketing', 'marketing de contenu'], en: ['inbound marketing', 'content marketing'], ar: ['التسويق الداخلي', 'تسويق المحتوى'] },
  'agence-media-buying': { fr: ['media buying', 'achat média', 'plan média'], en: ['media buying', 'media plan', 'media planning'], ar: ['شراء المساحات الإعلانية', 'الخطة الإعلامية'] },
  'agence-performance-marketing': { fr: ['performance marketing', 'ROAS', 'coût par lead'], en: ['performance marketing', 'ROAS', 'cost per lead'], ar: ['التسويق بالأداء', 'العائد على الإنفاق الإعلاني', 'تكلفة العميل المحتمل'] },
  'agence-whatsapp-marketing': { fr: ['WhatsApp Business', 'WhatsApp marketing', 'campagnes WhatsApp'], en: ['WhatsApp Business', 'WhatsApp marketing', 'WhatsApp campaigns'], ar: ['واتساب للأعمال', 'التسويق عبر واتساب', 'WhatsApp Business'] },
  'creation-chatbot-ia': { fr: ['chatbot', 'chatbots IA', 'assistant conversationnel'], en: ['chatbot', 'AI chatbots', 'conversational assistant'], ar: ['روبوت محادثة', 'روبوتات المحادثة', 'شات بوت'] },
  'developpement-application-mobile': { fr: ['application mobile', 'applications mobiles'], en: ['mobile app', 'mobile apps'], ar: ['تطبيق الهاتف', 'تطبيقات الهاتف', 'تطبيق جوال'] },
  'developpement-web-sur-mesure': { fr: ['développement web sur mesure', 'application web', 'plateforme web'], en: ['custom web development', 'web application', 'web platform'], ar: ['تطوير الويب حسب الطلب', 'تطبيق ويب', 'منصة ويب'] },
  'integration-crm': { fr: ['CRM', 'intégration CRM'], en: ['CRM', 'CRM integration'], ar: ['CRM', 'نظام إدارة العملاء'] },
  'optimisation-conversions-cro': { fr: ['taux de conversion', 'optimisation des conversions', 'tests A/B'], en: ['conversion rate', 'conversion rate optimization', 'A/B tests'], ar: ['معدل التحويل', 'تحسين معدل التحويل', 'اختبارات A/B'] },
  'production-audiovisuelle': { fr: ['production audiovisuelle', 'film institutionnel', 'spot publicitaire', 'vidéo corporate'], en: ['audiovisual production', 'corporate film', 'commercial spot', 'corporate video'], ar: ['الإنتاج السمعي البصري', 'فيلم مؤسساتي', 'إعلان مصور', 'فيديو مؤسساتي'] },
}

/** Ancres des pages secteurs (id → ancres par langue). Utilisées seulement si la page secteur est en ligne. */
export const SECTOR_ANCHORS: Record<number, A> = {
  49: { fr: ['hôtellerie', 'hôtels et riads'], en: ['hospitality', 'hotels and riads'], ar: ['الفندقة', 'الفنادق والرياضات'] },
  50: { fr: ['concessionnaires automobiles', 'secteur automobile'], en: ['car dealerships', 'automotive sector'], ar: ['وكلاء السيارات', 'قطاع السيارات'] },
  51: { fr: ['cliniques', 'santé et beauté', 'instituts de beauté'], en: ['clinics', 'health and beauty', 'beauty salons'], ar: ['العيادات', 'الصحة والتجميل', 'مراكز التجميل'] },
  52: { fr: ['promoteurs immobiliers', 'immobilier'], en: ['real estate developers', 'real estate'], ar: ['المنعشين العقاريين', 'العقار'] },
  53: { fr: ['retail', 'commerce de détail'], en: ['retail'], ar: ['تجارة التجزئة'] },
  54: { fr: ['services B2B', 'entreprises B2B'], en: ['B2B services', 'B2B companies'], ar: ['خدمات الشركات', 'الشركات B2B'] },
  55: { fr: ['restaurants', 'restauration'], en: ['restaurants', 'food and beverage'], ar: ['المطاعم'] },
  56: { fr: ['écoles', 'établissements d’enseignement', 'centres de formation'], en: ['schools', 'education providers', 'training centres'], ar: ['المدارس', 'مؤسسات التعليم', 'مراكز التكوين'] },
  57: { fr: ['agences de voyages', 'agence de voyage'], en: ['travel agencies', 'travel agency'], ar: ['وكالات الأسفار', 'وكالة أسفار'] },
  58: { fr: ['marques de cosmétiques', 'cosmétique'], en: ['cosmetics brands', 'cosmetics'], ar: ['علامات مستحضرات التجميل', 'مستحضرات التجميل'] },
  59: { fr: ['parapharmacies', 'parapharmacie'], en: ['parapharmacies', 'parapharmacy'], ar: ['شبه الصيدليات'] },
  62: { fr: ['industriels', 'secteur industriel'], en: ['manufacturers', 'industrial sector'], ar: ['الصناعيين', 'القطاع الصناعي'] },
  63: { fr: ['banques et assurances', 'compagnies d’assurance'], en: ['banks and insurers', 'insurance companies'], ar: ['البنوك والتأمين', 'شركات التأمين'] },
  64: { fr: ['fintech', 'services financiers'], en: ['fintech', 'financial services'], ar: ['التكنولوجيا المالية', 'الخدمات المالية'] },
  65: { fr: ['logistique', 'transporteurs'], en: ['logistics', 'freight forwarders'], ar: ['اللوجستيك', 'شركات النقل'] },
  66: { fr: ['agroalimentaire', 'industrie agroalimentaire'], en: ['food industry', 'agri-food'], ar: ['الصناعات الغذائية'] },
}
