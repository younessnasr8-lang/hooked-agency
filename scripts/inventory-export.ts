/**
 * Inventaire exhaustif du projet (lecture seule) : toutes les URL FR/EN/AR avec type, statut et indexation,
 * services, sous-services, matrices, contenus, outils, modules, médias. Croise avec reports/qa-seo.json.
 * N'écrit rien dans la base.
 * Usage : npx tsx scripts/inventory-export.ts  → reports/inventory/inventory.json
 */
import 'dotenv/config'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { systemPages } from '../src/i18n/config'
import { TOOLS, TOOLS_SECTION } from '../src/lib/tools/registry'
import { PRICING, PRICING_SECTION } from '../src/content/pricing'
import { TRACKS } from '../src/lib/academy'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
type Any = Record<string, any>

const payload = await getPayload({ config })
const all = async (collection: any, extra: Any = {}) =>
  (
    await payload.find({
      collection,
      locale: 'all',
      depth: 0,
      limit: 5000,
      draft: true,
      overrideAccess: true,
      pagination: false,
      ...extra,
    })
  ).docs as Any[]

const [services, cities, locals, sectors, pages, posts, categories] = await Promise.all([
  all('services'),
  all('cities'),
  all('local-services'),
  all('sectors'),
  all('pages'),
  all('posts'),
  all('post-categories'),
])
const counts: Record<string, number> = {}
for (const c of [
  'leads', 'lead-tasks', 'ad-spend', 'keywords', 'seo-opportunities', 'competitors',
  'competitor-observations', 'internal-links', 'search-performance', 'performance-audits',
  'integration-runs', 'ai-prompts', 'ai-observations', 'redirects', 'faqs', 'pricing-offers',
  'reviews', 'clients', 'case-studies', 'testimonials', 'experts', 'page-templates', 'users',
  'post-categories', 'media',
] as const)
  counts[c] = (await payload.count({ collection: c as any, overrideAccess: true })).totalDocs

// Statut réel = table principale (une version brouillon plus récente ne dépublie pas la page)
const published = new Set<string>()
for (const c of ['services', 'cities', 'local-services', 'sectors', 'pages', 'posts'] as const)
  for (const d of (await payload.find({ collection: c, where: { _status: { equals: 'published' } }, depth: 0, limit: 5000, pagination: false, overrideAccess: true })).docs)
    published.add(`${c}:${d.id}`)
for (const [c, list] of [['services', services], ['cities', cities], ['local-services', locals], ['sectors', sectors], ['pages', pages], ['posts', posts]] as const)
  for (const d of list) d._status = published.has(`${c}:${d.id}`) ? 'published' : 'draft'
const v = (x: any, l: Loc) => (x && typeof x === 'object' && !Array.isArray(x) ? x[l] : x)
const st = (d: Any) => (d._status === 'published' ? 'publiée' : 'brouillon')
const svcById = new Map(services.map((s) => [s.id, s]))
const cityById = new Map(cities.map((c) => [c.id, c]))

const qa = JSON.parse(fs.readFileSync('reports/qa-seo.json', 'utf8'))
const qaBy = new Map<string, Any>(qa.results.map((r: Any) => [r.path, r]))

type U = {
  path: string; lang: Loc; type: string; group: string; titre: string; statut: string;
  indexation: string; illustration: string; ref: string; qa?: Any
}
const urls: U[] = []
const push = (u: Omit<U, 'qa'>) => urls.push({ ...u, qa: qaBy.get(u.path) })
const img = (...ids: any[]) => (ids.some(Boolean) ? 'image CMS' : 'visuel générique de marque')

for (const l of LOCS) {
  push({ path: `/${l}`, lang: l, type: 'Accueil', group: 'Accueil', titre: 'Accueil', statut: 'publiée', indexation: 'index', illustration: 'visuel générique de marque', ref: 'home' })
  for (const [key, slugs] of Object.entries(systemPages)) {
    const hidden = key === 'observatory' ? 'staging uniquement (OBSERVATORY_PUBLIC)' : key === 'academy' ? 'noindex (< 3 guides publiés)' : 'index'
    push({ path: `/${l}/${(slugs as any)[l]}`, lang: l, type: 'Page système', group: key, titre: key, statut: key === 'observatory' ? 'staging' : 'publiée', indexation: hidden, illustration: 'visuel générique de marque', ref: `system:${key}` })
  }
  for (const p of pages) {
    const slug = v(p.slug, l)
    if (!slug) continue
    const type = p.pageType === 'comparison' ? 'Comparatif' : p.pageType === 'legal' ? 'Page légale' : 'Page institutionnelle'
    push({ path: `/${l}/${slug}`, lang: l, type, group: p.pageType, titre: v(p.title, l) ?? '', statut: st(p), indexation: p._status === 'published' && !p.seo?.noindex ? 'index' : 'noindex', illustration: img(p.seo?.ogImage), ref: `pages:${p.id}` })
  }
  for (const s of services) {
    push({ path: `/${l}/${v(s.slug, l)}`, lang: l, type: 'Service', group: s.category, titre: v(s.title, l) ?? '', statut: st(s), indexation: s._status === 'published' && !s.seo?.noindex ? 'index' : 'noindex', illustration: img(s.seo?.ogImage), ref: `services:${s.id}` })
  }
  for (const c of cities) {
    push({ path: `/${l}/${v(c.slug, l)}`, lang: l, type: 'Ville', group: 'ville', titre: v(c.name, l) ?? v(c.slug, l), statut: st(c), indexation: c._status === 'published' ? 'index' : 'noindex', illustration: img(c.heroImage, c.cardImage), ref: `cities:${c.id}` })
  }
  for (const x of locals) {
    push({ path: `/${l}/${v(x.slug, l)}`, lang: l, type: 'Page locale (service × ville)', group: `${v(svcById.get(x.service)?.slug, 'fr')} × ${v(cityById.get(x.city)?.slug, 'fr')}`, titre: v(x.h1, l) ?? '', statut: st(x) + (x.qualityChecked ? '' : ' (contrôle qualité non coché)'), indexation: x._status === 'published' ? 'index' : 'noindex', illustration: img(x.seo?.ogImage), ref: `local-services:${x.id}` })
  }
  for (const s of sectors) {
    push({ path: `/${l}/${v(s.slug, l)}`, lang: l, type: 'Secteur', group: 'secteur', titre: v(s.name, l) ?? '', statut: s.pageEnabled ? st(s) : 'désactivée (aperçu)', indexation: s.pageEnabled && s._status === 'published' ? 'index' : 'non routée', illustration: img(s.image, s.seo?.ogImage), ref: `sectors:${s.id}` })
  }
  for (const p of posts) {
    const slug = v(p.slug, l)
    if (!slug) continue
    push({ path: `/${l}/blog/${slug}`, lang: l, type: p.kind === 'guide' ? 'Guide' : 'Article commercial', group: p.kind, titre: v(p.title, l) ?? '', statut: st(p), indexation: p._status === 'published' ? 'index' : 'noindex', illustration: img(p.image, p.seo?.ogImage), ref: `posts:${p.id}` })
  }
  for (const c of categories) {
    if (!v(c.slug, l)) continue
    push({ path: `/${l}/blog/categorie/${v(c.slug, l)}`, lang: l, type: "Catégorie blog", group: "catégorie", titre: v(c.name ?? c.title, l) ?? "", statut: "publiée (vide tant qu’aucun article n’est publié)", indexation: "hors sitemap tant que vide", illustration: 'visuel générique de marque', ref: `post-categories:${c.id}` })
  }
  for (const t of TOOLS) {
    push({ path: `/${l}/${TOOLS_SECTION[l]}/${t.loc[l].slug}`, lang: l, type: 'Outil gratuit', group: t.category, titre: t.loc[l].title, statut: 'publiée', indexation: 'index', illustration: 'interface de l’outil (pas d’image)', ref: `tool:${t.key}` })
  }
  for (const p of PRICING) {
    const s = svcById.get(p.service)
    push({ path: `/${l}/${PRICING_SECTION[l]}/${v(s?.slug, l)}`, lang: l, type: 'Page tarif', group: v(s?.slug, 'fr'), titre: `Tarifs ${v(s?.title, l)}`, statut: s?._status === 'published' ? 'publiée (« Sur devis »)' : 'masquée (service en brouillon)', indexation: s?._status === 'published' ? 'index' : '404 tant que le service est en brouillon', illustration: 'visuel générique de marque', ref: `pricing:${p.service}` })
  }
}

const arr = (x: any, l: Loc = 'fr'): Any[] => (Array.isArray(x) ? x : Array.isArray(x?.[l]) ? x[l] : [])
const subServices: Any[] = []

fs.mkdirSync('reports/inventory', { recursive: true })
fs.writeFileSync(
  'reports/inventory/inventory.json',
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      counts,
      urls,
      services: services.map((s) => ({
        id: s.id, category: s.category, status: s._status,
        slug: Object.fromEntries(LOCS.map((l) => [l, v(s.slug, l)])),
        title: Object.fromEntries(LOCS.map((l) => [l, v(s.title, l)])),
        subServices: arr(s.subServices).map((x: Any) => ({ title: v(x.title, 'fr'), available: x.available !== false, page: x.page ?? null })),
        subServicesEn: arr(s.subServices, 'en').length,
        subServicesAr: arr(s.subServices, 'ar').length,
        deliverables: arr(s.deliverables).length,
        problems: arr(s.problems).length,
        methodology: arr(s.methodology).length,
        faqs: arr(s.faqs).length,
        relatedServices: s.relatedServices ?? [],
        hasPricingPage: PRICING.some((p) => p.service === v(s.slug, 'fr')),
      })),
      cities: cities.map((c) => ({ id: c.id, status: c._status, slug: v(c.slug, 'fr'), name: v(c.name, 'fr'), hq: c.isHeadquarters, priority: c.priority })),
      locals: locals.map((x) => ({ id: x.id, status: x._status, qualityChecked: x.qualityChecked, service: x.service, city: x.city, slug: v(x.slug, 'fr') })),
      sectors: sectors.map((s) => ({ id: s.id, status: s._status, pageEnabled: s.pageEnabled, slug: v(s.slug, 'fr'), name: v(s.name, 'fr'), recommendedServices: s.recommendedServices ?? [] })),
      posts: posts.map((p) => ({ id: p.id, kind: p.kind, status: p._status, slug: Object.fromEntries(LOCS.map((l) => [l, v(p.slug, l)])), title: v(p.title, 'fr'), category: p.category })),
      pages: pages.map((p) => ({ id: p.id, type: p.pageType, status: p._status, slug: Object.fromEntries(LOCS.map((l) => [l, v(p.slug, l)])), title: v(p.title, 'fr') })),
      tools: TOOLS.map((t) => ({ key: t.key, category: t.category, service: t.service, fr: t.loc.fr, enSlug: t.loc.en.slug, arSlug: t.loc.ar.slug })),
      academy: TRACKS.map((t) => ({ key: t.key, title: t.loc.fr.title, tools: t.tools, categories: t.categories })),
      subServicesRaw: subServices,
    },
    null,
    1,
  ),
)
console.log(`OK : ${urls.length} URL, ${services.length} services`)
process.exit(0)
