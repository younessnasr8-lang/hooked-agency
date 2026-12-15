/**
 * Réexamen des décisions de couverture automatiques (consolidées et différées) selon plusieurs critères, et non
 * plus seulement la demande mesurée ou la prestation à distance (consigne du client, 15/12/2026) :
 *   - potentiel commercial et de leads du service pour une entreprise locale ;
 *   - opportunité sémantique : mots-clés service × ville présents dans le registre, même sans volume mesuré ;
 *   - adéquation avec l'économie locale : secteurs du service présents parmi les secteurs prioritaires de la ville ;
 *   - part de prestation sur place (tournage, ateliers, rendez-vous) ;
 *   - demande nationale du service (registre).
 * Score ≥ SEUIL → « en préparation » : une page locale sera rédigée avec un contenu local réel puis publiée après
 * contrôle qualité (aucune page n'est créée ici). Sinon la décision est conservée, avec un motif qui détaille les
 * critères. La concurrence locale n'est pas mesurée (aucune donnée fiable) : elle est signalée comme telle.
 * Seules les décisions écrites par seed-coverage-decisions sont réexaminées ; une saisie humaine n'est jamais modifiée.
 *   npx tsx scripts/reassess-coverage.ts            → contrôle, aucune écriture
 *   npx tsx scripts/reassess-coverage.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/reassess-coverage.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { coverageMatrix } from '../src/lib/coverage'
import { HIGH_LEAD, REMOTE } from './coverage-rules'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const SEUIL = 5
const AUTO = /^(Aucune demande locale mesurée|Réexamen multicritère)/

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const cov = await coverageMatrix(payload)
const cityDocs = await payload.find({ collection: 'cities', locale: 'fr', limit: 100, pagination: false, ...o, select: { sectors: true, priority: true } as never })
const citySectors = new Map(
  (cityDocs.docs as unknown as { id: number; sectors?: unknown[] }[]).map((c) => [
    c.id,
    new Set((c.sectors ?? []).map((x) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number)))),
  ]),
)
const decisions = await payload.find({ collection: 'coverage-decisions', locale: 'fr', limit: 100000, pagination: false, ...o, select: { service: true, city: true, decision: true, reason: true } as never })
const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
const byKey = new Map(
  (decisions.docs as unknown as { id: number; service: unknown; city: unknown; decision: string; reason: string }[]).map((d) => [`${rel(d.service)}:${rel(d.city) ?? 0}`, d]),
)

const counts = { promoted: 0, kept: 0, unchanged: 0, human: 0 }
const promotedList: string[] = []
for (const r of cov.rows) {
  const s = r.service
  if (s.status !== 'published') continue
  for (const city of cov.cities) {
    const d = byKey.get(`${s.id}:${city.id}`)
    if (!d || (d.decision !== 'consolidated' && d.decision !== 'deferred' && !(d.decision === 'in-progress' && d.reason.startsWith('Réexamen multicritère')))) continue
    if (!AUTO.test(d.reason)) {
      counts.human++
      continue
    }
    const c = r.cells[city.id]
    const fit = s.sectors.filter((x) => citySectors.get(city.id)?.has(x)).length
    const crit = {
      lead: HIGH_LEAD.has(s.slug) ? 2 : 0,
      semantic: c.keywords > 0 ? 2 : 0,
      sectors: fit >= 2 ? 2 : fit,
      onsite: REMOTE.has(s.slug) ? 0 : 1,
      national: r.national.keywords >= 20 ? 1 : 0,
    }
    const score = crit.lead + crit.semantic + crit.sectors + crit.onsite + crit.national
    const detail =
      `potentiel de leads ${crit.lead}/2, mots-clés locaux ${c.keywords} (dont ${c.measured} mesurés) ${crit.semantic}/2, ` +
      `secteurs communs avec la ville ${fit} → ${crit.sectors}/2, prestation sur place ${crit.onsite}/1, ` +
      `demande nationale ${r.national.keywords} mots-clés ${crit.national}/1 ; concurrence locale non mesurée`
    const promote = score >= SEUIL
    const reason = promote
      ? `Réexamen multicritère du 15/12/2026 : score ${score}/8 (${detail}). Page locale justifiée : à rédiger avec un contenu local réel, publication après contrôle qualité.`
      : `Réexamen multicritère du 15/12/2026 : score ${score}/8, seuil ${SEUIL} (${detail}). ${d.decision === 'consolidated' ? 'Maintenue dans la page nationale' : 'Différée'} ; réexamen si la demande, un secteur local ou un projet le justifie.`
    const next = promote ? 'in-progress' : d.decision
    if (d.decision === next && d.reason === reason) {
      counts.unchanged++
      continue
    }
    if (promote) {
      counts.promoted++
      promotedList.push(`${s.slug} × ${city.name} (${score})`)
    } else counts.kept++
    if (APPLY)
      await payload.update({
        collection: 'coverage-decisions', id: d.id, ...o,
        data: (promote ? { decision: 'in-progress', reason, consolidatedInto: null, reviewAt: null } : { reason }) as never,
      })
  }
}
console.log(`${APPLY ? '✔' : '[contrôle]'} réexamen : promues en préparation ${counts.promoted} · maintenues (motif détaillé) ${counts.kept} · inchangées ${counts.unchanged} · saisies humaines ignorées ${counts.human}`)
for (const p of promotedList.slice(0, 40)) console.log(`  ↑ ${p}`)
if (promotedList.length > 40) console.log(`  … et ${promotedList.length - 40} autres`)
console.log(`écritures${APPLY ? '' : ' prévues'} : ${counts.promoted + counts.kept} · site ${site || '(inconnu)'}`)
process.exit(0)
