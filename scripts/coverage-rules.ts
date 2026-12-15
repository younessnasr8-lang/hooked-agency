/** Règles partagées du registre de couverture (seed-coverage-decisions, reassess-coverage). */
/** Services dont la prestation est identique quelle que soit la ville (pilotage et livraison à distance). */
export const REMOTE = new Set([
  'agence-google-ads', 'agence-meta-ads', 'agence-tiktok-ads', 'agence-linkedin-ads', 'generation-leads-b2b',
  'agence-inbound-marketing', 'data-analytics-tracking', 'agence-intelligence-artificielle', 'agence-agents-ia',
  'creation-chatbot-ia', 'automatisation-marketing', 'agence-email-marketing', 'agence-whatsapp-marketing',
  'integration-crm', 'agence-geo', 'agence-shopify', 'agence-e-commerce', 'developpement-application-mobile',
  'optimisation-conversions-cro', 'accompagnement-marketing-360', 'agence-growth-marketing',
  // architecture 77 (15/12/2026) : prestations livrées à distance ; tournages, photo, contenus et ateliers restent
  // hors de cette liste (rendus en partie sur place)
  'agence-digitale', 'audit-marketing-digital', 'agence-youtube-ads', 'remarketing-retargeting', 'audit-seo', 'seo-technique',
  'seo-e-commerce', 'referencement-international', 'netlinking-backlinks', 'redaction-web-copywriting',
  'social-listening-veille-digitale', 'agence-web', 'agence-wordpress', 'creation-site-e-commerce', 'creation-site-vitrine',
  'refonte-site-web', 'maintenance-site-web', 'creation-landing-page', 'ux-ui-design', 'creation-logo',
  'creation-charte-graphique', 'design-graphique', 'motion-design', 'sms-marketing', 'automatisation-commerciale',
  'automatisation-n8n', 'integration-api', 'ai-community-manager', 'automatisation-ia', 'business-intelligence',
  'tracking-server-side',
])

/**
 * Services à fort potentiel de leads pour une entreprise locale (achat souvent décidé avec un prestataire proche,
 * recherches « service + ville » fréquentes) : site, SEO local, publicité, réseaux sociaux, communication, production.
 */
export const HIGH_LEAD = new Set([
  'creation-site-web', 'agence-web', 'creation-site-vitrine', 'creation-site-e-commerce', 'agence-wordpress', 'refonte-site-web',
  'agence-seo', 'agence-referencement-local', 'publicite-digitale', 'agence-google-ads', 'agence-meta-ads',
  'gestion-reseaux-sociaux', 'community-management', 'agence-de-communication', 'agence-digitale',
  'branding-identite-visuelle', 'creation-logo', 'production-video', 'production-audiovisuelle', 'production-video-ugc',
  'photographie-professionnelle', 'film-institutionnel', 'agence-e-reputation', 'marketing-influence',
])
