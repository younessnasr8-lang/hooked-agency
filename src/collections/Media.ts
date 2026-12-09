import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: { group: 'Contenus' },
  access: { read: () => true, create: canEditContent, update: canEditContent, delete: canManageContent },
  fields: [
    { name: 'alt', type: 'text', required: true, localized: true, label: 'Texte alternatif' },
    { name: 'credit', type: 'text', label: 'Crédit / source (droits d’utilisation)' },
  ],
  upload: {
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'card', width: 640, height: 400, position: 'centre' },
      { name: 'hero', width: 1600, height: 900, position: 'centre' },
      { name: 'og', width: 1200, height: 630, position: 'centre' },
    ],
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
