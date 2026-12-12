/**
 * Démarrage du serveur : initialise Payload tout de suite pour que la file de tâches (publications programmées,
 * rappels CRM, tâches horaires) tourne même si personne ne visite le site ni l'admin après un redémarrage.
 * Sans ce fichier, l'initialisation n'avait lieu qu'à la première requête HTTP (sous Docker : la sonde /healthz).
 * L'exécution reste soumise à jobs.shouldAutoRun (JOBS_AUTORUN=false pour la confier au worker).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return
  if (process.env.NEXT_PHASE === 'phase-production-build') return
  if (process.env.JOBS_AUTORUN === 'false' && process.env.PAYLOAD_INIT_ON_BOOT !== 'true') return
  try {
    const { getPayloadClient } = await import('./lib/payload')
    await getPayloadClient()
    console.log('[hooked] Payload initialisé au démarrage (file de tâches active)')
  } catch (err) {
    // La base peut ne pas être prête : l'initialisation se refera à la première requête.
    console.error('[hooked] Initialisation de Payload au démarrage impossible :', (err as Error).message)
  }
}
