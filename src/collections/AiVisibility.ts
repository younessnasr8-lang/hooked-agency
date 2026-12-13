import type { CollectionConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { geoStats } from '../lib/keywords/geo'

const can = ({ req }: { req: { user?: unknown } }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')

/** Prompts GEO à surveiller dans les moteurs IA. Fréquence réelle inconnue sauf preuve. */
export const AiPrompts: CollectionConfig = {
  slug: 'ai-prompts',
  labels: { singular: 'Prompt IA', plural: 'Prompts IA (GEO)' },
  admin: {
    useAsTitle: 'prompt',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['prompt', 'intentType', 'language', 'city', 'service', 'origin', 'active'],
    components: { beforeListTable: ['@/components/admin/GeoInsights#GeoInsights'] },
  },
  access: { read: can, create: can, update: can, delete: can },
  endpoints: [
    {
      // GET /api/ai-prompts/stats : part de visibilité, mentions, citations, concurrents, sources
      path: '/stats',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst'))
          return Response.json({ error: 'Accès refusé' }, { status: 403 })
        return Response.json(await geoStats(req.payload))
      },
    },
  ],
  fields: [
    { name: 'prompt', type: 'text', required: true },
    {
      name: 'intentType',
      type: 'select',
      label: 'Intention',
      index: true,
      options: [
        { label: 'Meilleure agence (best)', value: 'best' },
        { label: 'Top / classement', value: 'top' },
        { label: 'Recommandation', value: 'recommended' },
        { label: 'Prix / tarifs', value: 'pricing' },
        { label: 'Comparaison', value: 'comparison' },
        { label: 'Solution métier (business)', value: 'business-solution' },
        { label: 'Secteur', value: 'sector' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'language',
          type: 'select',
          required: true,
          defaultValue: 'fr',
          options: ['fr', 'en', 'ar'].map((v) => ({ label: v.toUpperCase(), value: v })),
          admin: { width: '25%' },
        },
        { name: 'city', type: 'relationship', relationTo: 'cities', admin: { width: '25%' } },
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '25%' } },
        { name: 'sector', type: 'relationship', relationTo: 'sectors', admin: { width: '25%' } },
      ],
    },
    {
      name: 'origin',
      type: 'select',
      required: true,
      defaultValue: 'suggested',
      label: 'Origine',
      options: [
        { label: 'Suggéré (hypothèse — fréquence inconnue)', value: 'suggested' },
        { label: 'Observé (prospect, client, outil de mesure)', value: 'observed' },
      ],
    },
    {
      name: 'evidence',
      type: 'textarea',
      label: 'Preuve de l’observation (source, date)',
      admin: { condition: (d) => d?.origin === 'observed' },
    },
    {
      name: 'engines',
      type: 'select',
      hasMany: true,
      defaultValue: ['chatgpt', 'gemini', 'perplexity', 'claude', 'copilot'],
      options: [
        { label: 'ChatGPT', value: 'chatgpt' },
        { label: 'Gemini', value: 'gemini' },
        { label: 'Perplexity', value: 'perplexity' },
        { label: 'Claude', value: 'claude' },
        { label: 'Copilot', value: 'copilot' },
        { label: 'Google AI Overviews / AI Mode', value: 'google-ai' },
        { label: 'Le Chat (Mistral)', value: 'mistral' },
      ],
    },
    { name: 'active', type: 'checkbox', defaultValue: true, label: 'Suivi actif' },
  ],
}

/** Une réponse d'un moteur IA à un prompt, à une date donnée. */
export const AiObservations: CollectionConfig = {
  slug: 'ai-observations',
  labels: { singular: 'Observation IA', plural: 'Observations IA' },
  admin: {
    useAsTitle: 'summary',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['prompt', 'engine', 'observedAt', 'hookedMentioned', 'hookedCited', 'method'],
  },
  access: { read: can, create: can, update: can, delete: can },
  fields: [
    { name: 'prompt', type: 'relationship', relationTo: 'ai-prompts', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'engine',
          type: 'select',
          required: true,
          options: ['chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai', 'google-ai-mode', 'mistral'].map(
            (v) => ({ label: v, value: v }),
          ),
          admin: { width: '33%' },
        },
        {
          name: 'observedAt',
          type: 'date',
          required: true,
          defaultValue: () => new Date().toISOString(),
          admin: { width: '33%' },
        },
        {
          name: 'method',
          type: 'select',
          required: true,
          defaultValue: 'manual-ui',
          label: 'Méthode',
          options: [
            { label: 'Interface publique (relevé manuel)', value: 'manual-ui' },
            { label: 'API officielle', value: 'api' },
          ],
          admin: { width: '33%' },
        },
      ],
    },
    { name: 'model', type: 'text', label: 'Modèle (API)', admin: { condition: (d) => d?.method === 'api' } },
    { name: 'summary', type: 'text', label: 'Résumé de la réponse' },
    { name: 'response', type: 'textarea', label: 'Réponse (extrait)' },
    {
      type: 'row',
      fields: [
        {
          name: 'hookedMentioned',
          type: 'checkbox',
          label: 'Hooked mentionnée',
          admin: { width: '33%' },
        },
        {
          name: 'hookedCited',
          type: 'checkbox',
          label: 'Site Hooked cité en source',
          admin: { width: '33%' },
        },
        {
          name: 'rank',
          type: 'number',
          label: 'Rang dans les recommandations',
          admin: { width: '33%' },
        },
      ],
    },
    { name: 'competitors', type: 'text', hasMany: true, label: 'Concurrents recommandés' },
    { name: 'sources', type: 'text', hasMany: true, label: 'Sources citées (URL)' },
  ],
}
