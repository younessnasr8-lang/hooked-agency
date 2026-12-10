/**
 * Opportunités géographiques et sectorielles au-delà du volume : demande Keyword Planner (fourchettes),
 * intention commerciale, enchère haut de page (CPC, MAD) comme indicateur de valeur commerciale,
 * potentiel de leads (hypothèse qualitative Hooked, à valider), poids économique de la ville (qualitatif),
 * opportunité GEO (prompts IA suivis ; aucun relevé IA n'est encore disponible).
 * Lecture seule. Aucune page n'est créée : la sortie est une aide à la décision.
 * Usage : npx tsx scripts/analyse-commercial-value.ts → reports/commercial-value.json + .md
 */
import 'dotenv/config'
import fs from 'node:fs'
import pg from 'pg'

type K = { keyword: string; language: string; volume_range: string; intent: string | null; cpc: number | null }
const RANK: Record<string, number> = { '0 – 10': 0, '10 – 100': 1, '100 – 1 000': 2, '1 000 – 10 000': 3, '10 000 – 100 000': 4 }

/** Services Hooked (id CMS) et termes de recherche FR / EN / AR. */
const SERVICES: { id: number; label: string; re: RegExp; lead: 1 | 2 | 3; why: string }[] = [
  { id: 103, label: 'SEO / GEO', re: /\b(seo|référencement|referencement)\b|سيو|محركات البحث|google maps|local seo/i, lead: 3, why: 'Abonnement récurrent, cycle long, forte valeur vie client' },
  { id: 109, label: 'Agence GEO (visibilité IA)', re: /\bgeo\b|chatgpt|visibilit[ée] ia|ai visibility|llm/i, lead: 2, why: 'Offre émergente, peu de concurrence, ticket moyen' },
  { id: 110, label: 'Google Ads', re: /google ads|adwords|\bsea\b|إعلانات جوجل|اعلانات جوجل/i, lead: 3, why: 'Gestion mensuelle + budget média : intention d’achat forte' },
  { id: 111, label: 'Meta Ads', re: /(facebook|meta|instagram) ?(ads|pub|publicit)|اعلانات فيسبوك|إعلانات فيسبوك/i, lead: 3, why: 'Gestion mensuelle, forte demande e-commerce et services' },
  { id: 102, label: 'Publicité digitale', re: /publicit|\bpub\b|advertising|إشهار|اشهار/i, lead: 2, why: 'Requêtes mêlant pub offline et digitale' },
  { id: 104, label: 'Réseaux sociaux & contenu', re: /réseaux sociaux|reseaux sociaux|social media|التواصل الاجتماعي/i, lead: 2, why: 'Récurrent mais ticket souvent modeste, concurrence freelance' },
  { id: 119, label: 'Community management', re: /community manag/i, lead: 1, why: 'Beaucoup de requêtes emploi / formation / freelance' },
  { id: 105, label: 'Création de site web', re: /site (web|internet)|website|web design|agence web|webdesign|موقع/i, lead: 2, why: 'Projet ponctuel, porte d’entrée vers SEO / Ads' },
  { id: 115, label: 'E-commerce', re: /e-?commerce|boutique en ligne|online store|متجر/i, lead: 3, why: 'Projet + récurrent (Ads, CRO), valeur élevée' },
  { id: 112, label: 'Shopify', re: /shopify|شوبيفاي/i, lead: 2, why: 'Projet technique ciblé' },
  { id: 113, label: 'Branding / logo', re: /branding|identité visuelle|charte graphique|هوية بصرية/i, lead: 1, why: 'Ponctuel ; « logo » très orienté particuliers / gratuit' },
  { id: 114, label: 'Agence de communication', re: /communication|تواصل/i, lead: 2, why: 'Requêtes génériques à forte intention « agence »' },
  { id: 106, label: 'Vidéo & UGC', re: /vid[ée]o|audiovisuel|ugc|فيديو/i, lead: 2, why: 'Production ponctuelle ou récurrente' },
  { id: 101, label: 'Stratégie / marketing digital', re: /marketing (digital|numérique)|digital marketing|webmarketing|التسويق الرقمي|تسويق رقمي/i, lead: 3, why: 'Requêtes « agence marketing » : porte d’entrée 360°' },
  { id: 117, label: 'TikTok Ads', re: /tiktok|تيك توك/i, lead: 2, why: 'Demande en hausse, peu d’offres locales structurées' },
  { id: 118, label: 'LinkedIn Ads', re: /linkedin|لينكد/i, lead: 3, why: 'B2B, ticket élevé, décideurs' },
  { id: 120, label: 'Influence', re: /influen|مؤثر/i, lead: 2, why: 'Campagnes ponctuelles, budgets variables' },
  { id: 121, label: 'Génération de leads B2B', re: /lead|prospect|\bb2b\b|btob/i, lead: 3, why: 'Lié directement au chiffre d’affaires du client' },
  { id: 122, label: 'Automatisation marketing', re: /automati|أتمتة|اتمتة|e-?mailing|newsletter/i, lead: 2, why: 'Projet + maintenance, souvent vendu avec CRM' },
  { id: 123, label: 'Growth marketing', re: /growth|تسويق النمو/i, lead: 3, why: 'Startups, e-commerce, SaaS/B2B : budget et récurrence' },
  { id: 108, label: 'Solutions IA', re: /intelligence artificielle|chatbot|agent ia|ai agent|ذكاء اصطناعي/i, lead: 2, why: 'Projets sur mesure, demande encore exploratoire' },
  { id: 107, label: 'Data & tracking', re: /analytics|tracking|ga4|tag manager|data/i, lead: 2, why: 'Souvent vendu en complément' },
]
const CITIES: { key: string; id: number | null; re: RegExp; weight: 1 | 2 | 3; why: string }[] = [
  { key: 'casablanca', id: 37, re: /casablanca|casa\b|الدار البيضاء/i, weight: 3, why: 'Capitale économique, siège de Hooked, densité d’entreprises la plus forte' },
  { key: 'rabat', id: 38, re: /rabat|الرباط/i, weight: 3, why: 'Capitale administrative, institutions, services et B2B' },
  { key: 'tanger', id: 40, re: /tanger|tangier|طنجة/i, weight: 2, why: 'Pôle industriel et logistique (port, zones franches), B2B export' },
  { key: 'marrakech', id: 39, re: /marrakech|marrakesh|مراكش/i, weight: 2, why: 'Tourisme, hôtellerie, immobilier, événementiel' },
  { key: 'agadir', id: 41, re: /agadir|أكادير|اكادير/i, weight: 2, why: 'Tourisme, agro-industrie, pêche' },
  { key: 'fes', id: null, re: /\bf[eè]s\b|\bfez\b|فاس/i, weight: 2, why: 'Grande ville sans page dédiée (artisanat, éducation, santé)' },
  { key: 'dakhla', id: 42, re: /dakhla|الداخلة/i, weight: 1, why: 'Marché plus restreint (tourisme, pêche), demande faible' },
]
const SECTORS: { key: string; id: number; re: RegExp; value: 1 | 2 | 3; why: string }[] = [
  { key: 'immobilier', id: 52, re: /immobili|real estate|promoteur|عقار/i, value: 3, why: 'Panier très élevé, besoin continu de leads qualifiés' },
  { key: 'sante', id: 51, re: /santé|medical|médical|\bdent|clinic|clinique|doctor|médecin|beauté|esthétique|صحة|طبيب/i, value: 3, why: 'Cliniques, dentaires, esthétique : forte valeur par patient (règles de publicité santé à respecter)' },
  { key: 'b2b', id: 54, re: /industri|saas|b2b|avocat|lawyer|cabinet|fiduciaire/i, value: 3, why: 'Contrats élevés, cycles longs, LinkedIn / SEO / leads' },
  { key: 'tourisme', id: 49, re: /touris|hôtel|hotel|riad|travel|voyage|hospitality|سياح|فندق/i, value: 2, why: 'Réservations directes vs OTA, saisonnalité, international (EN)' },
  { key: 'automobile', id: 50, re: /auto(mobile|motive)|voiture|concession|car dealer|سيارات/i, value: 3, why: 'Panier élevé, leads essais / devis' },
  { key: 'retail', id: 53, re: /retail|e-?commerce|magasin|mode|fashion|boutique/i, value: 2, why: 'Volume, ROAS, marges parfois faibles' },
  { key: 'education', id: 56, re: /école|ecole|school|formation|education|université|تعليم/i, value: 2, why: 'Inscriptions saisonnières, panier moyen à élevé (privé)' },
  { key: 'restauration', id: 55, re: /restaurant|food|café|traiteur|مطعم/i, value: 1, why: 'Petits budgets, forte sensibilité au prix' },
]
const COMMERCIAL = /agence|agency|société|company|consultant|prix|tarif|cost|coût|devis|best|meilleur|services?|وكالة|شركة|سعر/i
const JOB = /formation|diplome|diplôme|salaire|emploi|stage|offre d'emploi|openclassroom|udemy|cours|job|salary|course|sans experience|gratuit|free/i

const median = (a: number[]) => {
  if (a.length < 3) return null // moins de 3 enchères : non significatif
  const s = [...a].sort((x, y) => x - y)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

const db = new pg.Client({ connectionString: process.env.DATABASE_URL })
await db.connect()
const kws = (
  await db.query<K>(`select keyword, language, volume_range, intent, cpc::float as cpc from keywords
    where source='keyword-planner' and data_status='range' and volume_range is not null and relevance in ('target','secondary')`)
).rows
const prompts = (
  await db.query<{ city_id: number | null; service_id: number | null; sector_id: number | null; intent_type: string | null }>(
    `select city_id, service_id, sector_id, intent_type from ai_prompts where active is not false`,
  )
).rows
const pages = (
  await db.query<{ service: number; city: number; slug: string; status: string }>(
    `select ls.service_id as service, ls.city_id as city, l.slug, ls._status as status
     from local_services ls join local_services_locales l on l._parent_id=ls.id and l._locale='fr'`,
  )
).rows
const drafts = (
  await db.query<{ service: number; city: number; slug: string }>(
    `select distinct on (v.parent_id) v.version_service_id as service, v.version_city_id as city, l.version_slug as slug
     from _local_services_v v join _local_services_v_locales l on l._parent_id=v.id and l._locale='fr' where v.latest order by v.parent_id`,
  )
).rows
const svcStatus = new Map(
  (await db.query<{ id: number; status: string }>(`select id, _status as status from services`)).rows.map((r) => [r.id, r.status]),
)
await db.end()

type Cell = { kws: K[]; top: number; mid: number; commercial: number; job: number; cpcs: number[]; langs: Set<string> }
const cell = (): Cell => ({ kws: [], top: 0, mid: 0, commercial: 0, job: 0, cpcs: [], langs: new Set() })
const add = (c: Cell, k: K) => {
  c.kws.push(k)
  const r = RANK[k.volume_range] ?? 0
  if (r >= 2) c.top++
  else if (r === 1) c.mid++
  if (JOB.test(k.keyword)) c.job++
  else if (COMMERCIAL.test(k.keyword)) c.commercial++
  if (k.cpc && k.cpc > 0 && k.cpc < 500) c.cpcs.push(k.cpc) // > 500 MAD : valeurs aberrantes écartées
  c.langs.add(k.language)
}
const svcCell = new Map<number, Cell>()
const city = new Map<string, Cell>()
const sector = new Map<string, Cell>()
for (const k of kws) {
  const svcs = SERVICES.filter((s) => s.re.test(k.keyword))
  for (const s of svcs) {
    if (!svcCell.has(s.id)) svcCell.set(s.id, cell())
    add(svcCell.get(s.id)!, k)
    for (const c of CITIES.filter((c) => c.re.test(k.keyword))) {
      const key = `${s.id}|${c.key}`
      if (!city.has(key)) city.set(key, cell())
      add(city.get(key)!, k)
    }
    for (const x of SECTORS.filter((x) => x.re.test(k.keyword))) {
      const key = `${s.id}|${x.key}`
      if (!sector.has(key)) sector.set(key, cell())
      add(sector.get(key)!, k)
    }
  }
}

/** Barème (0–15) explicite : demande 0–3, intention 0–2, valeur CPC 0–2, leads 1–3, ville/secteur 1–3, GEO 0–2. */
const demandPts = (c?: Cell) => (!c ? 0 : c.top >= 2 ? 3 : c.top >= 1 ? 2 : c.mid >= 3 ? 1 : 0)
const intentPts = (c?: Cell) => {
  if (!c || !c.kws.length) return 0
  const share = c.commercial / c.kws.length
  return share >= 0.6 ? 2 : share >= 0.3 ? 1 : 0
}
const svcCpc = new Map([...svcCell].map(([id, c]) => [id, median(c.cpcs)]))
const allCpc = median([...svcCell.values()].flatMap((c) => c.cpcs)) ?? 0
const cpcPts = (v: number | null) => (v == null ? 0 : v >= allCpc * 1.5 ? 2 : v >= allCpc * 0.75 ? 1 : 0)
const geoPts = (n: number, best: number) => (best >= 2 ? 2 : n >= 1 ? 1 : 0)

const tier = (score: number, c: Cell | undefined, page: string | null) => {
  if (page?.startsWith('publiée')) return 'Page existante : enrichir et suivre'
  if (page?.startsWith('brouillon')) return 'Brouillon existant : valider après relecture locale'
  const demand = !!c && (c.top >= 1 || c.mid >= 3)
  if (score >= 11 && demand) return 'A — page dédiée si contenu local réel disponible'
  if (score >= 9) return 'B — section + FAQ GEO dans la page ville ou service'
  if (score >= 7) return 'C — FAQ / réponse GEO uniquement'
  return 'D — ne rien créer'
}

const cityRows = SERVICES.flatMap((s) =>
  CITIES.map((ct) => {
    const c = city.get(`${s.id}|${ct.key}`)
    const p = prompts.filter((x) => x.service_id === s.id && ct.id && x.city_id === ct.id)
    const best = p.filter((x) => ['best', 'top', 'recommended'].includes(x.intent_type ?? '')).length
    const pub = pages.find((x) => x.service === s.id && x.city === ct.id)
    const dr = drafts.find((x) => x.service === s.id && x.city === ct.id)
    const cityPage = s.id === 101 && ct.id ? `publiée (page ville) /fr/agence-marketing-${ct.key}` : null
    const page = pub ? `${pub.status === 'published' ? 'publiée' : 'brouillon'} /fr/${pub.slug}` : dr ? `brouillon /fr/${dr.slug}` : cityPage
    const localCpc = median(c?.cpcs ?? [])
    const cpc = localCpc ?? svcCpc.get(s.id) ?? null
    const parts = { demande: demandPts(c), intention: intentPts(c), cpc: cpcPts(cpc), leads: s.lead, poidsVille: ct.weight, geo: geoPts(p.length, best) }
    const score = Object.values(parts).reduce((a, b) => a + b, 0)
    return {
      service: s.label, serviceId: s.id, serviceStatus: svcStatus.get(s.id), ville: ct.key,
      kw: c?.kws.length ?? 0, kw100: c?.top ?? 0, kw10: c?.mid ?? 0, commerciaux: c?.commercial ?? 0, emploiFormation: c?.job ?? 0,
      cpcMedianMAD: cpc != null ? Math.round(cpc * 100) / 100 : null, cpcSource: localCpc != null ? 'local' : cpc != null ? 'service (national)' : '—',
      promptsGeo: p.length, promptsMeilleure: best, ...parts, score, page: page ?? '—', recommandation: tier(score, c, page),
      exemples: (c?.kws ?? []).sort((a, b) => (RANK[b.volume_range] ?? 0) - (RANK[a.volume_range] ?? 0)).slice(0, 3).map((k) => `${k.keyword} (${k.volume_range})`).join(' · '),
    }
  }),
)
const sectorRows = SERVICES.flatMap((s) =>
  SECTORS.map((x) => {
    const c = sector.get(`${s.id}|${x.key}`)
    const p = prompts.filter((y) => y.service_id === s.id && y.sector_id === x.id)
    const pAny = prompts.filter((y) => y.sector_id === x.id).length
    const cpc = median(c?.cpcs ?? []) ?? svcCpc.get(s.id) ?? null
    const parts = { demande: demandPts(c), intention: intentPts(c), cpc: cpcPts(cpc), leads: s.lead, valeurSecteur: x.value, geo: geoPts(p.length, p.length) }
    const score = Object.values(parts).reduce((a, b) => a + b, 0)
    const action =
      score >= 11 && c && (c.top >= 1 || c.mid >= 2) ? 'A — section sectorielle sur la page service + guide + page secteur prioritaire'
        : score >= 9 ? 'B — cas d’usage dans la page secteur + FAQ GEO'
          : score >= 7 ? 'C — mention dans la page secteur'
            : 'D — ne rien créer'
    return {
      service: s.label, serviceId: s.id, secteur: x.key, kw: c?.kws.length ?? 0, kw100: c?.top ?? 0, kw10: c?.mid ?? 0,
      commerciaux: c?.commercial ?? 0, langues: [...(c?.langs ?? [])].join('/'), cpcMedianMAD: cpc != null ? Math.round(cpc * 100) / 100 : null,
      promptsGeoSecteur: pAny, ...parts, score, recommandation: action,
      exemples: (c?.kws ?? []).slice(0, 3).map((k) => k.keyword).join(' · '),
    }
  }),
)
const svcRows = SERVICES.map((s) => {
  const c = svcCell.get(s.id)
  return {
    service: s.label, serviceId: s.id, statut: svcStatus.get(s.id), kw: c?.kws.length ?? 0, kw100: c?.top ?? 0, kw10: c?.mid ?? 0,
    commerciaux: c?.commercial ?? 0, emploiFormation: c?.job ?? 0, cpcMedianMAD: svcCpc.get(s.id) ?? null, cpcN: c?.cpcs.length ?? 0, kwFr: c?.kws.filter((k) => k.language === 'fr').length ?? 0, kwEn: c?.kws.filter((k) => k.language === 'en').length ?? 0, kwAr: c?.kws.filter((k) => k.language === 'ar').length ?? 0,
    potentielLeads: s.lead, justification: s.why,
    promptsGeo: prompts.filter((p) => p.service_id === s.id).length,
  }
})

fs.writeFileSync('reports/commercial-value.json', JSON.stringify({ generatedAt: new Date().toISOString(), allCpcMedian: allCpc, cities: CITIES.map(({ re, ...c }) => c), sectors: SECTORS.map(({ re, ...x }) => x), svcRows, cityRows, sectorRows }, null, 1))
console.log(`✔ ${kws.length} mots-clés · ${cityRows.length} cellules service×ville · ${sectorRows.length} service×secteur · CPC médian ${allCpc} MAD`)
