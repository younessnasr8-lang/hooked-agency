import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'

const canRead = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst', 'sales')
const canEdit = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')

const METHOD = {
  name: 'method',
  type: 'select' as const,
  required: true,
  label: 'Méthode',
  options: [
    { label: 'Relevé manuel dans l’interface (Google, Maps, assistant IA)', value: 'manual-ui' },
    { label: 'API (Ahrefs, Search Console, SerpApi…)', value: 'api' },
    { label: 'Recherche web (moteur autre que Google)', value: 'web-search' },
    { label: 'Information fournie par la direction', value: 'client-provided' },
  ],
  admin: {
    description:
      'Une observation d’interface publique n’est jamais présentée comme une donnée d’API, et inversement.',
  },
}

/**
 * Competitor Intelligence : fiches concurrents + observations datées et sourcées.
 * Aucune position, aucun backlink ni aucune recommandation IA n'est saisi sans observation qui le prouve.
 */
export const Competitors: CollectionConfig = {
  slug: 'competitors',
  labels: { singular: 'Concurrent', plural: 'Concurrents' },
  admin: {
    useAsTitle: 'name',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['name', 'domain', 'kind', 'cities', 'domainRating', 'observationCount'],
    components: { beforeListTable: ['@/components/admin/CompetitorPanel#CompetitorPanel'] },
    description:
      'Concurrents identifiés sur Google, Google Maps, les moteurs IA ou par la direction. Chaque donnée vient d’une observation datée.',
  },
  access: { read: canRead, create: canEdit, update: canEdit, delete: canEdit },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
        {
          name: 'domain',
          type: 'text',
          unique: true,
          admin: { width: '30%', description: 'Sans https:// ni www.' },
        },
        {
          name: 'kind',
          type: 'select',
          defaultValue: 'agency',
          options: [
            { label: 'Agence', value: 'agency' },
            { label: 'Freelance', value: 'freelance' },
            { label: 'Annuaire / comparateur', value: 'directory' },
            { label: 'Média / blog', value: 'media' },
            { label: 'Autre', value: 'other' },
          ],
          admin: { width: '30%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'cities',
          type: 'relationship',
          relationTo: 'cities',
          hasMany: true,
          admin: { width: '50%' },
        },
        {
          name: 'services',
          type: 'relationship',
          relationTo: 'services',
          hasMany: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'domainRating',
          type: 'number',
          label: 'Domain Rating (Ahrefs)',
          admin: { width: '25%', readOnly: true },
        },
        {
          name: 'domainRatingAt',
          type: 'date',
          label: 'DR relevé le',
          admin: { width: '25%', readOnly: true },
        },
        {
          name: 'observationCount',
          type: 'number',
          label: 'Observations',
          admin: { width: '25%', readOnly: true },
        },
        {
          name: 'lastSeenAt',
          type: 'date',
          label: 'Dernière observation',
          admin: { width: '25%', readOnly: true },
        },
      ],
    },
    {
      name: 'strengths',
      type: 'textarea',
      label: 'Points forts observés (contenus, avis, offres)',
    },
    {
      name: 'contentGaps',
      type: 'textarea',
      label: 'Contenus manquants chez Hooked face à ce concurrent',
    },
    { name: 'differentiation', type: 'textarea', label: 'Opportunités de différenciation' },
    { name: 'actions', type: 'textarea', label: 'Actions recommandées' },
  ],
}

export const CompetitorObservations: CollectionConfig = {
  slug: 'competitor-observations',
  labels: { singular: 'Observation concurrentielle', plural: 'Observations concurrentielles' },
  admin: {
    useAsTitle: 'query',
    group: 'Intelligence SEO / GEO',
    defaultColumns: [
      'query',
      'channel',
      'method',
      'competitor',
      'position',
      'city',
      'language',
      'observedAt',
    ],
  },
  access: { read: canRead, create: canEdit, update: canEdit, delete: canEdit },
  hooks: {
    afterChange: [
      // Compteurs de la fiche concurrent
      async ({ doc, req }) => {
        const id = typeof doc.competitor === 'object' ? doc.competitor?.id : doc.competitor
        if (!id) return doc
        const all = await req.payload.find({
          collection: 'competitor-observations',
          where: { competitor: { equals: id } },
          limit: 1,
          sort: '-observedAt',
          depth: 0,
          req,
          overrideAccess: true,
        })
        await req.payload.update({
          collection: 'competitors',
          id,
          data: { observationCount: all.totalDocs, lastSeenAt: all.docs[0]?.observedAt } as never,
          req,
          overrideAccess: true,
        })
        return doc
      },
    ],
  },
  fields: [
    { name: 'query', type: 'text', required: true, label: 'Requête ou prompt' },
    {
      type: 'row',
      fields: [
        {
          name: 'channel',
          type: 'select',
          required: true,
          options: [
            { label: 'Google — résultats naturels', value: 'google-organic' },
            { label: 'Google Maps / pack local', value: 'google-maps' },
            { label: 'Google — annonces', value: 'google-ads' },
            { label: 'Assistant IA (ChatGPT, Gemini, Perplexity…)', value: 'llm' },
            { label: 'Autre moteur / recherche web', value: 'web' },
            { label: 'Backlinks', value: 'backlinks' },
          ],
          admin: { width: '34%' },
        },
        { ...METHOD, admin: { ...METHOD.admin, width: '33%' } },
        { name: 'engine', type: 'text', label: 'Outil / moteur précis', admin: { width: '33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'competitor',
          type: 'relationship',
          relationTo: 'competitors',
          admin: { width: '34%' },
        },
        { name: 'position', type: 'number', label: 'Position / rang', admin: { width: '16%' } },
        {
          name: 'hookedPosition',
          type: 'number',
          label: 'Position Hooked',
          admin: { width: '16%' },
        },
        {
          name: 'language',
          type: 'select',
          options: ['fr', 'en', 'ar'].map((v) => ({ label: v.toUpperCase(), value: v })),
          admin: { width: '17%' },
        },
        {
          name: 'observedAt',
          type: 'date',
          required: true,
          defaultValue: () => new Date().toISOString(),
          admin: { width: '17%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'city', type: 'relationship', relationTo: 'cities', admin: { width: '50%' } },
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '50%' } },
      ],
    },
    { name: 'url', type: 'text', label: 'URL classée / citée' },
    { name: 'sourcesCited', type: 'text', hasMany: true, label: 'Sources externes citées (IA)' },
    {
      name: 'evidence',
      type: 'textarea',
      label: 'Preuve (extrait, capture, export)',
      required: true,
    },
  ],
}
