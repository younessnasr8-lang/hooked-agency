/**
 * Analyse d'expansion (lecture seule) : 49 sous-services proposés, 6 villes prioritaires, matrice 23 services × 18 secteurs.
 * Critères : demande Keyword Planner (fourchettes), intention commerciale (hors emploi / formation), enchère haut de
 * page (MAD, ≥ 3 enchères), concurrence publicitaire KP (Faible / Moyen / Élevé), concurrence organique observée
 * (veille), valeur d'un lead (hypothèse), opportunité GEO (questions conversationnelles, prompts suivis).
 * Usage : npx tsx scripts/analyse-expansion.ts → reports/expansion.json
 */
import 'dotenv/config'
import fs from 'node:fs'
import pg from 'pg'
import { CITIES6, PROPOSED_SUBSERVICES, SECTORS18, SERVICE_TERMS } from './data/expansion-defs'

type K = { keyword: string; language: string; volume_range: string; cpc: number | null; ad_competition: string | null }
const RANK: Record<string, number> = { '0 – 10': 0, '10 – 100': 1, '100 – 1 000': 2, '1 000 – 10 000': 3, '10 000 – 100 000': 4 }
const COMMERCIAL = /agence|agency|société|company|companies|consultant|prix|tarif|cost|coût|devis|best|meilleur|services?|prestataire|freelance|expert|وكالة|شركة|سعر|اسعار|أسعار|باقات/i
const JOB = /formation|diplome|diplôme|salaire|emploi|stage|openclassroom|udemy|cours\b|\bjob|salary|course|certificat|sans experience|gratuit|\bfree\b|pdf|tutorial|tuto/i
const QUESTION = /comment|combien|prix|tarif|quel|meilleur|pourquoi|c.est quoi|best|how|cost|price|what|why|which|كيف|كم|أفضل|افضل|سعر|ما هو/i

const median = (a: number[]) => {
  if (a.length < 3) return null
  const s = [...a].sort((x, y) => x - y)
  const m = Math.floor(s.length / 2)
  return Math.round((s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) * 100) / 100
}
const stats = (list: K[]) => {
  const cpcs = list.map((k) => k.cpc).filter((c): c is number => !!c && c > 0 && c < 500)
  const comp = { Élevé: 0, Moyen: 0, Faible: 0 }
  for (const k of list) if (k.ad_competition && k.ad_competition in comp) comp[k.ad_competition as keyof typeof comp]++
  const job = list.filter((k) => JOB.test(k.keyword)).length
  const commercial = list.filter((k) => !JOB.test(k.keyword) && COMMERCIAL.test(k.keyword)).length
  const known = comp.Élevé + comp.Moyen + comp.Faible
  return {
    kw: list.length,
    fr: list.filter((k) => k.language === 'fr').length,
    en: list.filter((k) => k.language === 'en').length,
    ar: list.filter((k) => k.language === 'ar').length,
    kw100: list.filter((k) => (RANK[k.volume_range] ?? 0) >= 2).length,
    kw10: list.filter((k) => RANK[k.volume_range] === 1).length,
    commercial,
    job,
    questions: list.filter((k) => QUESTION.test(k.keyword)).length,
    cpcMedian: median(cpcs),
    cpcN: cpcs.length,
    concurrenceAds: known ? (comp.Élevé / known >= 0.4 ? 'Élevée' : (comp.Élevé + comp.Moyen) / known >= 0.4 ? 'Moyenne' : 'Faible') : 'inconnue',
    concurrenceDetail: `${comp.Élevé} élevée · ${comp.Moyen} moyenne · ${comp.Faible} faible`,
    top: [...list]
      .sort((a, b) => (RANK[b.volume_range] ?? 0) - (RANK[a.volume_range] ?? 0) || Number(COMMERCIAL.test(b.keyword)) - Number(COMMERCIAL.test(a.keyword)))
      .slice(0, 6)
      .map((k) => `${k.keyword} (${k.language}, ${k.volume_range}${k.cpc ? `, ${Math.round(k.cpc)} MAD` : ''})`),
  }
}
type S = ReturnType<typeof stats>

const db = new pg.Client({ connectionString: process.env.DATABASE_URL })
await db.connect()
const kws = (
  await db.query<K>(`select keyword, language, volume_range, cpc::float as cpc, ad_competition from keywords
    where source='keyword-planner' and data_status='range' and volume_range is not null and relevance in ('target','secondary')`)
).rows
const prompts = (await db.query<{ city_id: number | null; service_id: number | null; intent_type: string | null }>(`select city_id, service_id, intent_type from ai_prompts`)).rows
const competitors = (
  await db.query<{ city: number; name: string; kind: string }>(`select r.cities_id as city, c.name, c.kind from competitors c join competitors_rels r on r.parent_id=c.id and r.path='cities'`)
).rows
const obs = (await db.query<{ city: number | null; query: string; name: string; kind: string }>(
  `select o.city_id as city, o.query, c.name, c.kind from competitor_observations o join competitors c on c.id=o.competitor_id`,
)).rows
const locals = (await db.query<{ city: number; status: string; service: number }>(
  `select distinct on (v.parent_id) v.version_city_id as city, v.version__status as status, v.version_service_id as service from _local_services_v v where v.latest order by v.parent_id`,
)).rows
const svcStatus = new Map((await db.query<{ id: number; status: string; title: string }>(
  `select s.id, s._status as status, l.title from services s join services_locales l on l._parent_id=s.id and l._locale='fr'`,
)).rows.map((r) => [r.id, r]))
await db.end()

const allCpc = median(kws.map((k) => k.cpc).filter((c): c is number => !!c && c > 0 && c < 500)) ?? 12
const svcLead = new Map(SERVICE_TERMS.map((s) => [s.id, s.lead]))
const pts = {
  demande: (s: S) => (s.kw100 >= 2 ? 3 : s.kw100 >= 1 ? 2 : s.kw10 >= 3 ? 1 : 0),
  intention: (s: S) => (!s.kw ? 0 : s.commercial / s.kw >= 0.5 ? 2 : s.commercial / s.kw >= 0.2 ? 1 : 0),
  cpc: (v: number | null) => (v == null ? 0 : v >= allCpc * 1.5 ? 2 : v >= allCpc * 0.75 ? 1 : 0),
  geo: (s: S) => (s.questions >= 3 ? 2 : s.questions >= 1 ? 1 : 0),
}

/* ------------------------------ 1. Sous-services ------------------------------ */
const subservices = PROPOSED_SUBSERVICES.map((d) => {
  const s = stats(kws.filter((k) => d.re.test(k.keyword)))
  const p = { demande: pts.demande(s), intention: pts.intention(s), cpc: pts.cpc(s.cpcMedian), leads: svcLead.get(d.service) ?? 2, geo: Math.max(pts.geo(s), 1) }
  const score = Object.values(p).reduce((a, b) => a + b, 0)
  const potentiel = score >= 9 ? 'Élevé' : score >= 6 ? 'Moyen' : 'Faible'
  const action = d.link
    ? `Bloc sous-service + lien vers ${d.link} (pas de page dédiée)`
    : score >= 9 && s.kw100 >= 1
      ? 'Bloc sous-service + FAQ dédiée ; sous-page à envisager plus tard si la demande se confirme'
      : 'Bloc sous-service (section de la page) + question FAQ GEO'
  return {
    serviceId: d.service, service: svcStatus.get(d.service)?.title ?? String(d.service), serviceStatus: svcStatus.get(d.service)?.status,
    titre: d.title, titreEn: d.en, titreAr: d.ar, lien: d.link ?? '', note: d.note ?? '', ...s, ...p, score, potentiel,
    geoPrompt: d.geo, action,
  }
})

/* ------------------------------ 2. Six villes ------------------------------ */
const cities = CITIES6.map((c) => {
  const list = kws.filter((k) => c.re.test(k.keyword))
  const s = stats(list)
  const bySvc = SERVICE_TERMS.map((t) => {
    const l = list.filter((k) => t.re.test(k.keyword))
    return { id: t.id, label: t.label, kw: l.length, kw100: l.filter((k) => (RANK[k.volume_range] ?? 0) >= 2).length, lead: t.lead }
  }).filter((x) => x.kw > 0).sort((a, b) => b.kw100 - a.kw100 || b.kw - a.kw)
  const cityPrompts = prompts.filter((p) => p.city_id === c.id)
  const comp = [...new Set([...competitors.filter((x) => x.city === c.id).map((x) => x.name), ...obs.filter((o) => o.city === c.id).map((o) => o.name)])]
  const dirs = [...new Set(obs.filter((o) => o.city === c.id && o.kind === 'directory').map((o) => o.name))]
  const leadValue = bySvc.length ? Math.round((bySvc.reduce((a, x) => a + x.lead * x.kw, 0) / bySvc.reduce((a, x) => a + x.kw, 0)) * 10) / 10 : null
  return {
    ville: c.name, key: c.key, profil: c.profile, poidsEconomique: c.weight, ...s,
    servicesDemandes: bySvc.slice(0, 6).map((x) => `${x.label} (${x.kw} mots-clés${x.kw100 ? `, ${x.kw100} ≥ 100` : ''})`),
    valeurLeadMoyenne: leadValue,
    concurrentsObserves: comp, annuairesEnTete: dirs,
    pagesPubliees: locals.filter((l) => l.city === c.id && l.status === 'published').length,
    pagesBrouillon: locals.filter((l) => l.city === c.id && l.status !== 'published').length,
    promptsGeo: cityPrompts.length,
    promptsMeilleure: cityPrompts.filter((p) => ['best', 'top', 'recommended'].includes(p.intent_type ?? '')).length,
  }
})

/* ------------------------------ 3. Services × 18 secteurs ------------------------------ */
const sectorCells = SERVICE_TERMS.flatMap((t) =>
  SECTORS18.map((x) => {
    const s = stats(kws.filter((k) => t.re.test(k.keyword) && x.re.test(k.keyword)))
    const p = { demande: pts.demande(s), intention: pts.intention(s), cpc: pts.cpc(s.cpcMedian ?? null), leads: t.lead, valeurSecteur: x.value, geo: pts.geo(s) }
    const score = Object.values(p).reduce((a, b) => a + b, 0)
    const niveau = score >= 11 && (s.kw100 >= 1 || s.kw10 >= 2) ? 'A' : score >= 9 && s.kw > 0 ? 'B' : score >= 7 && s.kw > 0 ? 'C' : 'D'
    return { serviceId: t.id, service: t.label, secteur: x.key, secteurNom: x.name, kw: s.kw, kw100: s.kw100, kw10: s.kw10, commercial: s.commercial, langues: `${s.fr}/${s.en}/${s.ar}`, cpcMedian: s.cpcMedian, concurrenceAds: s.concurrenceAds, ...p, score, niveau, exemples: s.top.slice(0, 3).join(' · ') }
  }),
)
const sectors = SECTORS18.map((x) => {
  const s = stats(kws.filter((k) => x.re.test(k.keyword)))
  const cells = sectorCells.filter((c) => c.secteur === x.key)
  const best = [...cells].sort((a, b) => b.score - a.score).slice(0, 4)
  const nA = cells.filter((c) => c.niveau === 'A').length
  const nB = cells.filter((c) => c.niveau === 'B').length
  const reco = x.page
    ? nA + nB >= 3 ? `Section dédiée prioritaire dans la page ${x.page}` : `Mention et cas d’usage dans la page ${x.page}`
    : s.kw >= 80 && x.value === 3 && nA + nB >= 2 ? 'Nouvelle page secteur à envisager (contenu réel et preuves requis)' : 'Pas de page : section dans Services B2B ou page la plus proche'
  return {
    secteur: x.name, key: x.key, pageActuelle: x.page ?? '— (aucune)', valeurLead: x.value, contraintes: x.note, ...s,
    servicesPrioritaires: best.map((c) => `${c.service} (${c.niveau}, ${c.score}/15)`), niveauxA: nA, niveauxB: nB, recommandation: reco,
  }
})

fs.writeFileSync('reports/expansion.json', JSON.stringify({ generatedAt: new Date().toISOString(), cpcMedianGlobal: allCpc, subservices, cities, sectors, sectorCells }, null, 1))
console.log(`✔ ${subservices.length} sous-services · ${cities.length} villes · ${sectors.length} secteurs · ${sectorCells.length} cellules`)
