import type { Endpoint, Payload, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { locales, type Locale } from '@/i18n/config'
import { rebuildLinks } from './linking'
import { ROUTABLE, auditDoc, cannibalisation, pathOf, suggestFaq, suggestKeywords, suggestMeta, suggestSlug, type Routable } from './seoAssistant'
import { TRANSLATION_COLLECTIONS, docStatus, logAutomation, summarize, type TCollection } from './translationMemory'

/**
 * SEO en masse : sélection de plusieurs contenus, simulation (aperçu avant / après, rien n'est écrit), puis
 * application validée. Les écritures sont TOUJOURS des brouillons ; un contenu publié n'est modifié (nouvelle version
 * brouillon, page en ligne inchangée) que si l'option « inclure les contenus publiés » est cochée. Rien n'est publié.
 */
export const BULK_ACTIONS = {
  slug: { label: 'Proposer les alias', writes: true },
  meta: { label: 'Générer title et meta description', writes: true },
  keywords: { label: 'Suggérer le mot-clé principal', writes: true },
  geo: { label: 'Préparer les champs GEO (entités, zone servie, questions de la FAQ)', writes: true },
  links: { label: 'Recalculer le maillage interne', writes: true },
  faq: { label: 'Suggérer des questions FAQ', writes: false },
  schema: { label: 'Vérifier les données structurées', writes: false },
  audit: { label: 'Audit SEO / GEO', writes: false },
  cannibalisation: { label: 'Détecter la cannibalisation', writes: false },
  multilingual: { label: 'Vérification multilingue', writes: false },
} as const
export type BulkAction = keyof typeof BULK_ACTIONS

export type Change = { doc: string; locale: Locale | '—'; field: string; before: string; after: string; status: 'proposé' | 'appliqué' | 'ignoré' | 'info' | 'alerte' | 'erreur'; note?: string }

/** Zone réellement servie : Hooked est basée à Casablanca et accompagne tout le Maroc (aucune fausse implantation). */
const AREA: Record<Locale, (city?: string, hq?: boolean) => string> = {
  fr: (c, hq) => (!c ? 'Tout le Maroc, depuis Casablanca' : hq ? `${c} (siège de Hooked) et tout le Maroc` : `${c}, accompagnement depuis Casablanca`),
  en: (c, hq) => (!c ? 'All of Morocco, from Casablanca' : hq ? `${c} (Hooked headquarters) and all of Morocco` : `${c}, served from Casablanca`),
  ar: (c, hq) => (!c ? 'جميع أنحاء المغرب، انطلاقاً من الدار البيضاء' : hq ? `${c} (مقر Hooked) وجميع أنحاء المغرب` : `${c}، انطلاقاً من الدار البيضاء`),
}
const idOf = (v: any) => (v && typeof v === 'object' ? v.id : v)
/** Entités et zone d'une page, à partir des seules données du CMS (nom du service, de la ville, du secteur). */
async function geoFacts(payload: Payload, collection: Routable, d: any, l: Locale) {
  const get = (c: 'services' | 'cities', id: unknown) => (id ? (payload.findByID({ collection: c, id: idOf(id), locale: l, depth: 0, overrideAccess: true, fallbackLocale: false as never }).catch(() => null) as Promise<any>) : Promise.resolve(null))
  let service: string | undefined
  let city: any = null
  let sector: string | undefined
  if (collection === 'services') service = d.title
  else if (collection === 'cities') city = d
  else if (collection === 'sectors') sector = d.name
  else if (collection === 'local-services') {
    service = (await get('services', d.service))?.title
    city = await get('cities', d.city)
  }
  const entities = ['Hooked Agency', service, city?.name, sector].filter((x): x is string => Boolean(x))
  return { entities, geoArea: AREA[l](city?.name, Boolean(city?.isHeadquarters)) }
}

const heroOf = (d: any) => (Array.isArray(d?.layout) ? d.layout.find((b: any) => b?.blockType === 'hero') : undefined)
const h1Of = (d: any) => String(d?.h1 || heroOf(d)?.title || d?.title || d?.name || '')
const read = (payload: Payload, collection: Routable, id: number, locale: Locale) =>
  payload.findByID({ collection, id, locale, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never }).catch(() => null) as Promise<any>
/** Statut de la version EN LIGNE (ligne principale), indépendant d'un éventuel brouillon plus récent. */
export const isLive = async (payload: Payload, collection: string, id: number) =>
  ((await payload.db.findOne({ collection: collection as never, where: { id: { equals: id } } }).catch(() => null)) as { _status?: string } | null)?._status === 'published'
const internalBase = () => process.env.INTERNAL_URL || `http://127.0.0.1:${process.env.PORT || 3000}`

/** Liste de sélection : titre, statut et alias FR/EN/AR. */
export async function listDocs(payload: Payload, collection: Routable) {
  const r = await payload.find({ collection, locale: 'all' as never, draft: true, limit: 1000, depth: 0, overrideAccess: true, pagination: false })
  // Statut affiché = version en ligne (un contenu publié peut avoir un brouillon plus récent : « publié + brouillon »)
  const live = await payload.find({ collection, draft: false, limit: 1000, depth: 0, overrideAccess: true, pagination: false, select: { _status: true } as never })
  const liveStatus = new Map((live.docs as any[]).map((d) => [d.id, d._status]))
  return (r.docs as any[]).map((d) => {
    const pick = (v: any) => (v && typeof v === 'object' ? v : { fr: v })
    const t = pick(d.title ?? d.name ?? d.h1)
    return { id: d.id, title: t.fr ?? t.en ?? `#${d.id}`, status: liveStatus.get(d.id) === 'published' ? (d._status === 'draft' ? 'published-draft' : 'published') : 'draft', slug: pick(d.slug), primaryKeyword: pick(d.seo?.primaryKeyword), metaTitle: pick(d.seo?.title) }
  })
}

export async function runBulk(
  payload: Payload,
  opts: { collection: Routable; ids: number[]; locales: Locale[]; action: BulkAction; apply: boolean; overwrite?: boolean; includePublished?: boolean },
) {
  const { collection, ids, action, apply } = opts
  const langs = opts.locales.length ? opts.locales : [...locales]
  const changes: Change[] = []
  const extra: Record<string, unknown> = {}
  const writes = BULK_ACTIONS[action].writes

  if (action === 'links') {
    if (apply) {
      const r = await rebuildLinks(payload)
      changes.push({ doc: 'Maillage (tout le site)', locale: '—', field: 'liens internes', before: '', after: `+${r.created} · ~${r.updated} · -${r.removed}`, status: 'appliqué', note: 'Liens « manuel » et « désactivé » conservés' })
    } else {
      for (const id of ids) {
        const n = await payload.count({ collection: 'internal-links', where: { or: [{ sourceKey: { equals: `${collection}:${id}` } }, { targetKey: { equals: `${collection}:${id}` } }] }, overrideAccess: true })
        changes.push({ doc: `${collection}/${id}`, locale: '—', field: 'liens internes', before: `${n.totalDocs} lien(s)`, after: 'recalculé pour tout le site', status: 'proposé' })
      }
    }
    return { changes, extra }
  }

  if (action === 'cannibalisation') {
    const rows = await cannibalisation(payload)
    const keys = new Set<string>()
    for (const id of ids)
      for (const l of langs) {
        const d = await read(payload, collection, id, l)
        if (d?.slug) keys.add(pathOf(collection, l, d.slug))
      }
    for (const r of rows.filter((x) => keys.has(x.a) || keys.has(x.b)))
      changes.push({ doc: r.a, locale: r.locale, field: 'cannibalisation', before: r.a, after: r.b, status: 'alerte', note: `${r.reason} (${r.level})` })
    if (!changes.length) changes.push({ doc: `${ids.length} contenu(s)`, locale: '—', field: 'cannibalisation', before: '', after: 'aucun conflit', status: 'info' })
    return { changes, extra }
  }

  for (const id of ids) {
    const docKey = `${collection}/${id}`
    if (action === 'multilingual') {
      if (!TRANSLATION_COLLECTIONS.includes(collection as TCollection)) continue
      const s = await docStatus(payload, collection as TCollection, id)
      if (!s) continue
      for (const l of ['en', 'ar'] as const) {
        const c = summarize(s.fields[l])
        const t = await read(payload, collection, id, l)
        const problems = [c.missing ? `${c.missing} manquant(s)` : '', c.stale ? `${c.stale} obsolète(s)` : '', c['stale-manual'] ? `${c['stale-manual']} à revoir` : '', !t?.slug ? 'alias absent' : ''].filter(Boolean)
        changes.push({ doc: docKey, locale: l, field: 'traduction', before: `${s.fields[l].length} champs`, after: problems.join(' · ') || 'complet et à jour', status: problems.length ? 'alerte' : 'info' })
      }
      continue
    }
    for (const l of langs) {
      const d = await read(payload, collection, id, l)
      if (!d) continue
      const published = await isLive(payload, collection, id)
      // Pages performantes protégées (plan d'enrichissement) : jamais modifiées en masse
      const path = d.slug ? pathOf(collection, l, d.slug) : null
      const protectedPage = path
        ? (await payload.count({ collection: 'index-urls', where: { and: [{ or: [{ path: { equals: path } }, { path: { equals: encodeURI(path) } }] }, { enrichPriority: { equals: 'protect' } }] }, overrideAccess: true })).totalDocs > 0
        : false
      if (protectedPage && writes) {
        changes.push({ doc: docKey, locale: l, field: '—', before: '', after: '', status: 'ignoré', note: 'page performante protégée : aucune modification en masse (éditeur individuel uniquement)' })
        continue
      }
      const canWrite = writes && apply && (!published || opts.includePublished)
      const write = async (data: Record<string, unknown>) => {
        await payload.update({ collection, id, locale: l, draft: true, overrideAccess: true, data: { ...data, _status: 'draft' } as never })
      }
      try {
        if (action === 'slug') {
          const base = h1Of(d)
          if (!base) continue
          const proposed = suggestSlug(base, l)
          if (!proposed || proposed === d.slug) continue
          if (d.slug && !opts.overwrite) {
            changes.push({ doc: docKey, locale: l, field: 'alias', before: d.slug, after: proposed, status: 'ignoré', note: 'alias existant conservé (cocher « remplacer » pour l’appliquer ; une redirection 301 sera créée à la publication)' })
            continue
          }
          if (canWrite) await write({ slug: proposed })
          changes.push({ doc: docKey, locale: l, field: 'alias', before: d.slug ?? '', after: proposed, status: canWrite ? 'appliqué' : apply ? 'ignoré' : 'proposé', note: published ? 'contenu publié : 301 créée à la publication' : undefined })
        } else if (action === 'meta') {
          const hero = heroOf(d)
          const m = suggestMeta({ title: d.title || d.name, h1: d.h1 || hero?.title, intro: d.intro || hero?.lead || d.cardDescription, directAnswer: d.directAnswer, keyword: d.seo?.primaryKeyword, city: undefined }, l)
          const data: Record<string, string> = {}
          for (const [field, val] of [['title', m.title], ['description', m.description]] as const) {
            const cur = String(d.seo?.[field] ?? '')
            if (!val || val === cur) continue
            if (cur && !opts.overwrite) {
              changes.push({ doc: docKey, locale: l, field: `seo.${field}`, before: cur, after: val, status: 'ignoré', note: 'valeur existante conservée' })
              continue
            }
            data[field] = val
            changes.push({ doc: docKey, locale: l, field: `seo.${field}`, before: cur, after: val, status: canWrite ? 'appliqué' : apply ? 'ignoré' : 'proposé', note: `${val.length} car.` })
          }
          if (canWrite && Object.keys(data).length) await write({ seo: { ...(d.seo ?? {}), ...data } })
        } else if (action === 'geo') {
          const g = d.geo ?? {}
          const facts = await geoFacts(payload, collection, d, l)
          const questions = (Array.isArray(d.faqs) ? d.faqs : []).map((x: any) => String(x?.question ?? '').trim()).filter(Boolean).slice(0, 8)
          const proposal: Record<string, string | string[]> = { entities: facts.entities, geoArea: facts.geoArea, ...(questions.length ? { targetQuestions: questions } : {}) }
          const data: Record<string, unknown> = {}
          for (const [field, val] of Object.entries(proposal)) {
            const cur = g[field]
            const curText = Array.isArray(cur) ? cur.join(' · ') : String(cur ?? '')
            const valText = Array.isArray(val) ? val.join(' · ') : val
            if (!valText || valText === curText) continue
            if (curText && !opts.overwrite) {
              changes.push({ doc: docKey, locale: l, field: `geo.${field}`, before: curText, after: valText, status: 'ignoré', note: 'valeur existante conservée' })
              continue
            }
            data[field] = val
            changes.push({ doc: docKey, locale: l, field: `geo.${field}`, before: curText, after: valText, status: canWrite ? 'appliqué' : apply ? 'ignoré' : 'proposé', note: field === 'targetQuestions' ? 'questions reprises de la FAQ publiée' : 'déduit du CMS' })
          }
          if (canWrite && Object.keys(data).length) await write({ geo: { ...g, ...data } })
        } else if (action === 'keywords') {
          const k = await suggestKeywords(payload, h1Of(d), l, 5)
          const cur = String(d.seo?.primaryKeyword ?? '')
          const best = k[0]?.keyword
          if (!best) {
            changes.push({ doc: docKey, locale: l, field: 'mot-clé', before: cur, after: '', status: 'info', note: 'aucune donnée Keyword Planner pour ce sujet' })
            continue
          }
          const note = `suggestions : ${k.map((x) => `${x.keyword} (${x.volumeRange})`).join(' · ')}`
          if (cur && !opts.overwrite) {
            changes.push({ doc: docKey, locale: l, field: 'seo.primaryKeyword', before: cur, after: best, status: cur === best ? 'info' : 'ignoré', note })
            continue
          }
          if (canWrite) await write({ seo: { ...(d.seo ?? {}), primaryKeyword: best } })
          changes.push({ doc: docKey, locale: l, field: 'seo.primaryKeyword', before: cur, after: best, status: canWrite ? 'appliqué' : apply ? 'ignoré' : 'proposé', note })
        } else if (action === 'faq') {
          const f = await suggestFaq(payload, h1Of(d), l, collection === 'services' ? id : undefined)
          const qs = [...f.fromSearch, ...f.fromAi, ...f.library].map((x) => `${x.question} [${x.source}]`).slice(0, 6)
          changes.push({ doc: docKey, locale: l, field: 'FAQ', before: `${(d.faqs ?? []).length} question(s) liées`, after: qs.join(' | ') || 'aucune question recherchée trouvée', status: 'info', note: 'questions seulement : réponses rédigées par l’équipe' })
        } else if (action === 'audit') {
          const a = await auditDoc(payload, collection, d, l)
          const errors = a.checks.filter((c) => c.level === 'error').map((c) => c.label)
          const warnings = a.checks.filter((c) => c.level === 'warning').map((c) => c.label)
          changes.push({ doc: docKey, locale: l, field: `score ${a.score}/100`, before: errors.join(' ; '), after: warnings.join(' ; '), status: errors.length ? 'erreur' : warnings.length ? 'alerte' : 'info' })
        } else if (action === 'schema') {
          if (!published || !d.slug) {
            changes.push({ doc: docKey, locale: l, field: 'données structurées', before: '', after: '', status: 'info', note: 'contenu non publié : vérifiable après publication (ou via l’aperçu)' })
            continue
          }
          const path = pathOf(collection, l, d.slug)
          const r = await fetch(`${internalBase()}${encodeURI(path)}`, { redirect: 'manual' }).catch(() => null)
          if (!r || r.status !== 200) {
            changes.push({ doc: docKey, locale: l, field: 'données structurées', before: path, after: `HTTP ${r?.status ?? 'injoignable'}`, status: 'erreur' })
            continue
          }
          const html = await r.text()
          const types = new Set<string>()
          let invalid = 0
          for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
            try {
              const j = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
              const walk = (x: any) => {
                if (Array.isArray(x)) return x.forEach(walk)
                if (x && typeof x === 'object') {
                  if (x['@type']) [x['@type']].flat().forEach((t: string) => types.add(t))
                  if (x['@graph']) walk(x['@graph'])
                }
              }
              walk(j)
            } catch {
              invalid++
            }
          }
          const h1 = (html.match(/<h1[\s>]/g) ?? []).length
          const canonical = /<link rel="canonical"/.test(html)
          const missing = [!types.has('BreadcrumbList') && collection !== 'pages' ? 'BreadcrumbList' : '', (d.faqs?.length || heroOf(d)) && collection !== 'posts' && !types.has('FAQPage') && (d.faqs?.length ?? 0) > 0 ? 'FAQPage' : '', h1 !== 1 ? `${h1} H1` : '', !canonical ? 'canonical' : '', invalid ? `${invalid} JSON-LD invalide(s)` : ''].filter(Boolean)
          changes.push({ doc: docKey, locale: l, field: 'données structurées', before: [...types].join(', '), after: missing.length ? `manque : ${missing.join(', ')}` : 'complet', status: missing.length ? 'alerte' : 'info' })
        }
      } catch (e) {
        changes.push({ doc: docKey, locale: l, field: action, before: '', after: '', status: 'erreur', note: (e as Error).message })
      }
    }
  }
  return { changes, extra }
}

const can = (req: PayloadRequest, ...roles: Role[]) => hasRole(req.user as { roles?: Role[] }, ...roles)
const SEO: Role[] = ['admin', 'seo']
const READ: Role[] = ['admin', 'seo', 'editor', 'analyst']
const wrap = (fn: (req: PayloadRequest) => Promise<unknown>, roles: Role[]) => async (req: PayloadRequest) => {
  if (!can(req, ...roles)) return Response.json({ error: 'Accès refusé pour votre rôle' }, { status: 403 })
  try {
    return Response.json(await fn(req))
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 })
  }
}
const asColl = (v: unknown): Routable => {
  if (!ROUTABLE.includes(v as Routable)) throw new Error('Collection non prise en charge')
  return v as Routable
}

export const bulkEndpoints: Endpoint[] = [
  { path: '/seo-bulk/list', method: 'get', handler: wrap(async (req) => ({ actions: BULK_ACTIONS, docs: await listDocs(req.payload, asColl(req.searchParams.get('collection'))) }), READ) },
  {
    path: '/seo-bulk/run',
    method: 'post',
    handler: async (req: PayloadRequest) => {
      if (!req.user) return Response.json({ error: 'Non authentifié' }, { status: 401 })
      let b: Record<string, any> = {}
      try {
        b = ((await req.json?.()) ?? {}) as Record<string, any>
      } catch {
        return Response.json({ error: 'Requête invalide' }, { status: 400 })
      }
      const action = b.action as BulkAction
      if (!BULK_ACTIONS[action]) return Response.json({ error: 'Action inconnue' }, { status: 400 })
      // Simulation et rapports : lecture (SEO, rédaction, analyste) ; application : responsable SEO ou admin
      const apply = b.apply === true && BULK_ACTIONS[action].writes
      return wrap(async () => {
        const collection = asColl(b.collection)
        const ids = (Array.isArray(b.ids) ? b.ids : []).map(Number).filter(Boolean).slice(0, 300)
        if (!ids.length && action !== 'links') throw new Error('Aucun contenu sélectionné')
        const langs = (Array.isArray(b.locales) ? b.locales : []).filter((l: string) => locales.includes(l as Locale)) as Locale[]
        const r = await runBulk(req.payload, { collection, ids, locales: langs, action, apply, overwrite: b.overwrite === true, includePublished: b.includePublished === true })
        const counts = r.changes.reduce((a, c) => ((a[c.status] = (a[c.status] ?? 0) + 1), a), {} as Record<string, number>)
        await logAutomation(req.payload, {
          type: action === 'links' ? 'links' : 'seo-bulk',
          action: `${BULK_ACTIONS[action].label}${apply ? '' : ' (simulation)'}`,
          mode: apply ? 'application' : 'simulation',
          status: counts['erreur'] ? 'partial' : 'ok',
          user: (req.user as { id?: number } | null)?.id ?? null,
          scope: `${collection} · ${ids.length} contenu(s) · ${langs.join('+') || 'fr+en+ar'}${b.overwrite ? ' · remplacement' : ''}${b.includePublished ? ' · publiés inclus (brouillons)' : ''}`,
          counts,
          details: r.changes.filter((c) => c.status === 'appliqué').slice(0, 500),
          errors: r.changes.filter((c) => c.status === 'erreur'),
        })
        return { apply, counts, changes: r.changes }
      }, apply ? SEO : READ)(req)
    },
  },
]
