import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent } from '../access/roles'
import type { CollectionAfterChangeHook } from 'payload'
import { mediaAfterChange, mediaBeforeChange, mediaBeforeOperation } from '../lib/media/hooks'
import { revalidateAll, revalidateAfterDelete } from '../lib/revalidate'

/** Droits d'un média modifiés (autorisation accordée ou retirée) : pages recalculées immédiatement. */
const revalidateOnRights: CollectionAfterChangeHook = async ({ doc, previousDoc, operation }) => {
  if (operation === 'update' && (previousDoc?.publication !== doc.publication || previousDoc?.consentConfirmed !== doc.consentConfirmed)) await revalidateAll()
  return doc
}

const WEBP = { format: 'webp' as const, options: { quality: 82 } }

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: { group: 'Contenus', defaultColumns: ['filename', 'category', 'altOrigin', 'rights', 'updatedAt'] },
  hooks: { beforeOperation: [mediaBeforeOperation], beforeChange: [mediaBeforeChange], afterChange: [mediaAfterChange, revalidateOnRights], afterDelete: [revalidateAfterDelete] },
  access: {
    // Visiteur anonyme : seuls les médias dont la publication est autorisée (fichiers compris : /api/media/file/…).
    // Les médias importés du Drive arrivent « en attente de vérification » et restent privés jusqu'à validation.
    read: ({ req }) => (req.user ? true : { or: [{ publication: { equals: 'authorized' } }, { publication: { exists: false } }] }),
    create: canEditContent,
    update: canEditContent,
    delete: canManageContent,
  },
  fields: [
    {
      name: 'publication',
      type: 'select',
      defaultValue: 'authorized',
      index: true,
      label: 'Publication',
      admin: { position: 'sidebar', description: 'Seuls les médias « autorisés » sont visibles hors de Hooked OS.' },
      validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
        value === 'authorized' && siblingData?.sensitive && !siblingData?.consentConfirmed
          ? 'Contenu sensible : confirmez d’abord les autorisations et consentements.'
          : true,
      options: [
        { label: 'En attente de vérification', value: 'pending' },
        { label: 'Publication autorisée', value: 'authorized' },
        { label: 'Publication restreinte', value: 'restricted' },
        { label: 'Publication refusée', value: 'refused' },
      ],
    },
    {
      name: 'sensitive',
      type: 'checkbox',
      defaultValue: false,
      label: 'Contenu sensible (santé, personnes identifiables)',
      admin: { position: 'sidebar', description: 'Reste privé tant que les consentements ne sont pas confirmés.' },
    },
    {
      name: 'consentConfirmed',
      type: 'checkbox',
      defaultValue: false,
      label: 'Autorisations et consentements confirmés (écrits, conservés)',
      admin: { position: 'sidebar', condition: (d) => Boolean(d?.sensitive) },
    },
    {
      name: 'source',
      type: 'group',
      label: 'Origine',
      admin: { position: 'sidebar', readOnly: true, condition: (d) => Boolean(d?.source?.driveFileId || (d?.source?.origin && d.source.origin !== 'upload')) },
      fields: [
        { name: 'origin', type: 'select', defaultValue: 'upload', options: [{ label: 'Téléversement', value: 'upload' }, { label: 'Google Drive', value: 'drive' }, { label: 'YouTube (vignette)', value: 'youtube' }, { label: 'Capture de site', value: 'screenshot' }, { label: 'Extrait de PDF (présentation client)', value: 'pdf' }] },
        // Captures de sites et extraits de PDF : provenance, format, date et version. Une nouvelle capture s'ajoute
        // « en attente » : elle ne remplace jamais une capture déjà validée.
        { name: 'sourceUrl', type: 'text', label: 'URL capturée' },
        {
          name: 'device',
          type: 'select',
          label: 'Format',
          options: [
            { label: 'Ordinateur (1440 × 900)', value: 'desktop' },
            { label: 'Tablette (820 × 1180)', value: 'tablet' },
            { label: 'Mobile (390 × 844)', value: 'mobile' },
            { label: 'Page complète (ordinateur)', value: 'fullpage' },
            { label: 'Page complète (mobile)', value: 'fullpage-mobile' },
            { label: 'Page intérieure', value: 'page' },
            { label: 'Planche de présentation', value: 'board' },
          ],
        },
        { name: 'capturedAt', type: 'date', label: 'Capturé le' },
        { name: 'version', type: 'number', label: 'Version' },
        { name: 'pdfPage', type: 'number', label: 'Page du PDF' },
        { name: 'section', type: 'number', label: 'Section de la page' },
        { name: 'driveFileId', type: 'text', index: true },
        { name: 'driveFolder', type: 'text' },
        { name: 'originalName', type: 'text' },
        { name: 'driveModifiedTime', type: 'date' },
        { name: 'driveChecksum', type: 'text' },
      ],
    },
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
