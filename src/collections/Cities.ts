import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent, publicPublished } from '../access/roles'
import { faqField, reviewField, seoGroup, geoGroup, slugField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

export const Cities: CollectionConfig = {
  slug: 'cities',
  labels: { singular: 'Ville', plural: 'Villes' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages commerciales',
    defaultColumns: ['name', 'priority', 'review', 'isHeadquarters', '_status'],
    description:
      'Pages « agence marketing [ville] ». Chaque page doit apporter un contexte local réel : ne jamais dupliquer un texte en changeant seulement le nom de la ville. Aucune fausse adresse.',
  },
  versions: { drafts: true, maxPerDoc: 30 },
  access: {
    read: publicPublished,
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true, label: 'Nom de la ville' },
    slugField('Ex. agence-marketing-casablanca / marketing-agency-casablanca'),
    reviewField,
    {
      name: 'priority',
      type: 'select',
      defaultValue: '1',
      options: [
        { label: 'Priorité 1', value: '1' },
        { label: 'Priorité 2', value: '2' },
        { label: 'Priorité 3', value: '3' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'isHeadquarters',
      type: 'checkbox',
      label: 'Siège de l’agence (adresse réelle)',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Une seule ville : Casablanca.' },
    },
    {
      name: 'latitude',
      type: 'number',
      label: 'Latitude (centre-ville)',
      admin: { position: 'sidebar' },
    },
    {
      name: 'longitude',
      type: 'number',
      label: 'Longitude (centre-ville)',
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo de la ville (hero)',
            },
            { name: 'cardImage', type: 'upload', relationTo: 'media', label: 'Image de carte' },
            {
              name: 'intro',
              type: 'textarea',
              required: true,
              localized: true,
              label: 'Accroche sous le H1',
            },
            {
              name: 'localContext',
              type: 'textarea',
              required: true,
              localized: true,
              label: 'Contexte économique local',
              admin: {
                description:
                  'Texte propre à la ville : tissu économique, secteurs, enjeux digitaux.',
              },
            },
            {
              name: 'areas',
              type: 'text',
              hasMany: true,
              localized: true,
              label: 'Quartiers et zones économiques',
            },
            {
              name: 'challenges',
              type: 'array',
              localized: true,
              label: 'Enjeux digitaux propres à la ville',
              maxRows: 6,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
            {
              name: 'playbooks',
              type: 'array',
              localized: true,
              label: 'Approche par secteur local',
              admin: {
                description:
                  'Comment Hooked aborde les secteurs clés de cette ville (texte propre à la ville).',
              },
              maxRows: 6,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
            {
              name: 'howWeWork',
              type: 'textarea',
              localized: true,
              label: 'Comment nous travaillons avec cette ville',
              admin: {
                description:
                  'Sans revendiquer de bureau local (siège unique : Technopark Casablanca).',
              },
            },
            {
              name: 'sectors',
              type: 'relationship',
              relationTo: 'sectors',
              hasMany: true,
              label: 'Secteurs prioritaires',
            },
            faqField,
          ],
        },
        { label: 'SEO', fields: [seoGroup, geoGroup] },
      ],
    },
  ],
}
