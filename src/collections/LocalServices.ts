import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent, publicRead } from '../access/roles'
import { faqField, reviewField, seoGroup, slugField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

/**
 * Pages « service × ville » (ex. agence-seo-casablanca).
 * Règle : une combinaison n’est jamais publiée parce qu’elle existe. Elle doit avoir
 * une intention réelle, un contenu local propre et passer le contrôle qualité.
 */
export const LocalServices: CollectionConfig = {
  slug: 'local-services',
  labels: { singular: 'Service × ville', plural: 'Services × villes' },
  admin: {
    useAsTitle: 'internalName',
    group: 'Pages commerciales',
    defaultColumns: ['internalName', 'service', 'city', 'review', 'qualityChecked', '_status'],
  },
  versions: { drafts: true, maxPerDoc: 30 },
  access: { read: publicRead, create: canManageContent, update: canEditContent, delete: canManageContent },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
    beforeChange: [
      ({ data }) => {
        if (data?._status === 'published' && !data?.qualityChecked) {
          throw new Error('Publication refusée : cochez « Contrôle qualité validé » après relecture du contenu local.')
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'internalName', type: 'text', required: true, label: 'Nom interne (ex. SEO × Casablanca)' },
    slugField('Ex. agence-seo-casablanca'),
    reviewField,
    { name: 'service', type: 'relationship', relationTo: 'services', required: true },
    { name: 'city', type: 'relationship', relationTo: 'cities', required: true },
    {
      name: 'qualityChecked',
      type: 'checkbox',
      label: 'Contrôle qualité validé',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Obligatoire pour publier.' },
    },
    { name: 'h1', type: 'text', required: true, localized: true },
    { name: 'intro', type: 'textarea', required: true, localized: true },
    {
      name: 'directAnswer',
      type: 'textarea',
      localized: true,
      label: 'Réponse directe (bloc « En bref »)',
      admin: { description: 'Qui, quoi, où, pour qui, quelle valeur — propre à cette ville.' },
    },
    {
      name: 'localContent',
      type: 'textarea',
      required: true,
      localized: true,
      label: 'Contenu spécifique au marché local',
      minLength: 300,
    },
    faqField,
    seoGroup,
    {
      name: 'editorialBrief',
      type: 'textarea',
      label: 'Brief éditorial (Opportunity Engine)',
      admin: { position: 'sidebar', rows: 12, description: 'Non affiché sur le site : plan, mots-clés et liens à intégrer.' },
    },
  ],
}
