import path from 'node:path'
import type { CollectionConfig } from 'payload'
import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { CompareTableBlock } from '../blocks/compareTable'
import { canEditContent, canManageContent, publicPublished, publicRead, publicVerified } from '../access/roles'
import { faqField, reviewField, seoGroup, geoGroup, slugField, verifiedField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

const hooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] }
const access = {
  read: publicRead,
  create: canManageContent,
  update: canEditContent,
  delete: canManageContent,
}

/**
 * Preuves privées (captures Search Console, exports, autorisations signées) : jamais servies publiquement.
 * Lecture réservée à l'équipe connectée ; fichiers stockés hors du volume « media ».
 */
export const ProofFiles: CollectionConfig = {
  slug: 'proof-files',
  labels: { singular: 'Preuve (privée)', plural: 'Preuves (privées)' },
  admin: { group: 'Preuves', useAsTitle: 'title', defaultColumns: ['title', 'filename', 'kind', 'updatedAt'], description: 'Documents justificatifs : visibles uniquement par l’équipe connectée, jamais sur le site.' },
  access: { read: canEditContent, create: canEditContent, update: canEditContent, delete: canManageContent },
  upload: {
    staticDir: path.resolve(process.cwd(), 'private-proofs'),
    mimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'application/pdf', 'text/csv'],
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Intitulé' },
    {
      name: 'kind',
      type: 'select',
      label: 'Type',
      options: [
        { label: 'Capture Google Search Console', value: 'gsc' },
        { label: 'Capture Google Business Profile', value: 'gbp' },
        { label: 'Capture Google Analytics', value: 'ga4' },
        { label: 'Capture régie publicitaire', value: 'ads' },
        { label: 'Export CRM ou ventes', value: 'crm' },
        { label: 'Autorisation client signée', value: 'authorization' },
        { label: 'Autre', value: 'other' },
      ],
    },
    { name: 'capturedAt', type: 'date', label: 'Date de la capture ou du document' },
    { name: 'notes', type: 'textarea', label: 'Notes internes' },
  ],
}

const KPI_SOURCES = [
  { label: 'Google Search Console', value: 'gsc' },
  { label: 'Google Analytics 4', value: 'ga4' },
  { label: 'Google Business Profile', value: 'gbp' },
  { label: 'Google Ads', value: 'google-ads' },
  { label: 'Meta Ads', value: 'meta-ads' },
  { label: 'CRM du client', value: 'crm' },
  { label: 'Données du client (autre)', value: 'client' },
]

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Étude de cas', plural: 'Études de cas' },
  admin: {
    useAsTitle: 'title',
    group: 'Preuves',
    defaultColumns: ['title', 'client', 'verified', '_status'],
  },
  versions: { drafts: true, maxPerDoc: 30 },
  access: { ...access, read: publicVerified({ drafts: true }) },
  hooks,
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    verifiedField('Résultats vérifiés et publication autorisée par le client'),
    { name: 'client', type: 'text', label: 'Client (ou description anonymisée)', localized: true },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'metrics',
      type: 'array',
      maxRows: 4,
      localized: true,
      label: 'Résultats chiffrés',
      fields: [
        { name: 'value', type: 'text', required: true, label: 'Valeur (ex. +156 %)' },
        { name: 'label', type: 'text', required: true, label: 'Libellé (ex. leads qualifiés)' },
      ],
    },
    { name: 'period', type: 'text', localized: true, label: 'Période de mesure (ex. 3 mois)' },
    { name: 'sector', type: 'relationship', relationTo: 'sectors' },
    { name: 'cities', type: 'relationship', relationTo: 'cities', hasMany: true },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'body', type: 'richText', localized: true },
    {
      type: 'collapsible',
      label: 'Récit de l’étude de cas',
      admin: { initCollapsed: false },
      fields: [
        { name: 'clientRef', type: 'relationship', relationTo: 'clients', label: 'Fiche client (logo, site, autorisation)' },
        { name: 'clientPresentation', type: 'textarea', localized: true, label: 'Présentation du client' },
        { name: 'context', type: 'textarea', localized: true, label: 'Contexte' },
        { name: 'objectives', type: 'textarea', localized: true, label: 'Objectifs' },
        { name: 'strategy', type: 'textarea', localized: true, label: 'Stratégie' },
        { name: 'methodology', type: 'textarea', localized: true, label: 'Méthodologie' },
      ],
    },
    {
      name: 'kpis',
      type: 'array',
      label: 'KPI et preuves',
      admin: { description: 'Un KPI n’est affiché publiquement que s’il est coché « vérifié » et que l’étude de cas est vérifiée.' },
      fields: [
        { name: 'label', type: 'text', required: true, localized: true, label: 'Indicateur (ex. clics organiques)' },
        {
          type: 'row',
          fields: [
            { name: 'before', type: 'text', label: 'Avant', admin: { width: '25%' } },
            { name: 'after', type: 'text', label: 'Après', admin: { width: '25%' } },
            { name: 'change', type: 'text', label: 'Évolution (ex. +46 %)', admin: { width: '25%' } },
            { name: 'verified', type: 'checkbox', label: 'Vérifié', defaultValue: false, admin: { width: '25%' } },
          ],
        },
        { name: 'period', type: 'text', localized: true, label: 'Période de mesure (dates exactes)' },
        {
          type: 'row',
          fields: [
            { name: 'source', type: 'select', options: KPI_SOURCES, label: 'Source', admin: { width: '40%' } },
            { name: 'sourceDetail', type: 'text', label: 'Précision sur la source', admin: { width: '60%' } },
          ],
        },
        { name: 'proof', type: 'upload', relationTo: 'proof-files', label: 'Preuve originale (privée)' },
      ],
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Galerie (images publiques)',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', localized: true, label: 'Légende' },
        {
          name: 'kind',
          type: 'select',
          label: 'Nature',
          defaultValue: 'capture',
          options: [
            { label: 'Capture authentique', value: 'capture' },
            { label: 'Création réalisée pour le client', value: 'creation' },
            { label: 'Photo du projet', value: 'photo' },
            { label: 'Illustration (non contractuelle)', value: 'illustration' },
          ],
        },
      ],
    },
    {
      name: 'videos',
      type: 'array',
      label: 'Vidéos',
      fields: [
        { name: 'url', type: 'text', required: true, label: 'Lien (YouTube, Vimeo ou fichier)' },
        { name: 'title', type: 'text', localized: true },
      ],
    },
    { name: 'testimonial', type: 'relationship', relationTo: 'testimonials', label: 'Témoignage' },
    {
      name: 'authorization',
      type: 'group',
      label: 'Autorisation du client',
      admin: { description: 'Sans autorisation, l’étude reste anonymisée et non publiée en production.' },
      fields: [
        { name: 'granted', type: 'checkbox', label: 'Le client autorise la publication', defaultValue: false },
        { name: 'date', type: 'date', label: 'Date de l’autorisation' },
        {
          name: 'scope',
          type: 'select',
          hasMany: true,
          label: 'Éléments autorisés',
          options: [
            { label: 'Nom', value: 'name' },
            { label: 'Logo', value: 'logo' },
            { label: 'Résultats chiffrés', value: 'results' },
            { label: 'Captures', value: 'screenshots' },
            { label: 'Témoignage', value: 'testimonial' },
          ],
        },
        { name: 'document', type: 'upload', relationTo: 'proof-files', label: 'Document d’autorisation (privé)' },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Appel à l’action',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
      ],
    },
    seoGroup,
    geoGroup,
  ],
}

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'Client (logo)', plural: 'Clients (logos)' },
  admin: {
    useAsTitle: 'name',
    group: 'Preuves',
    defaultColumns: ['name', 'permission', 'verified', 'order'],
    description:
      'Afficher un logo uniquement avec l’accord du client. Importer le fichier officiel du logo.',
  },
  access: { ...access, read: publicVerified({ permission: true }) },
  hooks,
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    verifiedField('Client réel et accord d’affichage obtenu'),
    {
      name: 'permission',
      type: 'select',
      defaultValue: 'to-check',
      label: 'Droits de publication',
      options: [
        { label: 'À vérifier', value: 'to-check' },
        { label: 'Demandé', value: 'requested' },
        { label: 'Accordé', value: 'granted' },
        { label: 'Refusé', value: 'refused' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'collaboration',
      type: 'textarea',
      localized: true,
      label: 'Nature de la collaboration',
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      label: 'Services réalisés',
    },
    { name: 'sector', type: 'relationship', relationTo: 'sectors' },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'website', type: 'text' },
    { name: 'order', type: 'number', defaultValue: 100 },
  ],
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Témoignage', plural: 'Témoignages' },
  admin: {
    useAsTitle: 'author',
    group: 'Preuves',
    defaultColumns: ['author', 'company', 'source', 'verified'],
  },
  access: { ...access, read: publicVerified({ drafts: true }) },
  hooks,
  fields: [
    { name: 'author', type: 'text', required: true },
    verifiedField('Témoignage authentique (source vérifiable)'),
    { name: 'role', type: 'text', localized: true },
    { name: 'company', type: 'text' },
    { name: 'quote', type: 'textarea', required: true, localized: true },
    { name: 'rating', type: 'number', min: 1, max: 5 },
    {
      name: 'source',
      type: 'select',
      options: [
        { label: 'Google', value: 'google' },
        { label: 'Clutch', value: 'clutch' },
        { label: 'Sortlist', value: 'sortlist' },
        { label: 'Direct (accord écrit)', value: 'direct' },
      ],
    },
    { name: 'sourceUrl', type: 'text', label: 'Lien vers l’avis' },
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    useAsTitle: 'title',
    group: 'Contenus',
    defaultColumns: ['title', 'kind', 'review', 'publishedAt', '_status'],
    preview: (doc, { locale }) => `/preview?url=${encodeURIComponent(`/${locale || 'fr'}/blog/${String((doc as { slug?: string }).slug ?? '')}`)}`,
  },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 30 },
  access: { ...access, read: publicPublished },
  hooks,
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Guide', value: 'guide' },
        { label: 'Tendances', value: 'trends' },
        { label: 'Conseils', value: 'tips' },
        { label: 'Étude', value: 'study' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    {
      name: 'updatedOn',
      type: 'date',
      label: 'Dernière mise à jour du contenu',
      admin: { position: 'sidebar' },
    },
    { name: 'author', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    {
      name: 'authors',
      type: 'relationship',
      relationTo: 'experts',
      hasMany: true,
      label: 'Auteurs affichés',
      admin: { position: 'sidebar', description: 'Vide = « L’équipe Hooked Agency ». N’ajoutez que des profils validés.' },
    },
    { name: 'reviewedBy', type: 'relationship', relationTo: 'experts', label: 'Relu par', admin: { position: 'sidebar' } },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'post-categories',
      hasMany: true,
      label: 'Catégories Hooked Insights',
      admin: { position: 'sidebar' },
    },
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'guide',
      label: 'Type de contenu',
      options: [
        { label: 'Guide pratique', value: 'guide' },
        { label: 'Article commercial (choisir, comparer, coût)', value: 'commercial' },
        { label: 'Actualité / tendance', value: 'news' },
        { label: 'Étude / données', value: 'study' },
      ],
      admin: { position: 'sidebar' },
    },
    reviewField,
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'excerpt', type: 'textarea', localized: true },
    {
      name: 'body',
      type: 'richText',
      localized: true,
      // Bloc « Tableau comparatif » (comparatifs) : stocké dans le JSON du corps, aucune table SQL.
      editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, BlocksFeature({ blocks: [CompareTableBlock] })] }),
    },
    {
      name: 'sources',
      type: 'array',
      localized: true,
      label: 'Sources citées',
      admin: { description: 'Toute donnée chiffrée doit avoir une source vérifiable.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    faqField,
    {
      name: 'cta',
      type: 'group',
      label: 'Appel à l’action',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'text', type: 'textarea', localized: true },
      ],
    },
    { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'opportunity', type: 'relationship', relationTo: 'seo-opportunities', label: 'Opportunité SEO d’origine', admin: { position: 'sidebar' } },
    seoGroup,
    geoGroup,
  ],
}

/** Catégories du blog Hooked Insights (18), localisées FR / EN / AR. */
export const PostCategories: CollectionConfig = {
  slug: 'post-categories',
  labels: { singular: 'Catégorie d’article', plural: 'Catégories d’articles' },
  admin: { useAsTitle: 'name', group: 'Contenus', defaultColumns: ['name', 'slug', 'order'] },
  access,
  hooks,
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    slugField(),
    { name: 'description', type: 'textarea', localized: true },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'service', type: 'relationship', relationTo: 'services', label: 'Service associé' },
  ],
}
