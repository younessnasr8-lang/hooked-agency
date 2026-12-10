import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent, publicRead } from '../access/roles'
import { iconField, seoGroup, slugField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  labels: { singular: 'Secteur', plural: 'Secteurs' },
  admin: { useAsTitle: 'name', group: 'Pages commerciales', defaultColumns: ['name', '_status'] },
  versions: { drafts: true },
  access: {
    read: publicRead,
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
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'description', type: 'textarea', localized: true },
    seoGroup,
  ],
}
