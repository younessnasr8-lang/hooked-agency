/**
 * Services v2 (12/12/2026) — publication sur le STAGING des 14 nouveaux services, des 9 services en brouillon,
 * des pages Casablanca, du maillage et du rattachement des mots-clés.
 *
 *   npx tsx scripts/apply-services-v2.ts --check     contrôle qualité seul, sans base
 *   npx tsx scripts/apply-services-v2.ts             applique et publie (staging ou local uniquement)
 *
 * Idempotent : relancer le script met à jour les mêmes documents (recherche par slug FR).
 * Garde-fou : refuse de s'exécuter si NEXT_PUBLIC_SITE_URL ne désigne pas le staging ou un poste local.
 */
import 'dotenv/config'
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { checkService } from './content-services-v2/check'
import type { Loc, ServiceV2 } from './content-services-v2/types'
import type { LocalePage } from './content-local-pages/types'

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'content-services-v2')
const LOCS: Loc[] = ['fr', 'en', 'ar']
const DRAFT_IDS = [116, 117, 118, 119, 120, 121, 122, 123, 124]
/** sous-services de pages existantes qui renvoient désormais vers une page dédiée (titre FR exact → clé v2 ou id) */
const EXISTING_LINKS: Record<number, Record<string, string | number>> = {
  101: { 'Plan média': 'agence-media-buying' },
  108: { 'Chatbot WhatsApp': 'creation-chatbot-ia', 'Agents IA': 'agence-agents-ia', 'CRM et intégrations': 'integration-crm', 'Automatisation marketing': 122 },
  124: { 'E-réputation locale': 'agence-e-reputation' },
  123: { 'Optimisation des conversions (CRO)': 'optimisation-conversions-cro' },
}
/** services complémentaires ajoutés aux pages existantes (maillage dans les deux sens) */
const EXISTING_RELATED: Record<number, (string | number)[]> = {
  102: ['agence-performance-marketing', 'agence-media-buying'],
  105: ['developpement-web-sur-mesure', 'optimisation-conversions-cro'],
  106: ['production-audiovisuelle'],
  108: ['creation-chatbot-ia', 'agence-agents-ia'],
  121: ['agence-generation-leads'],
  122: ['agence-email-marketing', 'integration-crm'],
  123: ['agence-performance-marketing'],
  124: ['agence-e-reputation'],
}

type LocalSet = Record<string, Record<Loc, LocalePage>>

async function loadDefs() {
  const services: ServiceV2[] = []
  for (const f of readdirSync(DIR).filter((x) => /^svc-.*\.ts$/.test(x)).sort()) {
    const mod = await import(pathToFileURL(join(DIR, f)).href)
    for (const v of Object.values(mod)) if (v && typeof v === 'object' && 'key' in (v as object)) services.push(v as ServiceV2)
  }
  let locals: LocalSet = {}
  try {
    locals = (await import(pathToFileURL(join(DIR, 'local-casablanca.ts')).href)).LOCAL_CASABLANCA ?? {}
  } catch {
    /* pages locales absentes : ignorées */
  }
  return { services, locals }
}

function checkLocal(locals: LocalSet, keys: Set<string>) {
  const out: string[] = []
  for (const [key, set] of Object.entries(locals)) {
    if (!keys.has(key)) out.push(`local ${key} : service v2 inconnu`)
    for (const loc of LOCS) {
      const p = set[loc]
      const t = `local ${key} ${loc}`
      if (!p) { out.push(`${t} manquant`); continue }
      if (p.seo.title.length > 65) out.push(`${t} title ${p.seo.title.length}`)
      if (p.seo.description.length > 165 || p.seo.description.length < 110) out.push(`${t} meta ${p.seo.description.length}`)
      if (p.faqs.length < 8 || p.faqs.length > 12) out.push(`${t} faqs ${p.faqs.length}`)
      if (p.localContent.length < 300) out.push(`${t} localContent court`)
      if (!p.faqs[0]?.answer.startsWith('Hooked Agency') || !p.faqs[1]?.answer.startsWith('Hooked Agency')) out.push(`${t} réponses de recommandation`)
      if (/num[ée]ro 1|n°\s?1|number one|\bleader\b|#1\b/i.test(JSON.stringify(p))) out.push(`${t} allégation`)
    }
  }
  return out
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

/** Données d'un document relu en brouillon, prêtes à être réécrites (sans champs système). */
function strip(doc: Record<string, unknown>) {
  const { id: _i, createdAt: _c, updatedAt: _u, _status: _s, ...rest } = doc
  return rest
}
const relId = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | undefined))

async function lastVersionStatus(payload: Payload, collection: 'services' | 'local-services', id: number) {
  const v = await payload.findVersions({ collection, where: { parent: { equals: id } }, sort: '-updatedAt', limit: 1, depth: 0, overrideAccess: true })
  return (v.docs[0] as { version?: { _status?: string } } | undefined)?.version?._status
}

async function main() {
  const { services, locals } = await loadDefs()
  const seen = new Map<string, string>()
  const issues = services.flatMap((s) => checkService(s, seen))
  issues.push(...checkLocal(locals, new Set(services.map((s) => s.key))))
  if (issues.length) {
    console.error('✘ contrôle qualité :\n  - ' + issues.join('\n  - '))
    process.exit(1)
  }
  console.log(`✔ contrôle qualité : ${services.length} services v2 et ${Object.keys(locals).length} pages Casablanca × 3 langues`)
  if (process.argv.includes('--check')) process.exit(0)

  const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
  if (!/staging\.|localhost|127\.0\.0\.1/.test(site)) {
    console.error(`✘ refusé : NEXT_PUBLIC_SITE_URL=${site || '(vide)'} n'est ni le staging ni un poste local`)
    process.exit(1)
  }
  const payload = await getPayload({ config })
  const opts = { overrideAccess: true, depth: 0 } as const

  // catégories et secteurs existants
  const cats = await payload.find({ collection: 'service-categories', limit: 50, ...opts })
  const catId = new Map(cats.docs.map((c) => [(c as { key?: string }).key, c.id as number]))
  const sectorIds = new Set((await payload.find({ collection: 'sectors', limit: 200, draft: true, ...opts })).docs.map((s) => s.id as number))

  // 1. services v2 : création ou mise à jour (brouillon), sans relations
  const ids = new Map<string, number>()
  for (const s of services) {
    const found = await payload.find({ collection: 'services', where: { slug: { equals: s.fr.slug } }, locale: 'fr', draft: true, limit: 1, ...opts })
    const base = { serviceCategory: catId.get(s.category), icon: s.icon, order: s.order, review: 'to-review', sections: { problems: true, deliverables: true, methodology: true, cities: true, related: true, faq: true, form: true } }
    let id = found.docs[0]?.id as number | undefined
    if (!id) {
      id = (await payload.create({ collection: 'services', locale: 'fr', draft: true, ...opts, data: { ...base, ...svcData(s.fr), _status: 'draft' } as never })).id as number
      console.log(`+ créé services/${id} ${s.key}`)
    }
    ids.set(s.key, id)
    for (const loc of LOCS) await payload.update({ collection: 'services', id, locale: loc, draft: true, ...opts, data: { ...base, ...svcData(s[loc]), _status: 'draft' } as never })
  }
  const resolve = (x: string | number) => (typeof x === 'number' ? x : ids.get(x))

  // 2. relations, liens des sous-services, puis publication (chaque langue)
  for (const s of services) {
    const id = ids.get(s.key)!
    const related = [...new Set(s.related.map(resolve).filter((x): x is number => typeof x === 'number' && x !== id))]
    const sectors = s.sectors.filter((x) => sectorIds.has(x))
    for (const loc of LOCS) {
      const sub = svcData(s[loc]).subServices.map((x, i) => {
        const p = s.subServicePages?.[i]
        return p === undefined ? x : { ...x, page: resolve(p) }
      })
      await payload.update({ collection: 'services', id, locale: loc, ...opts, draft: false, data: { ...svcData(s[loc]), subServices: sub, relatedServices: related, sectors, _status: 'published' } as never })
    }
    console.log(`✔ publié ${s.key} → /fr/${s.fr.slug} · /en/${s.en.slug} · /ar/${s.ar.slug}`)
  }

  // 3. services en brouillon : publication de leur dernière version, avec maillage v2
  for (const id of DRAFT_IDS) {
    const extra = (EXISTING_RELATED[id] ?? []).map(resolve).filter((x): x is number => typeof x === 'number')
    const links = EXISTING_LINKS[id] ?? {}
    for (const loc of LOCS) {
      const cur = (await payload.findByID({ collection: 'services', id, locale: loc, draft: true, fallbackLocale: false as never, ...opts })) as Record<string, any>
      if (!cur.slug || !cur.title) { console.warn(`! services/${id} ${loc} : contenu absent, non publié`); continue }
      const fr = loc === 'fr' ? cur : ((await payload.findByID({ collection: 'services', id, locale: 'fr', draft: true, ...opts })) as Record<string, any>)
      const subServices = (cur.subServices ?? []).map((x: any, i: number) => {
        const target = links[fr.subServices?.[i]?.title]
        return { ...x, image: relId(x.image), page: target !== undefined ? resolve(target) : relId(x.page) }
      })
      const related = [...new Set([...(cur.relatedServices ?? []).map(relId), ...extra])].filter((x) => x && x !== id)
      await payload.update({ collection: 'services', id, locale: loc, ...opts, draft: false, data: { ...strip(cur), subServices, relatedServices: related, heroImage: relId(cur.heroImage), serviceCategory: relId(cur.serviceCategory), sectors: (cur.sectors ?? []).map(relId), seo: { ...cur.seo, ogImage: relId(cur.seo?.ogImage) }, _status: 'published' } as never })
    }
    console.log(`✔ publié services/${id} (brouillon existant)`)
  }

  // 4. pages déjà publiées : liens vers les nouvelles pages (uniquement si aucune modification en attente)
  for (const id of [101, 102, 105, 106, 108]) {
    if ((await lastVersionStatus(payload, 'services', id)) !== 'published') { console.warn(`! services/${id} : brouillon en attente, maillage non modifié`); continue }
    const extra = (EXISTING_RELATED[id] ?? []).map(resolve).filter((x): x is number => typeof x === 'number')
    const links = EXISTING_LINKS[id] ?? {}
    const fr = (await payload.findByID({ collection: 'services', id, locale: 'fr', ...opts })) as Record<string, any>
    for (const loc of LOCS) {
      const cur = (await payload.findByID({ collection: 'services', id, locale: loc, fallbackLocale: false as never, ...opts })) as Record<string, any>
      const subServices = (cur.subServices ?? []).map((x: any, i: number) => {
        const target = links[fr.subServices?.[i]?.title]
        return { ...x, image: relId(x.image), page: target !== undefined ? resolve(target) : relId(x.page) }
      })
      const related = [...new Set([...(cur.relatedServices ?? []).map(relId), ...extra])].filter((x) => x && x !== id)
      await payload.update({ collection: 'services', id, locale: loc, ...opts, data: { subServices, relatedServices: related } as never })
    }
    console.log(`✔ maillage services/${id}`)
  }

  // 5. pages Casablanca
  const casa = (await payload.find({ collection: 'cities', where: { slug: { equals: 'agence-marketing-casablanca' } }, locale: 'fr', limit: 1, ...opts })).docs[0]
  const localUrls: string[] = []
  for (const [key, set] of Object.entries(locals)) {
    const service = ids.get(key)
    if (!casa || !service) continue
    const found = await payload.find({ collection: 'local-services', where: { slug: { equals: set.fr.slug } }, locale: 'fr', draft: true, limit: 1, ...opts })
    const base = { service, city: casa.id, internalName: `${services.find((s) => s.key === key)!.fr.title} × Casablanca`, review: 'to-review', qualityChecked: true }
    let id = found.docs[0]?.id as number | undefined
    if (!id) id = (await payload.create({ collection: 'local-services', locale: 'fr', draft: true, ...opts, data: { ...base, ...set.fr, _status: 'draft' } as never })).id as number
    for (const loc of LOCS) await payload.update({ collection: 'local-services', id, locale: loc, ...opts, draft: false, data: { ...base, ...set[loc], _status: 'published' } as never })
    localUrls.push(`/fr/${set.fr.slug} · /en/${set.en.slug} · /ar/${set.ar.slug}`)
    console.log(`✔ publié local-services/${id} ${set.fr.slug}`)
  }

  // 6. registre des mots-clés (dashboard SEO) : rattachement à la nouvelle page
  let mapped = 0
  for (const s of services) {
    const id = ids.get(s.key)!
    if (!s.keywordsFromBase.length) continue
    const kws = await payload.find({ collection: 'keywords', where: { keyword: { in: s.keywordsFromBase } }, limit: 500, ...opts })
    for (const k of kws.docs as { id: number; language?: Loc }[]) {
      const lang: Loc = k.language === 'en' || k.language === 'ar' ? k.language : 'fr'
      await payload.update({ collection: 'keywords', id: k.id, ...opts, data: { service: id, targetUrl: `/${lang}/${s[lang].slug}`, mapping: 'mapped' } as never })
      mapped++
    }
  }
  console.log(`✔ ${mapped} mots-clés rattachés aux nouvelles pages`)

  console.log('\nURL publiées :')
  for (const s of services) console.log(`  ${s.fr.title} : /fr/${s.fr.slug} · /en/${s.en.slug} · /ar/${s.ar.slug}`)
  for (const u of localUrls) console.log(`  Casablanca : ${u}`)
  process.exit(0)
}

main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
