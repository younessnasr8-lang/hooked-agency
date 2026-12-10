import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent } from '../access/roles'
import { PAGE_BLOCKS } from '../blocks'

/**
 * Modèles réutilisables du Page Builder (page secteur, comparatif, landing, page service × secteur…).
 * Un modèle = une structure de sections par langue. « Créer une page depuis ce modèle » produit un brouillon
 * indépendant (modifier le modèle ensuite n'altère pas les pages déjà créées).
 */
export const PageTemplates: CollectionConfig = {
  slug: 'page-templates',
  labels: { singular: 'Modèle de page', plural: 'Modèles de pages' },
  admin: {
    useAsTitle: 'name',
    group: 'Contenu',
    defaultColumns: ['name', 'pageType', 'updatedAt'],
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  versions: { maxPerDoc: 20 },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Nom du modèle' },
    { name: 'description', type: 'textarea', label: 'Quand l’utiliser' },
    {
      name: 'pageType',
      type: 'select',
      required: true,
      defaultValue: 'landing',
      options: [
        'institutional',
        'legal',
        'contact',
        'landing',
        'sector',
        'service-sector',
        'pricing',
        'comparison',
        'references',
        'tool',
      ].map((v) => ({ label: v, value: v })),
    },
    {
      name: 'schemaType',
      type: 'select',
      defaultValue: 'WebPage',
      options: ['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'FAQPage', 'ItemPage'].map(
        (v) => ({ label: v, value: v }),
      ),
    },
    {
      name: 'layout',
      type: 'blocks',
      localized: true,
      blocks: PAGE_BLOCKS,
      label: 'Sections du modèle',
    },
  ],
}
