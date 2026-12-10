/**
 * Génère URL-INVENTORY.csv (registre des URL, master prompt §21) depuis le CMS.
 * Usage : npm run url-inventory
 */
import 'dotenv/config'
import { writeFileSync } from 'fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { systemPages } from '../src/i18n/config'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const SITE = (process.env.NEXT_PUBLIC_SITE_URL_PROD || 'https://hookeddigitalagency.com').replace(
  /\/$/,
  '',
)
const rows: string[][] = []
const H = [
  'url',
  'type',
  'service',
  'ville',
  'langue',
  'secteur',
  'mot_cle_principal',
  'intention',
  'page_parente',
  'pages_associees',
  'priorite',
  'canonical',
  'statut_publication',
  'statut_indexation',
]
const csv = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
const path = (l: Loc, slug?: string) => (slug ? `/${l}/${slug}` : `/${l}`)

const payload = await getPayload({ config })
const all = async (collection: 'services' | 'cities' | 'local-services') =>
  (
    await payload.find({
      collection,
      locale: 'all',
      depth: 0,
      limit: 2000,
      draft: true,
      overrideAccess: true,
    })
  ).docs as unknown as Record<string, any>[]
const [services, cities, locals] = await Promise.all([
  all('services'),
  all('cities'),
  all('local-services'),
])
const byId = (list: Record<string, any>[], id: number) => list.find((d) => d.id === id)
const status = (d: Record<string, any>) => (d._status === 'published' ? 'publié' : 'brouillon')
const indexing = (d: Record<string, any>) =>
  d._status !== 'published' || d.seo?.noindex ? 'noindex' : 'index'

for (const l of LOCS) {
  rows.push([
    path(l),
    'homepage',
    '',
    '',
    l,
    '',
    '',
    'commercial',
    '',
    `${path(l, systemPages.services[l])} | ${path(l, systemPages.cities[l])}`,
    '1',
    SITE + path(l),
    'publié',
    'index',
  ])
  for (const k of Object.keys(systemPages) as (keyof typeof systemPages)[]) {
    rows.push([
      path(l, systemPages[k][l]),
      `système:${k}`,
      '',
      '',
      l,
      '',
      '',
      k === 'quote' ? 'transactionnelle' : 'navigation',
      path(l),
      '',
      '2',
      SITE + path(l, systemPages[k][l]),
      'publié',
      'index',
    ])
  }
  for (const c of cities) {
    const p = path(l, c.slug?.[l])
    rows.push([
      p,
      'ville',
      'marketing digital',
      c.name?.[l],
      l,
      '',
      c.seo?.primaryKeyword?.[l] ?? '',
      'commerciale locale',
      path(l, systemPages.cities[l]),
      '',
      c.priority ?? '1',
      SITE + p,
      status(c),
      indexing(c),
    ])
  }
  for (const s of services) {
    const p = path(l, s.slug?.[l])
    const related = (s.relatedServices ?? [])
      .map((id: number) => path(l, byId(services, id)?.slug?.[l]))
      .join(' | ')
    rows.push([
      p,
      'service national',
      s.title?.[l],
      'Maroc',
      l,
      '',
      s.seo?.primaryKeyword?.[l] ?? '',
      'commerciale',
      path(l, systemPages.services[l]),
      related,
      s.featured ? '1' : '2',
      SITE + p,
      status(s),
      indexing(s),
    ])
  }
  for (const ls of locals) {
    const p = path(l, ls.slug?.[l])
    const svc = byId(services, ls.service)
    const city = byId(cities, ls.city)
    rows.push([
      p,
      'service × ville',
      svc?.title?.[l],
      city?.name?.[l],
      l,
      '',
      ls.seo?.primaryKeyword?.[l] ?? '',
      'commerciale locale',
      path(l, svc?.slug?.[l]),
      path(l, city?.slug?.[l]),
      '1',
      SITE + p,
      status(ls),
      indexing(ls),
    ])
  }
}
writeFileSync('URL-INVENTORY.csv', [H, ...rows].map((r) => r.map(csv).join(',')).join('\n') + '\n')
console.log(`URL-INVENTORY.csv : ${rows.length} URL`)
process.exit(0)
