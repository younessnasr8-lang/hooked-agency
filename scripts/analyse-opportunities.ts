/**
 * Analyse des opportunités Service × Ville × Secteur × Langue à partir des fourchettes Google Keyword Planner
 * importées (aucun volume estimé : on compte des mots-clés par fourchette) et des catégories d'annuaires (Sortlist…).
 * Produit reports/opportunities-matrix.md et reports/opportunities-matrix.csv.
 * Règle : une combinaison n'est recommandée que si la demande existe ET qu'un contenu local réel est possible ;
 * aucune page n'est créée automatiquement.
 * Usage : npx tsx scripts/analyse-opportunities.ts
 */
import 'dotenv/config'
import fs from 'node:fs'
import pg from 'pg'
import { DIRECTORY_CATEGORIES } from '../src/lib/intelligence/directories'

type Row = { keyword: string; language: string; volume_range: string; intent: string | null }
const RANK: Record<string, number> = {
  '0 – 10': 0,
  '10 – 100': 1,
  '100 – 1 000': 2,
  '1 000 – 10 000': 3,
  '10 000 – 100 000': 4,
}

/** Termes de recherche par service (FR / EN / AR), y compris les services non encore couverts. */
const SERVICES: { key: string; slug: string | null; label: string; re: RegExp }[] = [
  {
    key: 'seo',
    slug: 'agence-seo',
    label: 'SEO / référencement',
    re: /\b(seo|référencement|referencement|search engine)\b|سيو|محركات البحث/i,
  },
  {
    key: 'google-ads',
    slug: 'agence-google-ads',
    label: 'Google Ads',
    re: /google ads|adwords|sea\b|إعلانات جوجل|اعلانات جوجل/i,
  },
  {
    key: 'meta-ads',
    slug: 'agence-meta-ads',
    label: 'Meta / Facebook Ads',
    re: /(facebook|meta|instagram) ?(ads|pub|publicit)|اعلانات فيسبوك|إعلانات فيسبوك/i,
  },
  {
    key: 'pub',
    slug: 'publicite-digitale',
    label: 'Publicité / agence de pub',
    re: /publicit|\bpub\b|advertising|إشهار|اشهار/i,
  },
  {
    key: 'social',
    slug: 'gestion-reseaux-sociaux',
    label: 'Réseaux sociaux / community management',
    re: /réseaux sociaux|reseaux sociaux|social media|community manag|التواصل الاجتماعي/i,
  },
  {
    key: 'web',
    slug: 'creation-site-web',
    label: 'Création de site web',
    re: /site (web|internet)|website|web design|agence web|webdesign|موقع/i,
  },
  {
    key: 'ecommerce',
    slug: 'agence-e-commerce',
    label: 'E-commerce',
    re: /e-?commerce|boutique en ligne|online store|متجر/i,
  },
  { key: 'shopify', slug: 'agence-shopify', label: 'Shopify', re: /shopify|شوبيفاي/i },
  {
    key: 'branding',
    slug: 'branding-identite-visuelle',
    label: 'Branding / logo',
    re: /branding|logo|identité visuelle|charte graphique|هوية|شعار/i,
  },
  {
    key: 'communication',
    slug: 'agence-de-communication',
    label: 'Communication',
    re: /communication|تواصل/i,
  },
  {
    key: 'video',
    slug: 'production-video-ugc',
    label: 'Vidéo / audiovisuel',
    re: /vid[ée]o|audiovisuel|ugc|production|فيديو/i,
  },
  {
    key: 'marketing',
    slug: 'strategie-digitale',
    label: 'Marketing digital (générique)',
    re: /marketing (digital|numérique)|digital marketing|webmarketing|التسويق الرقمي|تسويق رقمي/i,
  },
  { key: 'tiktok', slug: 'agence-tiktok-ads', label: 'TikTok Ads', re: /tiktok|تيك توك/i },
  { key: 'linkedin', slug: 'agence-linkedin-ads', label: 'LinkedIn Ads', re: /linkedin|لينكد/i },
  { key: 'influence', slug: 'marketing-influence', label: 'Influence', re: /influen|مؤثر/i },
  {
    key: 'leads',
    slug: 'generation-leads-b2b',
    label: 'Génération de leads / acquisition',
    re: /lead|prospect|acquisition client|génération de (clients|contacts)|عملاء/i,
  },
  { key: 'b2b', slug: 'generation-leads-b2b', label: 'Marketing B2B', re: /\bb2b\b|btob/i },
  {
    key: 'automation',
    slug: 'automatisation-marketing',
    label: 'Marketing automation',
    re: /automati|أتمتة|اتمتة/i,
  },
  { key: 'growth', slug: 'agence-growth-marketing', label: 'Growth marketing', re: /growth|تسويق النمو/i },
  {
    key: 'local-seo',
    slug: 'agence-seo',
    label: 'Référencement local / Google Maps',
    re: /google (maps|my business|business profile)|seo local|local seo|référencement local|خرائط/i,
  },
  {
    key: 'ai-agents',
    slug: 'agence-intelligence-artificielle',
    label: 'IA / agents IA / chatbots',
    re: /\b(ia|ai)\b|intelligence artificielle|chatbot|agent|ذكاء اصطناعي/i,
  },
  {
    key: 'content',
    slug: 'production-video-ugc',
    label: 'Création de contenu',
    re: /contenu|content|copywrit|rédaction|محتوى/i,
  },
  {
    key: 'pr',
    slug: 'agence-de-communication',
    label: 'Relations presse',
    re: /relations? presse|press relations|\bpr\b|relations publiques/i,
  },
  {
    key: 'email',
    slug: 'automatisation-marketing',
    label: 'E-mail / SMS marketing',
    re: /e-?mail(ing)?|newsletter|sms/i,
  },
]
const CITIES: { key: string; re: RegExp }[] = [
  { key: 'casablanca', re: /casablanca|casa\b|الدار البيضاء/i },
  { key: 'rabat', re: /rabat|الرباط/i },
  { key: 'marrakech', re: /marrakech|marrakesh|مراكش/i },
  { key: 'tanger', re: /tanger|tangier|طنجة/i },
  { key: 'agadir', re: /agadir|أكادير|اكادير/i },
  { key: 'fes', re: /\bf[eè]s\b|\bfez\b|فاس/i },
  { key: 'dakhla', re: /dakhla|الداخلة/i },
  { key: 'maroc', re: /maroc|morocco|المغرب/i },
]
const SECTORS: { key: string; re: RegExp }[] = [
  { key: 'immobilier', re: /immobili|real estate|عقار/i },
  { key: 'tourisme', re: /touris|hôtel|hotel|riad|travel|voyage|hospitality|سياح|فندق/i },
  { key: 'sante', re: /santé|medical|médical|\bdent|clinic|clinique|doctor|médecin|صحة|طبيب/i },
  { key: 'restauration', re: /restaurant|food|مطعم/i },
  { key: 'automobile', re: /auto(mobile|motive)|voiture|car dealer|سيارات/i },
  { key: 'education', re: /école|ecole|school|formation|education|تعليم/i },
  { key: 'retail', re: /retail|commerce|magasin|mode|fashion/i },
  { key: 'b2b-industrie', re: /industri|saas|b2b|avocat|lawyer|cabinet/i },
]
const COMMERCIAL =
  /agence|agency|société|company|consultant|freelance|prix|tarif|cost|coût|devis|best|meilleur|services?|وكالة|شركة|سعر/i

async function main() {
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
  await client.connect()
  const { rows } = await client.query<Row>(`
    select keyword, language, volume_range, intent from keywords
    where source = 'keyword-planner' and data_status = 'range' and volume_range is not null
      and relevance in ('target','secondary')`)
  const pages = await client.query<{
    slug: string
    status: string
    city: number
    service: number
  }>(`
    select l.slug, ls._status as status, ls.city_id as city, ls.service_id as service
    from local_services ls join local_services_locales l on l._parent_id = ls.id and l._locale = 'fr'`)
  const svcSlugs = await client.query<{ id: number; slug: string; status: string }>(`
    select s.id, l.slug, s._status as status from services s join services_locales l on l._parent_id = s.id and l._locale = 'fr'`)
  const cityIds = await client.query<{ id: number; slug: string }>(
    `select c.id, l.slug from cities c join cities_locales l on l._parent_id = c.id and l._locale='fr'`,
  )
  await client.end()

  const svcBySlug = new Map(svcSlugs.rows.map((s) => [s.slug, s]))
  const cityKeyOfId = new Map(
    cityIds.rows.map((c) => [c.id, CITIES.find((k) => c.slug.includes(k.key))?.key ?? c.slug]),
  )
  type Cell = { kws: Row[]; top: number; mid: number; commercial: number }
  const cell = () => ({ kws: [] as Row[], top: 0, mid: 0, commercial: 0 })
  const sxCity = new Map<string, Cell>()
  const sxSector = new Map<string, Cell>()
  const svcTotal = new Map<string, Cell>()
  const add = (m: Map<string, Cell>, k: string, r: Row) => {
    const c = m.get(k) ?? cell()
    c.kws.push(r)
    const rank = RANK[r.volume_range] ?? 0
    if (rank >= 2) c.top++
    else if (rank === 1) c.mid++
    if (COMMERCIAL.test(r.keyword)) c.commercial++
    m.set(k, c)
  }
  for (const r of rows) {
    const svcs = SERVICES.filter((s) => s.re.test(r.keyword))
    const cities = CITIES.filter((c) => c.re.test(r.keyword))
    const sectors = SECTORS.filter((s) => s.re.test(r.keyword))
    for (const s of svcs) {
      add(svcTotal, `${s.key}|${r.language}`, r)
      for (const c of cities) add(sxCity, `${s.key}|${c.key}|${r.language}`, r)
      for (const x of sectors) add(sxSector, `${s.key}|${x.key}|${r.language}`, r)
    }
  }

  const existing = (svcKey: string, cityKey: string) => {
    // « marketing digital + ville » et « communication + ville » génériques = pages villes publiées
    if (svcKey === 'marketing' && cityKey !== 'maroc')
      return `published: page ville /fr/agence-marketing-${cityKey}`
    const slug = SERVICES.find((s) => s.key === svcKey)?.slug
    const svc = slug ? svcBySlug.get(slug) : undefined
    if (!svc) return null
    const p = pages.rows.find((x) => x.service === svc.id && cityKeyOfId.get(x.city) === cityKey)
    return p ? `${p.status}: /fr/${p.slug}` : null
  }
  const action = (c: Cell, page: string | null, cityKey?: string) => {
    if (page?.startsWith('published')) return 'Enrichir / suivre'
    if (cityKey === 'maroc') return 'Couvert par la page service nationale'
    if (c.top >= 1 && c.commercial >= 2) return 'P2 — créer (contenu local réel requis)'
    if (c.mid >= 3 && c.commercial >= 2) return 'P3 — section dans la page ville ou service'
    return 'Ne pas créer (demande insuffisante)'
  }

  const csv = [
    'type;service;dimension;langue;kw_total;kw_100plus;kw_10_100;kw_commerciaux;page_existante;action;exemples',
  ]
  const md: string[] = [
    `# Matrice d’opportunités Service × Ville × Secteur × Langue — ${new Date().toISOString().slice(0, 10)}`,
    '',
    `Source : ${rows.length} mots-clés Google Keyword Planner qualifiés (fourchettes, Maroc). Aucun volume n’est estimé : les colonnes comptent des mots-clés par fourchette mensuelle. Une combinaison n’est recommandée que si la demande existe **et** qu’un contenu local réel peut être produit (règle : pas de page parce qu’une combinaison existe).`,
    '',
    '## 1. Demande par service (toutes villes)',
    '',
    '| Service | Langue | Mots-clés | ≥ 100/mois | 10–100 | Commerciaux | Page service |',
    '| --- | --- | --: | --: | --: | --: | --- |',
  ]
  for (const s of SERVICES)
    for (const l of ['fr', 'en', 'ar']) {
      const c = svcTotal.get(`${s.key}|${l}`)
      if (!c) continue
      const svc = s.slug ? svcBySlug.get(s.slug) : undefined
      const page = svc ? `${svc.status} /fr/${svc.slug}` : '**non couvert**'
      md.push(
        `| ${s.label} | ${l} | ${c.kws.length} | ${c.top} | ${c.mid} | ${c.commercial} | ${page} |`,
      )
      csv.push(
        `service;${s.key};-;${l};${c.kws.length};${c.top};${c.mid};${c.commercial};${page};-;${c.kws
          .slice(0, 3)
          .map((k) => k.keyword)
          .join(' / ')}`,
      )
    }

  md.push(
    '',
    '## 2. Service × Ville (combinaisons avec demande observée)',
    '',
    '| Service | Ville | Langue | Mots-clés | ≥ 100 | 10–100 | Commerciaux | Page existante | Action | Exemples |',
    '| --- | --- | --- | --: | --: | --: | --: | --- | --- | --- |',
  )
  const cityRows = [...sxCity].map(([k, c]) => {
    const [svc, city, lang] = k.split('|')
    return { svc, city, lang, c, page: existing(svc, city) }
  })
  cityRows.sort((a, b) => b.c.top - a.c.top || b.c.mid - a.c.mid || b.c.commercial - a.c.commercial)
  for (const r of cityRows) {
    if (r.c.kws.length < 2) continue
    const act = action(r.c, r.page, r.city)
    const label = SERVICES.find((s) => s.key === r.svc)!.label
    const ex = r.c.kws
      .sort((a, b) => (RANK[b.volume_range] ?? 0) - (RANK[a.volume_range] ?? 0))
      .slice(0, 3)
      .map((k) => `${k.keyword} (${k.volume_range})`)
      .join(' · ')
    md.push(
      `| ${label} | ${r.city} | ${r.lang} | ${r.c.kws.length} | ${r.c.top} | ${r.c.mid} | ${r.c.commercial} | ${r.page ?? '—'} | ${act} | ${ex} |`,
    )
    csv.push(
      `ville;${r.svc};${r.city};${r.lang};${r.c.kws.length};${r.c.top};${r.c.mid};${r.c.commercial};${r.page ?? ''};${act};${ex}`,
    )
  }

  md.push(
    '',
    '## 3. Service × Secteur',
    '',
    '| Service | Secteur | Langue | Mots-clés | ≥ 100 | 10–100 | Commerciaux | Action | Exemples |',
    '| --- | --- | --- | --: | --: | --: | --: | --- | --- |',
  )
  const secRows = [...sxSector]
    .map(([k, c]) => ({ k: k.split('|'), c }))
    .sort((a, b) => b.c.top - a.c.top || b.c.mid - a.c.mid || b.c.kws.length - a.c.kws.length)
  for (const { k, c } of secRows) {
    if (c.kws.length < 3) continue
    const act =
      c.commercial >= 3 && (c.top >= 1 || c.mid >= 2)
        ? 'Section sectorielle sur la page service + guide'
        : 'Mention dans la page secteur'
    const ex = c.kws
      .slice(0, 3)
      .map((x) => x.keyword)
      .join(' · ')
    md.push(
      `| ${SERVICES.find((s) => s.key === k[0])!.label} | ${k[1]} | ${k[2]} | ${c.kws.length} | ${c.top} | ${c.mid} | ${c.commercial} | ${act} | ${ex} |`,
    )
    csv.push(
      `secteur;${k[0]};${k[1]};${k[2]};${c.kws.length};${c.top};${c.mid};${c.commercial};;${act};${ex}`,
    )
  }

  md.push(
    '',
    '## 4. Catégories d’annuaires (Sortlist, Clutch, GoodFirms…)',
    '',
    '| Annuaire | Catégorie | Service Hooked | Statut |',
    '| --- | --- | --- | --- |',
  )
  for (const d of DIRECTORY_CATEGORIES) {
    const svc = d.serviceSlugFr ? svcBySlug.get(d.serviceSlugFr) : undefined
    md.push(
      `| ${d.directory} | ${d.category} | ${d.serviceSlugFr ?? '—'} | ${svc ? svc.status : 'non couvert'} |`,
    )
  }
  fs.mkdirSync('reports', { recursive: true })
  fs.writeFileSync('reports/opportunities-matrix.md', md.join('\n') + '\n')
  fs.writeFileSync('reports/opportunities-matrix.csv', csv.join('\n') + '\n')
  const p2 = cityRows.filter((r) => action(r.c, r.page, r.city).startsWith('P2'))
  console.log(
    `✔ ${rows.length} mots-clés · ${cityRows.length} combinaisons service×ville · ${p2.length} candidates P2`,
  )
  for (const r of p2.slice(0, 15))
    console.log(
      `  P2 ${r.svc} × ${r.city} (${r.lang}) : ≥100=${r.c.top} 10–100=${r.c.mid} commerciaux=${r.c.commercial} ${r.page ?? ''}`,
    )
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
