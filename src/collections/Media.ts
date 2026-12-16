import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent } from '../access/roles'
import { mediaAfterChange, mediaBeforeChange, mediaBeforeOperation } from '../lib/media/hooks'

const WEBP = { format: 'webp' as const, options: { quality: 82 } }

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: { group: 'Contenus', defaultColumns: ['filename', 'category', 'altOrigin', 'rights', 'updatedAt'] },
  hooks: { beforeOperation: [mediaBeforeOperation], beforeChange: [mediaBeforeChange], afterChange: [mediaAfterChange] },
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
      localized: true,
      label: 'Texte alternatif (FR / EN / AR)',
      admin: { description: 'Laissé vide, il est généré dans chaque langue à partir de la catégorie et des services, villes et secteurs associés. Un texte saisi ici n’est jamais remplacé.' },
    },
    {
      name: 'altOrigin',
      type: 'select',
      localized: true,
      defaultValue: 'manual',
      label: 'Origine du texte alternatif',
      admin: { position: 'sidebar', readOnly: true },
      options: [
        { label: 'Saisi à la main', value: 'manual' },
        { label: 'Généré automatiquement', value: 'auto' },
      ],
    },
    {
      name: 'contentHash',
      type: 'text',
      index: true,
      label: 'Empreinte du fichier (SHA-256)',
      admin: { position: 'sidebar', readOnly: true, description: 'Empêche de stocker deux fois la même image.' },
    },
    {
      name: 'optimization',
      type: 'group',
      label: 'Optimisation',
      admin: { position: 'sidebar', readOnly: true },
      fields: [
        { name: 'status', type: 'select', label: 'État', options: [{ label: 'Optimisée', value: 'done' }, { label: 'Conservée telle quelle', value: 'skipped' }, { label: 'Échec (original conservé)', value: 'failed' }] },
        { name: 'originalBytes', type: 'number', label: 'Poids envoyé (octets)' },
        { name: 'storedBytes', type: 'number', label: 'Poids stocké (octets)' },
        { name: 'note', type: 'text', label: 'Détail' },
        { name: 'attempts', type: 'number', label: 'Traitements' },
        { name: 'processedAt', type: 'date', label: 'Traité le' },
      ],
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
        { label: 'Illustration de service', value: 'service-illustration' },
        { label: 'Illustration de sous-service', value: 'subservice-illustration' },
        { label: 'Illustration de ville', value: 'city-illustration' },
        { label: 'Illustration de secteur', value: 'sector-illustration' },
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
    // SVG accepté pour les logos et icônes : contrôlé et assaini avant stockage (refus de tout code ou ressource externe),
    // jamais rastérisé ; JPEG et PNG convertis en WebP selon les réglages (global « media-settings »).
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml', 'video/mp4', 'video/webm'],
    // Original et tailles en WebP ; variantes AVIF pré-générées ; Open Graph en JPEG (compatibilité réseaux sociaux).
    // Les pages servent les images via next/image : srcset responsive + négociation AVIF/WebP (next.config.ts).
    imageSizes: [
      { name: 'thumb', width: 400, height: 250, position: 'centre', formatOptions: WEBP },
      { name: 'card', width: 640, height: 400, position: 'centre', formatOptions: WEBP },
      { name: 'cardAvif', width: 640, height: 400, position: 'centre', formatOptions: { format: 'avif', options: { quality: 55, effort: 2 } } },
      { name: 'hero', width: 1600, height: 900, position: 'centre', formatOptions: WEBP },
      { name: 'heroAvif', width: 1600, height: 900, position: 'centre', formatOptions: { format: 'avif', options: { quality: 55, effort: 2 } } },
      { name: 'og', width: 1200, height: 630, position: 'centre', formatOptions: { format: 'jpeg', options: { quality: 85, mozjpeg: true } } },
    ],
  },
}
