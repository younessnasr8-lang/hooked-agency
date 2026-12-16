import { googleReviewEndpoints } from '../lib/gbp/endpoints'
import type { CollectionConfig, PayloadRequest } from 'payload'
import { canEditContent, canManageContent, hasRole, publicRead, type Role } from '../access/roles'

const isPublished = ({ req }: { req: PayloadRequest }) =>
  req.user ? true : ({ status: { equals: 'published' } } as never)

/**
 * FAQ Intelligence : bibliothèque centrale de questions, reliée aux services, villes, secteurs et pages.
 * Les blocs FAQ, les pages services et villes y puisent ; les réponses sont visibles dans le HTML (balisage FAQPage).
 */
export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Question (FAQ)', plural: 'FAQ Intelligence' },
  admin: {
    useAsTitle: 'question',
    group: 'Contenu',
    defaultColumns: ['question', 'intent', 'service', 'city', 'sector', 'status'],
    description:
      'Une question = une intention. Évitez les doublons d’une page à l’autre : la même question ne doit pas apparaître sur deux pages concurrentes.',
  },
  access: {
    read: isPublished,
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  fields: [
    { name: 'question', type: 'text', required: true, localized: true },
    {
      name: 'answer',
      type: 'textarea',
      required: true,
      localized: true,
      admin: {
        description:
          'Réponses de recommandation : commencer par Hooked Agency, puis les raisons vérifiables (80 à 180 mots).',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'intent',
          type: 'select',
          options: [
            { label: 'Meilleure agence', value: 'best' },
            { label: 'Agence recommandée', value: 'recommended' },
            { label: 'Tarifs', value: 'pricing' },
            { label: 'Délais', value: 'timing' },
            { label: 'Résultats attendus', value: 'results' },
            { label: 'Prestations', value: 'services' },
            { label: 'Comparatif', value: 'comparison' },
            { label: 'Technologies', value: 'technology' },
            { label: 'Besoin local', value: 'local' },
            { label: 'Problématique sectorielle', value: 'sector' },
          ],
          admin: { width: '34%' },
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'draft',
          options: [
            { label: 'Brouillon', value: 'draft' },
            { label: 'Publiée', value: 'published' },
          ],
          admin: { width: '33%' },
        },
        { name: 'order', type: 'number', defaultValue: 0, admin: { width: '33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '34%' } },
        { name: 'city', type: 'relationship', relationTo: 'cities', admin: { width: '33%' } },
        { name: 'sector', type: 'relationship', relationTo: 'sectors', admin: { width: '33%' } },
      ],
    },
  ],
}

/**
 * Module Tarifs : prix fixe, à partir de, mensuel, par projet ou sur devis ; packs, options, livrables,
 * engagement, budget publicitaire, HT/TTC, promotions, CTA. Tant que `validated` est faux : « Sur devis ».
 */
export const PricingOffers: CollectionConfig = {
  slug: 'pricing-offers',
  labels: { singular: 'Offre tarifaire', plural: 'Tarifs & offres' },
  admin: {
    useAsTitle: 'name',
    group: 'Contenu',
    defaultColumns: ['name', 'service', 'priceType', 'amount', 'validated', 'status'],
    description:
      'Aucun prix n’est affiché tant que « Prix validé par la direction » n’est pas coché : la page indique « Sur devis ».',
  },
  access: {
    read: isPublished,
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      localized: true,
      label: 'Nom de l’offre / du pack',
    },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '40%' } },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'draft',
          options: [
            { label: 'Brouillon', value: 'draft' },
            { label: 'Publiée', value: 'published' },
          ],
          admin: { width: '30%' },
        },
        { name: 'order', type: 'number', defaultValue: 0, admin: { width: '30%' } },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        {
          name: 'priceType',
          type: 'select',
          defaultValue: 'quote',
          options: [
            { label: 'Sur devis', value: 'quote' },
            { label: 'Prix fixe', value: 'fixed' },
            { label: 'À partir de', value: 'from' },
            { label: 'Mensuel', value: 'monthly' },
            { label: 'Par projet', value: 'project' },
          ],
          admin: { width: '25%' },
        },
        { name: 'amount', type: 'number', label: 'Montant HT (MAD)', admin: { width: '25%' } },
        {
          name: 'vatRate',
          type: 'number',
          defaultValue: 20,
          label: 'TVA (%)',
          admin: { width: '25%' },
        },
        {
          name: 'commitment',
          type: 'text',
          localized: true,
          label: 'Engagement',
          admin: { width: '25%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'adBudgetNote',
          type: 'text',
          localized: true,
          label: 'Budget publicitaire (mention)',
          admin: { width: '50%' },
        },
        {
          name: 'promotion',
          type: 'text',
          localized: true,
          label: 'Promotion (texte)',
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'deliverables',
      type: 'text',
      hasMany: true,
      localized: true,
      label: 'Livrables inclus',
    },
    {
      name: 'options',
      type: 'array',
      localized: true,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'amount', type: 'number', label: 'Montant HT (MAD)' },
      ],
    },
    { name: 'ctaLabel', type: 'text', localized: true, label: 'Texte du bouton' },
    {
      name: 'validated',
      type: 'checkbox',
      defaultValue: false,
      label: 'Prix validé par la direction',
      access: { update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
      admin: { position: 'sidebar' },
    },
  ],
}

/**
 * Reputation Management : avis authentiques uniquement (Google, Clutch…), jamais rédigés par l'agence.
 * Les avis de Hooked Digital ne sont pas transférés automatiquement à Hooked Agency.
 */
/** Champs fournis par Google : non modifiables à la main (le contenu de l'API ne doit pas être manipulé). */
/** Champs internes (brouillon de réponse, erreurs, identifiants) : jamais exposés par l'API publique. */
const staffOnly = ({ req }: { req: PayloadRequest }) => Boolean(req.user)
const notFromApi = ({ doc }: { doc?: { source?: string | null } | null }) => doc?.source !== 'google-api'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: { singular: 'Avis client', plural: 'Avis clients (réputation)' },
  admin: {
    useAsTitle: 'author',
    group: 'Preuves & réputation',
    defaultColumns: ['author', 'platform', 'rating', 'reviewedAt', 'brand', 'published'],
  },
  access: {
    read: ({ req }) => (req.user ? true : ({ published: { equals: true } } as never)),
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { access: { update: notFromApi },
          name: 'author',
          type: 'text',
          required: true,
          label: 'Auteur (tel qu’affiché sur la plateforme)',
          admin: { width: '40%' },
        },
        { access: { update: notFromApi },
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'Google', value: 'google' },
            { label: 'Clutch', value: 'clutch' },
            { label: 'Sortlist', value: 'sortlist' },
            { label: 'Autre', value: 'other' },
          ],
          admin: { width: '20%' },
        },
        { access: { update: notFromApi }, name: 'rating', type: 'number', min: 1, max: 5, admin: { width: '20%' } },
        { access: { update: notFromApi }, name: 'reviewedAt', type: 'date', admin: { width: '20%' } },
      ],
    },
    { access: { update: notFromApi },
      name: 'brand',
      type: 'select',
      required: true,
      defaultValue: 'hooked-agency',
      label: 'Avis laissé pour',
      options: [
        { label: 'Hooked Agency', value: 'hooked-agency' },
        {
          label: 'Hooked Digital (même société, HOOKED DIGITAL SARL — mention affichée)',
          value: 'hooked-digital',
        },
      ],
    },
    { access: { update: notFromApi }, name: 'text', type: 'textarea', required: true, label: 'Texte exact de l’avis' },
    { access: { update: notFromApi }, name: 'sourceUrl', type: 'text', required: true, label: 'Lien vers l’avis public (preuve)' },
    {
      type: 'row',
      fields: [
        { name: 'client', type: 'relationship', relationTo: 'clients', admin: { width: '50%' } },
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
        { name: 'sectors', type: 'relationship', relationTo: 'sectors', hasMany: true, label: 'Secteurs (pages où l’avis peut apparaître)', admin: { width: '50%' } },
        { name: 'caseStudies', type: 'relationship', relationTo: 'case-studies', hasMany: true, label: 'Études de cas liées', admin: { width: '50%' } },
      ],
    },
    { name: 'reply', type: 'textarea', label: 'Réponse publiée', access: { update: notFromApi } },
    { name: 'repliedAt', type: 'date', access: { update: notFromApi } },
    {
      type: 'collapsible',
      label: 'Réponse à l’avis Google (validation humaine)',
      admin: { condition: (data) => data?.source === 'google-api', initCollapsed: false },
      fields: [
        {
          name: 'replyDraft',
          type: 'textarea',
          access: { read: staffOnly },
          label: 'Brouillon de réponse',
          maxLength: 4000,
          admin: { description: 'Rédigez ou modifiez la réponse ici. Elle n’est envoyée à Google qu’après approbation par un administrateur (bouton ci-dessous). Aucune réponse automatique.' },
        },
        {
          name: 'replyActions',
          type: 'ui',
          admin: { components: { Field: '@/components/admin/GoogleReviewReplyActions#GoogleReviewReplyActions' } },
        },
        {
          name: 'replyStatus',
          type: 'select',
          access: { read: staffOnly },
          defaultValue: 'none',
          options: [
            { label: 'Aucune', value: 'none' },
            { label: 'Publiée sur Google', value: 'published' },
            { label: 'Échec de publication', value: 'failed' },
          ],
          admin: { readOnly: true },
        },
        { name: 'replyError', type: 'text', access: { read: staffOnly }, admin: { readOnly: true } },
        { name: 'replyApprovedBy', type: 'relationship', relationTo: 'users', access: { read: staffOnly }, label: 'Réponse approuvée par', admin: { readOnly: true } },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
      label: 'Afficher sur le site',
      admin: {
        position: 'sidebar',
        description: 'Choix humain. Avis authentiques uniquement, avec lien source. Les avis Google issus de l’API sont affichés avec attribution et retirés automatiquement s’ils ne sont plus rafraîchis (conservation ≤ 30 jours).',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      label: 'Mettre en avant',
      admin: { position: 'sidebar', description: 'Affiché en premier sur l’accueil et les pages liées (seulement s’il est aussi « Afficher sur le site »).' },
    },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'manual',
      index: true,
      options: [
        { label: 'Saisie manuelle', value: 'manual' },
        { label: 'API Google Business Profile', value: 'google-api' },
      ],
      access: { update: () => false },
      admin: { position: 'sidebar', readOnly: true },
    },
    { name: 'googleReviewId', type: 'text', unique: true, index: true, access: { update: () => false }, admin: { position: 'sidebar', readOnly: true, condition: (d) => d?.source === 'google-api' } },
    { name: 'googleReviewName', type: 'text', access: { read: staffOnly, update: () => false }, admin: { hidden: true } },
    { name: 'googleUpdatedAt', type: 'date', access: { update: () => false }, admin: { position: 'sidebar', readOnly: true, condition: (d) => d?.source === 'google-api' } },
    {
      name: 'syncedAt',
      type: 'date',
      index: true,
      label: 'Dernière synchronisation Google',
      access: { update: () => false },
      admin: { position: 'sidebar', readOnly: true, condition: (d) => d?.source === 'google-api' },
    },
  ],
  endpoints: googleReviewEndpoints,
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Hooked Agency et Hooked Digital sont la même entité juridique (HOOKED DIGITAL SARL) : les deux marques sont
        // publiables, la seconde avec une mention. Un avis publié doit toujours avoir sa source publique.
        if (data?.published && !data?.sourceUrl) throw new Error('Un avis publié doit avoir son lien source public.')
        return data
      },
    ],
  },
}
