import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: { group: 'Contenus', defaultColumns: ['filename', 'category', 'rights', 'updatedAt'] },
  access: {
    read: () => true,
    create: canEditContent,
    update: canEditContent,
    delete: canManageContent,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      label: 'Texte alternatif (FR / EN / AR)',
    },
    {
      name: 'category',
      type: 'select',
      label: 'Catégorie',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Bureau', value: 'office' },
        { label: 'Équipe', value: 'team' },
        { label: 'Réalisations', value: 'work' },
        { label: 'Tournages', value: 'shooting' },
        { label: 'Clients', value: 'clients' },
        { label: 'Secteurs d’activité', value: 'sectors' },
        { label: 'Ville', value: 'city' },
        { label: 'Logos', value: 'logos' },
        { label: 'Vidéo', value: 'video' },
        { label: 'Autre', value: 'other' },
      ],
    },
    {
      name: 'cities',
      type: 'relationship',
      relationTo: 'cities',
      hasMany: true,
      label: 'Villes associées',
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      label: 'Services associés',
    },
    {
      name: 'sectors',
      type: 'relationship',
      relationTo: 'sectors',
      hasMany: true,
      label: 'Secteurs associés',
    },
    { name: 'credit', type: 'text', label: 'Crédit (photographe, source)' },
    {
      name: 'rights',
      type: 'select',
      defaultValue: 'own',
      label: 'Droits d’utilisation',
      options: [
        { label: 'Propriété Hooked (production interne)', value: 'own' },
        { label: 'Fourni par le client (accord écrit)', value: 'client' },
        { label: 'Licence achetée', value: 'licensed' },
        { label: 'À vérifier — ne pas publier', value: 'to-check' },
      ],
    },
    { name: 'rightsExpireAt', type: 'date', label: 'Fin des droits (si licence limitée)' },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/mp4', 'video/webm'],
    imageSizes: [
      { name: 'card', width: 640, height: 400, position: 'centre' },
      { name: 'hero', width: 1600, height: 900, position: 'centre' },
      { name: 'og', width: 1200, height: 630, position: 'centre' },
    ],
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
