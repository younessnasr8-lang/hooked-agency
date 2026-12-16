/**
 * Contrôle avant publication d'une page locale : le dernier passage du réexamen de la couverture (journal des
 * intégrations, « coverage-reassessment ») doit être complet, réussi, récent, fait avec les règles en vigueur et sur
 * ce même environnement. Un passage en cours, interrompu, en échec, incomplet ou illisible bloque toute publication.
 */
export type ReassessmentRecord = { id: number; status?: string | null; message?: string | null; createdAt?: string | null }
export type GateContext = { rulesVersion: number | null; site: string; now?: number; maxAgeHours?: number }

export function checkReassessment(last: ReassessmentRecord | undefined, ctx: GateContext): string | null {
  if (!last) return 'aucun réexamen enregistré'
  let m: Record<string, unknown>
  try {
    m = JSON.parse(last.message ?? '') as Record<string, unknown>
  } catch {
    return `réexamen #${last.id} illisible (enregistrement invalide)`
  }
  if (m.phase === 'started') return `réexamen #${last.id} en cours ou interrompu (aucune fin enregistrée)`
  if (last.status !== 'ok' || m.phase !== 'completed') return `réexamen #${last.id} en échec${m.error ? ` : ${String(m.error).slice(0, 200)}` : ''}`
  for (const k of ['runId', 'completedAt', 'evaluated', 'decisions', 'justified'] as const)
    if (m[k] === undefined || m[k] === null || m[k] === '') return `réexamen #${last.id} incomplet (champ « ${k} » absent)`
  if (typeof m.evaluated !== 'number' || typeof m.decisions !== 'number' || m.decisions <= 0) return `réexamen #${last.id} incomplet (compteurs invalides)`
  if ((m.site ?? '') !== ctx.site) return `réexamen #${last.id} fait sur un autre environnement (${String(m.site) || 'inconnu'})`
  if (((m.rulesVersion as number | null | undefined) ?? null) !== ctx.rulesVersion) return `réexamen #${last.id} fait avec d'autres règles que celles en vigueur`
  const done = new Date(String(m.completedAt)).getTime()
  if (!Number.isFinite(done)) return `réexamen #${last.id} incomplet (date de fin invalide)`
  const age = ((ctx.now ?? Date.now()) - done) / 3600000
  if (age < 0) return `réexamen #${last.id} daté dans le futur`
  if (age > (ctx.maxAgeHours ?? 24)) return `réexamen #${last.id} ancien de ${Math.round(age)} h`
  return null
}
