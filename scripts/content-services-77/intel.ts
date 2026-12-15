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
}
