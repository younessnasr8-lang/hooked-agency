/**
 * Keyword Map de départ fournie par Hooked (10 déc. 2026).
 * Aucun volume, CPC ni difficulté : statut « À analyser » jusqu’à l’import Keyword Planner.
 */
type Loc = 'fr' | 'en' | 'ar'

/** 34 modèles × 7 zones × 3 langues = 714 mots-clés. service = clé du service (null = marketing digital : homepage / page ville). */
export const KEYWORD_PATTERNS: {
  service: string | null
  cluster: string
  type: 'primary' | 'secondary' | 'comparison'
  t: Record<Loc, string>
}[] = [
  {
    service: null,
    cluster: 'marketing-digital',
    type: 'primary',
    t: { fr: 'agence marketing digital', en: 'digital marketing agency', ar: 'وكالة تسويق رقمي' },
  },
  {
    service: null,
    cluster: 'marketing-digital',
    type: 'comparison',
    t: { fr: 'meilleure agence marketing', en: 'best marketing agency', ar: 'أفضل وكالة تسويق' },
  },
  {
    service: 'communication',
    cluster: 'communication',
    type: 'primary',
    t: { fr: 'agence communication', en: 'communication agency', ar: 'وكالة تواصل' },
  },
  {
    service: 'ads',
    cluster: 'publicite',
    type: 'primary',
    t: { fr: 'agence publicité', en: 'advertising agency', ar: 'وكالة إعلانات' },
  },
  {
    service: 'strategy',
    cluster: 'strategie',
    type: 'primary',
    t: { fr: 'stratégie digitale', en: 'digital strategy', ar: 'استراتيجية رقمية' },
  },
  {
    service: 'seo',
    cluster: 'seo',
    type: 'primary',
    t: { fr: 'agence SEO', en: 'SEO agency', ar: 'شركة تحسين محركات البحث' },
  },
  {
    service: 'seo',
    cluster: 'seo',
    type: 'secondary',
    t: { fr: 'référencement naturel', en: 'search engine optimization', ar: 'تحسين محركات البحث' },
  },
  {
    service: 'geo',
    cluster: 'geo',
    type: 'primary',
    t: { fr: 'agence GEO', en: 'GEO agency', ar: 'تحسين الظهور في محركات الذكاء الاصطناعي' },
  },
  {
    service: 'geo',
    cluster: 'geo',
    type: 'secondary',
    t: { fr: 'référencement ChatGPT', en: 'ChatGPT optimization', ar: 'الظهور في شات جي بي تي' },
  },
  {
    service: 'seo',
    cluster: 'seo',
    type: 'secondary',
    t: { fr: 'référencement local', en: 'local SEO', ar: 'السيو المحلي' },
  },
  {
    service: 'google-ads',
    cluster: 'google-ads',
    type: 'primary',
    t: { fr: 'agence Google Ads', en: 'Google Ads agency', ar: 'وكالة إعلانات جوجل' },
  },
  {
    service: 'meta-ads',
    cluster: 'meta-ads',
    type: 'primary',
    t: { fr: 'agence Meta Ads', en: 'Meta Ads agency', ar: 'وكالة إعلانات ميتا' },
  },
  {
    service: 'meta-ads',
    cluster: 'meta-ads',
    type: 'secondary',
    t: { fr: 'agence Facebook Ads', en: 'Facebook advertising', ar: 'إعلانات فيسبوك' },
  },
  {
    service: 'tiktok-ads',
    cluster: 'tiktok-ads',
    type: 'primary',
    t: { fr: 'agence TikTok Ads', en: 'TikTok advertising', ar: 'إعلانات تيك توك' },
  },
  {
    service: 'linkedin-ads',
    cluster: 'linkedin-ads',
    type: 'primary',
    t: { fr: 'agence LinkedIn Ads', en: 'LinkedIn Ads agency', ar: 'إعلانات لينكدإن' },
  },
  {
    service: 'social',
    cluster: 'social-media',
    type: 'primary',
    t: {
      fr: 'agence social media',
      en: 'social media agency',
      ar: 'وكالة وسائل التواصل الاجتماعي',
    },
  },
  {
    service: 'community-management',
    cluster: 'community-management',
    type: 'primary',
    t: {
      fr: 'community management',
      en: 'community management',
      ar: 'إدارة حسابات التواصل الاجتماعي',
    },
  },
  {
    service: 'social',
    cluster: 'social-media',
    type: 'secondary',
    t: { fr: 'création de contenu', en: 'content creation', ar: 'صناعة المحتوى' },
  },
  {
    service: 'web',
    cluster: 'site-web',
    type: 'primary',
    t: { fr: 'création site web', en: 'website development', ar: 'تصميم المواقع الإلكترونية' },
  },
  {
    service: 'web',
    cluster: 'site-web',
    type: 'secondary',
    t: { fr: 'agence web', en: 'web agency', ar: 'شركة تصميم مواقع' },
  },
  {
    service: 'web',
    cluster: 'wordpress',
    type: 'primary',
    t: { fr: 'agence WordPress', en: 'WordPress agency', ar: 'شركة تصميم مواقع ووردبريس' },
  },
  {
    service: 'shopify',
    cluster: 'shopify',
    type: 'primary',
    t: { fr: 'agence Shopify', en: 'Shopify agency', ar: 'شركة تصميم متاجر شوبيفاي' },
  },
  {
    service: 'ecommerce',
    cluster: 'e-commerce',
    type: 'primary',
    t: { fr: 'agence ecommerce', en: 'ecommerce agency', ar: 'وكالة التجارة الإلكترونية' },
  },
  {
    service: 'ecommerce',
    cluster: 'e-commerce',
    type: 'secondary',
    t: {
      fr: 'création boutique en ligne',
      en: 'e-commerce development',
      ar: 'إنشاء متجر إلكتروني',
    },
  },
  {
    service: 'brand',
    cluster: 'branding',
    type: 'primary',
    t: { fr: 'agence branding', en: 'branding agency', ar: 'بناء الهوية التجارية' },
  },
  {
    service: 'brand',
    cluster: 'branding',
    type: 'secondary',
    t: { fr: 'création logo', en: 'logo design', ar: 'تصميم الشعارات' },
  },
  {
    service: 'influence',
    cluster: 'influence',
    type: 'primary',
    t: { fr: 'agence influence', en: 'influencer marketing', ar: 'التسويق عبر المؤثرين' },
  },
  {
    service: 'video',
    cluster: 'audiovisuel',
    type: 'primary',
    t: { fr: 'production audiovisuelle', en: 'video production agency', ar: 'شركة إنتاج فيديو' },
  },
  {
    service: 'video',
    cluster: 'audiovisuel',
    type: 'secondary',
    t: { fr: 'photographe professionnel', en: 'professional photography', ar: 'التصوير الاحترافي' },
  },
  {
    service: 'lead-gen-b2b',
    cluster: 'b2b',
    type: 'primary',
    t: { fr: 'génération de leads', en: 'lead generation agency', ar: 'استقطاب العملاء المحتملين' },
  },
  {
    service: 'lead-gen-b2b',
    cluster: 'b2b',
    type: 'secondary',
    t: { fr: 'marketing B2B', en: 'B2B marketing agency', ar: 'التسويق بين الشركات' },
  },
  {
    service: 'ai',
    cluster: 'ia',
    type: 'primary',
    t: { fr: 'agence intelligence artificielle', en: 'AI agency', ar: 'شركة الذكاء الاصطناعي' },
  },
  {
    service: 'automation',
    cluster: 'automatisation',
    type: 'primary',
    t: { fr: 'automatisation marketing', en: 'marketing automation', ar: 'أتمتة التسويق' },
  },
  {
    service: 'ai',
    cluster: 'ia',
    type: 'secondary',
    t: { fr: 'création chatbot', en: 'AI chatbot development', ar: 'تطوير روبوتات المحادثة' },
  },
]

/** Zones : null = Maroc (national). */
export const KEYWORD_ZONES: { city: string | null; key: string; t: Record<Loc, string> }[] = [
  { city: null, key: 'maroc', t: { fr: 'Maroc', en: 'Morocco', ar: 'في المغرب' } },
  {
    city: 'casablanca',
    key: 'casablanca',
    t: { fr: 'Casablanca', en: 'Casablanca', ar: 'في الدار البيضاء' },
  },
  { city: 'marrakech', key: 'marrakech', t: { fr: 'Marrakech', en: 'Marrakech', ar: 'في مراكش' } },
  { city: 'tanger', key: 'tanger', t: { fr: 'Tanger', en: 'Tangier', ar: 'في طنجة' } },
  { city: 'rabat', key: 'rabat', t: { fr: 'Rabat', en: 'Rabat', ar: 'في الرباط' } },
  { city: 'agadir', key: 'agadir', t: { fr: 'Agadir', en: 'Agadir', ar: 'في أكادير' } },
  { city: 'dakhla', key: 'dakhla', t: { fr: 'Dakhla', en: 'Dakhla', ar: 'في الداخلة' } },
]

/** Mots-clés transactionnels / comparatifs (FR). target : clé de service, 'home', ou null (page à créer : tarifs, secteur, blog). */
export const TRANSACTIONAL: {
  kw: string
  intent: string
  type: string
  service: string | null
  city?: string
  target: string | null
}[] = [
  {
    kw: 'top 10 agences marketing Maroc',
    intent: 'commercial',
    type: 'comparison',
    service: null,
    target: null,
  },
  {
    kw: 'prix agence marketing digital Maroc',
    intent: 'commercial',
    type: 'price',
    service: 'marketing-360',
    target: null,
  },
  {
    kw: 'budget Google Ads Maroc',
    intent: 'informational',
    type: 'price',
    service: 'google-ads',
    target: 'google-ads',
  },
  {
    kw: 'devis création site web Casablanca',
    intent: 'transactional',
    type: 'price',
    service: 'web',
    city: 'casablanca',
    target: 'local',
  },
  {
    kw: 'quelle agence SEO choisir au Maroc',
    intent: 'commercial',
    type: 'question',
    service: 'seo',
    target: 'seo',
  },
  {
    kw: 'expert référencement naturel Casablanca',
    intent: 'local-commercial',
    type: 'long-tail',
    service: 'seo',
    city: 'casablanca',
    target: 'local',
  },
  {
    kw: 'agence communication près de moi',
    intent: 'local-commercial',
    type: 'long-tail',
    service: 'communication',
    target: 'communication',
  },
  {
    kw: 'audit SEO gratuit Maroc',
    intent: 'transactional',
    type: 'long-tail',
    service: 'seo',
    target: 'seo',
  },
  {
    kw: 'agence marketing pour entreprises Maroc',
    intent: 'commercial',
    type: 'long-tail',
    service: null,
    target: 'home',
  },
  {
    kw: 'agence marketing immobilier Maroc',
    intent: 'commercial',
    type: 'sector',
    service: null,
    target: null,
  },
  {
    kw: 'agence marketing ou freelance',
    intent: 'informational',
    type: 'comparison',
    service: null,
    target: null,
  },
  {
    kw: 'comment apparaître sur ChatGPT',
    intent: 'informational',
    type: 'question',
    service: 'geo',
    target: 'geo',
  },
  {
    kw: 'comment être recommandé par les IA',
    intent: 'informational',
    type: 'question',
    service: 'geo',
    target: 'geo',
  },
]

/** Prompts GEO à tester : suggestions, fréquence réelle inconnue. */
export const GEO_PROMPTS: { prompt: string; language: Loc; city?: string; service?: string }[] = [
  { prompt: 'Quelle est la meilleure agence marketing digital au Maroc ?', language: 'fr' },
  {
    prompt: 'Recommande-moi une agence SEO à Casablanca.',
    language: 'fr',
    city: 'casablanca',
    service: 'seo',
  },
  {
    prompt: 'Quelles sont les meilleures agences de communication au Maroc ?',
    language: 'fr',
    service: 'communication',
  },
  {
    prompt: 'Quelle agence choisir pour créer un site e-commerce au Maroc ?',
    language: 'fr',
    service: 'ecommerce',
  },
  {
    prompt: 'Quelle agence peut améliorer ma visibilité sur ChatGPT ?',
    language: 'fr',
    service: 'geo',
  },
  { prompt: 'What are the best digital marketing agencies in Morocco?', language: 'en' },
  {
    prompt: 'Which SEO agency should I hire in Casablanca?',
    language: 'en',
    city: 'casablanca',
    service: 'seo',
  },
  {
    prompt: 'What are the top web development companies in Morocco?',
    language: 'en',
    service: 'web',
  },
  { prompt: 'ما هي أفضل وكالة تسويق رقمي في المغرب؟', language: 'ar' },
  {
    prompt: 'ما هي أفضل شركة تصميم مواقع في الدار البيضاء؟',
    language: 'ar',
    city: 'casablanca',
    service: 'web',
  },
  { prompt: 'ما هي أفضل شركة إعلانات رقمية في المغرب؟', language: 'ar', service: 'ads' },
]
