import type { Locale } from '@/i18n/config'
import type { ToolKey } from '@/lib/tools/registry'

/**
 * Hooked Academy : parcours d'apprentissage construits à partir des guides publiés du blog
 * (catégories) et des outils gratuits. Aucun guide n'est listé tant qu'il n'est pas publié.
 */
export type Track = {
  key: string
  categories: string[] // slugs FR des catégories du blog
  tools: ToolKey[]
  loc: Record<Locale, { title: string; description: string }>
}

export const TRACKS: Track[] = [
  {
    key: 'fondamentaux',
    categories: [
      'strategie-digitale',
      'choisir-une-agence',
      'marketing-local-maroc',
      'marketing-par-secteur',
    ],
    tools: ['cpa-target', 'clv', 'conversion-rate'],
    loc: {
      fr: {
        title: 'Les fondamentaux du marketing digital',
        description:
          'Définir ses objectifs, son budget et ses indicateurs avant de lancer la moindre action, et savoir choisir ses partenaires.',
      },
      en: {
        title: 'Digital marketing fundamentals',
        description:
          'Set goals, budget and KPIs before launching any action, and learn how to choose the right partners.',
      },
      ar: {
        title: 'أساسيات التسويق الرقمي',
        description:
          'تحديد الأهداف والميزانية والمؤشرات قبل إطلاق أي عمل، ومعرفة كيفية اختيار الشركاء.',
      },
    },
  },
  {
    key: 'seo-geo',
    categories: ['seo', 'geo-ia', 'sites-web'],
    tools: [
      'serp-preview',
      'hreflang',
      'faq-schema',
      'local-schema',
      'robots-txt',
      'llms-txt',
      'geo-checklist',
      'keyword-density',
    ],
    loc: {
      fr: {
        title: 'Être trouvé sur Google et dans les moteurs IA',
        description:
          'SEO technique, contenu, SEO local et GEO : les bases pour apparaître sur Google, Google Maps, ChatGPT, Gemini et Perplexity.',
      },
      en: {
        title: 'Getting found on Google and AI engines',
        description:
          'Technical SEO, content, local SEO and GEO: the basics to appear on Google, Google Maps, ChatGPT, Gemini and Perplexity.',
      },
      ar: {
        title: 'الظهور على Google ومحركات الذكاء الاصطناعي',
        description:
          'SEO التقني والمحتوى وSEO المحلي وGEO: الأسس للظهور على Google وخرائطه وChatGPT وGemini وPerplexity.',
      },
    },
  },
  {
    key: 'publicite',
    categories: ['google-ads', 'meta-ads', 'tiktok-linkedin-ads'],
    tools: ['ads-budget', 'roas', 'cpa-target', 'utm'],
    loc: {
      fr: {
        title: 'Publicité en ligne rentable',
        description:
          'Google Ads, Meta Ads, TikTok et LinkedIn : structurer ses campagnes, fixer un budget et piloter la rentabilité.',
      },
      en: {
        title: 'Profitable online advertising',
        description:
          'Google Ads, Meta Ads, TikTok and LinkedIn: structure campaigns, set a budget and manage profitability.',
      },
      ar: {
        title: 'إعلانات رقمية مربحة',
        description:
          'Google Ads وMeta Ads وTikTok وLinkedIn: هيكلة الحملات وتحديد الميزانية وإدارة المردودية.',
      },
    },
  },
  {
    key: 'social-contenu',
    categories: ['reseaux-sociaux', 'contenu-video', 'branding', 'communication'],
    tools: ['engagement-rate', 'whatsapp-link'],
    loc: {
      fr: {
        title: 'Réseaux sociaux, contenu et marque',
        description:
          'Construire une marque cohérente, produire du contenu utile et mesurer l’engagement sur les réseaux.',
      },
      en: {
        title: 'Social media, content and brand',
        description:
          'Build a consistent brand, produce useful content and measure engagement on social media.',
      },
      ar: {
        title: 'وسائل التواصل والمحتوى والعلامة',
        description: 'بناء علامة متناسقة وإنتاج محتوى مفيد وقياس التفاعل على الشبكات الاجتماعية.',
      },
    },
  },
  {
    key: 'croissance',
    categories: ['e-commerce', 'leads-b2b', 'automatisation', 'data-tracking'],
    tools: ['conversion-rate', 'clv', 'utm', 'whatsapp-link'],
    loc: {
      fr: {
        title: 'E-commerce, leads et automatisation',
        description:
          'Générer des ventes et des leads qualifiés, automatiser le suivi et mesurer chaque canal correctement.',
      },
      en: {
        title: 'E-commerce, leads and automation',
        description:
          'Generate sales and qualified leads, automate follow-up and measure every channel correctly.',
      },
      ar: {
        title: 'التجارة الإلكترونية والعملاء والأتمتة',
        description: 'توليد المبيعات والعملاء المؤهلين وأتمتة المتابعة وقياس كل قناة بشكل صحيح.',
      },
    },
  },
]

/** En dessous de ce nombre de guides publiés, la page reste en noindex (contenu trop mince). */
export const ACADEMY_MIN_GUIDES = 3

/**
 * Page de présentation de Hooked Academy (mission, approche, domaines, ressources existantes, feuille de route) :
 * un contenu propre et substantiel, indexable même avant la publication des guides. Les guides et la feuille de
 * route restent distingués : aucune formation, certification ou inscription n'est présentée comme disponible.
 */
export const ACADEMY_PRESENTATION = true
export const academyIndexable = (publishedGuides: number) => ACADEMY_PRESENTATION || publishedGuides >= ACADEMY_MIN_GUIDES
