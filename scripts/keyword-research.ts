/**
 * File de recherche de mots-clés (Keyword Intelligence) pour les combinaisons service × ville sans demande mesurée.
 *
 *   npx tsx scripts/keyword-research.ts --seed [--apply]
 *       Crée ou met à jour une ligne de file par combinaison (demande « manquante » ou « non mesurée », sans page publiée)
 *       et ajoute au registre les requêtes candidates FR/EN/AR manquantes (source « generator » : exclues de tout score).
 *       Ne modifie jamais l'étape « revue terminée », les pages concurrentes relevées ni les notes.
 *   npx tsx scripts/keyword-research.ts --export [--priority P1] [--lang fr] [--mark --apply]
 *       Liste des requêtes candidates à mesurer (une par ligne, colonne « Keyword », format accepté par Keyword Planner).
 *       --mark --apply : date d'export enregistrée, étape « mesure attendue ».
 *   npx tsx scripts/keyword-research.ts --sync [--apply]
 *       Après l'import d'un export Keyword Planner dans « Mots-clés & prompts » : compteurs, meilleur volume, source, date,
 *       confiance et étape recalculés depuis le registre.
 *
 * Aucune API payante n'est appelée ; aucune mesure n'est inventée. Écriture en production : PHASE2_PRODUCTION=confirme.
 */
import 'dotenv/config'
import { sql } from '@payloadcms/db-postgres'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { coverageMatrix } from '../src/lib/coverage'
import { coverageEvidence } from '../src/lib/coverageEvidence'
import { evaluateCell, HIGH_LEAD, loadRules, STRATEGIC } from '../src/lib/coverageRules'
import { baseTerm, primaryKeywords, researchCandidates, researchPriority, type Loc } from '../src/lib/keywordResearch'

const arg = (k: string) => process.argv.includes(k)
const val = (k: string) => (arg(k) ? process.argv[process.argv.indexOf(k) + 1] : undefined)
const APPLY = arg('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const LOCS: Loc[] = ['fr', 'en', 'ar']
const MEASURED = ['10 – 100', '100 – 1 000', '1 000 – 10 000', '10 000 – 100 000']
const today = new Date().toISOString().slice(0, 10)
const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const rows = <T,>(r: unknown) => ((r as { rows?: T[] }).rows ?? (r as T[])) as T[]
const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
type Q = { id: number; service: unknown; city: unknown; status: string; priority: string; exportedAt?: string | null; label?: string; candidates?: number; observed?: number; measured?: number; bestVolume?: string | null; measurementSource?: string | null; measuredAt?: string | null; confidence?: string; leadValue?: string; priorityBasis?: string; primaryFr?: string; primaryEn?: string; primaryAr?: string; seoOpportunity?: string; geoOpportunity?: string; intent?: string }
const loadQueue = async () => new Map(((await payload.find({ collection: 'keyword-research', limit: 100000, pagination: false, ...o })).docs as unknown as Q[]).map((q) => [`${rel(q.service)}:${rel(q.city)}`, q]))
/** Mise à jour seulement si un champ change (idempotence). */
const changed = (q: Q, data: Record<string, unknown>) => Object.entries(data).some(([k, v]) => String((q as Record<string, unknown>)[k] ?? '') !== String(v ?? ''))
let writes = 0

if (arg('--seed')) {
  const { rules } = await loadRules(payload)
  const cov = await coverageMatrix(payload)
  const { evidence } = await coverageEvidence(payload, cov, rules)
  const all = { ...o, pagination: false, limit: 100000, locale: 'all' as never } as const
  type Svc = { id: number; slug: Record<Loc, string>; title: Record<Loc, string>; seo?: Record<Loc, { primaryKeyword?: string } | undefined> }
  const svcs = new Map(((await payload.find({ collection: 'services', ...all, select: { slug: true, title: true, seo: { primaryKeyword: true } } as never })).docs as unknown as Svc[]).map((s) => [s.id, s]))
  const cities = new Map(((await payload.find({ collection: 'cities', ...all, select: { slug: true, name: true } as never })).docs as unknown as { id: number; slug: Record<Loc, string>; name: Record<Loc, string> }[]).map((c) => [c.id, c]))
  const existing = new Set(rows<{ k: string }>(await payload.db.drizzle.execute(sql`select language || '|' || lower(keyword) as k from keywords`)).map((r) => r.k))
  const prompts = new Map(rows<{ s: number; c: number; n: number }>(await payload.db.drizzle.execute(sql`select service_id as s, city_id as c, count(*)::int as n from ai_prompts where service_id is not null and city_id is not null group by 1, 2`)).map((r) => [`${r.s}:${r.c}`, r.n]))
  const queue = await loadQueue()
  let created = 0
  let candidatesAdded = 0
  let updated = 0
  const byPriority: Record<string, number> = { P1: 0, P2: 0, P3: 0 }
  for (const r of cov.rows) {
    if (r.service.status !== 'published') continue
    const s = svcs.get(r.service.id)!
    const base = Object.fromEntries(LOCS.map((l) => [l, baseTerm(primaryKeywords(s.seo)[l], s.title?.[l])])) as Record<Loc, string>
    for (const city of cov.cities) {
      if (r.cells[city.id].status === 'published') continue
      const ev = evidence.get(`${r.service.id}:${city.id}`)!
      const e = evaluateCell(ev, rules)
      if (e.demand !== 'manquante' && e.demand !== 'non mesurée') continue
      const c = cities.get(city.id)!
      const key = (c.slug.fr ?? '').replace(/^agence-marketing-/, '')
      const cands = researchCandidates(base, c.name, key)
      for (const k of cands) {
        if (existing.has(`${k.language}|${k.keyword}`)) continue
        existing.add(`${k.language}|${k.keyword}`)
        candidatesAdded++
        if (APPLY)
          await payload.create({
            collection: 'keywords', ...o,
            data: {
              keyword: k.keyword, language: k.language, country: 'MA', keywordType: k.keywordType, intent: k.intent,
              service: r.service.id, city: city.id, cluster: `recherche-${r.service.slug}-${key}`,
              priority: researchPriority(HIGH_LEAD.has(r.service.slug) || STRATEGIC.has(r.service.slug), key, ev.sectorFit).slice(1),
              targetUrl: s.slug?.[k.language] ? `/${k.language}/${s.slug[k.language]}` : undefined, mapping: 'missing-page',
              relevance: 'target', relevanceReason: `candidat ${k.variant}`,
              source: 'generator', collectedAt: today,
              notes: 'Candidat généré (file de recherche) : à mesurer dans Keyword Planner ; jamais compté comme demande.',
            } as never,
          })
      }
      const strategic = HIGH_LEAD.has(r.service.slug) || STRATEGIC.has(r.service.slug)
      const priority = researchPriority(strategic, key, ev.sectorFit)
      byPriority[priority]++
      const primary = (l: Loc) => cands.find((x) => x.language === l && x.keywordType === 'primary')?.keyword ?? ''
      const n = prompts.get(`${r.service.id}:${city.id}`) ?? 0
      const data = {
        label: `${r.service.title} × ${city.name}`,
        service: r.service.id, city: city.id, priority,
        leadValue: strategic ? 'high' : ev.sectorFit >= 1 ? 'medium' : 'low',
        priorityBasis: `${strategic ? 'service à fort potentiel de leads' : 'service à potentiel de leads moyen'} ; ${ev.sectorFit} secteur(s) du service prioritaires à ${city.name} ; ${['casablanca', 'rabat', 'marrakech', 'tanger'].includes(key) ? 'grande ville' : 'ville secondaire'} (estimation, aucune donnée de conversion)`,
        primaryFr: primary('fr'), primaryEn: primary('en'), primaryAr: primary('ar'),
        intent: 'local-commercial',
        seoOpportunity: `Demande ${e.demand} (${ev.keywords} requête(s) observée(s), ${ev.measured} avec volume) ; ${cands.length} requêtes candidates FR/EN/AR à mesurer ; aucune page locale : la page nationale /fr/${s.slug?.fr ?? ''} et le hub /fr/${c.slug.fr} couvrent l’intention aujourd’hui. Concurrence locale non mesurée.`,
        geoOpportunity: n ? `${n} prompt(s) GEO suivis pour cette combinaison ; aucun relevé de visibilité IA enregistré à ce jour.` : 'Aucun prompt GEO suivi pour cette combinaison ; aucun relevé de visibilité IA.',
      }
      const q = queue.get(`${r.service.id}:${city.id}`)
      if (!q) {
        created++
        if (APPLY) await payload.create({ collection: 'keyword-research', ...o, data: { ...data, status: 'candidates-ready' } as never })
      } else if (changed(q, { ...data, service: r.service.id, city: city.id })) {
        updated++
        if (APPLY) await payload.update({ collection: 'keyword-research', id: q.id, ...o, data: data as never })
      }
    }
  }
  writes = created + updated + candidatesAdded
  console.log(`${APPLY ? '✔' : '[contrôle]'} file de recherche : ${created} ligne(s) créée(s), ${updated} mise(s) à jour ; ${candidatesAdded} requête(s) candidate(s) ajoutée(s) au registre (source « generator ») ; priorités P1 ${byPriority.P1} · P2 ${byPriority.P2} · P3 ${byPriority.P3}`)
}

if (arg('--sync')) {
  const queue = await loadQueue()
  type KS = { s: number; c: number; candidates: number; observed: number; measured: number; zero: number; best: number | null; best_rank: number | null; exact: number; source: string | null; at: string | null }
  const stats = new Map(rows<KS>(await payload.db.drizzle.execute(sql`
    select service_id as s, city_id as c,
      count(*) filter (where source::text = 'generator')::int as candidates,
      count(*) filter (where source is distinct from 'generator')::int as observed,
      count(*) filter (where source is distinct from 'generator' and (coalesce(volume, 0) >= 10 or volume_range in (${sql.join(MEASURED.map((m) => sql`${m}`), sql`, `)})))::int as measured,
      count(*) filter (where source is distinct from 'generator' and (volume is not null or volume_range is not null))::int as zero,
      max(volume) filter (where source is distinct from 'generator') as best,
      max(case volume_range when '0 – 10' then 0 when '10 – 100' then 1 when '100 – 1 000' then 2 when '1 000 – 10 000' then 3 when '10 000 – 100 000' then 4 end) filter (where source is distinct from 'generator') as best_rank,
      count(*) filter (where source is distinct from 'generator' and volume is not null and volume_range is null)::int as exact,
      string_agg(distinct source::text, ', ') filter (where source is distinct from 'generator') as source,
      (max(collected_at) filter (where source is distinct from 'generator'))::text as at
    from keywords where service_id is not null and city_id is not null group by 1, 2`)).map((r) => [`${r.s}:${r.c}`, r]))
  const steps: Record<string, number> = {}
  let upd = 0
  for (const [k, q] of queue) {
    const st = stats.get(k)
    const measured = st?.measured ?? 0
    const status = q.status === 'reviewed' ? 'reviewed' : measured > 0 ? 'measured' : (st?.zero ?? 0) > 0 ? 'no-demand-found' : q.exportedAt ? 'measurement-pending' : 'candidates-ready'
    const data = {
      status,
      candidates: st?.candidates ?? 0,
      observed: st?.observed ?? 0,
      measured,
      bestVolume: st?.best ? String(st.best) : st?.best_rank != null ? ['0 – 10', ...MEASURED][st.best_rank] : '',
      measurementSource: st?.source ?? '',
      measuredAt: st?.at ? st.at.slice(0, 10) : null,
      confidence: measured > 0 ? ((st?.exact ?? 0) > 0 ? 'high' : 'low') : (st?.zero ?? 0) > 0 ? 'low' : 'none',
    }
    steps[status] = (steps[status] ?? 0) + 1
    const cmp = { ...data, measuredAt: data.measuredAt ?? '' }
    const cur = { ...q, measuredAt: q.measuredAt ? String(q.measuredAt).slice(0, 10) : '' }
    if (!changed(cur as Q, cmp)) continue
    upd++
    if (APPLY) await payload.update({ collection: 'keyword-research', id: q.id, ...o, data: data as never })
  }
  writes = upd
  console.log(`${APPLY ? '✔' : '[contrôle]'} synchronisation : ${upd} ligne(s) à jour sur ${queue.size} ; étapes : ${Object.entries(steps).map(([s, n]) => `${s} ${n}`).join(' · ')}`)
}

if (arg('--export')) {
  const prio = val('--priority')
  const lang = val('--lang') as Loc | undefined
  const queue = await loadQueue()
  const keep = [...queue.values()].filter((q) => (!prio || q.priority === prio) && q.status !== 'reviewed' && q.status !== 'measured')
  const cells = new Set(keep.map((q) => `${rel(q.service)}:${rel(q.city)}`))
  const kws = rows<{ s: number; c: number; keyword: string; language: Loc }>(await payload.db.drizzle.execute(sql`select service_id as s, city_id as c, keyword, language::text as language from keywords where source::text = 'generator' and service_id is not null and city_id is not null order by language, keyword`))
    .filter((k) => cells.has(`${k.s}:${k.c}`) && (!lang || k.language === lang))
  await new Promise<void>((r) => process.stdout.write(['Keyword', ...kws.map((k) => k.keyword)].join('\n') + '\n', () => r()))
  console.error(`${kws.length} requête(s) candidate(s) pour ${keep.length} combinaison(s)${prio ? ` ${prio}` : ''}${lang ? ` (${lang})` : ''} ; zone à choisir dans Keyword Planner : Maroc`)
  if (arg('--mark')) {
    for (const q of keep) {
      if (q.status !== 'candidates-ready') continue
      writes++
      if (APPLY) await payload.update({ collection: 'keyword-research', id: q.id, ...o, data: { exportedAt: today, status: 'measurement-pending' } as never })
    }
    console.error(`${APPLY ? '✔' : '[contrôle]'} ${writes} ligne(s) marquée(s) « mesure attendue »`)
  }
}
console.error(`écritures${APPLY ? '' : ' prévues'} : ${writes} · site ${site || '(inconnu)'}`)
process.exit(0)
