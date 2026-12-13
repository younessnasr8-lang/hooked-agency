import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { revalidateGlobal } from '../lib/revalidate'

/**
 * Robots des moteurs IA, classés par usage (vérifié en décembre 2026 dans la documentation des éditeurs) :
 * - recherche / indexation : le contenu peut être cité dans les réponses (avec lien) ;
 * - récupération à la demande : un utilisateur demande à l'assistant de lire une page précise ;
 * - entraînement : collecte pour entraîner des modèles, sans citation. Google-Extended n'est pas un robot d'exploration
 *   mais un jeton de contrôle (usage par Gemini / Vertex AI) ; le bloquer n'affecte ni Google Search ni AI Overviews.
 * Googlebot, Bingbot et Applebot (recherche) relèvent de la règle générale « User-agent: * ».
 */
export const AI_BOTS = [
  { label: 'Recherche — OAI-SearchBot (ChatGPT Search)', value: 'OAI-SearchBot', category: 'search' },
  { label: 'Recherche — Claude-SearchBot (Anthropic)', value: 'Claude-SearchBot', category: 'search' },
  { label: 'Recherche — PerplexityBot', value: 'PerplexityBot', category: 'search' },
  { label: 'À la demande — ChatGPT-User', value: 'ChatGPT-User', category: 'user' },
  { label: 'À la demande — Claude-User', value: 'Claude-User', category: 'user' },
  { label: 'À la demande — Perplexity-User', value: 'Perplexity-User', category: 'user' },
  { label: 'Entraînement — GPTBot (OpenAI)', value: 'GPTBot', category: 'training' },
  { label: 'Entraînement — ClaudeBot (Anthropic)', value: 'ClaudeBot', category: 'training' },
  { label: 'Entraînement — Google-Extended (jeton Gemini / Vertex, pas un robot)', value: 'Google-Extended', category: 'training' },
  { label: 'Entraînement — Applebot-Extended', value: 'Applebot-Extended', category: 'training' },
  { label: 'Entraînement — CCBot (Common Crawl)', value: 'CCBot', category: 'training' },
  { label: 'Entraînement — Meta-ExternalAgent', value: 'Meta-ExternalAgent', category: 'training' },
] as const

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Paramètres du site',
  admin: { group: 'Administration' },
  access: {
    read: () => true,
    update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
  },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Entreprise (NAP)',
          description:
            'Ces informations alimentent le footer, le JSON-LD et llms.txt. Elles doivent être identiques à la fiche Google Business Profile.',
          fields: [
            { name: 'brandName', type: 'text', required: true, defaultValue: 'Hooked Agency' },
            {
              name: 'legalName',
              type: 'text',
              required: true,
              defaultValue: 'Hooked Digital SARL',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'shareCapital',
                  type: 'text',
                  label: 'Capital social',
                  admin: { width: '33%' },
                },
                { name: 'rc', type: 'text', label: 'RC', admin: { width: '33%' } },
                { name: 'ice', type: 'text', label: 'ICE', admin: { width: '33%' } },
                {
                  name: 'ifNumber',
                  type: 'text',
                  label: 'Identifiant fiscal (IF)',
                  admin: { width: '33%' },
                },
                { name: 'cnss', type: 'text', label: 'CNSS', admin: { width: '33%' } },
                {
                  name: 'legalForm',
                  type: 'text',
                  label: 'Forme juridique',
                  defaultValue: 'SARL',
                  admin: { width: '33%' },
                },
              ],
            },
            {
              name: 'currentWebsite',
              type: 'text',
              label: 'Site actuel (non modifié)',
              defaultValue: 'https://hookeddigital.net',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'founderName',
                  type: 'text',
                  label: 'Fondateur & CEO (nom complet, pages légales et données structurées)',
                  admin: { width: '50%' },
                },
                {
                  name: 'founderTitle',
                  type: 'text',
                  localized: true,
                  label: 'Fonction affichée',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'serviceAreas',
              type: 'text',
              hasMany: true,
              localized: true,
              label: 'Zones d’intervention',
              admin: {
                description:
                  'Affichées dans les pages institutionnelles et les données structurées (areaServed).',
              },
            },
            {
              name: 'languages',
              type: 'select',
              hasMany: true,
              defaultValue: ['fr', 'en', 'ar'],
              options: [
                { label: 'Français', value: 'fr' },
                { label: 'Anglais', value: 'en' },
                { label: 'Arabe', value: 'ar' },
              ],
            },
            { name: 'tagline', type: 'text', localized: true },
            {
              name: 'phone',
              type: 'text',
              label: 'Téléphone (format international)',
              admin: {
                description:
                  'Doit être identique à la fiche Google Business Profile. Laisser vide tant qu’il n’est pas confirmé : il est alors masqué partout.',
              },
            },
            { name: 'whatsapp', type: 'text', label: 'WhatsApp (format international, sans +)' },
            { name: 'email', type: 'email' },
            {
              name: 'address',
              type: 'group',
              fields: [
                { name: 'street', type: 'text', label: 'Rue / bâtiment' },
                { name: 'office', type: 'text', label: 'Étage / bureau' },
                { name: 'postalCode', type: 'text' },
                { name: 'city', type: 'text', defaultValue: 'Casablanca' },
                { name: 'country', type: 'text', defaultValue: 'MA' },
              ],
            },
            { name: 'latitude', type: 'number', label: 'Latitude du bureau' },
            { name: 'longitude', type: 'number', label: 'Longitude du bureau' },
            { name: 'googleMapsUrl', type: 'text', label: 'Lien de la fiche Google Maps' },
            {
              type: 'row',
              fields: [
                { name: 'googleRating', type: 'number', min: 1, max: 5, label: 'Note Google (relevée sur la fiche)', admin: { width: '25%', step: 0.1 } },
                { name: 'googleReviewCount', type: 'number', min: 0, label: 'Nombre d’avis Google', admin: { width: '25%' } },
                { name: 'googleReviewsCheckedAt', type: 'date', label: 'Relevé le', admin: { width: '25%', description: 'Affiché à côté de la note.' } },
                { name: 'googleWriteReviewUrl', type: 'text', label: 'Lien « laisser un avis »', admin: { width: '25%' } },
              ],
            },
            { name: 'foundingYear', type: 'number' },
            {
              name: 'openingHours',
              type: 'text',
              label: 'Horaires (format schema.org, ex. Mo-Fr 09:00-18:00)',
              defaultValue: 'Mo-Fr 09:00-18:00',
            },
            {
              name: 'socials',
              type: 'array',
              label: 'Profils officiels (sameAs)',
              fields: [
                {
                  name: 'network',
                  type: 'select',
                  required: true,
                  options: [
                    'linkedin',
                    'instagram',
                    'facebook',
                    'tiktok',
                    'youtube',
                    'x',
                    'clutch',
                    'sortlist',
                    'google',
                  ].map((v) => ({
                    label: v,
                    value: v,
                  })),
                },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Chiffres clés',
          fields: [
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'value', type: 'text', required: true },
                { name: 'label', type: 'text', required: true, localized: true },
                {
                  name: 'verified',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Chiffre vérifié (affiché en production)',
                },
              ],
            },
          ],
        },
        {
          label: 'Tracking & consentement',
          description:
            'Identifiants publics uniquement (ils apparaissent dans le code de la page). Les secrets (jeton Meta Conversion API, clés API) restent dans les variables d’environnement du serveur.',
          fields: [
            {
              name: 'consentEnabled',
              type: 'checkbox',
              defaultValue: true,
              label: 'Bandeau de consentement actif (Consent Mode v2, refus par défaut)',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'gtmId',
                  type: 'text',
                  label: 'Google Tag Manager (GTM-XXXX)',
                  admin: { width: '33%' },
                },
                {
                  name: 'ga4Id',
                  type: 'text',
                  label: 'Google Analytics 4 (G-XXXX)',
                  admin: { width: '33%' },
                },
                {
                  name: 'metaPixelId',
                  type: 'text',
                  label: 'Meta Pixel ID',
                  admin: { width: '34%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'googleAdsId',
                  type: 'text',
                  label: 'Google Ads (AW-XXXX)',
                  admin: { width: '33%' },
                },
                {
                  name: 'googleAdsLeadLabel',
                  type: 'text',
                  label: 'Libellé de conversion « lead »',
                  admin: { width: '33%' },
                },
                {
                  name: 'bingVerification',
                  type: 'text',
                  label: 'Code de vérification Bing',
                  admin: { width: '34%' },
                },
              ],
            },
            {
              name: 'googleSiteVerification',
              type: 'text',
              label: 'Code de vérification Google Search Console (balise meta)',
            },
          ],
        },
        {
          label: 'SEO global',
          fields: [
            {
              name: 'seoDefaults',
              type: 'group',
              label: 'Paramètres SEO par défaut',
              admin: { description: 'Appliqués quand une page ne définit pas sa propre valeur. Les pages gardent la priorité.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'siteName', type: 'text', label: 'Nom du site (Open Graph)', defaultValue: 'Hooked Agency', admin: { width: '50%' } },
                    {
                      name: 'titleSuffix',
                      type: 'text',
                      label: 'Suffixe des titres',
                      localized: true,
                      admin: { width: '50%', description: 'Ex. « | Hooked Agency ». Vide = aucun ajout. Ajouté seulement si le titre ne contient pas déjà le nom du site.' },
                    },
                  ],
                },
                {
                  name: 'defaultDescription',
                  type: 'textarea',
                  label: 'Meta description par défaut',
                  localized: true,
                  admin: { description: 'Utilisée si une page n’a pas de description (110–160 caractères conseillés).' },
                },
                { name: 'defaultOgImage', type: 'upload', relationTo: 'media', label: 'Image de partage par défaut (1200 × 630)' },
                {
                  name: 'systemPages',
                  type: 'array',
                  label: 'Title et meta des pages système',
                  labels: { singular: 'Page système', plural: 'Pages système' },
                  admin: {
                    initCollapsed: true,
                    description: 'Accueil, devis, hubs, outils, académie, tarifs, blog. Champ vide = valeur par défaut actuelle (définie dans le code).',
                  },
                  fields: [
                    {
                      name: 'page',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Accueil', value: 'home' },
                        { label: 'Demande de devis', value: 'quote' },
                        { label: 'Tous les services', value: 'services' },
                        { label: 'Toutes les villes', value: 'cities' },
                        { label: 'Outils', value: 'tools' },
                        { label: 'Académie', value: 'academy' },
                        { label: 'Observatoire', value: 'observatory' },
                        { label: 'Tarifs (hub)', value: 'pricing' },
                        { label: 'Blog', value: 'blog' },
                      ],
                    },
                    { name: 'title', type: 'text', label: 'Balise title', localized: true },
                    { name: 'description', type: 'textarea', label: 'Meta description', localized: true },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'twitterHandle', type: 'text', label: 'Compte X / Twitter (@…)', admin: { width: '50%' } },
                    {
                      name: 'maxTitleLength',
                      type: 'number',
                      label: 'Longueur max. des titres (audit)',
                      defaultValue: 65,
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Robots & IA',
          fields: [
            {
              name: 'allowedAiBots',
              type: 'select',
              hasMany: true,
              label: 'Robots IA autorisés',
              defaultValue: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User', 'Claude-User', 'Perplexity-User'],
              options: AI_BOTS.map(({ label, value }) => ({ label, value })),
              admin: {
                description:
                  'Les robots non cochés reçoivent « Disallow: / ». Recherche et récupération à la demande conditionnent les citations dans ChatGPT, Claude et Perplexity ; l\'entraînement n\'apporte aucune citation. Google Search et Bing ne dépendent pas de cette liste.',
              },
            },
            {
              name: 'llmsIntro',
              type: 'textarea',
              label: 'Présentation pour llms.txt',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
}
