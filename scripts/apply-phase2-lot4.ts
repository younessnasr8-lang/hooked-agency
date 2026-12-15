/**
 * Phase 2, lot 4 : création et publication progressive des 39 services approuvés (architecture 77,
 * scripts/content-services-77/architecture.ts). Publie chaque service dont le fichier svc-<clé>.ts existe et passe le
 * contrôle qualité ; les autres attendent les lots suivants. Idempotent (recherche par slug FR), ajout seulement :
 * aucun service, aucune page, aucune relation existante n'est supprimé.
 *
 * Étapes : services (FR/EN/AR, catégorie, menu, relations, secteurs, liens des sous-services) ; méga-menu approuvé
 * (Publicité digitale hors menu) ; repositionnement de pages existantes (106) ; cartes de sous-services des pages
 * existantes reliées aux nouvelles pages ; liens retour (services complémentaires) ; registre des mots-clés ;
 * prompts GEO.
 *   npx tsx scripts/apply-phase2-lot4.ts            → contrôle (aucune écriture)
 *   npx tsx scripts/apply-phase2-lot4.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-phase2-lot4.ts --apply → écrit en production
 */
import 'dotenv/config'
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { checkService } from './content-services-v2/check'
import type { Loc, ServiceV2 } from './content-services-v2/types'
import { EXISTING_OFF_MENU, NEW_SERVICES } from './content-services-77/architecture'
import { INTEL77 } from './content-services-77/intel'
import { REPOSITION } from './content-services-77/reposition'
import { generateGeoPrompts } from '../src/lib/geo/prompts'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const DIR = join(dirname(fileURLToPath(import.meta.url)), 'content-services-77')
const LOCS: Loc[] = ['fr', 'en', 'ar']

/** Cartes de sous-services de pages existantes (id → titre FR exact de la carte → clé du nouveau service). */
const SUBLINKS: Record<number, Record<string, string>> = {
  101: { 'Audit marketing digital': 'audit-marketing-digital' },
  102: { 'Display et YouTube': 'agence-youtube-ads', Retargeting: 'remarketing-retargeting' },
  103: { 'Audit SEO': 'audit-seo', 'SEO technique': 'seo-technique', 'SEO e-commerce': 'seo-e-commerce', 'SEO international': 'referencement-international', Netlinking: 'netlinking-backlinks' },
  104: { 'Création de contenus': 'creation-de-contenu' },
  105: { 'Site vitrine': 'creation-site-vitrine', 'Site e-commerce': 'creation-site-e-commerce', WordPress: 'agence-wordpress', 'Refonte de site': 'refonte-site-web', 'Landing pages': 'creation-landing-page', 'UX/UI design': 'ux-ui-design', Maintenance: 'maintenance-site-web' },
  107: { 'Tracking côté serveur': 'tracking-server-side', 'Tableaux de bord': 'business-intelligence' },
  110: { 'YouTube Ads': 'agence-youtube-ads', Remarketing: 'remarketing-retargeting' },
  113: { 'Création de logo': 'creation-logo', 'Charte graphique': 'creation-charte-graphique' },
  118: { 'Lead Gen et landing pages': 'creation-landing-page' },
  119: { 'Veille et e-réputation': 'social-listening-veille-digitale' },
  123: { 'Data et tableau de bord': 'business-intelligence' },
  125: { 'Automatisation des processus avec n8n et Make': 'automatisation-n8n', 'Intégrations API sur mesure': 'integration-api' },
  126: { 'Veille de réputation': 'social-listening-veille-digitale' },
  129: { 'Landing pages et formulaires': 'creation-landing-page' },
  134: { 'Design UX/UI mobile': 'ux-ui-design' },
  135: { 'Intégrations API': 'integration-api' },
  136: { 'Automatisations commerciales de base': 'automatisation-commerciale' },
  137: { 'Optimisation des landing pages': 'creation-landing-page' },
  138: { 'Film institutionnel': 'film-institutionnel', 'Vidéo corporate': 'production-video', 'Spot publicitaire': 'spot-publicitaire', 'Photographie professionnelle': 'photographie-professionnelle', 'Motion design': 'motion-design' },
}
/** Liens retour : la page existante affiche le nouveau service parmi ses services complémentaires. */
const BACKLINKS: Record<number, string[]> = {
  101: ['agence-digitale', 'audit-marketing-digital', 'transformation-digitale'],
  116: ['agence-digitale'],
  114: ['agence-digitale'],
  110: ['agence-youtube-ads', 'remarketing-retargeting'],
  102: ['agence-youtube-ads', 'remarketing-retargeting'],
  105: ['agence-web', 'creation-site-e-commerce', 'creation-site-vitrine', 'creation-landing-page'],
  115: ['creation-site-e-commerce', 'seo-e-commerce'],
  112: ['creation-site-e-commerce'],
  138: ['production-video', 'motion-design', 'photographie-professionnelle', 'film-institutionnel', 'spot-publicitaire'],
  106: ['production-video', 'creation-de-contenu'],
  113: ['creation-logo', 'creation-charte-graphique', 'design-graphique'],
  127: ['sms-marketing'],
  132: ['sms-marketing'],
  136: ['sms-marketing', 'automatisation-commerciale', 'integration-api'],
  122: ['automatisation-commerciale', 'automatisation-n8n', 'sms-marketing'],
  103: ['audit-seo', 'seo-technique', 'netlinking-backlinks'],
  107: ['tracking-server-side', 'business-intelligence'],
  108: ['conseil-intelligence-artificielle', 'automatisation-ia', 'ai-community-manager'],
  104: ['creation-de-contenu', 'redaction-web-copywriting', 'social-listening-veille-digitale'],
}

const svcData = (d: ServiceV2['fr']) => ({
  title: d.title,
  slug: d.slug,
  h1: d.h1,
  cardDescription: d.cardDescription,
  intro: d.intro,
  directAnswer: d.directAnswer,
  problems: d.problems,
  subServices: d.subServices.map((x) => ({ available: true, title: x.title, text: x.text, keyword: x.keyword, intent: x.intent })),
  deliverables: d.deliverables.map((item) => ({ item, available: true })),
  methodology: d.methodology,
  faqs: d.faqs,
  seo: { title: d.seo.title, description: d.seo.description, primaryKeyword: d.seo.primaryKeyword, secondaryKeywords: d.seo.secondaryKeywords },
})
const relId = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | undefined))
const clean = (doc: Record<string, unknown>) =>
  JSON.parse(JSON.stringify(doc), (k, v) =>
    // documents liés peuplés → identifiant (jamais la racine, qui est elle-même un document)
    k !== '' && v && typeof v === 'object' && !Array.isArray(v) && 'id' in v && ('createdAt' in v || 'filename' in v || 'slug' in v || 'email' in v) ? v.id : v)
// empreinte du contenu publié d'une langue : une page à jour n'est pas réécrite (idempotence)
const fingerprint = (d: Record<string, any>) =>
  JSON.stringify([
    d.title, d.slug, d.h1, d.cardDescription, d.intro, d.directAnswer, d.seo?.title, d.seo?.description, d.seo?.primaryKeyword,
    (d.problems ?? []).map((x: any) => [x.title, x.text]),
    (d.subServices ?? []).map((x: any) => [x.title, x.text, x.keyword, relId(x.page) ?? null]),
    (d.deliverables ?? []).map((x: any) => x.item),
    (d.methodology ?? []).map((x: any) => [x.title, x.text]),
    (d.faqs ?? []).map((x: any) => [x.question, x.answer]),
    (d.relatedServices ?? []).map(relId), (d.sectors ?? []).map(relId), relId(d.serviceCategory),
    d.showInMenu, d.searchLabel, d.searchLabelPlural, d.classifierTerms, d.review, d._status,
  ])

// 1. définitions et contrôle qualité
const defs: ServiceV2[] = []
for (const f of readdirSync(DIR).filter((x) => /^svc-.*\.ts$/.test(x)).sort()) {
  const mod = await import(pathToFileURL(join(DIR, f)).href)
  for (const v of Object.values(mod)) if (v && typeof v === 'object' && 'key' in (v as object)) defs.push(v as ServiceV2)
}
const arch = new Map(NEW_SERVICES.map((s) => [s.key, s]))
const seen = new Map<string, string>()
const issues = defs.flatMap((s) => checkService(s, seen))
for (const s of defs) {
  const a = arch.get(s.key)
  if (!a) issues.push(`${s.key} : absent de l'architecture approuvée`)
  else {
    if (a.category !== s.category) issues.push(`${s.key} : catégorie ${s.category} ≠ ${a.category} (architecture)`)
    if (a.slugs.en !== s.en.slug || a.slugs.ar !== s.ar.slug) issues.push(`${s.key} : slugs EN/AR différents de l'architecture`)
  }
  if (!INTEL77[s.key]) issues.push(`${s.key} : intelligence (intel.ts) manquante`)
}
// un mot-clé de la base ne peut cibler qu'un service (sinon il change de page à chaque passage)
const kwOwner = new Map<string, string>()
for (const s of defs)
  for (const k of s.keywordsFromBase) {
    const prev = kwOwner.get(k)
    if (prev && prev !== s.key) issues.push(`mot-clé « ${k} » rattaché à ${prev} et à ${s.key}`)
    kwOwner.set(k, s.key)
  }
if (issues.length) {
  console.error('✘ contrôle qualité :\n  - ' + issues.join('\n  - '))
  process.exit(1)
}
console.log(`✔ contrôle qualité : ${defs.length} / ${NEW_SERVICES.length} services prêts × 3 langues`)

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
let writes = 0

// slugs déjà utilisés par une autre page (toutes collections publiques, toutes langues)
const own = new Set<number>()
const byKey = new Map<string, number>()
for (const s of defs) {
  const f = await payload.find({ collection: 'services', where: { slug: { equals: s.fr.slug } }, locale: 'fr', draft: true, limit: 1, ...o })
  if (f.docs[0]) { byKey.set(s.key, f.docs[0].id as number); own.add(f.docs[0].id as number) }
}
for (const s of defs)
  for (const loc of LOCS)
    for (const collection of ['services', 'cities', 'sectors', 'local-services', 'pages', 'posts'] as const) {
      const f = await payload.find({ collection, where: { slug: { equals: s[loc].slug } }, locale: loc, draft: true, limit: 5, ...o })
      const other = f.docs.filter((d) => !(collection === 'services' && own.has(d.id as number)))
      if (other.length) { console.error(`✘ slug ${loc} « ${s[loc].slug} » (${s.key}) déjà utilisé par ${collection}/${other[0].id}`); process.exit(1) }
    }

const cats = await payload.find({ collection: 'service-categories', limit: 50, ...o })
const catId = new Map(cats.docs.map((c) => [(c as { key?: string }).key, c.id as number]))
const sectorIds = new Set((await payload.find({ collection: 'sectors', limit: 200, ...o, where: { _status: { equals: 'published' } } })).docs.map((s) => s.id as number))
const existingBySlug = new Map<string, number>()
for (const d of (await payload.find({ collection: 'services', limit: 500, locale: 'fr', ...o, pagination: false })).docs as { id: number; slug?: string }[]) if (d.slug) existingBySlug.set(d.slug, d.id)

// 2. création des documents manquants (brouillon), pour connaître tous les identifiants avant les relations
for (const s of defs) {
  if (byKey.has(s.key)) continue
  console.log(`${APPLY ? '+' : '[contrôle] +'} création services ${s.key}`)
  writes++
  if (!APPLY) continue
  const a = arch.get(s.key)!
  const doc = await payload.create({ collection: 'services', locale: 'fr', draft: true, ...o, data: { ...svcData(s.fr), serviceCategory: catId.get(a.category), icon: s.icon, order: s.order, showInMenu: a.menu, review: 'to-review', _status: 'draft' } as never })
  byKey.set(s.key, doc.id as number)
}
const resolve = (x: string | number) => (typeof x === 'number' ? x : (byKey.get(x) ?? existingBySlug.get(x)))
const published = async (id: number) => ((await payload.findByID({ collection: 'services', id, ...o }).catch(() => null)) as { _status?: string } | null)?._status === 'published'

// 3. contenu FR/EN/AR, relations, sous-services, publication
for (const s of defs) {
  const id = byKey.get(s.key)
  const a = arch.get(s.key)!
  if (!id) continue
  const related = [...new Set(s.related.map(resolve).filter((x): x is number => typeof x === 'number' && x !== id))]
  const sectors = s.sectors.filter((x) => sectorIds.has(x))
  const i = INTEL77[s.key]
  let changed = false
  for (const loc of LOCS) {
    const sub = svcData(s[loc]).subServices.map((x, n) => {
      const p = s.subServicePages?.[n]
      const target = p === undefined ? undefined : resolve(p)
      return target ? { ...x, page: target } : x
    })
    const data = {
      ...svcData(s[loc]), subServices: sub, relatedServices: related, sectors, serviceCategory: catId.get(a.category), icon: s.icon, order: s.order,
      showInMenu: a.menu, searchLabel: i[loc][0], searchLabelPlural: i[loc][1], classifierTerms: i.terms.join('\n'), review: 'approved',
      sections: { problems: true, deliverables: true, methodology: true, cities: true, related: true, faq: true, form: true }, _status: 'published',
    }
    const cur = (await payload.findByID({ collection: 'services', id, locale: loc, ...o, fallbackLocale: false as never }).catch(() => null)) as Record<string, any> | null
    if (cur && fingerprint(cur) === fingerprint(data)) continue
    changed = true
    if (APPLY) await payload.update({ collection: 'services', id, locale: loc, ...o, draft: false, data: data as never })
  }
  if (!changed) continue
  writes++
  console.log(`${APPLY ? '✔' : '[contrôle]'} ${s.key} → /fr/${s.fr.slug} · /en/${s.en.slug} · /ar/${s.ar.slug} (${a.menu ? 'menu' : 'hors menu'}, ${related.length} complémentaires, ${sectors.length} secteurs)`)
}

// mise à jour d'un service existant publié, langue par langue, à partir de sa version publiée
async function patchExisting(id: number, edit: (doc: Record<string, any>, loc: Loc) => Record<string, unknown> | null, label: string) {
  let changed = false
  for (const loc of LOCS) {
    const cur = (await payload.findByID({ collection: 'services', id, locale: loc, ...o, fallbackLocale: false as never })) as Record<string, any>
    if (!cur?.slug || cur._status !== 'published') continue
    const patch = edit(cur, loc)
    if (!patch) continue
    changed = true
    const { id: _i, createdAt: _c, updatedAt: _u, _status: _s, ...rest } = clean(patch)
    if (APPLY) await payload.update({ collection: 'services', id, locale: loc, ...o, draft: false, data: { ...rest, _status: 'published' } as never })
  }
  if (changed) { writes++; console.log(`${APPLY ? '✔' : '[contrôle]'} services/${id} : ${label}`) }
}

// 4. méga-menu approuvé : services existants hors menu (pages publiées et indexables)
for (const slug of EXISTING_OFF_MENU) {
  const id = existingBySlug.get(slug)
  if (!id) continue
  const d = (await payload.findByID({ collection: 'services', id, ...o })) as { showInMenu?: boolean }
  if (d.showInMenu === false) continue
  writes++
  console.log(`${APPLY ? '✔' : '[contrôle]'} ${slug} : retiré du méga-menu (reste publié et indexable)`)
  if (APPLY) await payload.update({ collection: 'services', id, ...o, draft: false, data: { showInMenu: false, _status: 'published' } as never })
}

// 5. repositionnements (seulement quand le service qui reprend la requête est publié)
for (const [idStr, r] of Object.entries(REPOSITION)) {
  const id = Number(idStr)
  const targets = Object.values(r.subServiceLinks).map((k) => byKey.get(k))
  if (!targets[0] || !(await published(targets[0]))) { console.log(`= services/${id} : repositionnement en attente (page de reprise non publiée)`); continue }
  const ready = new Map<number, number>()
  for (const [n, k] of Object.entries(r.subServiceLinks)) { const t = byKey.get(k); if (t && (await published(t))) ready.set(Number(n), t) }
  await patchExisting(id, (cur, loc) => {
    const f = r.fields[loc]
    const subServices = (cur.subServices ?? []).map((x: any, n: number) => (ready.has(n) ? { ...x, page: ready.get(n) } : x))
    const same = cur.title === f.title && cur.seo?.primaryKeyword === f.seo.primaryKeyword && subServices.every((x: any, n: number) => relId(x.page) === relId(cur.subServices[n].page))
    if (same) return null
    return { ...cur, ...f, seo: { ...cur.seo, ...f.seo }, subServices }
  }, `repositionné (${r.reason})`)
}

// 6. cartes de sous-services des pages existantes → nouvelles pages publiées (index pris dans la version FR)
for (const [idStr, map] of Object.entries(SUBLINKS)) {
  const id = Number(idStr)
  const fr = (await payload.findByID({ collection: 'services', id, locale: 'fr', ...o }).catch(() => null)) as Record<string, any> | null
  if (!fr) continue
  const set = new Map<number, number>()
  for (const [title, key] of Object.entries(map)) {
    const n = (fr.subServices ?? []).findIndex((x: any) => x.title === title)
    const t = byKey.get(key)
    if (n >= 0 && t && (await published(t))) set.set(n, t)
  }
  if (!set.size) continue
  await patchExisting(id, (cur) => {
    const subServices = (cur.subServices ?? []).map((x: any, n: number) => (set.has(n) ? { ...x, page: set.get(n) } : x))
    return subServices.some((x: any, n: number) => relId(x.page) !== relId(cur.subServices[n].page)) ? { ...cur, subServices } : null
  }, `${set.size} carte(s) de sous-services reliée(s) aux nouvelles pages`)
}

// 7. liens retour (services complémentaires des pages existantes)
for (const [idStr, keys] of Object.entries(BACKLINKS)) {
  const id = Number(idStr)
  const add: number[] = []
  for (const k of keys) { const t = byKey.get(k); if (t && (await published(t))) add.push(t) }
  if (!add.length) continue
  const cur = (await payload.findByID({ collection: 'services', id, ...o }).catch(() => null)) as Record<string, any> | null
  if (!cur) continue
  const rel = (cur.relatedServices ?? []).map(relId)
  const next = [...new Set([...rel, ...add])]
  if (next.length === rel.length) continue
  writes++
  console.log(`${APPLY ? '✔' : '[contrôle]'} services/${id} : +${next.length - rel.length} service(s) complémentaire(s)`)
  if (APPLY) await payload.update({ collection: 'services', id, ...o, draft: false, data: { relatedServices: next, _status: 'published' } as never })
}

// 8. registre des mots-clés : rattachement à la nouvelle page, variantes à mesurer
let mapped = 0
let toMeasure = 0
for (const s of defs) {
  const id = byKey.get(s.key)
  if (!id) continue
  const kws = await payload.find({ collection: 'keywords', where: { keyword: { in: s.keywordsFromBase } }, limit: 500, ...o })
  for (const k of kws.docs as { id: number; language?: Loc; service?: unknown }[]) {
    if (relId(k.service) === id) continue
    const lang: Loc = k.language === 'en' || k.language === 'ar' ? k.language : 'fr'
    mapped++
    if (APPLY) await payload.update({ collection: 'keywords', id: k.id, ...o, data: { service: id, targetUrl: `/${lang}/${s[lang].slug}`, mapping: 'mapped', relevance: 'target', notes: `Rattaché à « ${s.fr.title} » (phase 2, lot 4, 15/12/2026)` } as never })
  }
  for (const kw of s.keywordsToMeasure) {
    const exists = await payload.find({ collection: 'keywords', where: { keyword: { equals: kw } }, limit: 1, ...o })
    if (exists.docs.length) continue
    const lang: Loc = /[؀-ۿ]/.test(kw) ? 'ar' : /\b(agency|company|companies|services?|development|morocco|photographer|production|marketing agency)\b/i.test(kw) && !/[éèàçù]|\bagence\b|\bmaroc\b/i.test(kw) ? 'en' : 'fr'
    toMeasure++
    if (APPLY) await payload.create({ collection: 'keywords', ...o, data: { keyword: kw, language: lang, country: 'MA', service: id, intent: 'commercial', relevance: 'target', source: 'manual', targetUrl: `/${lang}/${s[lang].slug}`, mapping: 'mapped', priority: '2', notes: 'À mesurer dans Google Keyword Planner (phase 2, lot 4)' } as never })
  }
}
writes += mapped + toMeasure
console.log(`${APPLY ? '✔' : '[contrôle]'} mots-clés : ${mapped} rattachés, ${toMeasure} variantes à mesurer`)

// 9. prompts GEO des nouveaux services (suggestions ; seuls « best » et « recommended » sont actifs)
const cityDocs = await payload.find({ collection: 'cities', locale: 'all', limit: 200, ...o, pagination: false })
const cityNames: Record<string, Partial<Record<Loc, string>>> = {}
for (const c of cityDocs.docs as unknown as { slug: Record<Loc, string>; name: Record<Loc, string> }[]) if (c.slug?.fr) cityNames[c.slug.fr] = c.name
const cityId = new Map(cityDocs.docs.map((c) => [(c as unknown as { slug: Record<Loc, string> }).slug?.fr, c.id as number]))
const geoServices = Object.fromEntries(defs.map((s) => [s.key, { fr: INTEL77[s.key].fr, en: INTEL77[s.key].en, ar: INTEL77[s.key].ar }]))
const prompts = generateGeoPrompts({ services: geoServices, cities: cityNames }).filter((p) => p.service && byKey.has(p.service))
const have = new Set((await payload.find({ collection: 'ai-prompts', limit: 100000, pagination: false, ...o, select: { prompt: true } as never })).docs.map((d) => String((d as { prompt?: string }).prompt).trim()))
let geo = 0
for (const p of prompts) {
  if (have.has(p.prompt)) continue
  geo++
  if (APPLY) await payload.create({ collection: 'ai-prompts', ...o, data: { prompt: p.prompt, language: p.language, intentType: p.intentType, service: byKey.get(p.service!), city: p.city ? cityId.get(p.city) : undefined, origin: 'suggested', active: p.intentType === 'best' || p.intentType === 'recommended' } as never })
}
writes += geo
console.log(`${APPLY ? '✔' : '[contrôle]'} prompts GEO : ${geo}`)

// bilan du méga-menu
if (APPLY) {
  const all = (await payload.find({ collection: 'services', limit: 500, ...o, pagination: false, where: { _status: { equals: 'published' } } })).docs as { showInMenu?: boolean }[]
  console.log(`méga-menu : ${all.filter((x) => x.showInMenu !== false).length} au menu, ${all.filter((x) => x.showInMenu === false).length} hors menu, ${all.length} services publiés`)
}
console.log(`${APPLY ? 'écritures' : 'écritures prévues'} : ${writes} · site ${site || '(inconnu)'}`)
process.exit(0)
