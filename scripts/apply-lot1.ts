/**
 * Lot 1 (13/12/2026) — maillage contextuel, traductions des secteurs, pages locales en brouillon, études de cas
 * authentiques à compléter, suppression des chiffres non vérifiés. Idempotent ; staging ou local uniquement.
 *   npx tsx scripts/apply-lot1.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { ANCHORS, SECTOR_ANCHORS } from './content-services-v2/anchors'
import { SECTOR_TRANSLATIONS } from './content-services-v2/sectors-translations'
import type { LocalePage } from './content-local-pages/types'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
type Draft = { service: string; city: string; justification: string; fr: LocalePage; en: LocalePage; ar: LocalePage }

async function loadDrafts(): Promise<Draft[]> {
  const out: Draft[] = []
  for (const [file, name] of [['local-drafts-1', 'LOCAL_DRAFTS_1'], ['local-drafts-2', 'LOCAL_DRAFTS_2']] as const) {
    try {
      out.push(...((await import(`./content-services-v2/${file}`))[name] as Draft[]))
    } catch {
      console.warn(`! ${file} absent : ignoré`)
    }
  }
  return out
}

const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (!/staging\.|localhost|127\.0\.0\.1/.test(site)) {
  console.error(`✘ refusé : NEXT_PUBLIC_SITE_URL=${site || '(vide)'} n'est ni le staging ni un poste local`)
  process.exit(1)
}
const payload = await getPayload({ config })
const opts = { overrideAccess: true, depth: 0 } as const
const isPublished = async (collection: 'services' | 'sectors' | 'case-studies', id: number) =>
  ((await payload.findByID({ collection, id, ...opts })) as { _status?: string })._status === 'published'

// 1. Ancres de maillage contextuel (services et secteurs)
let anchored = 0
for (const [slug, a] of Object.entries(ANCHORS)) {
  const doc = (await payload.find({ collection: 'services', where: { slug: { equals: slug } }, locale: 'fr', limit: 1, ...opts })).docs[0]
  if (!doc) { console.warn(`! service ${slug} introuvable`); continue }
  const pub = await isPublished('services', doc.id as number)
  for (const loc of LOCS) await payload.update({ collection: 'services', id: doc.id, locale: loc, ...opts, draft: !pub, data: { linkAnchors: a[loc].join('\n') } as never })
  anchored++
}
for (const [id, a] of Object.entries(SECTOR_ANCHORS)) {
  const exists = await payload.find({ collection: 'sectors', where: { id: { equals: Number(id) } }, limit: 1, ...opts })
  if (!exists.docs.length) continue
  const pub = await isPublished('sectors', Number(id))
  for (const loc of LOCS) await payload.update({ collection: 'sectors', id: Number(id), locale: loc, ...opts, draft: !pub, data: { linkAnchors: a[loc].join('\n') } as never })
  anchored++
}
console.log(`✔ ancres de maillage : ${anchored} services et secteurs`)

// 2. Traductions EN/AR des secteurs ajoutés en dernier (statut conservé)
for (const [id, tr] of Object.entries(SECTOR_TRANSLATIONS)) {
  const sid = Number(id)
  const exists = await payload.find({ collection: 'sectors', where: { id: { equals: sid } }, limit: 1, draft: true, ...opts })
  if (!exists.docs.length) continue
  const pub = await isPublished('sectors', sid)
  for (const loc of ['en', 'ar'] as const)
    await payload.update({ collection: 'sectors', id: sid, locale: loc, ...opts, draft: !pub, data: { ...(tr[loc] as object), ...(pub ? { _status: 'published' } : {}) } as never })
  console.log(`✔ secteur ${sid} traduit (EN, AR)${pub ? ' et publié' : ' en brouillon'}`)
}

// 3. Pages locales service × ville : BROUILLONS justifiés (jamais publiées par ce script)
const drafts = await loadDrafts()
for (const d of drafts) {
  const service = (await payload.find({ collection: 'services', where: { slug: { equals: d.service } }, locale: 'fr', limit: 1, ...opts })).docs[0]
  const city = (await payload.find({ collection: 'cities', where: { slug: { equals: d.city } }, locale: 'fr', limit: 1, ...opts })).docs[0]
  if (!service || !city) { console.warn(`! ${d.fr.slug} : service ou ville introuvable`); continue }
  const found = await payload.find({ collection: 'local-services', where: { slug: { equals: d.fr.slug } }, locale: 'fr', draft: true, limit: 1, ...opts })
  const existing = found.docs[0] as { id: number; _status?: string } | undefined
  if (existing?._status === 'published') { console.log(`= ${d.fr.slug} déjà publiée : inchangée`); continue }
  const base = {
    service: service.id,
    city: city.id,
    internalName: `${(service as { title?: string }).title} × ${(city as { name?: string }).name}`,
    qualityChecked: false,
    review: 'to-review',
    editorialBrief: `Opportunité non confirmée (brouillon). ${d.justification}`,
  }
  let id = existing?.id
  if (!id) id = (await payload.create({ collection: 'local-services', locale: 'fr', draft: true, ...opts, data: { ...base, ...d.fr, _status: 'draft' } as never })).id as number
  for (const loc of LOCS) await payload.update({ collection: 'local-services', id, locale: loc, draft: true, ...opts, data: { ...base, ...d[loc], _status: 'draft' } as never })
  console.log(`✔ brouillon local ${d.fr.slug}`)
}

// 4. Études de cas authentiques : fiches à compléter. Publiées NON vérifiées : visibles seulement en staging
//    (CONTENT_PREVIEW), jamais en production tant que « vérifié » n'est pas coché après preuves et autorisation.
const clientId = async (name: string) =>
  (await payload.find({ collection: 'clients', where: { name: { equals: name } }, limit: 1, ...opts })).docs[0]?.id as number | undefined
const svc = async (slug: string) =>
  (await payload.find({ collection: 'services', where: { slug: { equals: slug } }, locale: 'fr', limit: 1, ...opts })).docs[0]?.id as number | undefined

const galaxy = {
  slug: 'galaxy-voyage-seo-geo',
  client: 'Galaxy Voyage',
  services: ['agence-seo', 'agence-referencement-local', 'agence-geo'],
  fr: {
    title: 'Galaxy Voyage : visibilité SEO, Google Maps et moteurs IA',
    summary: 'Agence de voyages (Omra, Hajj, voyages organisés) à Casablanca : une page par intention, SEO local, Google Business Profile et travail d’entité pour les moteurs IA.',
    context: 'Marché des agences de voyages très concurrentiel à Casablanca : être visible sur le seul nom de la marque ne suffit pas pour capter les demandes Omra, Hajj et voyages organisés.',
    objectives: 'Couvrir Google Search, Google Maps et les moteurs IA, puis transformer cette visibilité en contacts et en réservations.',
    strategy: 'Une intention par page (locale, Omra, comparative, tarifaire, services). Travail SEO on-page : title, titres, URL, images, textes alternatifs, maillage et ancres. Contenus pour capter les prospects avant la réservation. SEO local et Google Business Profile. Approche GEO fondée sur l’entité : marque, activité, localisation, spécialités et réputation.',
    methodology: 'Chiffres relevés sur les captures Google Search Console et Google Business Profile publiées par Hooked Digital (octobre 2026). Les périodes exactes et les captures originales doivent être jointes comme preuves avant toute publication.',
    kpis: [
      ['Clics organiques', '10,2 k', 'gsc'],
      ['Impressions', '228 k', 'gsc'],
      ['CTR moyen', '4,5 %', 'gsc'],
      ['Position moyenne', '7', 'gsc'],
      ['Consultations de la fiche', '6 708', 'gbp'],
      ['Appels depuis la fiche', '255', 'gbp'],
      ['Visites du site depuis la fiche', '387', 'gbp'],
      ['Demandes d’itinéraire', '125', 'gbp'],
    ] as const,
  },
  en: {
    title: 'Galaxy Voyage: SEO, Google Maps and AI search visibility',
    summary: 'Casablanca travel agency (Umrah, Hajj, group tours): one page per search intent, local SEO, Google Business Profile and entity work for AI engines.',
    context: 'Travel agencies compete hard in Casablanca: ranking on the brand name alone does not capture Umrah, Hajj and group-tour enquiries.',
    objectives: 'Cover Google Search, Google Maps and AI engines, then turn that visibility into enquiries and bookings.',
    strategy: 'One intent per page (local, Umrah, comparison, pricing, services). On-page SEO: titles, headings, URLs, images, alt text, internal links and anchors. Content to reach prospects before they book. Local SEO and Google Business Profile. A GEO approach built on the entity: brand, activity, location, specialities and reputation.',
    methodology: 'Figures read from the Google Search Console and Google Business Profile screenshots published by Hooked Digital (October 2026). Exact periods and original screenshots must be attached as evidence before publication.',
    labels: ['Organic clicks', 'Impressions', 'Average CTR', 'Average position', 'Profile views', 'Calls from the profile', 'Website visits from the profile', 'Direction requests'],
  },
  ar: {
    title: 'Galaxy Voyage: الظهور في Google وخرائط Google ومحركات الذكاء الاصطناعي',
    summary: 'وكالة أسفار في الدار البيضاء (العمرة، الحج، الرحلات المنظمة): صفحة لكل نية بحث، سيو محلي، ملف Google التجاري، وعمل على الكيان لمحركات الذكاء الاصطناعي.',
    context: 'المنافسة قوية بين وكالات الأسفار في الدار البيضاء، والظهور باسم العلامة وحده لا يكفي لاستقطاب طلبات العمرة والحج والرحلات المنظمة.',
    objectives: 'الظهور في بحث Google وخرائط Google ومحركات الذكاء الاصطناعي، ثم تحويل هذا الظهور إلى اتصالات وحجوزات.',
    strategy: 'صفحة لكل نية بحث (محلية، عمرة، مقارنة، أسعار، خدمات). سيو داخل الصفحات: العناوين، الروابط، الصور، النصوص البديلة، الربط الداخلي. محتوى يستقطب العملاء قبل الحجز. سيو محلي وملف Google التجاري. منهجية GEO قائمة على الكيان: العلامة، النشاط، الموقع، التخصصات والسمعة.',
    methodology: 'الأرقام مأخوذة من لقطات Google Search Console وملف Google التجاري التي نشرتها Hooked Digital (أكتوبر 2026). يجب إرفاق الفترات الدقيقة واللقطات الأصلية كأدلة قبل أي نشر.',
    labels: ['النقرات العضوية', 'مرات الظهور', 'متوسط نسبة النقر', 'متوسط الترتيب', 'مشاهدات الملف', 'المكالمات من الملف', 'زيارات الموقع من الملف', 'طلبات الاتجاهات'],
  },
}
const skeletons = ['Arab Open University', 'Parfums Sophie la Girafe', 'Osrah Cosmetics', 'ISISPHARMA', 'Auto Meski', 'CTTH', 'Nomads Rooftop', 'Biocell Group']
const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

async function upsertCase(slug: string, data: Record<Loc, Record<string, unknown>>, shared: Record<string, unknown>) {
  const found = await payload.find({ collection: 'case-studies', where: { slug: { equals: slug } }, locale: 'fr', draft: true, limit: 1, ...opts })
  const ex = found.docs[0] as { id: number; _status?: string; verified?: boolean } | undefined
  if (ex?.verified) { console.log(`= étude de cas ${slug} déjà vérifiée : inchangée`); return }
  let id = ex?.id
  if (!id) id = (await payload.create({ collection: 'case-studies', locale: 'fr', draft: true, ...opts, data: { ...shared, ...data.fr, slug, verified: false, _status: 'draft' } as never })).id as number
  // Les tableaux (KPI) ne sont pas localisés : lignes écrites une fois en FR, puis libellés EN/AR sur les mêmes lignes.
  await payload.update({ collection: 'case-studies', id, locale: 'fr', draft: false, ...opts, data: { ...shared, ...data.fr, slug, verified: false, _status: 'published' } as never })
  const rows = ((await payload.findByID({ collection: 'case-studies', id, locale: 'fr', ...opts })) as { kpis?: { id: string }[] }).kpis ?? []
  for (const loc of ['en', 'ar'] as const) {
    const d = { ...data[loc] } as Record<string, unknown> & { kpis?: Record<string, unknown>[] }
    if (d.kpis) d.kpis = d.kpis.map((k, i) => ({ ...(data.fr.kpis as Record<string, unknown>[])[i], id: rows[i]?.id, label: k.label, period: k.period }))
    await payload.update({ collection: 'case-studies', id, locale: loc, draft: false, ...opts, data: { ...shared, ...d, slug, verified: false, _status: 'published' } as never })
  }
  console.log(`✔ étude de cas (non vérifiée, staging uniquement) : ${slug}`)
}

{
  const services = (await Promise.all(galaxy.services.map(svc))).filter(Boolean)
  const shared = { client: galaxy.client, clientRef: await clientId(galaxy.client), services, authorization: { granted: false } }
  const kpis = (loc: Loc) =>
    galaxy.fr.kpis.map(([label, after, source], i) => ({
      label: loc === 'fr' ? label : galaxy[loc].labels[i],
      after,
      source,
      period: { fr: 'capture publiée en octobre 2026, période à préciser', en: 'screenshot published in October 2026, period to confirm', ar: 'لقطة منشورة في أكتوبر 2026، الفترة تحتاج إلى تحديد' }[loc],
      verified: false,
    }))
  await upsertCase(
    galaxy.slug,
    {
      fr: { title: galaxy.fr.title, summary: galaxy.fr.summary, context: galaxy.fr.context, objectives: galaxy.fr.objectives, strategy: galaxy.fr.strategy, methodology: galaxy.fr.methodology, kpis: kpis('fr') },
      en: { title: galaxy.en.title, summary: galaxy.en.summary, context: galaxy.en.context, objectives: galaxy.en.objectives, strategy: galaxy.en.strategy, methodology: galaxy.en.methodology, kpis: kpis('en') },
      ar: { title: galaxy.ar.title, summary: galaxy.ar.summary, context: galaxy.ar.context, objectives: galaxy.ar.objectives, strategy: galaxy.ar.strategy, methodology: galaxy.ar.methodology, kpis: kpis('ar') },
    },
    shared,
  )
  // Image de couverture publique de l'ancien site (lecture seule) : importée si le réseau le permet
  const cover = 'https://hookeddigital.net/wp-content/uploads/2026/10/etude-de-cas-seo-geo-maroc-galaxy-voyage-v2.webp'
  const doc = (await payload.find({ collection: 'case-studies', where: { slug: { equals: galaxy.slug } }, locale: 'fr', draft: true, limit: 1, ...opts })).docs[0] as { id: number; image?: unknown } | undefined
  if (doc && !doc.image) {
    try {
      const res = await fetch(cover, { signal: AbortSignal.timeout(20000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const media = await payload.create({
        collection: 'media',
        ...opts,
        data: { alt: 'Étude de cas SEO et GEO de Galaxy Voyage au Maroc', category: 'work', rights: 'own', credit: `Hooked Digital — ${cover}` } as never,
        file: { data: buf, mimetype: 'image/webp', name: 'etude-de-cas-seo-geo-maroc-galaxy-voyage.webp', size: buf.length },
      })
      for (const [loc, alt] of [['en', 'Galaxy Voyage SEO and GEO case study in Morocco'], ['ar', 'دراسة حالة السيو والظهور في الذكاء الاصطناعي لـ Galaxy Voyage في المغرب']] as const)
        await payload.update({ collection: 'media', id: media.id, locale: loc, ...opts, data: { alt } as never })
      await payload.update({ collection: 'case-studies', id: doc.id, ...opts, data: { image: media.id } as never })
      console.log('✔ image de couverture Galaxy Voyage importée')
    } catch (e) {
      console.warn(`! image Galaxy Voyage non importée (${(e as Error).message}) : à ajouter dans la médiathèque`)
    }
  }
}
for (const name of skeletons) {
  const todo = {
    fr: { title: `${name} : étude de cas à documenter`, summary: 'Fiche préparée : contexte, objectifs, stratégie, KPI avec preuves et autorisation du client à compléter avant publication.' },
    en: { title: `${name}: case study to document`, summary: 'Prepared record: context, objectives, strategy, evidenced KPIs and client authorisation to complete before publication.' },
    ar: { title: `${name}: دراسة حالة قيد التوثيق`, summary: 'ملف مُعدّ: السياق والأهداف والاستراتيجية والمؤشرات مع الأدلة وموافقة العميل، يجب استكمالها قبل النشر.' },
  }
  await upsertCase(slugify(name), todo, { client: name, clientRef: await clientId(name), authorization: { granted: false } })
}

// 5. Chiffres clés non vérifiés : retirés des réglages du site (aucun chiffre sans preuve)
const settings = (await payload.findGlobal({ slug: 'site-settings', ...opts })) as { stats?: { verified?: boolean }[] }
const kept = (settings.stats ?? []).filter((s) => s.verified)
if ((settings.stats ?? []).length !== kept.length) {
  await payload.updateGlobal({ slug: 'site-settings', ...opts, data: { stats: kept } as never })
  console.log(`✔ ${(settings.stats ?? []).length - kept.length} chiffre(s) clé(s) non vérifié(s) retiré(s)`)
}
process.exit(0)
