import type { Payload } from 'payload'
import { trackingEnv } from './catalog'

export type TrackingLog = {
  kind: 'test' | 'server-event' | 'browser-debug' | 'config-change' | 'validation' | 'kill-switch'
  provider?: string | null
  eventKey?: string | null
  dedupKey?: string | null
  eventId?: string | null
  ok?: boolean
  simulated?: boolean
  duplicate?: boolean
  path?: string | null
  lead?: number | null
  user?: number | string | null
  message?: string
  detail?: Record<string, unknown> | null
}

/**
 * Journal du module tracking. Écriture différée (hors transaction de la requête en cours, comme le journal de
 * sécurité) sauf `sync` ; une erreur d'écriture n'interrompt jamais l'action métier.
 */
export function logTracking(payload: Payload, e: TrackingLog, sync = false): Promise<void> {
  const write = async () => {
    try {
      await payload.create({
        collection: 'tracking-logs' as never,
        overrideAccess: true,
        data: { ...e, env: trackingEnv(), message: (e.message ?? '').slice(0, 1000) } as never,
      })
    } catch (err) {
      payload.logger?.error?.(`Journal tracking indisponible : ${(err as Error).message}`)
    }
  }
  if (sync) return write()
  setImmediate(() => void write())
  return Promise.resolve()
}

/** Vrai si un événement avec cette clé de déduplication a déjà été traité (envoyé ou simulé). */
export async function alreadySent(payload: Payload, dedupKey: string): Promise<boolean> {
  const r = await payload.count({ collection: 'tracking-logs' as never, overrideAccess: true, where: { and: [{ dedupKey: { equals: dedupKey } }, { duplicate: { equals: false } }] } as never })
  return r.totalDocs > 0
}
