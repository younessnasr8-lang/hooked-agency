import type { ServerProps } from 'payload'
import { visibleIds } from './navigation'
import { OsActionsClient } from './OsActionsClient'
import { osEnvironment } from './env'

/** En-tête de Hooked OS : environnement, recherche Ctrl+K, notifications, thème. Entrées filtrées par les droits. */
export function OsActions({ user, permissions }: ServerProps) {
  const ids = visibleIds(user as { roles?: string[] } | undefined, (permissions ?? {}) as Parameters<typeof visibleIds>[1])
  return <OsActionsClient env={osEnvironment()} ids={ids} />
}
