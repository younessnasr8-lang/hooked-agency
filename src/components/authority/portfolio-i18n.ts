import type { Locale } from '@/i18n/config'
import { systemPages } from '@/i18n/config'

export const CATEGORY_ORDER = ['web', 'seo-geo', 'ads', 'social', 'branding', 'audiovisual', 'ai-crm', 'strategy'] as const

export const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  fr: { web: 'Sites web & e-commerce', 'seo-geo': 'SEO & GEO', ads: 'Publicité, acquisition & leads', social: 'Réseaux sociaux & influence', branding: 'Branding & design', audiovisual: 'Production audiovisuelle & photo', 'ai-crm': 'IA, CRM & automatisation', strategy: 'Stratégie digitale & conseil' },
  en: { web: 'Websites & e-commerce', 'seo-geo': 'SEO & GEO', ads: 'Ads, acquisition & lead generation', social: 'Social media & influencer marketing', branding: 'Branding & design', audiovisual: 'Audiovisual production & photography', 'ai-crm': 'AI, CRM & automation', strategy: 'Digital strategy & consulting' },
  ar: { web: 'المواقع والتجارة الإلكترونية', 'seo-geo': 'SEO و GEO', ads: 'الإعلانات واكتساب العملاء', social: 'التواصل الاجتماعي والمؤثرون', branding: 'الهوية البصرية والتصميم', audiovisual: 'الإنتاج السمعي البصري والتصوير', 'ai-crm': 'الذكاء الاصطناعي و CRM والأتمتة', strategy: 'الاستراتيجية الرقمية والاستشارات' },
}

export const PF = {
  fr: { eyebrow: 'Portfolio', title: 'Nos réalisations', lead: 'Projets réalisés par Hooked Digital pour ses clients, publiés avec leur accord.', all: 'Tout', client: 'Client', year: 'Année', tech: 'Technologies', site: 'Voir le site en ligne', results: 'Résultats mesurés', period: 'Période', source: 'Source', evidence: 'Preuves', services: 'Services mobilisés', videos: 'Vidéos', cs: 'Lire l’étude de cas', challenge: 'Contexte', work: 'Notre intervention', gallery: 'Galerie', more: 'Voir toutes nos réalisations' },
  en: { eyebrow: 'Portfolio', title: 'Our work', lead: 'Projects delivered by Hooked Digital for its clients, published with their consent.', all: 'All', client: 'Client', year: 'Year', tech: 'Technologies', site: 'Visit the live website', results: 'Measured results', period: 'Period', source: 'Source', evidence: 'Evidence', services: 'Services involved', videos: 'Videos', cs: 'Read the case study', challenge: 'Context', work: 'What we did', gallery: 'Gallery', more: 'See all our work' },
  ar: { eyebrow: 'أعمالنا', title: 'أعمالنا', lead: 'مشاريع أنجزتها Hooked Digital لعملائها، منشورة بموافقتهم.', all: 'الكل', client: 'العميل', year: 'السنة', tech: 'التقنيات', site: 'زيارة الموقع', results: 'نتائج مقاسة', period: 'الفترة', source: 'المصدر', evidence: 'الإثباتات', services: 'الخدمات المقدمة', videos: 'فيديوهات', cs: 'قراءة دراسة الحالة', challenge: 'السياق', work: 'ما أنجزناه', gallery: 'معرض الصور', more: 'عرض جميع أعمالنا' },
} as const

export const portfolioPath = (locale: Locale, slug?: string | null) => `/${locale}/${systemPages.portfolio[locale]}${slug ? `/${slug}` : ''}`
