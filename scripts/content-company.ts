/**
 * Informations fournies par la direction de Hooked Agency (10 déc. 2026).
 * - Tarifs : base indicative EN BROUILLON (rangesValidated = false) → jamais affichés avant validation.
 * - Références : droits de publication à vérifier → masquées en production.
 * - Équipe : prénoms uniquement.
 */
type Loc = 'fr' | 'en' | 'ar'

export const COMPANY = {
  brandName: 'Hooked Agency',
  legalName: 'HOOKED DIGITAL SARL',
  legalForm: 'SARL',
  street: 'Technopark Casablanca, Boulevard Dammam',
  office: { fr: 'Bureau 462', en: 'Office 462', ar: 'المكتب 462' },
  email: 'contact@hookeddigitalagency.com',
  shareCapital: '100 000 MAD',
  rc: '620129',
  ice: '003479646000072',
  ifNumber: '60291632',
  cnss: '5816178',
  phone: '+212 666 755 105',
  whatsapp: '212666755105',
  founderName: 'Youness NASR',
  founderTitle: { fr: 'Fondateur & CEO', en: 'Founder & CEO', ar: 'المؤسس والرئيس التنفيذي' },
  serviceAreas: {
    fr: [
      'Casablanca',
      'Rabat',
      'Marrakech',
      'Tanger',
      'Agadir',
      'Dakhla',
      'Ensemble du Maroc',
      'International',
    ],
    en: [
      'Casablanca',
      'Rabat',
      'Marrakech',
      'Tangier',
      'Agadir',
      'Dakhla',
      'All of Morocco',
      'International',
    ],
    ar: [
      'الدار البيضاء',
      'الرباط',
      'مراكش',
      'طنجة',
      'أكادير',
      'الداخلة',
      'كل المغرب',
      'على المستوى الدولي',
    ],
  },
}

export const CLIENT_REFERENCES = [
  'Royal Air Maroc',
  'OCP',
  'Renault',
  'Dacia',
  'Marjane',
  'Addoha',
  'Tanger Med',
  'RMA',
  'Arab Open University',
  'ISISPHARMA',
  'Galaxy Voyage',
  'Osrah Cosmetics',
  'Parfums Sophie la Girafe',
  'Nomads Rooftop',
  'CTTH',
  'Auto Meski',
  'Biocell Group',
]

export const TEAM: { name: string; role: Record<Loc, string>; services: string[] }[] = [
  {
    name: 'Youness',
    role: { fr: 'Fondateur & Gérant', en: 'Founder & CEO', ar: 'المؤسس والمدير العام' },
    services: ['strategy', 'communication', 'ads', 'ai', 'geo', 'marketing-360'],
  },
  {
    name: 'Said',
    role: { fr: 'Designer graphique', en: 'Graphic Designer', ar: 'مصمم جرافيك' },
    services: ['brand', 'social', 'communication'],
  },
  {
    name: 'Najat',
    role: {
      fr: 'Développeuse web & Experte SEO',
      en: 'Web Developer & SEO Specialist',
      ar: 'مطورة مواقع وخبيرة تحسين محركات البحث',
    },
    services: ['seo', 'geo', 'web', 'shopify', 'ecommerce', 'data'],
  },
  {
    name: 'Youssef',
    role: {
      fr: 'Photographe & Vidéaste',
      en: 'Photographer & Videographer',
      ar: 'مصور فوتوغرافي ومصور فيديو',
    },
    services: ['video', 'influence'],
  },
  {
    name: 'Abderahmane',
    role: { fr: 'Monteur vidéo', en: 'Video Editor', ar: 'مونتير فيديو' },
    services: ['video'],
  },
  {
    name: 'Yassine',
    role: { fr: 'Media Buyer', en: 'Media Buyer', ar: 'متخصص في الإعلانات الرقمية' },
    services: [
      'ads',
      'google-ads',
      'meta-ads',
      'tiktok-ads',
      'linkedin-ads',
      'lead-gen-b2b',
      'ecommerce',
    ],
  },
  {
    name: 'Hanane',
    role: {
      fr: 'Community Manager',
      en: 'Community Manager',
      ar: 'مسؤولة إدارة شبكات التواصل الاجتماعي',
    },
    services: ['social', 'community-management', 'influence'],
  },
  {
    name: 'Kenza',
    role: {
      fr: 'Responsable de comptes clients',
      en: 'Account Manager',
      ar: 'مسؤولة حسابات العملاء',
    },
    services: ['strategy', 'communication', 'marketing-360', 'lead-gen-b2b'],
  },
]

/** Fourchette : [min, max, unité] ; null = sur devis. */
type Range = {
  label: Record<Loc, string>
  value: [number, number, 'month' | 'project' | 'one-off'] | null
}
const T = (fr: string, en: string, ar: string) => ({ fr, en, ar })
const STD = T(
  'Tarif indicatif HT',
  'Indicative price (excl. VAT)',
  'السعر التقديري دون احتساب الضريبة',
)

const fmt = (n: number, l: Loc) =>
  l === 'en' ? n.toLocaleString('en-US') : n.toLocaleString('fr-FR').replace(/ | /g, ' ')
export function priceText(v: Range['value'], l: Loc): string {
  if (!v) return { fr: 'Sur devis', en: 'On quote', ar: 'حسب عرض السعر' }[l]
  const [min, max, unit] = v
  const u = {
    month: { fr: ' DH/mois', en: ' MAD/month', ar: ' درهم شهرياً' },
    project: { fr: ' DH/projet', en: ' MAD/project', ar: ' درهم للمشروع' },
    'one-off': { fr: ' DH', en: ' MAD', ar: ' درهم' },
  }[unit][l]
  if (l === 'fr') return `${fmt(min, l)} à ${fmt(max, l)}${u}`
  if (l === 'en') return `${fmt(min, l)}–${fmt(max, l)}${u}`
  return `من ${fmt(min, l)} إلى ${fmt(max, l)}${u}`
}

export const PRICE_GRID: Record<string, Range[]> = {
  'marketing-360': [{ label: STD, value: [8000, 25000, 'month'] }],
  strategy: [{ label: STD, value: null }],
  seo: [{ label: STD, value: [4000, 15000, 'month'] }],
  geo: [{ label: STD, value: [4000, 12000, 'month'] }],
  'google-ads': [{ label: STD, value: [3000, 10000, 'month'] }],
  'meta-ads': [{ label: STD, value: [3000, 10000, 'month'] }],
  'tiktok-ads': [{ label: STD, value: [3000, 10000, 'month'] }],
  'linkedin-ads': [{ label: STD, value: null }],
  ads: [
    {
      label: T(
        'Google Ads (par plateforme)',
        'Google Ads (per platform)',
        'إعلانات Google (لكل منصة)',
      ),
      value: [3000, 10000, 'month'],
    },
    {
      label: T('Meta Ads (par plateforme)', 'Meta Ads (per platform)', 'إعلانات Meta (لكل منصة)'),
      value: [3000, 10000, 'month'],
    },
    {
      label: T(
        'TikTok Ads (par plateforme)',
        'TikTok Ads (per platform)',
        'إعلانات TikTok (لكل منصة)',
      ),
      value: [3000, 10000, 'month'],
    },
  ],
  social: [
    {
      label: T('Social media management', 'Social media management', 'إدارة وسائل التواصل'),
      value: [4000, 15000, 'month'],
    },
    {
      label: T('Community management', 'Community management', 'تنشيط المجتمع'),
      value: [3000, 8000, 'month'],
    },
  ],
  'community-management': [{ label: STD, value: [3000, 8000, 'month'] }],
  web: [
    {
      label: T('Site vitrine', 'Showcase website', 'موقع تعريفي'),
      value: [6000, 20000, 'one-off'],
    },
    {
      label: T('Site e-commerce', 'E-commerce website', 'متجر إلكتروني'),
      value: [10000, 40000, 'one-off'],
    },
  ],
  ecommerce: [
    {
      label: T('Site e-commerce', 'E-commerce website', 'متجر إلكتروني'),
      value: [10000, 40000, 'one-off'],
    },
  ],
  shopify: [
    {
      label: T('Boutique Shopify', 'Shopify store', 'متجر شوبيفاي'),
      value: [10000, 35000, 'one-off'],
    },
  ],
  brand: [{ label: STD, value: [5000, 25000, 'one-off'] }],
  video: [{ label: STD, value: [3000, 30000, 'project'] }],
  influence: [{ label: STD, value: null }],
  'lead-gen-b2b': [{ label: STD, value: [5000, 20000, 'month'] }],
  ai: [{ label: STD, value: null }],
  automation: [{ label: STD, value: null }],
}

export const PRICE_NOTE: Record<Loc, string> = {
  fr: 'Tarifs indicatifs hors taxes. Les budgets publicitaires et les frais externes ne sont pas inclus.',
  en: 'Indicative prices excluding VAT. Ad budgets and external costs are not included.',
  ar: 'أسعار تقديرية دون احتساب الضريبة، ولا تشمل الميزانيات الإعلانية والمصاريف الخارجية.',
}

/** Services de la grille tarifaire qui n'ont pas encore de page : créés EN BROUILLON (non publiés). */
export const DRAFT_SERVICES: {
  key: string
  category: string
  icon: string
  title: Record<Loc, string>
  slug: Record<Loc, string>
  card: Record<Loc, string>
}[] = [
  {
    key: 'marketing-360',
    category: 'strategy',
    icon: 'target',
    title: T(
      'Accompagnement marketing digital 360°',
      '360° digital marketing retainer',
      'مواكبة التسويق الرقمي 360°',
    ),
    slug: T('accompagnement-marketing-360', 'digital-marketing-360', 'التسويق-الرقمي-360'),
    card: T(
      'Une équipe complète : stratégie, contenus, publicité, SEO et reporting.',
      'A full team: strategy, content, ads, SEO and reporting.',
      'فريق متكامل: الاستراتيجية والمحتوى والإعلانات والسيو والتقارير.',
    ),
  },
  {
    key: 'tiktok-ads',
    category: 'ads',
    icon: 'video',
    title: T('Agence TikTok Ads', 'TikTok Ads agency', 'وكالة إعلانات تيك توك'),
    slug: T('agence-tiktok-ads', 'tiktok-ads-agency', 'وكالة-إعلانات-تيك-توك'),
    card: T(
      'Campagnes TikTok et contenus courts natifs pour toucher les 18–35 ans.',
      'TikTok campaigns and native short videos to reach 18–35s.',
      'حملات تيك توك ومقاطع قصيرة أصلية للوصول إلى فئة 18–35 سنة.',
    ),
  },
  {
    key: 'linkedin-ads',
    category: 'ads',
    icon: 'briefcase',
    title: T('Agence LinkedIn Ads', 'LinkedIn Ads agency', 'وكالة إعلانات لينكدإن'),
    slug: T('agence-linkedin-ads', 'linkedin-ads-agency', 'وكالة-إعلانات-لينكدإن'),
    card: T(
      'Prospection B2B ciblée par fonction, secteur et taille d’entreprise.',
      'B2B prospecting targeted by job title, industry and company size.',
      'استقطاب الشركات حسب الوظيفة والقطاع وحجم الشركة.',
    ),
  },
  {
    key: 'community-management',
    category: 'social',
    icon: 'layers',
    title: T('Community management mensuel', 'Monthly community management', 'إدارة حسابات التواصل الاجتماعي شهريا'),
    slug: T('community-management', 'community-management', 'إدارة-حسابات-التواصل-الاجتماعي'),
    card: T(
      'Animation quotidienne, modération et réponses aux messages.',
      'Daily engagement, moderation and message replies.',
      'تنشيط يومي وإشراف ورد على الرسائل.',
    ),
  },
  {
    key: 'influence',
    category: 'social',
    icon: 'sparkles',
    title: T('Marketing d’influence', 'Influencer marketing', 'التسويق عبر المؤثرين'),
    slug: T('marketing-influence', 'influencer-marketing', 'التسويق-عبر-المؤثرين'),
    card: T(
      'Sélection de créateurs, campagnes et contenus UGC mesurés.',
      'Creator selection, campaigns and measured UGC.',
      'اختيار صناع المحتوى والحملات ومحتوى المستخدمين القابل للقياس.',
    ),
  },
  {
    key: 'lead-gen-b2b',
    category: 'strategy',
    icon: 'target',
    title: T('Génération de leads B2B', 'B2B lead generation', 'توليد العملاء بين الشركات'),
    slug: T('generation-leads-b2b', 'b2b-lead-generation', 'توليد-العملاء-بين-الشركات'),
    card: T(
      'Prospects qualifiés pour vos commerciaux : ciblage, contenus et automatisation.',
      'Qualified prospects for your sales team: targeting, content and automation.',
      'عملاء مؤهلون لفريق المبيعات: الاستهداف والمحتوى والأتمتة.',
    ),
  },
  {
    key: 'automation',
    category: 'ai',
    icon: 'cpu',
    title: T('Automatisation marketing', 'Marketing automation', 'الأتمتة التسويقية'),
    slug: T('automatisation-marketing', 'marketing-automation', 'الأتمتة-التسويقية'),
    card: T(
      'Scénarios email et WhatsApp, relances et scoring automatisés.',
      'Email and WhatsApp journeys, automated follow-ups and scoring.',
      'مسارات البريد وواتساب والتذكير والتنقيط الآلي.',
    ),
  },
]
