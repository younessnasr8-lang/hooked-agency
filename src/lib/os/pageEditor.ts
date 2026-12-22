/**
 * Éditeur de page Hooked OS : données d'une page dans UNE langue (brouillon le plus récent), version publiée,
 * scores internes, audit complet, faits d'indexation, maillage, prompts GEO et historique. Lecture seule : les
 * enregistrements passent par l'API REST de Payload (droits de l'utilisateur, hooks de publication, révisions).
 */
import type { Payload } from 'payload'
import { locales, systemPages, type Locale } from '@/i18n/config'
import { auditDoc, type Check, type Routable } from '@/lib/seoAssistant'
import { geoScore, seoScore, type PageFields, type ScoreResult } from './pageScore'
import { EDITABLE, plain, type EditableCollection } from './pageInventory'

export type ContentField = { name: string; label: string; kind: 'text' | 'textarea'; help?: string; max?: number }

/** Champs de contenu modifiables dans l'éditeur (les blocs et textes riches restent dans l'éditeur complet). */
export const CONTENT_FIELDS: Record<EditableCollection, ContentField[]> = {
  services: [
    { name: 'title', label: 'Nom du service (menu, cartes)', kind: 'text' },
    { name: 'h1', label: 'H1 de la page', kind: 'text', help: 'Un seul H1 par page. Vide : le nom du service est utilisé.' },
    { name: 'intro', label: 'Proposition de valeur (sous le H1)', kind: 'textarea' },
    { name: 'directAnswer', label: 'Réponse directe (bloc « En bref »)', kind: 'textarea', help: 'Qui, quoi, où, pour qui, quelle valeur : 2 à 4 phrases factuelles.' },
  ],
  'local-services': [
    { name: 'h1', label: 'H1 de la page', kind: 'text' },
    { name: 'intro', label: 'Introduction', kind: 'textarea' },
    { name: 'directAnswer', label: 'Réponse directe (bloc « En bref »)', kind: 'textarea', help: 'Propre à cette ville. Aucune fausse implantation : Hooked est basée à Casablanca.' },
    { name: 'localContent', label: 'Contenu spécifique au marché local', kind: 'textarea', help: '300 caractères minimum. Faits locaux vérifiables uniquement.' },
    { name: 'aboutHooked', label: 'Hooked et cette ville', kind: 'textarea' },
  ],
  cities: [
    { name: 'name', label: 'Nom de la ville', kind: 'text' },
    { name: 'intro', label: 'Accroche sous le H1', kind: 'textarea' },
  ],
  sectors: [
    { name: 'name', label: 'Nom du secteur', kind: 'text' },
    { name: 'h1', label: 'H1', kind: 'text' },
    { name: 'intro', label: 'Accroche', kind: 'textarea' },
  ],
  pages: [{ name: 'title', label: 'Titre de la page', kind: 'text', help: 'Les blocs (Hero, sections, FAQ) se modifient dans l’éditeur complet.' }],
  'case-studies': [
    { name: 'title', label: 'Titre', kind: 'text' },
    { name: 'summary', label: 'Résumé', kind: 'textarea' },
  ],
}
export const HAS_FAQ: EditableCollection[] = ['services', 'local-services', 'cities', 'sectors', 'case-studies']
export const COLLECTION_LABEL: Record<EditableCollection, string> = { services: 'Service national', 'local-services': 'Service × ville', cities: 'Page ville', sectors: 'Secteur', pages: 'Page (Page Builder)', 'case-studies': 'Étude de cas' }

export const isEditable = (c: string): c is EditableCollection => (EDITABLE as readonly string[]).includes(c)

export const publicPath = (c: EditableCollection, l: Locale, slug: string) => (c === 'case-studies' ? `/${l}/${systemPages.caseStudies[l]}/${slug}` : `/${l}/${slug}`)

type Doc = Record<string, any>
const idOf = (v: unknown) => (v && typeof v === 'object' ? (v as { id?: number }).id : (v as number | undefined))

export type EditorData = {
  collection: EditableCollection
  id: number
  locale: Locale
  doc: Doc
  published: Doc | null
  /** Langue publiée avec un alias : URL verrouillée */
  urlLocked: boolean
  path: string | null
  status: 'published' | 'draft' | 'changed'
  hasNewerDraft: boolean
  locales: Record<Locale, { slug: string | null; published: boolean; title: string; updatedAt?: string }>
  seo: ScoreResult
  geo: ScoreResult
  checks: Check[]
  index: Doc | null
  links: { out: Doc[]; in: Doc[] }
  prompts: { total: number; sample: Doc[]; observed: number; observations: number }
  versions: Doc[]
  label: string
  /** Version FR (brouillon le plus récent) : référence pour traduire EN / AR */
  fr: Doc | null
}

export async function loadEditor(payload: Payload, collection: EditableCollection, id: number, locale: Locale): Promise<EditorData | null> {
  const opts = { collection, id, depth: 0, overrideAccess: true, fallbackLocale: false as never } as const
  const doc = (await payload.findByID({ ...opts, locale, draft: true }).catch(() => null)) as Doc | null
  if (!doc) return null
  const published = (await payload.findByID({ ...opts, locale, draft: false }).catch(() => null)) as Doc | null
  const pubOk = published?._status === 'published'
  let frDoc: Doc | null = locale === 'fr' ? doc : null
  const per = await Promise.all(
    locales.map(async (l) => {
      const d = l === locale ? doc : ((await payload.findByID({ ...opts, locale: l, draft: true }).catch(() => null)) as Doc | null)
      const p = l === locale ? published : ((await payload.findByID({ ...opts, locale: l, draft: false }).catch(() => null)) as Doc | null)
      if (l === 'fr' && locale !== 'fr') frDoc = d
      return [l, { slug: d?.slug ?? null, published: Boolean(p?._status === 'published' && p?.slug), title: d?.h1 || d?.title || d?.name || '', updatedAt: d?.updatedAt }] as const
    }),
  )
  const present = per.filter(([, v]) => v.slug).map(([l]) => l)
  const slug = (pubOk && published?.slug) || doc.slug
  const path = slug ? publicPath(collection, locale, slug) : null
  const hero = Array.isArray(doc.layout) ? doc.layout.find((b: Doc) => b?.blockType === 'hero') : undefined
  const fields: PageFields = {
    collection,
    title: doc.title ?? doc.name ?? null,
    h1: doc.h1 ?? hero?.title ?? null,
    slug: doc.slug,
    seoTitle: doc.seo?.title,
    seoDescription: doc.seo?.description,
    primaryKeyword: doc.seo?.primaryKeyword,
    secondaryKeywords: doc.seo?.secondaryKeywords,
    noindex: doc.seo?.noindex,
    hasImage: Boolean(doc.heroImage || doc.image || doc.seo?.ogImage || hero?.image),
    directAnswer: plain(doc.directAnswer) || null,
    faqCount: Array.isArray(doc.faqs) ? doc.faqs.length : undefined,
    localUnits: collection === 'local-services' ? (doc.localProblems?.length ?? 0) + (doc.localSolutions?.length ?? 0) + (doc.localSectors?.length ?? 0) + (doc.faqs?.length ?? 0) : undefined,
    localChars: collection === 'local-services' ? plain(doc.localContent).length + plain(doc.directAnswer).length : undefined,
    geo: doc.geo ?? null,
    locales: present,
  }
  const key = `${collection}:${id}`
  const enc = path ? encodeURI(path) : ''
  const [audit, index, linksOut, linksIn, versions] = await Promise.all([
    auditDoc(payload, collection as Routable, doc, locale).catch(() => ({ score: 0, checks: [] as Check[] })),
    path
      ? payload
          .find({ collection: 'index-urls', where: { or: [{ path: { equals: path } }, { path: { equals: enc } }] }, limit: 1, depth: 0, overrideAccess: true })
          .then((r) => (r.docs[0] as Doc) ?? null)
          .catch(() => null)
      : null,
    payload.find({ collection: 'internal-links', where: { and: [{ sourceKey: { equals: key } }, { language: { equals: locale } }] }, limit: 30, depth: 0, overrideAccess: true }).then((r) => r.docs as Doc[]).catch(() => []),
    payload.find({ collection: 'internal-links', where: { and: [{ targetKey: { equals: key } }, { language: { equals: locale } }] }, limit: 30, depth: 0, overrideAccess: true }).then((r) => r.docs as Doc[]).catch(() => []),
    payload
      .findVersions({ collection, where: { parent: { equals: id } }, sort: '-updatedAt', limit: 15, depth: 0, overrideAccess: true, locale })
      .then((r) => r.docs as Doc[])
      .catch(() => []),
  ])
  // Prompts GEO liés (même service / ville / secteur, même langue)
  const scope: Doc[] = [{ language: { equals: locale } }]
  if (collection === 'services') scope.push({ service: { equals: id } }, { city: { exists: false } })
  else if (collection === 'local-services') scope.push({ service: { equals: idOf(doc.service) } }, { city: { equals: idOf(doc.city) } })
  else if (collection === 'cities') scope.push({ city: { equals: id } }, { service: { exists: false } })
  else if (collection === 'sectors') scope.push({ sector: { equals: id } })
  else scope.push({ id: { equals: -1 } })
  const pr = await payload.find({ collection: 'ai-prompts', where: { and: scope } as never, limit: 8, depth: 0, overrideAccess: true }).catch(() => ({ docs: [], totalDocs: 0 }))
  const observed = await payload.count({ collection: 'ai-prompts', where: { and: [...scope, { origin: { equals: 'observed' } }] } as never, overrideAccess: true }).catch(() => ({ totalDocs: 0 }))
  const promptIds = (pr.docs as Doc[]).map((p) => p.id)
  const observations = promptIds.length ? await payload.count({ collection: 'ai-observations', where: { prompt: { in: promptIds } }, overrideAccess: true }).catch(() => ({ totalDocs: 0 })) : { totalDocs: 0 }

  const strip = (d: Doc | null) => JSON.stringify(d ?? {}, (k, v) => (['updatedAt', 'createdAt', '_status', 'id'].includes(k) ? undefined : v))
  const hasNewerDraft = Boolean(pubOk && doc._status === 'draft' && strip(doc) !== strip(published))
  return {
    collection,
    id,
    locale,
    doc,
    published: pubOk ? published : null,
    urlLocked: Boolean(pubOk && published?.slug),
    path,
    status: !pubOk ? 'draft' : hasNewerDraft ? 'changed' : 'published',
    hasNewerDraft,
    locales: Object.fromEntries(per) as EditorData['locales'],
    seo: seoScore(fields),
    geo: geoScore(fields),
    checks: audit.checks,
    index,
    links: { out: linksOut, in: linksIn },
    prompts: { total: pr.totalDocs, sample: pr.docs as Doc[], observed: observed.totalDocs, observations: observations.totalDocs },
    versions,
    label: doc.h1 || doc.title || doc.name || doc.internalName || `#${id}`,
    fr: frDoc,
  }
}
