import crypto from 'node:crypto'
import type { Field, Payload } from 'payload'
import type { Locale } from '../i18n/config'
import { loadGlossary, suggestSlug, translateText, translationConfigured, translationProvider, type GlossaryEntry } from './seoAssistant'

/**
 * Traduction intelligente FR → EN / AR.
 * - Chaque champ texte localisé est suivi dans la « Mémoire de traduction » : empreinte du texte FR au moment de la
 *   traduction et empreinte du texte traduit.
 * - Obsolète = le FR a changé depuis. Retouchée = le texte traduit a été modifié à la main depuis. Validée = marquée
 *   à la main. Une traduction retouchée ou validée n'est JAMAIS écrasée : elle est signalée « à revoir ».
 * - Seuls les champs manquants ou obsolètes (non retouchés) sont retraduits, en brouillon « à relire ».
 * - Jamais traduits : alias (proposés à partir du titre traduit), mots-clés, URL, adresses, listes de choix.
 */
export const TRANSLATION_COLLECTIONS = ['services', 'cities', 'local-services', 'sectors', 'pages', 'posts', 'faqs', 'service-categories'] as const
export type TCollection = (typeof TRANSLATION_COLLECTIONS)[number]
export type TargetLocale = 'en' | 'ar'
const TARGETS: TargetLocale[] = ['en', 'ar']
const SKIP = new Set(['slug', 'primaryKeyword', 'secondaryKeywords', 'keyword', 'url', 'href', 'email', 'phone', 'whatsapp', 'icon', 'anchor', 'canonical', 'videoUrl', 'mapUrl'])
const hasReview = new Set<string>(['services', 'local-services', 'pages', 'cities'])

type Leaf = { kind: 'text' | 'rich'; value: unknown; plain: string }
export const hash = (s: string) => crypto.createHash('sha1').update(s.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 16)
const lexicalText = (v: any): string[] => {
  const out: string[] = []
  const walk = (n: any) => {
    if (!n || typeof n !== 'object') return
    if (n.type === 'text' && typeof n.text === 'string') out.push(n.text)
    for (const c of n.children ?? []) walk(c)
    if (n.root) walk(n.root)
  }
  walk(v)
  return out
}

/** Champs texte localisés d'un document, à partir de la définition de la collection (chemins stables par position). */
export function extractLeaves(fields: Field[], data: any, prefix = '', inLocalized = false, out = new Map<string, Leaf>()) {
  if (!data || typeof data !== 'object') return out
  for (const f of fields as any[]) {
    if (f.type === 'tabs') {
      for (const t of f.tabs) t.name ? extractLeaves(t.fields, data[t.name], `${prefix}${t.name}.`, inLocalized || !!t.localized, out) : extractLeaves(t.fields, data, prefix, inLocalized, out)
      continue
    }
    if (f.type === 'row' || f.type === 'collapsible') {
      extractLeaves(f.fields, data, prefix, inLocalized, out)
      continue
    }
    if (!f.name || SKIP.has(f.name) || f.admin?.hidden) continue
    const loc = inLocalized || !!f.localized
    const v = data[f.name]
    const path = `${prefix}${f.name}`
    if ((f.type === 'text' || f.type === 'textarea') && loc && !f.hasMany) {
      if (typeof v === 'string' && v.trim() && !/^(https?:|mailto:|tel:|\/)/.test(v.trim())) out.set(path, { kind: 'text', value: v, plain: v })
    } else if (f.type === 'richText' && loc) {
      const plain = lexicalText(v).join(' ').trim()
      if (plain) out.set(path, { kind: 'rich', value: v, plain })
    } else if (f.type === 'group') {
      extractLeaves(f.fields, v, `${path}.`, loc, out)
    } else if (f.type === 'array' && Array.isArray(v)) {
      v.forEach((row, i) => extractLeaves(f.fields, row, `${path}.${i}.`, loc, out))
    } else if (f.type === 'blocks' && Array.isArray(v)) {
      v.forEach((row, i) => {
        const b = (f.blocks as any[]).find((x) => x.slug === row?.blockType)
        if (b) extractLeaves(b.fields, row, `${path}.${i}.`, loc, out)
      })
    }
  }
  return out
}

const getAt = (o: any, p: string[]) => p.reduce((a, k) => (a == null ? a : a[k]), o)
const stripIds = (v: any): any => (Array.isArray(v) ? v.map(stripIds) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'id').map(([k, x]) => [k, stripIds(x)])) : v)
/** Écrit une valeur dans le document cible ; une ligne de tableau/section absente est recréée à partir de la ligne FR. */
function setAt(target: any, fr: any, path: string, value: unknown) {
  const parts = path.split('.')
  let t = target
  let f = fr
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i]
    const isIdx = /^\d+$/.test(parts[i + 1])
    f = f?.[k]
    if (t[k] == null) t[k] = isIdx ? [] : {}
    if (Array.isArray(t[k]) && isIdx) {
      const idx = Number(parts[i + 1])
      while (t[k].length <= idx) t[k].push(stripIds(f?.[t[k].length] ?? {}))
    }
    t = t[k]
  }
  t[parts[parts.length - 1]] = value
}
async function translateRich(v: any, to: Locale, glossary: GlossaryEntry[]) {
  const copy = stripIds(JSON.parse(JSON.stringify(v)))
  const walk = async (n: any) => {
    if (!n || typeof n !== 'object') return
    if (n.type === 'text' && typeof n.text === 'string' && n.text.trim()) n.text = await translateText(n.text, 'fr', to, glossary)
    for (const c of n.children ?? []) await walk(c)
    if (n.root) await walk(n.root)
  }
  await walk(copy)
  return copy
}

export type FieldStatus = 'missing' | 'up-to-date' | 'stale' | 'stale-manual' | 'manual' | 'untracked'
export type FieldRow = { path: string; fr: string; target: string; status: FieldStatus }
type Mem = { id: number; path: string; locale: TargetLocale; sourceHash: string; targetHash?: string | null; origin: 'auto' | 'manual'; translatedAt?: string }
const docKey = (c: string, id: number | string) => `${c}:${id}`

async function readDoc(payload: Payload, collection: TCollection, id: number, locale: Locale) {
  return (await payload.findByID({ collection, id, locale, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never }).catch(() => null)) as any
}
async function memories(payload: Payload, key: string): Promise<Mem[]> {
  return (await payload.find({ collection: 'translation-memory', where: { docKey: { equals: key } }, limit: 5000, depth: 0, overrideAccess: true, pagination: false })).docs as unknown as Mem[]
}

/** État de traduction d'un document, champ par champ, pour EN et AR. */
export async function docStatus(payload: Payload, collection: TCollection, id: number) {
  const fields = payload.collections[collection].config.fields
  const fr = await readDoc(payload, collection, id, 'fr')
  if (!fr) return null
  const frLeaves = extractLeaves(fields, fr)
  const mem = await memories(payload, docKey(collection, id))
  const out: Record<TargetLocale, FieldRow[]> = { en: [], ar: [] }
  const docs: Record<string, any> = { fr }
  for (const l of TARGETS) {
    const t = await readDoc(payload, collection, id, l)
    docs[l] = t
    const tLeaves = extractLeaves(fields, t ?? {})
    for (const [path, leaf] of frLeaves) {
      const tg = tLeaves.get(path)
      const m = mem.find((x) => x.locale === l && x.path === path)
      let status: FieldStatus
      if (!tg) status = 'missing'
      else if (!m) status = 'untracked'
      else {
        const edited = m.origin === 'manual' || (m.targetHash && m.targetHash !== hash(tg.plain))
        if (m.sourceHash === hash(leaf.plain)) status = edited ? 'manual' : 'up-to-date'
        else status = edited ? 'stale-manual' : 'stale'
      }
      out[l].push({ path, fr: leaf.plain, target: tg?.plain ?? '', status })
    }
  }
  const title = fr.title ?? fr.name ?? fr.question ?? fr.h1 ?? `#${id}`
  const live = (await payload.db.findOne({ collection: collection as never, where: { id: { equals: id } } }).catch(() => null)) as { _status?: string } | null
  return { collection, id, title: String(title), status: (live?._status ?? fr._status) as string | undefined, fields: out, frLeaves, docs, mem }
}

export const summarize = (rows: FieldRow[]) =>
  rows.reduce((a, r) => ((a[r.status] = (a[r.status] ?? 0) + 1), a), {} as Partial<Record<FieldStatus, number>>)

/** Liste des contenus d'une collection avec leurs compteurs EN / AR (vue « Traductions »). */
export async function collectionStatus(payload: Payload, collection: TCollection) {
  const docs = (await payload.find({ collection, limit: 500, depth: 0, draft: true, overrideAccess: true, pagination: false, locale: 'fr', select: { id: true } as never })).docs as unknown as { id: number }[]
  const rows = []
  for (const d of docs) {
    const s = await docStatus(payload, collection, d.id as number)
    if (s) rows.push({ collection, id: s.id, title: s.title, status: s.status, total: s.fields.en.length, en: summarize(s.fields.en), ar: summarize(s.fields.ar) })
  }
  return rows
}

type PlanItem = { path: string; fr: string; current: string; action: 'translate' | 'review' ; reason: string }
export type RunResult = {
  collection: TCollection
  id: number
  locale: TargetLocale
  plan: PlanItem[]
  applied: string[]
  errors: { path: string; error: string }[]
  slug?: string
}

/**
 * Retraduit uniquement ce qui doit l'être (manquant, obsolète non retouché). Simulation par défaut (apply = false) :
 * renvoie le plan sans rien écrire. Application : brouillon « à relire » dans la langue cible, jamais publié.
 */
export async function runTranslation(payload: Payload, collection: TCollection, id: number, locale: TargetLocale, opts: { apply?: boolean; includeMissing?: boolean; paths?: string[]; force?: boolean; glossary?: GlossaryEntry[] } = {}): Promise<RunResult> {
  const s = await docStatus(payload, collection, id)
  if (!s) throw new Error(`${collection}/${id} introuvable`)
  const includeMissing = opts.includeMissing !== false
  const plan: PlanItem[] = []
  for (const r of s.fields[locale]) {
    if (opts.paths && !opts.paths.includes(r.path)) continue
    if (r.status === 'missing' && includeMissing) plan.push({ path: r.path, fr: r.fr, current: '', action: 'translate', reason: 'traduction manquante' })
    else if (r.status === 'stale') plan.push({ path: r.path, fr: r.fr, current: r.target, action: 'translate', reason: 'texte FR modifié depuis la traduction automatique' })
    // Retraduction explicite d'un champ validé à la main : seulement si l'utilisateur l'a choisi (force + chemins)
    else if (opts.force && opts.paths && ['stale-manual', 'manual', 'untracked', 'up-to-date'].includes(r.status)) plan.push({ path: r.path, fr: r.fr, current: r.target, action: 'translate', reason: 'retraduction demandée explicitement' })
    else if (r.status === 'stale-manual') plan.push({ path: r.path, fr: r.fr, current: r.target, action: 'review', reason: 'texte FR modifié ; traduction validée ou retouchée à la main : non écrasée, à revoir' })
  }
  const target = JSON.parse(JSON.stringify(s.docs[locale] ?? {}))
  const needsSlug = !target.slug && 'slug' in (s.docs.fr ?? {})
  const result: RunResult = { collection, id, locale, plan, applied: [], errors: [] }
  if (!opts.apply) {
    if (needsSlug) result.slug = '(proposé à partir du titre traduit)'
    return result
  }
  if (!translationConfigured()) throw new Error(translationProvider() === 'claude-code' ? 'Traductions préparées par Claude Code puis importées après validation : pas de traduction automatique ici (utilisez la simulation pour voir les champs à traduire).' : 'Moteur de traduction non configuré : utilisez la simulation, ou configurez le fournisseur choisi.')
  const glossary = opts.glossary ?? (await loadGlossary(payload))
  const tops = new Set<string>()
  const memWrites: { path: string; source: string; translated: string }[] = []
  for (const p of plan.filter((x) => x.action === 'translate')) {
    const leaf = s.frLeaves.get(p.path)!
    try {
      const value = leaf.kind === 'rich' ? await translateRich(leaf.value, locale, glossary) : await translateText(String(leaf.value), 'fr', locale, glossary)
      setAt(target, s.docs.fr, p.path, value)
      tops.add(p.path.split('.')[0])
      memWrites.push({ path: p.path, source: leaf.plain, translated: leaf.kind === 'rich' ? lexicalText(value).join(' ') : String(value) })
      result.applied.push(p.path)
    } catch (e) {
      result.errors.push({ path: p.path, error: (e as Error).message })
    }
  }
  const title = getAt(target, ['h1']) || getAt(target, ['title']) || getAt(target, ['name'])
  if (needsSlug && title) {
    target.slug = suggestSlug(String(title), locale)
    tops.add('slug')
    result.slug = target.slug
  }
  if (tops.size) {
    const data: Record<string, unknown> = Object.fromEntries([...tops].map((k) => [k, stripIds(target[k])]))
    await payload.update({ collection, id, locale, draft: true, overrideAccess: true, data: { ...data, ...(hasReview.has(collection) ? { review: 'to-review' } : {}), _status: 'draft' } as never })
    for (const w of memWrites) await upsertMemory(payload, docKey(collection, id), locale, w.path, { sourceHash: hash(w.source), targetHash: hash(w.translated), origin: 'auto', provider: translationProvider(), sourceText: w.source.slice(0, 2000) })
  }
  return result
}

async function upsertMemory(payload: Payload, key: string, locale: TargetLocale, path: string, data: Record<string, unknown>) {
  const ex = await payload.find({ collection: 'translation-memory', where: { and: [{ docKey: { equals: key } }, { locale: { equals: locale } }, { path: { equals: path } }] }, limit: 1, depth: 0, overrideAccess: true })
  const full = { ...data, translatedAt: new Date().toISOString() }
  if (ex.docs[0]) await payload.update({ collection: 'translation-memory', id: ex.docs[0].id, data: full as never, overrideAccess: true })
  else await payload.create({ collection: 'translation-memory', data: { docKey: key, locale, path, ...full } as never, overrideAccess: true })
}

/** Marque des traductions comme validées à la main (elles ne seront plus jamais écrasées automatiquement). */
export async function markValidated(payload: Payload, collection: TCollection, id: number, locale: TargetLocale, paths?: string[]) {
  const s = await docStatus(payload, collection, id)
  if (!s) return 0
  let n = 0
  for (const r of s.fields[locale]) {
    if (!r.target || (paths && !paths.includes(r.path))) continue
    await upsertMemory(payload, docKey(collection, id), locale, r.path, { sourceHash: hash(r.fr), targetHash: hash(r.target), origin: 'manual', provider: 'humain', sourceText: r.fr.slice(0, 2000) })
    n++
  }
  return n
}

/**
 * Initialise le suivi des traductions humaines existantes (champs traduits mais encore jamais suivis) : elles sont
 * marquées « validées à la main » avec l'empreinte FR actuelle. Toute modification FR ultérieure les signalera.
 */
export async function baseline(payload: Payload, collections: readonly TCollection[] = TRANSLATION_COLLECTIONS) {
  let n = 0
  for (const c of collections) {
    const docs = (await payload.find({ collection: c, limit: 500, depth: 0, draft: true, overrideAccess: true, pagination: false, select: { id: true } as never })).docs as unknown as { id: number }[]
    for (const d of docs) {
      const s = await docStatus(payload, c, d.id as number)
      if (!s) continue
      for (const l of TARGETS)
        for (const r of s.fields[l])
          if (r.status === 'untracked') {
            await upsertMemory(payload, docKey(c, d.id as number), l, r.path, { sourceHash: hash(r.fr), targetHash: hash(r.target), origin: 'manual', provider: 'existant (humain)', sourceText: r.fr.slice(0, 2000) })
            n++
          }
    }
  }
  return n
}

/** Journal des automatisations. */
export async function logAutomation(payload: Payload, entry: { type: string; action: string; mode?: 'simulation' | 'application'; status?: 'ok' | 'partial' | 'error'; user?: number | null; scope?: string; counts?: unknown; details?: unknown; errors?: unknown }) {
  await payload.create({ collection: 'automation-logs', data: entry as never, overrideAccess: true }).catch(() => null)
}
