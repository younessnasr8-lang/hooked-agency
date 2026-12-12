import type { CollectionConfig, Where } from 'payload'
import { canEditContent, canManageContent, hasRole, type Role } from '../access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

/** Experts de l’équipe (bloc 15 et pages auteurs). Aucune certification non vérifiée. */
export const Experts: CollectionConfig = {
  slug: 'experts',
  labels: { singular: 'Expert', plural: 'Experts' },
  admin: {
    useAsTitle: 'name',
    group: 'Preuves',
    defaultColumns: ['name', 'jobTitle', 'published', 'order'],
  },
  access: {
    // Données personnelles : un visiteur anonyme ne voit (site comme API) que les profils publiés AVEC accord confirmé.
    read: ({ req }) => (req.user ? true : ({ and: [{ published: { equals: true } }, { consentConfirmed: { equals: true } }] } as Where)),
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Prénom',
      admin: { description: 'Prénom uniquement (consigne de la direction).' },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
      label: 'Afficher sur le site',
      admin: { position: 'sidebar', description: 'En production, le profil n\'apparaît que si l\'accord écrit est aussi confirmé.' },
    },
    {
      name: 'consentConfirmed',
      type: 'checkbox',
      defaultValue: false,
      label: 'Accord écrit de la personne confirmé',
      admin: { position: 'sidebar', description: 'Prénom, fonction, photo et bio : accord écrit reçu et conservé (loi 09-08).' },
      access: { update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'), create: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
    },
    {
      name: 'consentDate',
      type: 'date',
      label: 'Date de l\'accord',
      admin: { position: 'sidebar', condition: (d) => Boolean(d?.consentConfirmed) },
      access: { update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
    },
    {
      name: 'consentProof',
      type: 'text',
      label: 'Justificatif (référence, lieu de conservation)',
      admin: { position: 'sidebar', condition: (d) => Boolean(d?.consentConfirmed) },
      access: { read: ({ req }) => Boolean(req.user), update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
    },
    { name: 'jobTitle', type: 'text', localized: true, required: true, label: 'Fonction' },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'bio', type: 'textarea', localized: true, label: 'Expérience' },
    { name: 'skills', type: 'text', hasMany: true, localized: true, label: 'Compétences' },
    {
      name: 'certifications',
      type: 'array',
      label: 'Certifications (vérifiées)',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'url', type: 'text', label: 'Lien de vérification' },
      ],
    },
    { name: 'linkedin', type: 'text' },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      label: 'Services dont il/elle est responsable',
    },
  ],
}
