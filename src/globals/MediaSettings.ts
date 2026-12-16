import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'

/**
 * Optimisation des médias : réglages appliqués à chaque téléversement (Médiathèque et champs image des contenus).
 * Effet immédiat, sans redémarrage. Tableau de bord et optimisation en masse : Hooked OS → Optimisation des médias.
 */
export const MediaSettings: GlobalConfig = {
  slug: 'media-settings',
  label: 'Optimisation des médias',
  admin: { group: 'Contenus', description: 'Qualité, dimensions et génération des métadonnées. Tableau de bord : /admin/media-optimization.' },
  access: {
    read: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'),
    update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
  },
  fields: [
    {
      name: 'quality',
      type: 'number',
      defaultValue: 82,
      min: 40,
      max: 95,
      required: true,
      label: 'Qualité WebP (40 à 95)',
      admin: { description: 'Appliquée aux JPEG et PNG convertis en WebP. 80 à 85 : bon compromis poids / netteté.' },
    },
    {
      name: 'maxWidth',
      type: 'number',
      defaultValue: 2560,
      min: 640,
      max: 4096,
      required: true,
      label: 'Largeur maximale de l’original (px)',
      admin: { description: 'Les images plus larges sont réduites à l’envoi. Les tailles affichées (vignette, carte, hero, Open Graph) sont générées à partir de l’original.' },
    },
    {
      name: 'autoMetadata',
      type: 'checkbox',
      defaultValue: true,
      label: 'Générer automatiquement le texte alternatif (FR, EN, AR) quand il manque',
      admin: { description: 'À partir de la catégorie et des services, villes et secteurs associés. Un texte saisi à la main n’est jamais remplacé.' },
    },
  ],
}
