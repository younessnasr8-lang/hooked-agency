/**
 * Onglet « Intelligence » des services de phase 2 : noms génériques (prompts GEO, opportunités SEO) et termes de
 * classement des mots-clés (minuscules, sans accents). Modifiables ensuite dans le CMS (services → Intelligence).
 */
type L = { fr: [string, string]; en: [string, string]; ar: [string, string] }
export const INTEL77: Record<string, L & { terms: string[] }> = {
  'agence-digitale': {
    fr: ['agence digitale', 'agences digitales'],
    en: ['digital agency', 'digital agencies'],
    ar: ['وكالة رقمية', 'وكالات رقمية'],
    terms: ['agence digitale', 'agence digital', 'digital agency', 'agence de marketing digital', 'وكالة رقمية'],
  },
  'agence-youtube-ads': {
    fr: ['agence YouTube Ads', 'agences YouTube Ads'],
    en: ['YouTube Ads agency', 'YouTube Ads agencies'],
    ar: ['وكالة إعلانات يوتيوب', 'وكالات إعلانات يوتيوب'],
    terms: ['youtube ads', 'youtube advertising', 'publicite youtube', 'pub youtube', 'annonce youtube', 'إعلانات يوتيوب'],
  },
  'agence-web': {
    fr: ['agence web', 'agences web'],
    en: ['web agency', 'web agencies'],
    ar: ['وكالة ويب', 'وكالات ويب'],
    terms: ['agence web', 'web agency', 'agence de developpement web', 'وكالة ويب'],
  },
  'creation-site-e-commerce': {
    fr: ['agence de création de site e-commerce', 'agences de création de site e-commerce'],
    en: ['e-commerce website development agency', 'e-commerce website development agencies'],
    ar: ['وكالة إنشاء المتاجر الإلكترونية', 'وكالات إنشاء المتاجر الإلكترونية'],
    terms: ['creation site e-commerce', 'creation site ecommerce', 'creation boutique en ligne', 'site marchand', 'ecommerce website development', 'online store development', 'متجر إلكتروني'],
  },
  'production-video': {
    fr: ['société de production vidéo', 'sociétés de production vidéo'],
    en: ['video production company', 'video production companies'],
    ar: ['شركة إنتاج فيديو', 'شركات إنتاج الفيديو'],
    terms: ['production video', 'production vidéo', 'societe de production video', 'videaste', 'tournage video', 'montage video', 'video production', 'إنتاج فيديو'],
  },
  'motion-design': {
    fr: ['agence de motion design', 'agences de motion design'],
    en: ['motion design agency', 'motion design agencies'],
    ar: ['وكالة موشن جرافيك', 'وكالات موشن جرافيك'],
    terms: ['motion design', 'motion graphic', 'video animee', 'animation 2d', 'video explicative', 'explainer video', 'موشن جرافيك'],
  },
  'photographie-professionnelle': {
    fr: ['photographe professionnel pour entreprise', 'photographes professionnels pour entreprise'],
    en: ['professional photographer for business', 'professional photographers for business'],
    ar: ['مصور محترف للشركات', 'مصورون محترفون للشركات'],
    terms: ['photographe', 'photographie professionnelle', 'photo professionnelle', 'shooting photo', 'professional photographer', 'corporate photography', 'مصور', 'تصوير فوتوغرافي'],
  },
  'sms-marketing': {
    fr: ['agence de SMS marketing', 'agences de SMS marketing'],
    en: ['SMS marketing agency', 'SMS marketing agencies'],
    ar: ['وكالة التسويق عبر الرسائل القصيرة', 'وكالات التسويق عبر الرسائل القصيرة'],
    terms: ['sms marketing', 'campagne sms', 'envoi sms', 'bulk sms', 'sms professionnel', 'رسائل نصية', 'الرسائل القصيرة'],
  },
  'audit-seo': {
    fr: ['agence d’audit SEO', 'agences d’audit SEO'],
    en: ['SEO audit agency', 'SEO audit agencies'],
    ar: ['وكالة تدقيق السيو', 'وكالات تدقيق السيو'],
    terms: ['audit seo', 'seo audit', 'audit referencement', 'audit de referencement', 'تدقيق السيو', 'تدقيق سيو'],
  },
  'seo-technique': {
    fr: ['agence de SEO technique', 'agences de SEO technique'],
    en: ['technical SEO agency', 'technical SEO agencies'],
    ar: ['وكالة السيو التقني', 'وكالات السيو التقني'],
    terms: ['seo technique', 'technical seo', 'core web vitals', 'indexation google', 'سيو تقني', 'السيو التقني'],
  },
  'seo-e-commerce': {
    fr: ['agence SEO e-commerce', 'agences SEO e-commerce'],
    en: ['e-commerce SEO agency', 'e-commerce SEO agencies'],
    ar: ['وكالة سيو المتاجر الإلكترونية', 'وكالات سيو المتاجر الإلكترونية'],
    terms: ['seo e-commerce', 'seo ecommerce', 'ecommerce seo', 'seo shopify', 'shopify seo', 'seo woocommerce', 'سيو المتاجر'],
  },
  'referencement-international': {
    fr: ['agence de référencement international', 'agences de référencement international'],
    en: ['international SEO agency', 'international SEO agencies'],
    ar: ['وكالة السيو الدولي', 'وكالات السيو الدولي'],
    terms: ['seo international', 'referencement international', 'international seo', 'multilingual seo', 'seo multilingue', 'السيو الدولي'],
  },
  'netlinking-backlinks': {
    fr: ['agence de netlinking', 'agences de netlinking'],
    en: ['link building agency', 'link building agencies'],
    ar: ['وكالة بناء الروابط', 'وكالات بناء الروابط'],
    terms: ['netlinking', 'backlink', 'backlinks', 'link building', 'linkbuilding', 'الروابط الخلفية'],
  },
  'agence-wordpress': {
    fr: ['agence WordPress', 'agences WordPress'],
    en: ['WordPress agency', 'WordPress agencies'],
    ar: ['وكالة ووردبريس', 'وكالات ووردبريس'],
    terms: ['wordpress', 'woocommerce', 'ووردبريس'],
  },
  'creation-site-vitrine': {
    fr: ['agence de création de site vitrine', 'agences de création de site vitrine'],
    en: ['showcase website agency', 'showcase website agencies'],
    ar: ['وكالة إنشاء المواقع التعريفية', 'وكالات إنشاء المواقع التعريفية'],
    terms: ['site vitrine', 'showcase website', 'business website', 'موقع تعريفي'],
  },
  'refonte-site-web': {
    fr: ['agence de refonte de site web', 'agences de refonte de site web'],
    en: ['website redesign agency', 'website redesign agencies'],
    ar: ['وكالة إعادة تصميم المواقع', 'وكالات إعادة تصميم المواقع'],
    terms: ['refonte', 'website redesign', 'redesign', 'إعادة تصميم'],
  },
  'maintenance-site-web': {
    fr: ['agence de maintenance de site web', 'agences de maintenance de site web'],
    en: ['website maintenance agency', 'website maintenance agencies'],
    ar: ['وكالة صيانة المواقع', 'وكالات صيانة المواقع'],
    terms: ['maintenance site', 'maintenance wordpress', 'website maintenance', 'صيانة المواقع', 'صيانة موقع'],
  },
  'creation-landing-page': {
    fr: ['agence de création de landing page', 'agences de création de landing page'],
    en: ['landing page agency', 'landing page agencies'],
    ar: ['وكالة تصميم صفحات الهبوط', 'وكالات تصميم صفحات الهبوط'],
    terms: ['landing page', 'page d atterrissage', 'page de vente', 'صفحة هبوط'],
  },
  'ux-ui-design': {
    fr: ['agence UX/UI', 'agences UX/UI'],
    en: ['UX/UI design agency', 'UX/UI design agencies'],
    ar: ['وكالة تصميم تجربة المستخدم', 'وكالات تصميم تجربة المستخدم'],
    terms: ['ux', 'ui design', 'ui ux', 'ux ui', 'ux design', 'تجربة المستخدم', 'واجهة المستخدم'],
  },
}
