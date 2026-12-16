/**
 * Réexamen des décisions de couverture automatiques selon les règles de src/lib/coverageRules.ts (pondérations et
 * seuil modifiables dans Hooked OS) et les preuves de src/lib/coverageEvidence.ts : demande mesurée, très faible,
 * non mesurée ou manquante (une donnée manquante n'est jamais un zéro), intention commerciale, secteurs, prestation sur
 * place, demande nationale, différenciation, cannibalisation vérifiée (Search Console) ou suspectée (mots-clés communs
 * avec une page publiée dans la ville, intention déclarée proche). La catégorie du service seule ne prouve rien.
 *
 * Justifiée → « en préparation » (aucune page créée ici). Promotion automatique qui ne passe plus → « différée » avec
 * date de réexamen. Sinon la décision est conservée, motif détaillé (preuves, source, confiance).
 * Une décision saisie dans Hooked OS (motif hors format automatique) n'est jamais modifiée. Une page publiée n'est
 * jamais dépubliée par ce script.
 * Chaque passage --apply est consigné dans le journal des intégrations (« coverage-reassessment », ok ou error) :
 * le contrôle avant publication (apply-phase2-local.ts) exige un passage réussi avec les règles en vigueur.
 *   npx tsx scripts/reassess-coverage.ts            → contrôle, aucune écriture
 *   npx tsx scripts/reassess-coverage.ts --tsv      → export des 616 combinaisons locales et 77 nationales
 *   npx tsx scripts/reassess-coverage.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/reassess-coverage.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { coverageMatrix } from '../src/lib/coverage'
import { coverageEvidence } from '../src/lib/coverageEvidence'
import { AUTO_REASON, evaluateCell, loadRules } from '../src/lib/coverageRules'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const AUTO = AUTO_REASON
/** Décision humaine : propriété explicite (manuelle ou verrouillée) ; le motif hors format automatique reste une sécurité. */
const isManual = (d: { reason: string; ownership?: string; locked?: boolean }) => d.ownership === 'manual' || d.locked === true || !AUTO.test(d.reason)
/** Date de réexamen d'une promotion rétrogradée en « différée » (champ obligatoire). */
const REVIEW = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10)
const TODAY = new Date().toISOString().slice(0, 10).split('-').reverse().join('/')

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
// Cycle d'un passage --apply : un enregistrement « started » (verrou) puis « completed » ou « failed ». Un passage concurrent
// est refusé ; un passage interrompu reste « started » et bloque toute publication (apply-phase2-local.ts) jusqu'au suivant.
const RUN_ID = `${Date.now()}-${process.pid}`
const STARTED_AT = new Date().toISOString()
let runDoc: number | null = null
const phaseOf = (m?: string) => {
  try {
    return (JSON.parse(m ?? '{}') as { phase?: string }).phase
  } catch {
    return undefined
  }
}
const startRun = async () => {
  if (!APPLY) return
  const recent = await payload.find({ collection: 'integration-runs', where: { and: [{ integration: { equals: 'coverage-reassessment' } }, { createdAt: { greater_than: new Date(Date.now() - 3600000).toISOString() } }] }, sort: '-createdAt', limit: 50, ...o })
  const running = (recent.docs as { id: number; message?: string }[]).find((d) => phaseOf(d.message) === 'started')
  if (running) throw new Error(`un réexamen est déjà en cours (#${running.id}, moins d'une heure) : passage concurrent refusé`)
  runDoc = ((await payload.create({ collection: 'integration-runs', ...o, data: { integration: 'coverage-reassessment', status: 'skipped', imported: 0, costUsd: 0, message: JSON.stringify({ phase: 'started', runId: RUN_ID, site, startedAt: STARTED_AT }) } as never })) as { id: number }).id
}
const finishRun = async (ok: boolean, details: Record<string, unknown>) => {
  if (!APPLY) return
  const message = JSON.stringify({ phase: ok ? 'completed' : 'failed', runId: RUN_ID, site, startedAt: STARTED_AT, completedAt: new Date().toISOString(), ...details })
  const data = { status: ok ? 'ok' : 'error', message } as never
  if (runDoc) await payload.update({ collection: 'integration-runs', id: runDoc, ...o, data })
  else await payload.create({ collection: 'integration-runs', ...o, data: { integration: 'coverage-reassessment', imported: 0, costUsd: 0, ...(data as object) } as never })
}
try {
  await startRun()
  const { rules, source, versionId } = await loadRules(payload)
  const cov = await coverageMatrix(payload)
  const { evidence, gscRows } = await coverageEvidence(payload, cov, rules)
  const decisions = await payload.find({ collection: 'coverage-decisions', locale: 'fr', limit: 100000, pagination: false, ...o, select: { service: true, city: true, decision: true, reason: true, ownership: true, locked: true } as never })
  const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
  const byKey = new Map((decisions.docs as unknown as { id: number; service: unknown; city: unknown; decision: string; reason: string; ownership?: string; locked?: boolean }[]).map((d) => [`${rel(d.service)}:${rel(d.city) ?? 0}`, d]))

  if (process.argv.includes('--tsv')) {
    const out = ['service\tville\tstatut\tdécision\tsaisie\tscore\tmax\tseuil\tdemande\tmots_clés\tmesurés\ttrès_faibles\tconfiance\tsecteurs\tsignaux_search_console\trecouvrement_suspecté\tverdict\tcritères']
    for (const r of cov.rows) {
      out.push([r.service.slug, '(national)', r.national.published ? 'published' : r.service.status, '', '', '', '', '', r.national.demand, r.national.keywords, '', '', '', '', '', '', r.national.published ? 'publiée' : '', ''].join('\t'))
      for (const city of cov.cities) {
        const c = r.cells[city.id]
        const ev = evidence.get(`${r.service.id}:${city.id}`)!
        const e = evaluateCell(ev, rules)
        const d = byKey.get(`${r.service.id}:${city.id}`)
        out.push([r.service.slug, city.name, c.status, d?.decision ?? '', d ? (isManual(d) ? 'manuelle' : 'automatique') : '', e.score, e.max, rules.threshold, e.demand, ev.keywords, ev.measured, ev.measuredLow, e.confidence, ev.sectorFit, ev.cannibal.signals.join(' ; '), ev.cannibal.suspected.join(' ; '), c.status === 'published' ? 'publiée' : e.verdict, e.criteria.map((x) => `${x.label} ${x.points}`).join(', ')].join('\t'))
      }
    }
    // sortie volumineuse : attendre l'écriture complète avant process.exit (sinon tronquée sur un tube)
    await new Promise<void>((r) => process.stdout.write(out.join('\n') + '\n', () => r()))
    process.exit(0)
  }

  console.log(`règles : ${source} · seuil ${rules.threshold} · Search Console : ${gscRows} ligne(s) importée(s)${gscRows ? '' : ' (signaux de recouvrement non mesurables)'}`)
  const counts = { promoted: 0, demoted: 0, kept: 0, unchanged: 0, human: 0, toMeasure: 0, review: 0, evaluated: 0 }
  const moves: string[] = []
  for (const r of cov.rows) {
    const s = r.service
    if (s.status !== 'published') continue
    for (const city of cov.cities) {
      if (r.cells[city.id].status === 'published') continue
      const d = byKey.get(`${s.id}:${city.id}`)
      if (!d || (d.decision !== 'consolidated' && d.decision !== 'deferred' && d.decision !== 'in-progress')) continue
      if (isManual(d)) {
        counts.human++
        continue
      }
      const e = evaluateCell(evidence.get(`${s.id}:${city.id}`)!, rules)
      const wasAuto = d.decision === 'in-progress'
      // Données locales manquantes : la décision ne bouge pas (ni promotion ni rétrogradation), mesure requise.
      counts.evaluated++
      if (e.measurementNeeded) counts.toMeasure++
      // Service stratégique proche du seuil : décision inchangée, revue commerciale humaine (jamais de rétrogradation automatique).
      if (e.strategicReview) counts.review++
      const next = e.eligible ? 'in-progress' : e.measurementNeeded || e.strategicReview ? d.decision : wasAuto ? 'deferred' : d.decision
      const reason = e.strategicReview
        ? `Réexamen multicritère du ${TODAY} (règles : ${source}) : ${e.basis}. Décision inchangée : revue commerciale humaine requise ; aucune publication sans décision manuelle.`
        : e.measurementNeeded
        ? `Réexamen multicritère du ${TODAY} (règles : ${source}) : ${e.basis}. Décision inchangée tant que la demande locale n'est pas mesurée ; aucune publication avant mesure.`
        : e.eligible
        ? `Réexamen multicritère du ${TODAY} (règles : ${source}) : ${e.basis}. Page locale justifiée : à rédiger avec un contenu local réel, publication après contrôle qualité.`
        : `Réexamen multicritère du ${TODAY} (règles : ${source}) : ${e.basis}. ${next === 'consolidated' ? 'Maintenue dans la page nationale' : 'Différée'} ; réexamen si une demande est mesurée, un secteur local ou un projet le justifie.`
      if (d.decision === next && d.reason === reason) {
        counts.unchanged++
        continue
      }
      if (next === 'in-progress' && !wasAuto) {
        counts.promoted++
        moves.push(`↑ ${s.slug} × ${city.name} (${e.score}/${e.max}, confiance ${e.confidence})`)
      } else if (wasAuto && next !== 'in-progress') {
        counts.demoted++
        moves.push(`↓ ${s.slug} × ${city.name} (${e.score}/${e.max}, confiance ${e.confidence})`)
      } else counts.kept++
      if (APPLY)
        await payload.update({
          collection: 'coverage-decisions', id: d.id, ...o,
          data: (next === 'in-progress' ? { decision: 'in-progress', reason, consolidatedInto: null, reviewAt: null } : { decision: next, reason, ...(next === 'deferred' ? { reviewAt: REVIEW } : {}) }) as never,
        })
    }
  }
  const summary = `réexamen : promues ${counts.promoted} · rétrogradées ${counts.demoted} · motif mis à jour ${counts.kept} · inchangées ${counts.unchanged} · décisions manuelles respectées ${counts.human} · à mesurer (décision inchangée) ${counts.toMeasure} · revue commerciale (décision inchangée) ${counts.review}`
  console.log(`${APPLY ? '✔' : '[contrôle]'} ${summary}`)
  for (const m of moves.slice(0, 60)) console.log(`  ${m}`)
  if (moves.length > 60) console.log(`  … et ${moves.length - 60} autres`)
  const justified = cov.rows.flatMap((r) => cov.cities.filter((c) => r.cells[c.id].status !== 'published' && r.service.status === 'published' && evaluateCell(evidence.get(`${r.service.id}:${c.id}`)!, rules).eligible)).length
  console.log(`combinaisons sans page justifiées : ${justified}`)
  await finishRun(true, { rulesVersion: versionId, source, ...counts, justified, decisions: decisions.docs.length })
  console.log(`écritures${APPLY ? '' : ' prévues'} : ${counts.promoted + counts.demoted + counts.kept} · site ${site || '(inconnu)'}`)
  process.exit(0)
} catch (e) {
  console.error('✘ réexamen interrompu :', e instanceof Error ? e.message : e)
  await finishRun(false, { error: String(e instanceof Error ? e.message : e).slice(0, 2000) }).catch(() => {})
  process.exit(1)
}
