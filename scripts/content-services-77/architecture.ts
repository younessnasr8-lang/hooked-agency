/**
 * Architecture commerciale approuvée par le client le 15/12/2026 (« FINAL APPROVAL — 39 MISSING SERVICES »).
 * Référence permanente : ne pas redemander. Voir reports/ARCHITECTURE-77-SERVICES.md.
 *  - 38 services existants (ids, slugs et URL conservés) + 39 services à créer = 77.
 *  - Catégorie = clé de la collection `service-categories`.
 *  - menu : true = méga-menu, false = page publiée et indexable, hors menu.
 */
export type CatKey = 'strategy' | 'ads' | 'seo' | 'social' | 'web' | 'brand' | 'crm' | 'ai'
export type NewService = { key: string; name: string; category: CatKey; menu: boolean; slugs: { en: string; ar: string } }

export const CATEGORIES: Record<CatKey, string> = {
  strategy: 'Stratégie & Conseil',
  ads: 'Acquisition & Publicité',
  seo: 'SEO & GEO',
  social: 'Social Media & Influence',
  web: 'Web & E-commerce',
  brand: 'Branding & Production',
  crm: 'CRM & Automatisation',
  ai: 'Intelligence artificielle & Data',
}

/** Les 39 services approuvés ; `key` = slug FR. */
export const NEW_SERVICES: NewService[] = [
  { key: 'agence-digitale', name: 'Agence digitale', category: 'strategy', menu: true, slugs: { en: 'digital-agency', ar: 'وكالة-رقمية' } },
  { key: 'audit-marketing-digital', name: 'Audit marketing digital', category: 'strategy', menu: false, slugs: { en: 'digital-marketing-audit', ar: 'تدقيق-التسويق-الرقمي' } },
  { key: 'transformation-digitale', name: 'Transformation digitale', category: 'strategy', menu: false, slugs: { en: 'digital-transformation', ar: 'التحول-الرقمي' } },
  { key: 'agence-youtube-ads', name: 'YouTube Ads', category: 'ads', menu: true, slugs: { en: 'youtube-ads-agency', ar: 'وكالة-إعلانات-يوتيوب' } },
  { key: 'remarketing-retargeting', name: 'Remarketing & Retargeting', category: 'ads', menu: false, slugs: { en: 'remarketing-retargeting', ar: 'إعادة-الاستهداف-الإعلاني' } },
  { key: 'audit-seo', name: 'Audit SEO', category: 'seo', menu: false, slugs: { en: 'seo-audit', ar: 'تدقيق-السيو' } },
  { key: 'seo-technique', name: 'SEO technique', category: 'seo', menu: false, slugs: { en: 'technical-seo', ar: 'السيو-التقني' } },
  { key: 'seo-e-commerce', name: 'SEO e-commerce', category: 'seo', menu: false, slugs: { en: 'ecommerce-seo', ar: 'سيو-المتاجر-الإلكترونية' } },
  { key: 'referencement-international', name: 'Référencement international', category: 'seo', menu: false, slugs: { en: 'international-seo', ar: 'السيو-الدولي' } },
  { key: 'netlinking-backlinks', name: 'Netlinking & Backlinks', category: 'seo', menu: false, slugs: { en: 'link-building', ar: 'بناء-الروابط' } },
  { key: 'creation-de-contenu', name: 'Création de contenu', category: 'social', menu: false, slugs: { en: 'content-creation', ar: 'صناعة-المحتوى' } },
  { key: 'redaction-web-copywriting', name: 'Rédaction web & Copywriting', category: 'social', menu: false, slugs: { en: 'copywriting', ar: 'كتابة-المحتوى-التسويقي' } },
  { key: 'social-listening-veille-digitale', name: 'Social Listening & Veille digitale', category: 'social', menu: false, slugs: { en: 'social-listening', ar: 'الرصد-الرقمي' } },
  { key: 'agence-web', name: 'Agence web', category: 'web', menu: true, slugs: { en: 'web-agency', ar: 'وكالة-ويب' } },
  { key: 'agence-wordpress', name: 'WordPress', category: 'web', menu: false, slugs: { en: 'wordpress-agency', ar: 'وكالة-ووردبريس' } },
  { key: 'creation-site-e-commerce', name: 'Création de site e-commerce', category: 'web', menu: true, slugs: { en: 'ecommerce-website-development', ar: 'إنشاء-متجر-إلكتروني' } },
  { key: 'creation-site-vitrine', name: 'Création de site vitrine', category: 'web', menu: false, slugs: { en: 'showcase-website', ar: 'إنشاء-موقع-تعريفي' } },
  { key: 'refonte-site-web', name: 'Refonte de site web', category: 'web', menu: false, slugs: { en: 'website-redesign', ar: 'إعادة-تصميم-المواقع' } },
  { key: 'maintenance-site-web', name: 'Maintenance de site web', category: 'web', menu: false, slugs: { en: 'website-maintenance', ar: 'صيانة-المواقع' } },
  { key: 'creation-landing-page', name: 'Création de landing page', category: 'web', menu: false, slugs: { en: 'landing-page-design', ar: 'تصميم-صفحة-الهبوط' } },
  { key: 'ux-ui-design', name: 'UX/UI Design', category: 'web', menu: false, slugs: { en: 'ux-ui-design', ar: 'تصميم-تجربة-المستخدم' } },
  { key: 'creation-logo', name: 'Création de logo', category: 'brand', menu: false, slugs: { en: 'logo-design', ar: 'تصميم-الشعار' } },
  { key: 'creation-charte-graphique', name: 'Création de charte graphique', category: 'brand', menu: false, slugs: { en: 'brand-guidelines', ar: 'دليل-الهوية-البصرية' } },
  { key: 'design-graphique', name: 'Design graphique', category: 'brand', menu: false, slugs: { en: 'graphic-design', ar: 'التصميم-الجرافيكي' } },
  { key: 'production-video', name: 'Production vidéo', category: 'brand', menu: true, slugs: { en: 'video-production', ar: 'إنتاج-الفيديو-الاحترافي' } },
  { key: 'film-institutionnel', name: 'Film institutionnel', category: 'brand', menu: false, slugs: { en: 'corporate-film', ar: 'الفيلم-المؤسساتي' } },
  { key: 'spot-publicitaire', name: 'Spot publicitaire', category: 'brand', menu: false, slugs: { en: 'tv-commercial-production', ar: 'إنتاج-الإعلانات-المصورة' } },
  { key: 'motion-design', name: 'Motion Design', category: 'brand', menu: true, slugs: { en: 'motion-design', ar: 'موشن-جرافيك' } },
  { key: 'photographie-professionnelle', name: 'Photographie professionnelle', category: 'brand', menu: true, slugs: { en: 'professional-photography', ar: 'التصوير-الاحترافي' } },
  { key: 'photographie-produit-packshot', name: 'Photographie produit & Packshot', category: 'brand', menu: false, slugs: { en: 'product-photography', ar: 'تصوير-المنتجات' } },
  { key: 'sms-marketing', name: 'SMS Marketing', category: 'crm', menu: true, slugs: { en: 'sms-marketing', ar: 'التسويق-عبر-الرسائل-القصيرة' } },
  { key: 'automatisation-commerciale', name: 'Automatisation commerciale', category: 'crm', menu: false, slugs: { en: 'sales-automation', ar: 'أتمتة-المبيعات' } },
  { key: 'automatisation-n8n', name: 'Automatisation n8n', category: 'crm', menu: false, slugs: { en: 'n8n-automation', ar: 'أتمتة-n8n' } },
  { key: 'integration-api', name: 'Intégration API', category: 'crm', menu: false, slugs: { en: 'api-integration', ar: 'ربط-الواجهات-البرمجية' } },
  { key: 'ai-community-manager', name: 'AI Community Manager', category: 'ai', menu: false, slugs: { en: 'ai-community-manager', ar: 'إدارة-المجتمع-بالذكاء-الاصطناعي' } },
  { key: 'automatisation-ia', name: 'Automatisation IA', category: 'ai', menu: false, slugs: { en: 'ai-automation', ar: 'الأتمتة-بالذكاء-الاصطناعي' } },
  { key: 'business-intelligence', name: 'Business Intelligence', category: 'ai', menu: false, slugs: { en: 'business-intelligence', ar: 'ذكاء-الأعمال' } },
  { key: 'tracking-server-side', name: 'Tracking server-side', category: 'ai', menu: false, slugs: { en: 'server-side-tracking', ar: 'التتبع-من-جهة-الخادم' } },
  { key: 'conseil-intelligence-artificielle', name: 'Conseil en intelligence artificielle', category: 'ai', menu: false, slugs: { en: 'ai-consulting', ar: 'استشارات-الذكاء-الاصطناعي' } },
]

/** Hors menu, toujours publiés et indexables. 360° sort du menu le 15/12/2026 pour tenir la cible exacte 43 / 34
 * redemandée par le client (offre globale déjà portée au menu par « Agence digitale » ; réversible). */
export const EXISTING_OFF_MENU = ['publicite-digitale', 'generation-leads-b2b', 'accompagnement-marketing-360']

/** Existants : 38 ; au menu : 38 − 3 = 35, + 8 nouveaux = 43 ; hors menu : 3 + 31 = 34. */
export const EXISTING_COUNT = 38
export const TARGET = { total: 77, menu: 43, offMenu: 34 }
