/**
 * Chaînes commerciales : parcours logiques entre services (slugs FR, identifiants stables).
 * Chaque page de service relie l'étape précédente et la suivante de ses chaînes, dans les deux sens.
 * Partagé par le modèle de page service et par l'audit du maillage (scripts/link-audit.ts).
 */
export const CHAINS: [string, string[]][] = [
  ['Acquisition payante', ['agence-google-ads', 'creation-landing-page', 'optimisation-conversions-cro', 'data-analytics-tracking', 'integration-crm']],
  ['SEO et GEO', ['agence-seo', 'agence-geo', 'audit-seo', 'seo-technique', 'netlinking-backlinks']],
  ['Social', ['gestion-reseaux-sociaux', 'community-management', 'agence-meta-ads', 'production-video-ugc', 'marketing-influence']],
  ['Web', ['agence-web', 'creation-site-web', 'agence-wordpress', 'agence-seo', 'maintenance-site-web']],
  ['IA conversationnelle', ['creation-chatbot-ia', 'agence-whatsapp-marketing', 'integration-crm', 'automatisation-n8n', 'agence-agents-ia']],
  ['Marque', ['branding-identite-visuelle', 'creation-logo', 'creation-charte-graphique', 'design-graphique']],
]

/** Étapes voisines (précédente et suivante) d'un service dans toutes ses chaînes, sans doublon. */
export function chainNeighbours(frSlug: string | null | undefined): string[] {
  if (!frSlug) return []
  const out: string[] = []
  for (const [, slugs] of CHAINS)
    slugs.forEach((s, i) => {
      if (s !== frSlug) return
      for (const n of [slugs[i - 1], slugs[i + 1]]) if (n && n !== frSlug && !out.includes(n)) out.push(n)
    })
  return out
}
