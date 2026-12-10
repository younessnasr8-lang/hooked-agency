import type { CollectionConfig } from 'payload'
import { ROLES, hasRole, type Role } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  admin: {
    useAsTitle: 'email',
    group: 'Administration',
    defaultColumns: ['name', 'email', 'roles'],
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    // Le premier utilisateur peut être créé via l’écran d’accueil de l’admin.
    create: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
    read: ({ req }) => {
      if (hasRole(req.user as { roles?: Role[] }, 'admin')) return true
      return req.user ? { id: { equals: req.user.id } } : false
    },
    update: ({ req }) => {
      if (hasRole(req.user as { roles?: Role[] }, 'admin')) return true
      return req.user ? { id: { equals: req.user.id } } : false
    },
    delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        // Le tout premier compte devient super administrateur.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({
            collection: 'users',
            overrideAccess: true,
          })
          if (totalDocs === 0) data.roles = ['super-admin']
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', label: 'Nom' },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      saveToJWT: true,
      defaultValue: ['editor'],
      options: ROLES.map((r) => ({ label: r.label, value: r.value })),
      access: {
        update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
      },
    },
    { name: 'jobTitle', type: 'text', label: 'Fonction (page auteur)', localized: true },
    { name: 'bio', type: 'textarea', label: 'Biographie', localized: true },
    { name: 'linkedin', type: 'text', label: 'Profil LinkedIn' },
  ],
}
