import type { ServerProps } from 'payload'
import { visibleNav } from './navigation'
import { OsActionsClient } from './OsActionsClient'
import { osEnvironment } from './env'

/** En-tête de Hooked OS : environnement, recherche Ctrl+K, notifications, thème. Entrées filtrées par les droits. */
export function OsActions({ user, permissions }: ServerProps) {
  const groups = visibleNav(user as { roles?: string[] } | undefined, (permissions ?? {}) as Parameters<typeof visibleNav>[1])
  const pages = groups.flatMap((g) => g.items.filter((i) => i.href).map((i) => ({ id: i.id, label: i.label, group: g.label, href: i.href!, icon: i.icon })))
  return <OsActionsClient env={osEnvironment()} pages={pages} />
}
