import type { Access, FieldAccess, PayloadRequest, Where } from 'payload'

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

/**
 * API publique (REST/GraphQL) : l'équipe connectée voit tout ; un visiteur anonyme ne voit que le publié (et, pour les
 * preuves, le vérifié et autorisé). Le site lui-même lit par l'API locale (non concernée) ; ces règles empêchent de
 * lister des brouillons ou des références non vérifiées par /api/… (?draft=true compris).
 */
export const publicPublished: Access = ({ req }) => (userOf(req) ? true : { _status: { equals: 'published' } })
export const publicVerified =
  (opts: { drafts?: boolean; permission?: boolean } = {}): Access =>
  ({ req }) => {
    if (userOf(req)) return true
    const and: Where[] = [{ verified: { equals: true } }]
    if (opts.drafts) and.push({ _status: { equals: 'published' } })
    if (opts.permission) and.push({ permission: { equals: 'granted' } })
    return { and }
  }

export const isAdmin: Access = ({ req }) => hasRole(userOf(req), 'admin')

/** Contenus éditoriaux : SEO, rédaction et traduction peuvent modifier. */
export const canEditContent: Access = ({ req }) => hasRole(userOf(req), 'admin', 'seo', 'editor', 'translator')

/** Création / suppression de contenus : pas pour les traducteurs. */
export const canManageContent: Access = ({ req }) => hasRole(userOf(req), 'admin', 'seo', 'editor')

/** Leads : données personnelles, réservées à l’admin, au commercial et à l’analyste (lecture). */
export const canReadLeads: Access = ({ req }) => hasRole(userOf(req), 'admin', 'sales', 'analyst')
export const canUpdateLeads: Access = ({ req }) => hasRole(userOf(req), 'admin', 'sales')

export const seoFieldAccess: FieldAccess = ({ req }) => hasRole(userOf(req), 'admin', 'seo')
