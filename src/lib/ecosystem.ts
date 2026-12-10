import type { ToolKey } from '@/lib/tools/registry'
import { TRACKS } from '@/lib/academy'

/**
 * Connexions de l'écosystème Hooked : outils ↔ thèmes de l'Observatory ↔ catégories de guides ↔ parcours Academy.
 * Les thèmes sont les clusters Keyword Planner de l'Observatory.
 */
export const TOOL_THEME: Record<ToolKey, string> = {
  'ads-budget': 'google-ads',
  roas: 'publicite',
  'cpa-target': 'b2b',
  utm: 'data',
  'serp-preview': 'seo',
  hreflang: 'seo',
  'faq-schema': 'seo',
  'local-schema': 'seo',
  'whatsapp-link': 'social-media',
  'conversion-rate': 'site-web',
  'keyword-density': 'seo',
  'robots-txt': 'seo',
  'llms-txt': 'geo',
  'engagement-rate': 'social-media',
  clv: 'e-commerce',
  'geo-checklist': 'geo',
}

/** Catégorie de guide (slug FR) → thème Observatory. */
export const CATEGORY_THEME: Record<string, string> = {
  seo: 'seo',
  'geo-ia': 'geo',
  'google-ads': 'google-ads',
  'meta-ads': 'meta-ads',
  'tiktok-linkedin-ads': 'tiktok-ads',
  'reseaux-sociaux': 'social-media',
  'contenu-video': 'audiovisuel',
  'sites-web': 'site-web',
  'e-commerce': 'e-commerce',
  branding: 'branding',
  communication: 'communication',
  'leads-b2b': 'b2b',
  automatisation: 'automatisation',
  'data-tracking': 'data',
  'strategie-digitale': 'marketing-digital',
  'choisir-une-agence': 'marketing-digital',
}

/** Parcours Academy qui contient l'outil (le premier trouvé). */
export const trackForTool = (k: ToolKey) => TRACKS.find((t) => t.tools.includes(k))
/** Parcours Academy qui contient la catégorie de guide. */
export const trackForCategory = (slugFr: string) =>
  TRACKS.find((t) => t.categories.includes(slugFr))
