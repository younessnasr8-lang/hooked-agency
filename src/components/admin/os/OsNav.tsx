import type { ServerProps } from 'payload'
import { ROLES } from '@/access/roles'
import { visibleIds } from './navigation'
import { OsNavClient } from './OsNavClient'
import { osEnvironment, publicSiteUrl } from './env'

/**
 * Barre latérale de Hooked OS (remplace la navigation par défaut de Payload). Les entrées sont filtrées côté serveur
 * avec les permissions réelles de l'utilisateur : un lien n'est jamais proposé à quelqu'un qui ne peut pas l'ouvrir.
 */
export function OsNav({ user, permissions }: ServerProps) {
  const u = user as { name?: string | null; roles?: string[] | null } | undefined
  const ids = visibleIds(u, (permissions ?? {}) as Parameters<typeof visibleIds>[1])
  const roles = u?.roles ?? []
  const roleLabel = ROLES.find((r) => roles.includes(r.value))?.label ?? 'Utilisateur'
  const name = u?.name?.trim() || roleLabel
  return <OsNavClient ids={ids} user={{ name, role: roleLabel }} env={osEnvironment()} site={publicSiteUrl()} />
}
