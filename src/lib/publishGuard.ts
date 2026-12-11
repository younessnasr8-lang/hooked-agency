import { APIError, type GlobalBeforeChangeHook, type CollectionBeforeChangeHook, type CollectionBeforeOperationHook, type CollectionConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'

/**
 * Garde anti-dépublication.
 * Payload 3 : une mise à jour SANS `draft: true` et SANS `_status` explicite reprend le statut de la DERNIÈRE version.
 * Si un brouillon plus récent existe, la page publiée repasse en « brouillon » (incident du 10/12/2026).
 * Ce hook rétablit l'intention : une mise à jour non-brouillon d'un document actuellement publié reste publiée.
 * Dépublier reste possible en envoyant explicitement `_status: 'draft'` (bouton « Dépublier » de l'admin).
 */
export const preservePublishedStatus: CollectionBeforeOperationHook = async ({
  args,
  operation,
  collection,
  req,
}) => {
  if (operation !== 'update' && operation !== 'updateByID') return args
  if (process.env.PUBLISH_GUARD === 'off') return args // uniquement pour prouver que le test détecte le bug
  const a = args as {
    id?: string | number
    data?: Record<string, unknown>
    draft?: boolean
    where?: unknown
  }
  if (a.draft || !a.data || a.data._status !== undefined || a.id === undefined) return args
  // Statut de la ligne principale (= version en ligne), sans passer par les versions
  const current = (await req.payload.db.findOne({
    collection: collection.slug,
    where: { id: { equals: a.id } },
    req,
  })) as { _status?: string } | null
  if (current?._status === 'published') a.data._status = 'published'
  return args
}

/**
 * Publication réservée aux rôles administrateur, responsable SEO et rédacteur : un traducteur (ou tout autre rôle
 * autorisé à modifier) enregistre des brouillons. Les opérations système (publication programmée, scripts) n'ont pas
 * d'utilisateur et ne sont pas concernées.
 */
export const publishRoleGuard: CollectionBeforeChangeHook = ({ data, req }) => {
  if (data?._status !== 'published' || !req.user || req.user.collection !== 'users') return data
  if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'))
    throw new APIError('Publication réservée aux rôles Administrateur, Responsable SEO et Rédacteur : enregistrez en brouillon pour relecture.', 403, undefined, true)
  return data
}

/** Ajoute la garde à toutes les collections avec brouillons. */
export function withPublishGuard(collections: CollectionConfig[]): CollectionConfig[] {
  return collections.map((c) => {
    const drafts = typeof c.versions === 'object' && c.versions?.drafts
    if (!drafts) return c
    return {
      ...c,
      hooks: {
        ...c.hooks,
        beforeOperation: [...(c.hooks?.beforeOperation ?? []), preservePublishedStatus],
        beforeChange: [publishRoleGuard, ...(c.hooks?.beforeChange ?? [])],
      },
    }
  })
}

/** Même règle pour les réglages globaux avec brouillons (menus, textes du site). */
export const globalPublishRoleGuard: GlobalBeforeChangeHook = ({ data, req }) => {
  if (data?._status !== 'published' || !req.user || req.user.collection !== 'users') return data
  if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'))
    throw new APIError('Publication réservée aux rôles Administrateur, Responsable SEO et Rédacteur : enregistrez en brouillon pour relecture.', 403, undefined, true)
  return data
}
