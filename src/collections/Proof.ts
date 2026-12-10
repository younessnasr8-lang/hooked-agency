import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent, publicRead } from '../access/roles'
import { seoGroup, slugField, verifiedField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

const hooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] }
const access = {
  read: publicRead,
  create: canManageContent,
  update: canEditContent,
  delete: canManageContent,
}

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Étude de cas', plural: 'Études de cas' },
  admin: {
    useAsTitle: 'title',
    group: 'Preuves',
    defaultColumns: ['title', 'client', 'verified', '_status'],
  },
  versions: { drafts: true },
  access,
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
    seoGroup,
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
  access,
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
  access,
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
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
  },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 30 },
  access,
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
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'excerpt', type: 'textarea', localized: true },
    { name: 'body', type: 'richText', localized: true },
    { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true },
    seoGroup,
  ],
}
