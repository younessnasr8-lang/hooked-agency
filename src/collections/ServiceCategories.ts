import type { CollectionConfig } from 'payload'
import { canManageContent, hasRole, isAdmin, publicRead, type Role } from '../access/roles'
import { iconField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

/**
 * Catégories de services, gérées depuis le dashboard : nom FR/EN/AR, ordre, affichage dans le méga-menu.
 * La clé technique est fixée à la création (elle sert aux anciennes données et aux statistiques).
 */
export const ServiceCategories: CollectionConfig = {
  slug: 'service-categories',
  labels: { singular: 'Catégorie de services', plural: 'Catégories de services' },
  admin: {
    group: 'Contenu',
    useAsTitle: 'name',
    defaultColumns: ['name', 'key', 'order', 'showInMenu'],
    description: 'Regroupement des services dans le menu, la page « Tous les services » et les services associés.',
  },
  defaultSort: 'order',
  access: { read: publicRead, create: canManageContent, update: canManageContent, delete: isAdmin },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'name', type: 'text', label: 'Nom', required: true, localized: true },
    {
      name: 'key',
      type: 'text',
      label: 'Clé technique',
      required: true,
      unique: true,
      index: true,
      validate: (v: unknown) => (typeof v === 'string' && /^[a-z][a-z0-9-]{1,30}$/.test(v)) || 'minuscules, chiffres et tirets (ex. « seo »)',
      admin: { position: 'sidebar', description: 'Fixée à la création (ex. « seo », « ads ») ; modifiable par un administrateur.' },
      access: { update: ({ req }) => hasRole(req.user as { roles?: Role[] } | null, 'admin') },
    },
    { name: 'description', type: 'textarea', label: 'Description', localized: true },
    { name: 'order', type: 'number', label: 'Ordre', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'showInMenu',
      type: 'checkbox',
      label: 'Afficher dans le méga-menu',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    iconField,
  ],
  timestamps: true,
}
