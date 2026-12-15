/**
 * Réexamen des décisions de couverture automatiques (consolidées et différées) selon plusieurs critères, et non
 * plus seulement la demande mesurée ou la prestation à distance (consigne du client, 15/12/2026) :
 *   - demande : mesurée (volume réel) 2 ; mots-clés présents sans volume mesuré 1 (opportunité, jamais une demande
 *     confirmée) ; aucun 0 ;
 *   - intention commerciale (potentiel de leads du service pour une entreprise locale) 2 ;
 *   - pertinence sectorielle : secteurs du service (champ du service + secteurs qui le recommandent) parmi les
 *     secteurs prioritaires de la ville, 0 à 2 ;
 *   - potentiel local : prestation sur place 1 + demande nationale du service 1 ;
 *   - différenciation possible (secteur commun ou prestation sur place) 1 ;
 *   - cannibalisation : −1 ou −2 si des pages locales de la même famille sont déjà publiées dans la ville.
 * Justifiée si score ≥ SEUIL sur 9, avec au moins une opportunité sémantique et une différenciation possible →
 * « en préparation » (aucune page n'est créée ici). Une promotion automatique qui ne passe plus est rétrogradée en
 * « différée ». Sinon la décision est conservée, avec un motif qui détaille les critères.
 * La concurrence locale n'est pas mesurée (aucune donnée fiable) : elle est signalée comme telle.
 * Seules les décisions écrites par seed-coverage-decisions sont réexaminées ; une saisie humaine n'est jamais modifiée.
 *   npx tsx scripts/reassess-coverage.ts            → contrôle, aucune écriture
 *   npx tsx scripts/reassess-coverage.ts --tsv      → export des 693 combinaisons (aucune écriture)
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
const SEUIL = 6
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
// secteurs d'un service : champ du service + secteurs qui le recommandent (le champ du service est souvent vide)
const svcSectors = new Map<number, Set<number>>()
for (const r of cov.rows) svcSectors.set(r.service.id, new Set(r.service.sectors))
for (const sec of cov.sectors) for (const id of sec.recommended) svcSectors.get(id)?.add(sec.id)
const decisions = await payload.find({ collection: 'coverage-decisions', locale: 'fr', limit: 100000, pagination: false, ...o, select: { service: true, city: true, decision: true, reason: true } as never })
const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
const byKey = new Map(
  (decisions.docs as unknown as { id: number; service: unknown; city: unknown; decision: string; reason: string }[]).map((d) => [`${rel(d.service)}:${rel(d.city) ?? 0}`, d]),
)

// catégorie de chaque service (risque de cannibalisation entre pages locales d'une même famille dans une ville)
const cat = new Map(
  ((await payload.find({ collection: 'services', locale: 'fr', limit: 500, pagination: false, draft: true, ...o, select: { category: true } as never })).docs as unknown as { id: number; category?: string }[]).map((s) => [s.id, s.category ?? '']),
)
type Eval = { score: number; crit: Record<string, number>; fit: number; sameFamily: string[]; detail: string; eligible: boolean }
const evaluate = (r: (typeof cov.rows)[number], city: (typeof cov.cities)[number]): Eval => {
  const s = r.service
  const c = r.cells[city.id]
  const fit = [...(svcSectors.get(s.id) ?? [])].filter((x) => citySectors.get(city.id)?.has(x)).length
  // pages locales publiées de la même famille dans la ville : risque de cannibalisation
  const sameFamily = cov.rows
    .filter((o2) => o2.service.id !== s.id && cat.get(o2.service.id) === cat.get(s.id) && o2.cells[city.id]?.status === 'published')
    .map((o2) => o2.service.slug)
  const crit = {
    // demande : mesurée (volume réel) 2 ; mots-clés présents sans volume mesuré 1 (opportunité, pas une demande) ; aucun 0
    demand: c.measured > 0 ? 2 : c.keywords > 0 ? 1 : 0,
    intent: HIGH_LEAD.has(s.slug) ? 2 : 0,
    sectors: fit >= 2 ? 2 : fit,
    local: (REMOTE.has(s.slug) ? 0 : 1) + (r.national.keywords >= 20 ? 1 : 0),
    differentiation: fit >= 1 || !REMOTE.has(s.slug) ? 1 : 0,
    cannibalization: sameFamily.length >= 2 ? -2 : sameFamily.length === 1 ? -1 : 0,
  }
  const score = Object.values(crit).reduce((a, b) => a + b, 0)
  const detail =
    `demande ${c.measured > 0 ? `mesurée (${c.measured} mot(s)-clé(s) avec volume)` : c.keywords > 0 ? `non mesurée (${c.keywords} mot(s)-clé(s) sans volume, opportunité à vérifier)` : 'aucune'} ${crit.demand}/2, ` +
    `intention commerciale ${crit.intent}/2, secteurs communs ${fit} → ${crit.sectors}/2, potentiel local ${crit.local}/2, ` +
    `différenciation ${crit.differentiation}/1, cannibalisation ${sameFamily.length ? `${crit.cannibalization} (déjà publiées : ${sameFamily.join(', ')})` : '0'} ; concurrence locale non mesurée`
  return { score, crit, fit, sameFamily, detail, eligible: score >= SEUIL && crit.demand >= 1 && crit.differentiation === 1 }
}

// export complet des 693 combinaisons (616 locales + 77 nationales), sans écriture
if (process.argv.includes('--tsv')) {
  const out = ['service\tville\tstatut\tdécision\tscore\tdemande\tmots-clés\tmesurés\tintention\tsecteurs\tpotentiel_local\tdifférenciation\tcannibalisation\tjustifiée']
  for (const r of cov.rows) {
    out.push([r.service.slug, '(national)', r.national.published ? 'published' : r.service.status, '', '', r.national.demand, r.national.keywords, '', '', '', '', '', '', ''].join('\t'))
    for (const city of cov.cities) {
      const c = r.cells[city.id]
      const e = evaluate(r, city)
      out.push([r.service.slug, city.name, c.status, c.decision?.kind ?? '', e.score, c.measured > 0 ? 'mesurée' : c.keywords > 0 ? 'non mesurée' : 'aucune', c.keywords, c.measured, e.crit.intent, e.fit, e.crit.local, e.crit.differentiation, e.sameFamily.join(' '), c.status === 'published' ? 'publiée' : e.eligible ? 'oui' : 'non'].join('\t'))
    }
  }
  console.log(out.join('\n'))
  process.exit(0)
}

const counts = { promoted: 0, demoted: 0, kept: 0, unchanged: 0, human: 0 }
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
    const e = evaluate(r, city)
    const wasAuto = d.decision === 'in-progress'
    const next = e.eligible ? 'in-progress' : wasAuto ? 'deferred' : d.decision
    const reason = e.eligible
      ? `Réexamen multicritère du 15/12/2026 : score ${e.score}/9 (${e.detail}). Page locale justifiée : à rédiger avec un contenu local réel, publication après contrôle qualité.`
      : `Réexamen multicritère du 15/12/2026 : score ${e.score}/9, seuil ${SEUIL} avec au moins une opportunité sémantique (${e.detail}). ${next === 'consolidated' ? 'Maintenue dans la page nationale' : 'Différée'} ; réexamen si une demande est mesurée, un secteur local ou un projet le justifie.`
    if (d.decision === next && d.reason === reason) {
      counts.unchanged++
      continue
    }
    if (next === 'in-progress' && !wasAuto) {
      counts.promoted++
      promotedList.push(`↑ ${s.slug} × ${city.name} (${e.score})`)
    } else if (wasAuto && next !== 'in-progress') {
      counts.demoted++
      promotedList.push(`↓ ${s.slug} × ${city.name} (${e.score})`)
    } else counts.kept++
    if (APPLY)
      await payload.update({
        collection: 'coverage-decisions', id: d.id, ...o,
        data: (next === 'in-progress' ? { decision: 'in-progress', reason, consolidatedInto: null, reviewAt: null } : { decision: next, reason }) as never,
      })
  }
}
console.log(`${APPLY ? '✔' : '[contrôle]'} réexamen : promues ${counts.promoted} · rétrogradées ${counts.demoted} · motif mis à jour ${counts.kept} · inchangées ${counts.unchanged} · saisies humaines ignorées ${counts.human}`)
for (const p of promotedList.slice(0, 40)) console.log(`  ${p}`)
if (promotedList.length > 40) console.log(`  … et ${promotedList.length - 40} autres`)
console.log(`écritures${APPLY ? '' : ' prévues'} : ${counts.promoted + counts.demoted + counts.kept} · site ${site || '(inconnu)'}`)
process.exit(0)
