import type { Payload } from 'payload'

/** Au-delà de cette durée, une tâche encore « en cours » est considérée comme interrompue (une exécution réelle dure quelques minutes). */
export const STALE_JOB_MS = 2 * 60 * 60 * 1000

/**
 * Libère les tâches planifiées restées « en cours » après l'arrêt brutal du processus qui les exécutait
 * (redémarrage, manque de mémoire). Sans cela, Payload ne les relance jamais et la planification quotidienne
 * (indexation, rappels CRM) s'arrête définitivement. Appelé au démarrage ; chaque libération est journalisée.
 */
export async function releaseStaleJobs(payload: Payload, now = Date.now()) {
  const before = new Date(now - STALE_JOB_MS).toISOString()
  const res = await payload.update({
    collection: 'payload-jobs',
    overrideAccess: true,
    where: { and: [{ processing: { equals: true } }, { updatedAt: { less_than: before } }] },
    data: { processing: false },
  })
  for (const d of res.docs as { id: number | string; taskSlug?: string }[])
    payload.logger.warn(`Tâche planifiée libérée après interruption : ${d.taskSlug ?? '?'} (#${d.id})`)
  return res.docs.length
}
