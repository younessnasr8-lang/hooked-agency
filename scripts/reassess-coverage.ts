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
/** Date de réexamen d'une promotion rétrogradée en « différée » (champ obligatoire). */
const REVIEW = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10)
const TODAY = new Date().toISOString().slice(0, 10).split('-').reverse().join('/')

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const log = async (status: 'ok' | 'error', message: string) => {
  if (APPLY) await payload.create({ collection: 'integration-runs', ...o, data: { integration: 'coverage-reassessment', status, imported: 0, costUsd: 0, message } as never })
}
try {
  const { rules, source, versionId } = await loadRules(payload)
  const cov = await coverageMatrix(payload)
  const { evidence, gscRows } = await coverageEvidence(payload, cov, rules)
  const decisions = await payload.find({ collection: 'coverage-decisions', locale: 'fr', limit: 100000, pagination: false, ...o, select: { service: true, city: true, decision: true, reason: true } as never })
  const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
  const byKey = new Map((decisions.docs as unknown as { id: number; service: unknown; city: unknown; decision: string; reason: string }[]).map((d) => [`${rel(d.service)}:${rel(d.city) ?? 0}`, d]))

  if (process.argv.includes('--tsv')) {
    const out = ['service\tville\tstatut\tdécision\tsaisie\tscore\tmax\tseuil\tdemande\tmots_clés\tmesurés\ttrès_faibles\tconfiance\tsecteurs\tcannibalisation_vérifiée\tcannibalisation_suspectée\tverdict\tcritères']
    for (const r of cov.rows) {
      out.push([r.service.slug, '(national)', r.national.published ? 'published' : r.service.status, '', '', '', '', '', r.national.demand, r.national.keywords, '', '', '', '', '', '', r.national.published ? 'publiée' : '', ''].join('\t'))
      for (const city of cov.cities) {
        const c = r.cells[city.id]
        const ev = evidence.get(`${r.service.id}:${city.id}`)!
        const e = evaluateCell(ev, rules)
        const d = byKey.get(`${r.service.id}:${city.id}`)
        out.push([r.service.slug, city.name, c.status, d?.decision ?? '', d ? (AUTO.test(d.reason) ? 'automatique' : 'manuelle') : '', e.score, e.max, rules.threshold, e.demand, ev.keywords, ev.measured, ev.measuredLow, e.confidence, ev.sectorFit, ev.cannibal.verified.join(' ; '), ev.cannibal.suspected.join(' ; '), c.status === 'published' ? 'publiée' : e.verdict, e.criteria.map((x) => `${x.label} ${x.points}`).join(', ')].join('\t'))
      }
    }
    console.log(out.join('\n'))
    process.exit(0)
  }

  console.log(`règles : ${source} · seuil ${rules.threshold} · Search Console : ${gscRows} ligne(s) importée(s)${gscRows ? '' : ' (cannibalisation vérifiée non mesurable)'}`)
  const counts = { promoted: 0, demoted: 0, kept: 0, unchanged: 0, human: 0, toMeasure: 0 }
  const moves: string[] = []
  for (const r of cov.rows) {
    const s = r.service
    if (s.status !== 'published') continue
    for (const city of cov.cities) {
      if (r.cells[city.id].status === 'published') continue
      const d = byKey.get(`${s.id}:${city.id}`)
      if (!d || (d.decision !== 'consolidated' && d.decision !== 'deferred' && d.decision !== 'in-progress')) continue
      if (!AUTO.test(d.reason)) {
        counts.human++
        continue
      }
      const e = evaluateCell(evidence.get(`${s.id}:${city.id}`)!, rules)
      const wasAuto = d.decision === 'in-progress'
      // Données locales manquantes : la décision ne bouge pas (ni promotion ni rétrogradation), mesure requise.
      if (e.measurementNeeded) counts.toMeasure++
      const next = e.eligible ? 'in-progress' : e.measurementNeeded ? d.decision : wasAuto ? 'deferred' : d.decision
      const reason = e.measurementNeeded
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
  const summary = `réexamen : promues ${counts.promoted} · rétrogradées ${counts.demoted} · motif mis à jour ${counts.kept} · inchangées ${counts.unchanged} · décisions manuelles respectées ${counts.human} · à mesurer (décision inchangée) ${counts.toMeasure}`
  console.log(`${APPLY ? '✔' : '[contrôle]'} ${summary}`)
  for (const m of moves.slice(0, 60)) console.log(`  ${m}`)
  if (moves.length > 60) console.log(`  … et ${moves.length - 60} autres`)
  const justified = cov.rows.flatMap((r) => cov.cities.filter((c) => r.cells[c.id].status !== 'published' && r.service.status === 'published' && evaluateCell(evidence.get(`${r.service.id}:${c.id}`)!, rules).eligible)).length
  console.log(`combinaisons sans page justifiées : ${justified}`)
  await log('ok', JSON.stringify({ rulesVersion: versionId, source, ...counts, justified }))
  console.log(`écritures${APPLY ? '' : ' prévues'} : ${counts.promoted + counts.demoted + counts.kept} · site ${site || '(inconnu)'}`)
  process.exit(0)
} catch (e) {
  console.error('✘ réexamen interrompu :', e instanceof Error ? e.message : e)
  await log('error', String(e instanceof Error ? e.message : e).slice(0, 2000)).catch(() => {})
  process.exit(1)
}
