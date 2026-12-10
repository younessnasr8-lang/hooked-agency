/**
 * Génère les illustrations Hooked Agency (services, sous-services, villes, secteurs), les importe dans la
 * médiathèque (WebP + tailles responsive + variantes AVIF + Open Graph JPEG via Payload), avec ALT FR/EN/AR,
 * puis les relie aux contenus EN BROUILLON (aucune publication : la version en ligne reste inchangée
 * jusqu'à validation ; voir scripts/publish-visuals.ts).
 * Les sources SVG sont écrites dans design/illustrations/ (versionnées) ; une planche contact est produite.
 *
 * Usage : npx tsx scripts/illustrations/run.ts [--no-link] [--force] [--only=services|subservices|cities|sectors]
 * (--force régénère les images existantes et doit être lancé AVEC la liaison)
 */
import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { citySVG } from './svg'
import { SECTOR_SCENES, sectorSVG2, serviceSVG2, subServiceSVG2 } from './svg2'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
type Doc = Record<string, any>
const OUT = 'design/illustrations'
const force = process.argv.includes('--force')
const link = !process.argv.includes('--no-link')
const only = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1]
/** --service=124 : ne traite qu'un service (et ses sous-services), sans toucher aux autres brouillons */
const onlyService = Number(process.argv.find((a) => a.startsWith('--service='))?.split('=')[1] ?? 0)

/** Icône principale de chaque service (id CMS). */
const SERVICE_ICON: Record<number, string> = {
  101: 'Compass', 102: 'Megaphone', 103: 'Search', 104: 'MessagesSquare', 105: 'Laptop', 106: 'Clapperboard',
  107: 'BarChart3', 108: 'Bot', 109: 'Sparkles', 110: 'MousePointerClick', 111: 'ThumbsUp', 112: 'ShoppingBag',
  113: 'Palette', 114: 'Presentation', 115: 'ShoppingCart', 116: 'Orbit', 117: 'Music', 118: 'Briefcase',
  119: 'MessageCircle', 120: 'Star', 121: 'Magnet', 122: 'Workflow', 123: 'Rocket', 124: 'MapPin',
}
/** Icône d'un sous-service selon son intitulé FR (repli : icône du service). */
const SUB_ICON: [RegExp, string][] = [
  [/citations? locales?/i, 'ListChecks'], [/r[ée]putation/i, 'Star'], [/moteurs ia/i, 'Sparkles'], [/google business/i, 'Store'],
  [/audit|diagnostic/i, 'ScanSearch'], [/technique/i, 'Wrench'], [/local|maps/i, 'MapPin'], [/shopping|e-?commerce|boutique|shopify/i, 'ShoppingCart'],
  [/international/i, 'Globe'], [/netlinking|backlink|mentions/i, 'Link2'], [/content|contenus? citables/i, 'Quote'], [/contenu|rédaction|éditorial/i, 'FileText'],
  [/geo|aeo|visibilit/i, 'Sparkles'], [/entity/i, 'Network'], [/données structurées/i, 'Braces'], [/suivi mensuel|reporting|rapport|mesure/i, 'ChartLine'],
  [/search/i, 'Search'], [/performance max/i, 'Gauge'], [/youtube/i, 'Clapperboard'], [/remarketing|retarget/i, 'Repeat'],
  [/suivi des conversions|tracking/i, 'Crosshair'], [/vitrine/i, 'Monitor'], [/wordpress/i, 'LayoutTemplate'], [/refonte/i, 'RefreshCw'],
  [/landing/i, 'PanelTop'], [/ux|ui design/i, 'MousePointerClick'], [/maintenance/i, 'ShieldCheck'], [/woocommerce/i, 'Store'],
  [/paiement|livraison/i, 'Truck'], [/optimisation des conversions|cro/i, 'TrendingUp'], [/chatbot|whatsapp/i, 'MessageCircle'], [/agents? ia/i, 'Bot'],
  [/qualification|funnel/i, 'Filter'], [/workflows?|automatisation/i, 'Workflow'], [/crm|intégrations/i, 'Plug'], [/e-mail/i, 'Mail'],
  [/acquisition/i, 'Magnet'], [/scoring/i, 'Gauge'], [/créateurs/i, 'Users'], [/brief|cadrage/i, 'ClipboardList'], [/ugc/i, 'Smartphone'],
  [/ciblage|décideurs/i, 'Target'], [/lead gen/i, 'UserPlus'], [/expertise/i, 'BookOpen'], [/stratégie|plan/i, 'Compass'],
  [/vidéo native|création vidéo/i, 'Video'], [/tests|expérimentation/i, 'FlaskConical'], [/ligne éditoriale/i, 'PenLine'],
  [/animation|publication/i, 'Send'], [/modération/i, 'ShieldCheck'], [/messages|transfert/i, 'MessagesSquare'], [/veille|réputation/i, 'Eye'],
  [/rétention|activation/i, 'Repeat'], [/multicanale/i, 'Share2'], [/data|tableau de bord/i, 'LayoutDashboard'], [/création de contenus|contenus du quotidien/i, 'Image'],
  [/pilotage/i, 'Gauge'],
]
const subIcon = (title: string, fallback: string) => SUB_ICON.find(([re]) => re.test(title))?.[1] ?? fallback

const CITY: Record<string, { key: string; fr: string; en: string; ar: string }> = {
  casablanca: { key: 'casablanca', fr: 'le minaret de la mosquée Hassan II et les tours du centre d’affaires au bord de l’océan', en: 'the Hassan II Mosque minaret and business towers by the ocean', ar: 'مئذنة مسجد الحسن الثاني وأبراج مركز الأعمال على ضفاف المحيط' },
  rabat: { key: 'rabat', fr: 'la tour Hassan, ses colonnes et les remparts des Oudayas', en: 'the Hassan Tower, its columns and the Oudayas ramparts', ar: 'صومعة حسان وأعمدتها وأسوار الوداية' },
  marrakech: { key: 'marrakech', fr: 'le minaret de la Koutoubia, les palmiers et l’Atlas', en: 'the Koutoubia minaret, palm trees and the Atlas mountains', ar: 'صومعة الكتبية والنخيل وجبال الأطلس' },
  tanger: { key: 'tanger', fr: 'le phare, le port et la médina face au détroit', en: 'the lighthouse, the port and the medina facing the strait', ar: 'المنارة والميناء والمدينة العتيقة قبالة المضيق' },
  agadir: { key: 'agadir', fr: 'la colline de la Kasbah, la plage et les palmiers', en: 'the Kasbah hill, the beach and palm trees', ar: 'تل القصبة والشاطئ والنخيل' },
  dakhla: { key: 'dakhla', fr: 'la lagune, les dunes et une voile de kitesurf', en: 'the lagoon, dunes and a kitesurf kite', ar: 'البحيرة والكثبان وشراع ركوب الأمواج بالطائرة الورقية' },
}
const SECTOR_ICONS: Record<string, [string, string, string]> = {
  'marketing-digital-hotellerie-tourisme': ['BedDouble', 'Plane', 'Palmtree'],
  'marketing-digital-automobile': ['Car', 'Gauge', 'KeyRound'],
  'marketing-digital-sante-beaute': ['Stethoscope', 'Sparkles', 'HeartPulse'],
  'marketing-digital-immobilier-btp': ['Building2', 'KeyRound', 'HardHat'],
  'marketing-digital-retail-ecommerce': ['ShoppingBag', 'Store', 'ShoppingCart'],
  'marketing-digital-services-b2b': ['Briefcase', 'Handshake', 'Factory'],
  'marketing-digital-restauration': ['UtensilsCrossed', 'ChefHat', 'Coffee'],
  'marketing-digital-education-formation': ['GraduationCap', 'BookOpen', 'School'],
}
const list = (a: string[], l: Loc) => (a.length < 2 ? a.join('') : l === 'en' ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : l === 'ar' ? a.join('، ') : `${a.slice(0, -1).join(', ')} et ${a.at(-1)}`)

const payload = await getPayload({ config })
fs.mkdirSync(OUT, { recursive: true })
const sheet: { file: string; label: string }[] = []

async function upsertMedia(name: string, svg: string, alt: Record<Loc, string>, category: string, rel: Doc) {
  fs.writeFileSync(path.join(OUT, `${name}.svg`), svg)
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
  const thumb = `/tmp/illus-${name}.png`
  await sharp(png).resize(480, 270).png().toFile(thumb)
  sheet.push({ file: thumb, label: name })
  const existing = await payload.find({ collection: 'media', where: { filename: { equals: `${name}.webp` } }, limit: 1, depth: 0, overrideAccess: true })
  let id = existing.docs[0]?.id as number | undefined
  const data = { alt: alt.fr, category, rights: 'own', credit: 'Hooked Agency — illustration de marque', ...rel }
  const file = { data: png, mimetype: 'image/png', name: `${name}.png`, size: png.length }
  // --force : suppression puis recréation (une ré-upload sur place renomme le fichier avec un suffixe -1, -2…).
  // Les liens sont ensuite recréés par l'étape de liaison (ne pas combiner --force et --no-link).
  const old = id
  if (id && force) {
    await payload.delete({ collection: 'media', id, overrideAccess: true })
    id = undefined
  }
  if (!id) id = (await payload.create({ collection: 'media', locale: 'fr', data: data as never, file, overrideAccess: true })).id as number
  if (old && old !== id) replaced.set(old, id)
  for (const l of ['en', 'ar'] as const) await payload.update({ collection: 'media', id, locale: l, data: { alt: alt[l] } as never, overrideAccess: true })
  return id
}

const byLoc = async (collection: 'services' | 'cities' | 'sectors', id: number) => {
  const o = {} as Record<Loc, Doc>
  for (const l of LOCS) o[l] = (await payload.findByID({ collection, id, locale: l, draft: true, depth: 0, overrideAccess: true })) as Doc
  return o
}
const replaced = new Map<number, number>()
/** Identifiant d'un média, remplacé par le nouveau si l'illustration a été régénérée (--force). */
const idOf = (x: any) => {
  const v = x && typeof x === 'object' ? x.id : x
  return v == null ? v : replaced.get(v) ?? v
}

/* ------------------------------ Services + sous-services ------------------------------ */
const services = (await payload.find({ collection: 'services', limit: 100, depth: 0, draft: true, overrideAccess: true, pagination: false })).docs as Doc[]
let nSvc = 0
let nSub = 0
for (const s of services.sort((a, b) => a.id - b.id)) {
  if (only && !['services', 'subservices'].includes(only)) break
  if (onlyService && s.id !== onlyService) continue
  const d = await byLoc('services', s.id)
  const main = SERVICE_ICON[s.id] ?? 'Sparkles'
  const subsFr: Doc[] = d.fr.subServices ?? []
  const chips = subsFr.length ? subsFr.slice(0, 3).map((x) => subIcon(x.title, main)) : ['ChartLine', 'Target', 'Users']
  let heroId: number | undefined
  if (!only || only === 'services') {
    const subT = (l: Loc) => (d[l].subServices ?? []).slice(0, 3).map((x: Doc) => x.title)
    const alt = {
      fr: `Illustration ${d.fr.title} — Hooked Agency${subT('fr').length ? ` : ${list(subT('fr'), 'fr').toLowerCase()}` : ''}`,
      en: `${d.en.title} illustration — Hooked Agency${subT('en').length ? `: ${list(subT('en'), 'en').toLowerCase()}` : ''}`,
      ar: `رسم توضيحي لخدمة ${d.ar.title} من Hooked Agency${subT('ar').length ? `: ${list(subT('ar'), 'ar')}` : ''}`,
    }
    heroId = await upsertMedia(`illus-service-${d.fr.slug}`, serviceSVG2(s.id, d.fr.slug), alt, 'service-illustration', { services: [s.id] })
    nSvc++
  }
  const subIds: number[] = []
  if (!only || only === 'subservices')
    for (const [i, x] of subsFr.entries()) {
      const t = (l: Loc) => d[l].subServices?.[i]?.title ?? x.title
      const alt = {
        fr: `Illustration du sous-service « ${t('fr')} » — ${d.fr.title}, Hooked Agency`,
        en: `Illustration of “${t('en')}” — ${d.en.title}, Hooked Agency`,
        ar: `رسم توضيحي لـ «${t('ar')}» — ${d.ar.title}، Hooked Agency`,
      }
      const slug = `${d.fr.slug}-${i + 1}`
      subIds[i] = await upsertMedia(`illus-sous-service-${slug}`, subServiceSVG2(s.id, x.title, slug + x.title), alt, 'subservice-illustration', { services: [s.id] })
      nSub++
    }
  if (!link) continue
  for (const l of LOCS) {
    const doc = d[l]
    const data: Doc = { _status: 'draft' }
    if (l === 'fr' && heroId) {
      data.heroImage = heroId
      data.seo = { ...(doc.seo ?? {}), ogImage: idOf(doc.seo?.ogImage) ?? heroId }
    }
    if (subIds.length) data.subServices = (doc.subServices ?? []).map((row: Doc, i: number) => ({ ...row, page: row.page && typeof row.page === 'object' ? row.page.id : row.page ?? null, image: subIds[i] ?? idOf(row.image) }))
    if (Object.keys(data).length > 1) await payload.update({ collection: 'services', id: s.id, locale: l, draft: true, overrideAccess: true, data: data as never })
  }
}

if (onlyService) {
  console.log(`✔ service ${onlyService} : ${nSvc} hero · ${nSub} sous-services — reliés en brouillon`)
  process.exit(0)
}
/* ------------------------------ Villes ------------------------------ */
const cities = (await payload.find({ collection: 'cities', limit: 50, depth: 0, draft: true, overrideAccess: true, pagination: false, locale: 'fr' })).docs as Doc[]
let nCity = 0
if (!only || only === 'cities')
  for (const c of cities) {
    const key = Object.keys(CITY).find((k) => c.slug.includes(k))
    if (!key) continue
    const d = await byLoc('cities', c.id)
    const L = CITY[key]
    const alt = {
      fr: `Illustration de ${d.fr.name} : ${L.fr}`,
      en: `Illustration of ${d.en.name}: ${L.en}`,
      ar: `رسم توضيحي لمدينة ${d.ar.name}: ${L.ar}`,
    }
    const id = await upsertMedia(`illus-ville-${key}`, citySVG(key), alt, 'city-illustration', { cities: [c.id] })
    nCity++
    if (link)
      await payload.update({ collection: 'cities', id: c.id, locale: 'fr', draft: true, overrideAccess: true, data: { _status: 'draft', heroImage: idOf(d.fr.heroImage) ?? id, cardImage: idOf(d.fr.cardImage) ?? id, seo: { ...(d.fr.seo ?? {}), ogImage: idOf(d.fr.seo?.ogImage) ?? id } } as never })
  }

/* ------------------------------ Secteurs ------------------------------ */
const sectors = (await payload.find({ collection: 'sectors', limit: 50, depth: 0, draft: true, overrideAccess: true, pagination: false, locale: 'fr' })).docs as Doc[]
let nSec = 0
if (!only || only === 'sectors')
  for (const x of sectors) {
    const key = x.slug.replace('marketing-digital-', '')
    if (!SECTOR_SCENES[key]) continue
    const d = await byLoc('sectors', x.id)
    const alt = {
      fr: `Illustration du secteur ${d.fr.name} — marketing digital, Hooked Agency`,
      en: `${d.en.name} sector illustration — digital marketing, Hooked Agency`,
      ar: `رسم توضيحي لقطاع ${d.ar.name} — التسويق الرقمي، Hooked Agency`,
    }
    const id = await upsertMedia(`illus-secteur-${x.slug.replace('marketing-digital-', '')}`, sectorSVG2(key, x.slug), alt, 'sector-illustration', { sectors: [x.id] })
    nSec++
    if (link)
      await payload.update({ collection: 'sectors', id: x.id, locale: 'fr', draft: true, overrideAccess: true, data: { _status: 'draft', image: idOf(d.fr.image) ?? id, seo: { ...(d.fr.seo ?? {}), ogImage: idOf(d.fr.seo?.ogImage) ?? id } } as never })
  }

/* ------------------------------ Planche contact ------------------------------ */
const cols = 6
const w = 480
const h = 270
await sharp({ create: { width: cols * w, height: Math.ceil(sheet.length / cols) * h, channels: 3, background: '#ffffff' } })
  .composite(sheet.map((s, i) => ({ input: s.file, left: (i % cols) * w, top: Math.floor(i / cols) * h })))
  .jpeg({ quality: 80 })
  .toFile('reports/illustrations-planche.jpg')
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(sheet.map((s) => s.label), null, 1))
console.log(`✔ ${nSvc} services · ${nSub} sous-services · ${nCity} villes · ${nSec} secteurs${link ? ' — reliés en brouillon' : ''}`)
process.exit(0)
