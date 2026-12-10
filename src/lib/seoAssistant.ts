/**
 * Hooked OS — automatisations SEO / GEO natives (sans API payante) :
 * alias, title/meta, mots-clés, FAQ, traduction (LibreTranslate auto-hébergé, optionnel), audit avant publication,
 * collisions d'URL, cannibalisation, redirections 301 automatiques, état du sitemap, des images et du hreflang.
 * Les suggestions ne publient jamais rien : elles remplissent le formulaire ou écrivent un brouillon « à relire ».
 */
import type { CollectionAfterChangeHook, CollectionBeforeChangeHook, Payload } from 'payload'
import { APIError } from 'payload'
import { locales, systemPages, type Locale } from '@/i18n/config'

export type Routable = 'services' | 'cities' | 'local-services' | 'sectors' | 'pages' | 'posts'
export const ROUTABLE: Routable[] = ['services', 'cities', 'local-services', 'sectors', 'pages', 'posts']
export const pathOf = (collection: Routable, locale: Locale, slug: string) =>
  collection === 'posts' ? `/${locale}/blog/${slug}` : `/${locale}/${slug}`

/* ------------------------------------------------------------------ Alias */
const AR_DIACRITICS = /[ً-ٰٟۖ-ۭ]/g
export function suggestSlug(text: string, locale: Locale): string {
  let s = (text || '').trim().toLowerCase()
  if (locale === 'ar') s = s.replace(AR_DIACRITICS, '').replace(/[إأآ]/g, 'ا').replace(/ة(?=\s|$)/g, 'ة')
  else s = s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`]/g, '-')
  // stop words courts pour des alias lisibles
  const stop: Record<Locale, RegExp> = {
    fr: /\b(le|la|les|de|des|du|un|une|et|en|au|aux|pour|a|l|d)\b/g,
    en: /\b(the|a|an|of|and|for|in|to)\b/g,
    ar: /(^|\s)(في|من|على|و)(?=\s|$)/g,
  }
  s = s.replace(stop[locale], ' ').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-')
  return s.split('-').slice(0, 8).join('-')
}

/* ------------------------------------------------------------------ Title / meta */
const SUFFIX = ' | Hooked Agency'
const CTA: Record<Locale, string> = { fr: 'Demandez un devis.', en: 'Request a quote.', ar: 'اطلب عرض سعر.' }
const MA: Record<Locale, string> = { fr: 'au Maroc', en: 'in Morocco', ar: 'في المغرب' }
const cut = (s: string, max: number) => {
  if (s.length <= max) return s
  const c = s.slice(0, max - 1)
  return c.slice(0, Math.max(c.lastIndexOf(' '), max - 20)).replace(/[,;:\s]+$/, '') + '…'
}
export function suggestMeta(d: { title?: string; h1?: string; intro?: string; directAnswer?: string; description?: string; keyword?: string; city?: string }, locale: Locale) {
  const base = (d.h1 || d.title || '').replace(/\s+/g, ' ').trim()
  const CITY = /casablanca|rabat|marrakech|tanger|tangier|agadir|dakhla|fès|fes|maroc|morocco|المغرب|الدار البيضاء|الرباط|مراكش|طنجة|أكادير|الداخلة/i
  const geo = d.city || CITY.test(base) ? '' : ` ${MA[locale]}`
  let title = `${base}${geo}`
  if ((title + SUFFIX).length <= 65) title += SUFFIX
  else if ((title + ' | Hooked').length <= 65) title += ' | Hooked'
  else title = cut(title, 65)
  let src = (d.description || d.directAnswer || d.intro || '').replace(/\s+/g, ' ').trim()
  // Description trop courte : on la complète par le sujet de la page (cible 110–165 caractères)
  if (src.length < 90) src = [`${base}${geo}`, src].filter(Boolean).join(' : ')
  let desc = cut(src, 165 - CTA[locale].length - 1)
  if (desc.length + CTA[locale].length + 1 <= 165) desc = `${desc.replace(/…$/, '').replace(/[.\s]+$/, '')}. ${CTA[locale]}`
  const kwIn = !d.keyword || d.keyword.toLowerCase().split(/\s+/).filter((w) => w.length > 3).every((w) => desc.toLowerCase().includes(w))
  return { title, description: desc, checks: { titleLength: title.length, descriptionLength: desc.length, keywordInDescription: kwIn } }
}

/* ------------------------------------------------------------------ Mots-clés */
const RANK: Record<string, number> = { '0 – 10': 0, '10 – 100': 1, '100 – 1 000': 2, '1 000 – 10 000': 3, '10 000 – 100 000': 4 }
const STOP = new Set(['pour', 'les', 'des', 'une', 'avec', 'dans', 'sur', 'aux', 'maroc', 'test', 'for', 'the', 'and', 'with', 'morocco', 'في', 'من', 'على', 'إلى', 'المغرب', 'hooked', 'agency'])
/** Mots utiles d'une requête, réduits à une racine courte (dentaires → dent, cliniques → clin) pour rapprocher les formes proches. */
export const topicTokens = (q: string) =>
  [...new Set(q.toLowerCase().replace(/\[[^\]]*\]/g, ' ').split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 2 && !STOP.has(t)).map((t) => (t.length >= 7 ? t.slice(0, 4) : t.replace(/[sx]$/, ''))))].slice(0, 5)
const hasWord = (kw: string, t: string) => new RegExp(`(^|[^\\p{L}])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'iu').test(kw)
export async function suggestKeywords(payload: Payload, q: string, locale: Locale, limit = 15) {
  const tokens = topicTokens(q)
  if (!tokens.length) return []
  const docs = (await payload.find({
    collection: 'keywords',
    where: { and: [{ language: { equals: locale } }, { or: tokens.map((t) => ({ keyword: { like: t } })) }] },
    limit: 3000, depth: 0, overrideAccess: true,
    select: { keyword: true, volumeRange: true, cpc: true, intent: true, targetUrl: true } as never,
  })).docs as any[]
  // Poids d'un mot = rareté : « dent » (3 mots-clés) pèse plus que « seo » (1 500 mots-clés)
  const freq = Object.fromEntries(tokens.map((t) => [t, docs.filter((k) => hasWord(k.keyword, t)).length || 1]))
  return docs
    .map((k) => {
      const hit = tokens.filter((t) => hasWord(k.keyword, t))
      return { keyword: k.keyword, volumeRange: k.volumeRange ?? '—', rank: RANK[k.volumeRange] ?? -1, match: hit.length, score: hit.reduce((a, t) => a + 1 / Math.log2(1 + freq[t]), 0), cpc: k.cpc ?? null, intent: k.intent ?? null, targetUrl: k.targetUrl ?? null }
    })
    .filter((k, i, a) => k.match > 0 && a.findIndex((x) => x.keyword === k.keyword) === i)
    .sort((a, b) => b.score - a.score || b.rank - a.rank || (b.cpc ?? 0) - (a.cpc ?? 0))
    .slice(0, limit)
}

/* ------------------------------------------------------------------ FAQ */
const QUESTION: Record<Locale, RegExp> = {
  fr: /^(comment|combien|pourquoi|quel|quelle|quels|quelles|qu.est|c.est quoi|est-ce|faut-il|prix|tarif)/i,
  en: /^(how|what|why|which|is|are|can|does|cost|price|best)/i,
  ar: /^(كيف|كم|لماذا|ما|ماذا|هل|أفضل|افضل|سعر|اسعار)/,
}
export async function suggestFaq(payload: Payload, q: string, locale: Locale, serviceId?: number) {
  // Questions réellement recherchées ET liées au sujet : au moins deux mots du sujet, ou le plus rare
  const all = await suggestKeywords(payload, q, locale, 400)
  const best = all[0]?.score ?? 0
  const kws = all.filter((k) => QUESTION[locale].test(k.keyword) && (k.match >= 2 || k.score >= best * 0.8)).slice(0, 6)
  const prompts = serviceId
    ? (await payload.find({ collection: 'ai-prompts', where: { and: [{ language: { equals: locale } }, { service: { equals: serviceId } }] }, limit: 30, depth: 0, overrideAccess: true })).docs
    : []
  const central = (await payload.find({ collection: 'faqs', locale, limit: 200, depth: 0, overrideAccess: true })).docs as any[]
  const tokens = topicTokens(q)
  return {
    fromSearch: kws.map((k) => ({ question: k.keyword.charAt(0).toUpperCase() + k.keyword.slice(1) + (locale === 'ar' ? '؟' : ' ?'), source: `Keyword Planner (${k.volumeRange})` })),
    fromAi: prompts.slice(0, 6).map((p: any) => ({ question: p.prompt, source: `Prompt IA suivi (${p.intentType ?? 'suggestion'})` })),
    library: central.filter((f) => tokens.filter((t) => hasWord(String(f.question ?? ''), t)).length >= Math.min(2, tokens.length)).slice(0, 6).map((f) => ({ id: f.id, question: f.question, source: 'Bibliothèque FAQ centrale' })),
    note: 'Questions seulement : la réponse est rédigée et validée par l’équipe (aucune réponse générée sans relecture).',
  }
}

/* ------------------------------------------------------------------ Traduction (LibreTranslate auto-hébergé) */
export const translationConfigured = () => Boolean(process.env.LIBRETRANSLATE_URL)
export async function translateText(text: string, from: Locale, to: Locale): Promise<string> {
  const url = process.env.LIBRETRANSLATE_URL
  if (!url) throw new APIError('Traduction automatique non configurée (LIBRETRANSLATE_URL) : service gratuit auto-hébergé à installer sur le VPS.', 501)
  const r = await fetch(`${url.replace(/\/$/, '')}/translate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ q: text, source: from, target: to, format: 'text', api_key: process.env.LIBRETRANSLATE_KEY || undefined }),
  })
  if (!r.ok) throw new APIError(`Traduction indisponible (${r.status})`, 502)
  return ((await r.json()) as { translatedText: string }).translatedText
}
const TRANSLATABLE: Record<Routable, string[]> = {
  services: ['title', 'h1', 'cardDescription', 'intro', 'directAnswer', 'seo.title', 'seo.description'],
  cities: ['name', 'intro', 'seo.title', 'seo.description'],
  'local-services': ['h1', 'intro', 'directAnswer', 'seo.title', 'seo.description'],
  sectors: ['name', 'description', 'h1', 'intro', 'approach', 'seo.title', 'seo.description'],
  pages: ['title', 'seo.title', 'seo.description'],
  posts: ['title', 'excerpt', 'seo.title', 'seo.description'],
}
const get = (o: any, p: string): any => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o)
const set = (o: any, p: string, v: any) => {
  const k = p.split('.')
  let c = o
  for (const x of k.slice(0, -1)) c = c[x] ??= {}
  c[k.at(-1)!] = v
}
/** Traduit les champs VIDES de la langue cible à partir du FR et enregistre un brouillon « à relire ». */
export async function translateDoc(payload: Payload, collection: Routable, id: number, to: Locale) {
  const fr = (await payload.findByID({ collection, id, locale: 'fr', draft: true, depth: 0, overrideAccess: true })) as any
  const cur = (await payload.findByID({ collection, id, locale: to, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as any
  const data: any = {}
  const done: string[] = []
  for (const f of TRANSLATABLE[collection]) {
    const src = get(fr, f)
    if (typeof src === 'string' && src && !get(cur, f)) {
      set(data, f, await translateText(src, 'fr', to))
      done.push(f)
    }
  }
  if (!get(cur, 'slug') && (get(data, 'title') || get(data, 'name') || get(data, 'h1'))) {
    data.slug = suggestSlug(get(data, 'h1') || get(data, 'title') || get(data, 'name'), to)
    done.push('slug')
  }
  if (!done.length) return { translated: [] }
  if (data.seo) data.seo = { ...(cur.seo ?? {}), ...data.seo }
  await payload.update({ collection, id, locale: to, draft: true, overrideAccess: true, data: { ...data, ...(collection === 'services' || collection === 'local-services' ? { review: 'to-review' } : {}), _status: 'draft' } as never })
  return { translated: done }
}

/* ------------------------------------------------------------------ Collisions d'URL */
export async function slugConflicts(payload: Payload, collection: Routable, id: number | undefined, locale: Locale, slug: string) {
  const out: string[] = []
  const sys = Object.entries(systemPages).find(([, v]) => (v as Record<Locale, string>)[locale] === slug)
  if (sys && collection !== 'posts') out.push(`page système « ${sys[0]} »`)
  for (const c of ROUTABLE) {
    if ((c === 'posts') !== (collection === 'posts')) continue // /blog/… et /… sont des espaces distincts
    const r = await payload.find({ collection: c, locale, draft: true, where: { slug: { equals: slug } }, limit: 3, depth: 0, overrideAccess: true })
    for (const d of r.docs) if (!(c === collection && d.id === id)) out.push(`${c}/${d.id}`)
  }
  return out
}

/* ------------------------------------------------------------------ Audit avant publication */
export type Check = { level: 'error' | 'warning' | 'ok'; label: string }
const GEO_TYPES: Routable[] = ['services', 'local-services', 'cities']
export async function auditDoc(payload: Payload, collection: Routable, docIn: any, locale: Locale): Promise<{ score: number; checks: Check[] }> {
  const checks: Check[] = []
  let doc = docIn
  const title = doc.title ?? doc.name ?? doc.h1
  const push = (ok: boolean, level: 'error' | 'warning', label: string) => checks.push({ level: ok ? 'ok' : level, label })
  push(!!title, 'error', 'Titre renseigné')
  // Page Builder : H1 et image dans le bloc Hero ; un seul H1 ; aucun texte d'exemple du modèle
  const layout: any[] = Array.isArray(doc.layout) ? doc.layout : []
  if (collection === 'pages') {
    const heroes = layout.filter((b) => b?.blockType === 'hero')
    push(heroes.length === 1, 'error', heroes.length === 1 ? 'Un seul H1 (bloc Hero)' : `${heroes.length} bloc(s) Hero : un seul H1 attendu`)
    if (heroes[0]?.title) doc = { ...doc, h1: heroes[0].title, image: doc.image ?? heroes[0].image ?? layout.find((b) => b?.blockType === 'media')?.image }
    const placeholders = JSON.stringify(layout).match(/\[(?=[^\]]*[\p{L}…])[^\]\["{}]{1,40}\]/gu) ?? []
    push(!placeholders.length, 'error', placeholders.length ? `Texte d’exemple du modèle à remplacer : ${[...new Set(placeholders)].slice(0, 3).join(', ')}` : 'Aucun texte d’exemple du modèle')
    const faqBlock = layout.find((b) => b?.blockType === 'faq')
    if (faqBlock) push((faqBlock.items ?? []).length + (faqBlock.faqs ?? []).length >= 2, 'warning', 'Bloc FAQ : au moins 2 questions')
  }
  push(!!doc.slug, 'error', 'Alias (slug) renseigné')
  if (doc.slug) {
    const conflicts = await slugConflicts(payload, collection, doc.id, locale, doc.slug)
    push(!conflicts.length, 'error', conflicts.length ? `Alias déjà utilisé : ${conflicts.join(', ')}` : 'Alias unique (aucune collision d’URL)')
  }
  const t = doc.seo?.title as string | undefined
  const m = doc.seo?.description as string | undefined
  push(!t || t.length <= 65, 'warning', t ? `Title ${t.length} car. (≤ 65)` : 'Title généré automatiquement')
  push(!m || (m.length >= 110 && m.length <= 165), 'warning', m ? `Meta ${m.length} car. (110–165)` : 'Meta générée automatiquement')
  push(!!doc.seo?.primaryKeyword || collection === 'pages' || collection === 'posts', 'warning', 'Mot-clé principal')
  if (doc.seo?.primaryKeyword && (doc.h1 || title)) {
    const k = String(doc.seo.primaryKeyword).toLowerCase().split(/\s+/).filter((w: string) => w.length > 3)
    const h = String(doc.h1 || title).toLowerCase()
    push(k.some((w: string) => h.includes(w)), 'warning', 'Mot-clé présent dans le H1')
  }
  if (GEO_TYPES.includes(collection)) push(!!doc.directAnswer || collection === 'cities', 'warning', 'Réponse directe (GEO) renseignée')
  if ('faqs' in doc) push((doc.faqs ?? []).length >= 2, 'warning', 'Au moins 2 FAQ propres (FAQPage)')
  const img = doc.heroImage ?? doc.image ?? doc.seo?.ogImage
  push(!!img, 'warning', 'Illustration / image de partage')
  // Autres langues : nécessaires au hreflang
  const others = locales.filter((l) => l !== locale)
  if (doc.id) {
    const miss: string[] = []
    for (const l of others) {
      const d = (await payload.findByID({ collection, id: doc.id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never }).catch(() => null)) as any
      if (!d?.slug) miss.push(l.toUpperCase())
    }
    push(!miss.length, 'warning', miss.length ? `Version(s) manquante(s) : ${miss.join(', ')} (hreflang incomplet)` : 'FR / EN / AR présents (hreflang réciproque)')
  }
  const ok = checks.filter((c) => c.level === 'ok').length
  return { score: Math.round((ok / checks.length) * 100), checks }
}

/** Bloque la publication si une erreur critique est détectée (titre ou alias manquant, collision d'URL). */
export const prePublishAudit = (collection: Routable): CollectionBeforeChangeHook => async ({ data, originalDoc, req, operation }) => {
  if (process.env.SEO_AUDIT_BLOCKING === 'off') return data
  if (data?._status !== 'published' || req.context?.skipSeoAudit) return data
  const locale = (req.locale as Locale) || 'fr'
  if (!locales.includes(locale)) return data
  const doc = { ...(originalDoc ?? {}), ...data, id: originalDoc?.id }
  const { checks } = await auditDoc(req.payload, collection, doc, locale)
  const errors = checks.filter((c) => c.level === 'error')
  if (errors.length) throw new APIError(`Audit avant publication (${operation}) : ${errors.map((e) => e.label).join(' ; ')}`, 400, undefined, true)
  return data
}

/* ------------------------------------------------------------------ Redirections 301 automatiques */
export const autoRedirect = (collection: Routable): CollectionAfterChangeHook => async ({ doc, previousDoc, req }) => {
  const locale = (req.locale as Locale) || 'fr'
  if (!locales.includes(locale)) return doc
  // uniquement si la version PUBLIÉE change d'alias (un brouillon ne crée pas de redirection)
  if (doc._status !== 'published' || previousDoc?._status !== 'published') return doc
  const before = previousDoc?.slug
  const after = doc.slug
  if (!before || !after || before === after) return doc
  const from = pathOf(collection, locale, before)
  const to = pathOf(collection, locale, after)
  try {
    const existing = await req.payload.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1, depth: 0, overrideAccess: true, req })
    if (existing.docs[0]) await req.payload.update({ collection: 'redirects', id: existing.docs[0].id, data: { to, type: '301' }, overrideAccess: true, req })
    else await req.payload.create({ collection: 'redirects', data: { from, to, type: '301' }, overrideAccess: true, req })
    // chaînes : toute redirection qui pointait vers l'ancien chemin pointe maintenant vers le nouveau
    const chain = await req.payload.find({ collection: 'redirects', where: { to: { equals: from } }, limit: 100, depth: 0, overrideAccess: true, req })
    for (const r of chain.docs) await req.payload.update({ collection: 'redirects', id: r.id, data: { to }, overrideAccess: true, req })
  } catch (e) {
    req.payload.logger.error(`Redirection automatique ${from} → ${to} : ${(e as Error).message}`)
  }
  return doc
}

/* ------------------------------------------------------------------ Cannibalisation */
const BRAND = /^(hooked|agency|agence|maroc|morocco|المغرب|في|au|in|the|des|les|pour|for)$/u
const words = (s: string) => new Set(String(s || '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2 && !BRAND.test(w)))
const jaccard = (a: Set<string>, b: Set<string>) => {
  let i = 0
  for (const x of a) if (b.has(x)) i++
  return i / (a.size + b.size - i || 1)
}
export async function cannibalisation(payload: Payload) {
  const rows: { locale: Locale; a: string; b: string; reason: string; level: 'élevé' | 'moyen' }[] = []
  for (const locale of locales) {
    const docs: { key: string; kw: string; title: string; status: string }[] = []
    for (const c of ['services', 'local-services', 'sectors', 'pages', 'posts', 'cities'] as Routable[]) {
      const r = await payload.find({ collection: c, locale, draft: true, limit: 1000, depth: 0, overrideAccess: true, pagination: false, fallbackLocale: false as never } as never)
      for (const d of r.docs as any[])
        if (d.slug) docs.push({ key: pathOf(c, locale, d.slug), kw: String(d.seo?.primaryKeyword ?? '').toLowerCase().trim(), title: d.seo?.title || d.h1 || d.title || d.name || '', status: d._status })
    }
    for (let i = 0; i < docs.length; i++)
      for (let j = i + 1; j < docs.length; j++) {
        const a = docs[i]
        const b = docs[j]
        if (a.kw && a.kw === b.kw) rows.push({ locale, a: a.key, b: b.key, reason: `même mot-clé principal « ${a.kw} »`, level: 'élevé' })
        else {
          const s = jaccard(words(a.title), words(b.title))
          if (s >= 0.75) rows.push({ locale, a: a.key, b: b.key, reason: `titles très proches (${Math.round(s * 100)} %)`, level: 'moyen' })
        }
      }
  }
  // mots-clés Keyword Planner mappés vers une URL qui n'existe pas
  return rows
}

/* ------------------------------------------------------------------ État global (tableau de bord) */
export async function seoStatus(payload: Payload) {
  const count = (collection: any, where?: any) => payload.count({ collection, where, overrideAccess: true }).then((r) => r.totalDocs)
  const [redirects, media, mediaAvif, mediaOg, mediaNoAlt] = await Promise.all([
    count('redirects'),
    count('media'),
    count('media', { 'sizes.heroAvif.filename': { exists: true } }),
    count('media', { 'sizes.og.filename': { exists: true } }),
    count('media', { alt: { exists: false } }),
  ])
  const hreflang: Record<string, { total: number; missing: number }> = {}
  for (const c of ROUTABLE) {
    // dernière version (brouillons inclus), langue par langue, sans repli sur le FR
    const has: Record<string, Set<number>> = {}
    let total = 0
    for (const l of locales) {
      const r = await payload.find({ collection: c, locale: l, draft: true, limit: 0, depth: 0, overrideAccess: true, pagination: false, fallbackLocale: false as never } as never)
      total = Math.max(total, r.docs.length)
      has[l] = new Set((r.docs as any[]).filter((d) => d.slug).map((d) => d.id))
    }
    const ids = new Set(Object.values(has).flatMap((x) => [...x]))
    hreflang[c] = { total, missing: [...ids].filter((id) => locales.some((l) => !has[l].has(id))).length }
  }
  return {
    translation: { configured: translationConfigured(), engine: 'LibreTranslate (auto-hébergé, gratuit)' },
    redirects,
    images: { media, avif: mediaAvif, og: mediaOg, sansAlt: mediaNoAlt },
    hreflang,
    blocking: process.env.SEO_AUDIT_BLOCKING !== 'off',
  }
}
