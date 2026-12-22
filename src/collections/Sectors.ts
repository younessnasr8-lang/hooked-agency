import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent, publicPublished } from '../access/roles'
import { faqField, iconField, seoGroup, geoGroup, slugField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  labels: { singular: 'Secteur', plural: 'Secteurs' },
  admin: { useAsTitle: 'name', group: 'Pages commerciales', defaultColumns: ['name', '_status'] },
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
    { name: 'name', type: 'text', required: true, localized: true },
    slugField(),
    iconField,
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Illustration du secteur (hero, cartes, Open Graph par défaut)',
    },
    { name: 'description', type: 'textarea', localized: true },
    {
      name: 'linkAnchors',
      type: 'textarea',
      localized: true,
      label: 'Ancres de maillage contextuel',
      admin: { description: 'Une expression par ligne : renvoie vers la page du secteur quand elle apparaît dans un texte du site (si la page secteur est en ligne).' },
    },
    {
      name: 'pageEnabled',
      type: 'checkbox',
      defaultValue: false,
      label: 'Page secteur en ligne',
      admin: {
        position: 'sidebar',
        description: 'La page publique /<langue>/<slug> n’existe que si cette case est cochée et le secteur publié. Aperçu possible avant.',
      },
    },
    {
      type: 'collapsible',
      label: 'Page secteur',
      fields: [
        { name: 'h1', type: 'text', localized: true, label: 'H1' },
        { name: 'intro', type: 'textarea', localized: true, label: 'Accroche' },
        {
          name: 'challenges',
          type: 'array',
          localized: true,
          label: 'Enjeux du secteur',
          maxRows: 6,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
          ],
        },
        { name: 'approach', type: 'textarea', localized: true, label: 'Approche de Hooked pour ce secteur' },
        { name: 'recommendedServices', type: 'relationship', relationTo: 'services', hasMany: true, label: 'Services recommandés' },
        faqField,
      ],
    },
    seoGroup,
    geoGroup,
  ],
}
