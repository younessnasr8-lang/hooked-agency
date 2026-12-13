import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'
import { scheduleIndexationScan } from './run'

/**
 * Déclencheur du workflow de publication : toute publication, modification d'une page publiée, dépublication ou
 * suppression d'un contenu public programme un contrôle rapide (après quelques minutes, une seule fois par rafale).
 * Les sauvegardes de brouillon d'une page jamais publiée ne déclenchent rien.
 */
const WATCHED = ['pages', 'services', 'cities', 'local-services', 'sectors', 'posts', 'case-studies']

const afterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (doc?._status === 'published' || previousDoc?._status === 'published') scheduleIndexationScan(req.payload)
  return doc
}
const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (doc?._status === 'published') scheduleIndexationScan(req.payload)
  return doc
}

export function withIndexation(collections: CollectionConfig[]): CollectionConfig[] {
  return collections.map((c) =>
    WATCHED.includes(c.slug)
      ? { ...c, hooks: { ...c.hooks, afterChange: [...(c.hooks?.afterChange ?? []), afterChange], afterDelete: [...(c.hooks?.afterDelete ?? []), afterDelete] } }
      : c,
  )
}
