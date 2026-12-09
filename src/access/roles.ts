import type { Access, FieldAccess, PayloadRequest } from 'payload'

export const ROLES = [
  { label: 'Super administrateur', value: 'super-admin' },
  { label: 'Administrateur', value: 'admin' },
  { label: 'Responsable SEO', value: 'seo' },
  { label: 'Rédacteur', value: 'editor' },
  { label: 'Traducteur', value: 'translator' },
  { label: 'Commercial', value: 'sales' },
  { label: 'Analyste', value: 'analyst' },
] as const

export type Role = (typeof ROLES)[number]['value']

type MaybeUser = { roles?: Role[] | null } | null | undefined

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean =>
  Boolean(user?.roles?.some((r) => r === 'super-admin' || roles.includes(r)))

const userOf = (req: PayloadRequest) => req.user as MaybeUser

/** Contenu public (lecture ouverte : le front filtre les brouillons). */
export const publicRead: Access = () => true

export const isAdmin: Access = ({ req }) => hasRole(userOf(req), 'admin')

/** Contenus éditoriaux : SEO, rédaction et traduction peuvent modifier. */
export const canEditContent: Access = ({ req }) => hasRole(userOf(req), 'admin', 'seo', 'editor', 'translator')

/** Création / suppression de contenus : pas pour les traducteurs. */
export const canManageContent: Access = ({ req }) => hasRole(userOf(req), 'admin', 'seo', 'editor')

/** Leads : données personnelles, réservées à l’admin, au commercial et à l’analyste (lecture). */
export const canReadLeads: Access = ({ req }) => hasRole(userOf(req), 'admin', 'sales', 'analyst')
export const canUpdateLeads: Access = ({ req }) => hasRole(userOf(req), 'admin', 'sales')

export const seoFieldAccess: FieldAccess = ({ req }) => hasRole(userOf(req), 'admin', 'seo')
