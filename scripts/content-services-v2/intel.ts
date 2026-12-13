/**
 * Onglet « Intelligence » des services v2 : noms génériques (prompts GEO, opportunités SEO) et termes de classement
 * des mots-clés. Modifiables ensuite depuis le CMS (services → Intelligence).
 */
type L = { fr: [string, string]; en: [string, string]; ar: [string, string] }
export const INTEL: Record<string, L & { terms: string[] }> = {
  'agence-generation-leads': {
    fr: ['agence de génération de leads', 'agences de génération de leads'],
    en: ['lead generation agency', 'lead generation agencies'],
    ar: ['وكالة توليد العملاء المحتملين', 'وكالات توليد العملاء المحتملين'],
    terms: ['generation de leads', 'generation leads', 'lead generation', 'lead gen', 'leads qualifies', 'generer des leads', 'acquisition de leads', 'generation de prospects', 'توليد العملاء'],
  },
  'agence-performance-marketing': {
    fr: ['agence de performance marketing', 'agences de performance marketing'],
    en: ['performance marketing agency', 'performance marketing agencies'],
    ar: ['وكالة التسويق بالأداء', 'وكالات التسويق بالأداء'],
    terms: ['performance marketing', 'marketing de performance', 'marketing a la performance', 'performance digitale', 'agence acquisition client', 'roas', 'التسويق بالأداء'],
  },
  'agence-media-buying': {
    fr: ['agence de media buying', 'agences de media buying'],
    en: ['media buying agency', 'media buying agencies'],
    ar: ['وكالة شراء المساحات الإعلانية', 'وكالات شراء المساحات الإعلانية'],
    terms: ['media buying', 'mediabuying', 'media buyer', 'achat media', 'achat d espace', 'plan media', 'media planning', 'programmatique', 'programmatic', 'dsp', 'dooh', 'شراء المساحات الإعلانية'],
  },
  'agence-whatsapp-marketing': {
    fr: ['agence de WhatsApp marketing', 'agences de WhatsApp marketing'],
    en: ['WhatsApp marketing agency', 'WhatsApp marketing agencies'],
    ar: ['وكالة التسويق عبر واتساب', 'وكالات التسويق عبر واتساب'],
    terms: ['whatsapp', 'whats app', 'واتساب', 'واتس اب'],
  },
  'agence-e-reputation': {
    fr: ['agence d’e-réputation', 'agences d’e-réputation'],
    en: ['online reputation management agency', 'online reputation management agencies'],
    ar: ['وكالة إدارة السمعة الرقمية', 'وكالات إدارة السمعة الرقمية'],
    terms: ['e reputation', 'ereputation', 'reputation management', 'reputation en ligne', 'online reputation', 'gestion des avis', 'avis google', 'avis clients', 'السمعة الرقمية', 'إدارة السمعة'],
  },
  'production-audiovisuelle': {
    fr: ['société de production audiovisuelle', 'sociétés de production audiovisuelle'],
    en: ['video production company', 'video production companies'],
    ar: ['شركة إنتاج سمعي بصري', 'شركات الإنتاج السمعي البصري'],
    terms: ['production audiovisuelle', 'production audiovisuel', 'boite de production', 'societe de production', 'film institutionnel', 'film corporate', 'video corporate', 'video institutionnelle', 'spot publicitaire', 'motion design', 'الإنتاج السمعي البصري'],
  },
  'developpement-web-sur-mesure': {
    fr: ['agence de développement web sur mesure', 'agences de développement web sur mesure'],
    en: ['custom web development company', 'custom web development companies'],
    ar: ['شركة تطوير مواقع حسب الطلب', 'شركات تطوير المواقع حسب الطلب'],
    terms: ['developpement web', 'developpeur web', 'application web', 'web application', 'web app', 'sur mesure', 'full stack', 'saas', 'plateforme web', 'portail web', 'integration api', 'custom web', 'تطوير الويب', 'برمجة تطبيقات الويب'],
  },
  'developpement-application-mobile': {
    fr: ['agence de développement d’applications mobiles', 'agences de développement d’applications mobiles'],
    en: ['mobile app development company', 'mobile app development companies'],
    ar: ['شركة تطوير تطبيقات الهاتف', 'شركات تطوير تطبيقات الهاتف'],
    terms: ['application mobile', 'app mobile', 'mobile app', 'applications mobiles', 'developpeur mobile', 'android', 'ios', 'flutter', 'react native', 'تطبيقات الهاتف', 'تطوير تطبيق'],
  },
  'creation-chatbot-ia': {
    fr: ['agence de création de chatbots IA', 'agences de création de chatbots IA'],
    en: ['AI chatbot development company', 'AI chatbot development companies'],
    ar: ['شركة إنشاء روبوتات المحادثة', 'شركات إنشاء روبوتات المحادثة'],
    terms: ['chatbot', 'chat bot', 'agent conversationnel', 'assistant virtuel', 'شات بوت', 'روبوت محادثة', 'روبوتات المحادثة'],
  },
  'agence-agents-ia': {
    fr: ['agence de développement d’agents IA', 'agences de développement d’agents IA'],
    en: ['AI agent development agency', 'AI agent development agencies'],
    ar: ['وكالة تطوير وكلاء الذكاء الاصطناعي', 'وكالات تطوير وكلاء الذكاء الاصطناعي'],
    terms: ['agents ia', 'agent ia', 'ai agent', 'ai agents', 'agents intelligents', 'automatisation ia', 'n8n', 'make com', 'وكلاء الذكاء الاصطناعي'],
  },
  'agence-inbound-marketing': {
    fr: ['agence d’inbound marketing', 'agences d’inbound marketing'],
    en: ['inbound marketing agency', 'inbound marketing agencies'],
    ar: ['وكالة التسويق الداخلي', 'وكالات التسويق الداخلي'],
    terms: ['inbound', 'marketing de contenu', 'content marketing', 'lead magnet', 'livre blanc', 'التسويق الداخلي'],
  },
  'agence-email-marketing': {
    fr: ['agence d’email marketing', 'agences d’email marketing'],
    en: ['email marketing agency', 'email marketing agencies'],
    ar: ['وكالة التسويق عبر البريد الإلكتروني', 'وكالات التسويق عبر البريد الإلكتروني'],
    terms: ['emailing', 'e mailing', 'email marketing', 'e mail marketing', 'newsletter', 'campagne email', 'التسويق عبر البريد الإلكتروني'],
  },
  'integration-crm': {
    fr: ['agence d’intégration CRM', 'agences d’intégration CRM'],
    en: ['CRM integration agency', 'CRM integration agencies'],
    ar: ['وكالة تكامل أنظمة إدارة العملاء', 'وكالات تكامل أنظمة إدارة العملاء'],
    terms: ['integration crm', 'crm integration', 'integrateur crm', 'mise en place crm', 'hubspot', 'zoho', 'salesforce', 'odoo crm', 'نظام crm'],
  },
  'optimisation-conversions-cro': {
    fr: ['agence d’optimisation des conversions (CRO)', 'agences d’optimisation des conversions'],
    en: ['conversion rate optimization agency', 'conversion rate optimization agencies'],
    ar: ['وكالة تحسين معدل التحويل', 'وكالات تحسين معدل التحويل'],
    terms: ['taux de conversion', 'optimisation des conversions', 'conversion rate', 'conversion optimization', 'cro', 'ab testing', 'a b testing', 'test ab', 'تحسين معدل التحويل'],
  },
}
