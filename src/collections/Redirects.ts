import type { CollectionConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'

/** Redirections gérées dans le CMS (ex. après changement de slug). Chemins relatifs : /fr/ancien-slug → /fr/nouveau-slug. */
export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Redirection', plural: 'Redirections' },
  admin: { useAsTitle: 'from', group: 'Administration', defaultColumns: ['from', 'to', 'type'] },
  access: {
    read: () => true,
    create: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo'),
    update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo'),
    delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo'),
  },
  fields: [
    {
      name: 'from',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Ancien chemin',
      validate: (v: unknown) =>
        typeof v === 'string' && /^\/(fr|en|ar)\/[^\s]+$/.test(v)
          ? true
          : 'Format : /fr/ancien-slug',
    },
    {
      name: 'to',
      type: 'text',
      required: true,
      label: 'Nouveau chemin ou URL',
      // Sécurité SEO : pas de redirection vers un domaine tiers (redirection malveillante, fuite de popularité).
      validate: (v: unknown) => {
        if (typeof v !== 'string') return 'Commence par / ou https://'
        if (/^\/(?!\/)[^\s]*$/.test(v)) return true
        if (!/^https:\/\//.test(v)) return 'Commence par / ou https://'
        try {
          const host = new URL(v).hostname
          const allowed = [new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://hookeddigitalagency.com').hostname, ...(process.env.REDIRECT_ALLOWED_HOSTS || '').split(',').map((x) => x.trim()).filter(Boolean)]
          return allowed.some((a) => host === a || host === `www.${a}`) ? true : `Domaine externe non autorisé (${host}). Domaines permis : ${allowed.join(', ')}`
        } catch {
          return 'URL invalide'
        }
      },
    },
    {
      name: 'type',
      type: 'select',
      defaultValue: '301',
      options: [
        { label: '301 (définitive)', value: '301' },
        { label: '302 (temporaire)', value: '302' },
      ],
    },
  ],
}
