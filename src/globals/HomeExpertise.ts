import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { PORTFOLIO_CATEGORIES } from '../collections/Authority'
import { revalidateGlobal } from '../lib/revalidate'

/**
 * Accueil → blocs d'expertise illustrés par de vrais travaux clients. Un bloc n'est rendu que s'il a au moins un
 * visuel APPROUVÉ (projet approuvé avec image autorisée, ou média autorisé) : sans preuve, rien ne s'affiche et la
 * présentation actuelle des services reste en place. Ordre = ordre de la liste (glisser-déposer).
 */
export const HomeExpertise: GlobalConfig = {
  slug: 'home-expertise',
  label: 'Accueil — expertises illustrées',
  admin: {
    group: 'Contenus',
    description: 'Huit blocs d’expertise de l’accueil, illustrés par des réalisations approuvées. Un bloc sans visuel approuvé n’est pas affiché.',
  },
  access: {
    read: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'),
    update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'),
  },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'enabled', type: 'checkbox', defaultValue: true, label: 'Afficher la section sur l’accueil' },
    { name: 'eyebrow', type: 'text', localized: true, label: 'Surtitre de la section' },
    { name: 'title', type: 'text', localized: true, label: 'Titre de la section (H2)' },
    {
      name: 'blocks',
      type: 'array',
      label: 'Blocs (dans l’ordre d’affichage)',
      labels: { singular: 'Bloc', plural: 'Blocs' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'category', type: 'select', required: true, options: PORTFOLIO_CATEGORIES, label: 'Expertise', admin: { width: '60%' } },
            { name: 'enabled', type: 'checkbox', defaultValue: true, label: 'Activé', admin: { width: '40%' } },
          ],
        },
        { name: 'title', type: 'text', localized: true, required: true, label: 'Titre (H3)' },
        { name: 'description', type: 'textarea', localized: true, label: 'Description' },
        { name: 'service', type: 'relationship', relationTo: 'services', label: 'Service principal (lien)' },
        {
          name: 'projects',
          type: 'relationship',
          relationTo: 'portfolio-projects',
          hasMany: true,
          label: 'Projets à montrer (3 au plus)',
          admin: { description: 'Vide : les projets approuvés et mis en avant de cette catégorie sont choisis automatiquement.' },
        },
        { name: 'visuals', type: 'upload', relationTo: 'media', hasMany: true, label: 'Visuels supplémentaires (preuves, captures de tableaux de bord)', admin: { description: 'Seuls les médias autorisés sont affichés.' } },
        { name: 'caseStudy', type: 'relationship', relationTo: 'case-studies', label: 'Étude de cas liée (si publiée et vérifiée)' },
        { name: 'ctaLabel', type: 'text', localized: true, label: 'Texte du bouton (sinon : « Découvrir le service »)' },
      ],
    },
  ],
}
