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
  const CITY = /casablanca|rabat|marrakech|tanger|tangier|agadir|dakhla|mohammedia|fès|fes|fez|maroc|morocco|المغرب|الدار البيضاء|الرباط|مراكش|طنجة|أكادير|الداخلة|المحمدية|فاس/i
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
/** Racine simple FR/EN : retire les terminaisons courantes (dentaires, dentiste → dent ; cliniques → clin). */
const stem = (w: string) => {
  const r = w.toLowerCase().replace(/(aires?|istes?|iques?|ales?|aux|ements?|ments?|ions?|eurs?|euses?|ers?|ing|al|s|x)$/u, '')
  return r.length >= 3 ? r : w.toLowerCase()
}
/** Mots utiles d'une requête, réduits à leur racine pour rapprocher les formes proches. */
export const topicTokens = (q: string) =>
  [...new Set(q.toLowerCase().replace(/\[[^\]]*\]/g, ' ').split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 2 && !STOP.has(t)).map(stem))].slice(0, 5)
/** Vrai si un mot du mot-clé a la même racine que t (« dentiste » ↔ dent, mais pas « dentsu »). */
const hasWord = (kw: string, t: string) => kw.toLowerCase().split(/[^\p{L}\p{N}]+/u).some((w) => w === t || stem(w) === t)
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
    .sort((a, b) => b.match - a.match || b.score - a.score || b.rank - a.rank || (b.cpc ?? 0) - (a.cpc ?? 0))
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

/* ------------------------------------------------------------------ Traduction */
/**
 * Fournisseurs de traduction (variable TRANSLATION_PROVIDER) :
 *  - claude-code (défaut, décision du 12/12/2026) : aucune traduction automatique dans l'application. Les traductions
 *    sont préparées par l'agent « Translation & Multilingual SEO » dans Claude Code (abonnement, sans API payante),
 *    puis importées en brouillon dans la mémoire de traduction après validation ;
 *  - libretranslate : auto-hébergé, gratuit, LIBRETRANSLATE_URL (+ LIBRETRANSLATE_KEY facultative) — non retenu sur le KVM 2 ;
 *  - deepl / anthropic : alternatives IA OPTIONNELLES et PAYANTES (DEEPL_API_KEY / ANTHROPIC_API_KEY), jamais actives
 *    sans choix explicite de TRANSLATION_PROVIDER — à n'activer qu'après autorisation de dépense.
 * Dans tous les cas : glossaire protégé (marques, plateformes, sigles) et résultat enregistré en brouillon « à relire ».
 */
type Provider = 'claude-code' | 'libretranslate' | 'deepl' | 'anthropic'
const provider = (): Provider =>
  (['libretranslate', 'deepl', 'anthropic'].includes(process.env.TRANSLATION_PROVIDER ?? '') ? (process.env.TRANSLATION_PROVIDER as Provider) : 'claude-code')
export const translationConfigured = () =>
  ({ 'claude-code': false, libretranslate: !!process.env.LIBRETRANSLATE_URL, deepl: !!process.env.DEEPL_API_KEY, anthropic: !!process.env.ANTHROPIC_API_KEY })[provider()]
/** Termes jamais traduits (remplacés par des jetons avant traduction, rétablis ensuite). Complétable : TRANSLATION_GLOSSARY="Terme A,Terme B". */
const GLOSSARY = [
  'Hooked Agency', 'Hooked OS', 'Hooked Digital', 'Google Business Profile', 'Google Ads', 'Google Maps', 'Google Analytics', 'Search Console',
  'Meta Ads', 'TikTok Ads', 'LinkedIn Ads', 'Performance Max', 'Shopify', 'WooCommerce', 'WordPress', 'WhatsApp', 'ChatGPT', 'Gemini',
  'Perplexity', 'Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube', 'GA4', 'GTM', 'SEO', 'GEO', 'AEO', 'SEA', 'UGC', 'CRM', 'CRO', 'KPI', 'B2B', 'B2C', 'Hooked',
  ...(process.env.TRANSLATION_GLOSSARY ?? '').split(',').map((x) => x.trim()).filter(Boolean),
].sort((a, b) => b.length - a.length)
/** Termes du glossaire de la marque (collection « Glossaire ») : à conserver ou traduction imposée par langue. */
export type GlossaryEntry = { term: string; mode: 'keep' | 'fixed'; en?: string | null; ar?: string | null }
const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const protect = (text: string, to: Locale = 'en', extra: GlossaryEntry[] = []) => {
  const kept: string[] = []
  let out = text
  const terms: GlossaryEntry[] = [...extra, ...GLOSSARY.map((term) => ({ term, mode: 'keep' as const }))].sort((a, b) => b.term.length - a.term.length)
  for (const g of terms) {
    const re = new RegExp(`(?<![\\p{L}\\p{N}])${esc(g.term)}(?![\\p{L}\\p{N}])`, 'gu')
    const fixed = g.mode === 'fixed' ? (to === 'ar' ? g.ar : to === 'en' ? g.en : null) : null
    out = out.replace(re, (m) => `ZXQ${kept.push(fixed || m) - 1}QXZ`)
  }
  return { out, restore: (t: string) => t.replace(/ZXQ\s*(\d+)\s*QXZ/gi, (_, i) => kept[Number(i)] ?? '') }
}
/** Glossaire saisi dans le dashboard (lu à chaque traitement, quelques dizaines de termes). */
export async function loadGlossary(payload: Payload): Promise<GlossaryEntry[]> {
  const r = await payload.find({ collection: 'glossary', limit: 500, depth: 0, overrideAccess: true, pagination: false }).catch(() => null)
  return ((r?.docs ?? []) as unknown as GlossaryEntry[]).filter((g) => g.term)
}
export const translationProvider = () => provider()
const LANG_NAME: Record<Locale, string> = { fr: 'French', en: 'English', ar: 'Modern Standard Arabic' }
async function rawTranslate(text: string, from: Locale, to: Locale): Promise<string> {
  const p = provider()
  if (!translationConfigured()) {
    throw new APIError(
      p === 'claude-code'
        ? 'Traductions préparées par Claude Code (agent Translation & Multilingual SEO) puis importées en brouillon après validation : pas de traduction automatique dans le dashboard.'
        : p === 'libretranslate'
          ? 'Traduction automatique non configurée (LIBRETRANSLATE_URL) : service gratuit auto-hébergé.'
          : `Fournisseur ${p} choisi mais clé absente : alternative payante, à activer seulement après autorisation.`,
      501,
    )
  }
  if (p === 'deepl') {
    const r = await fetch(process.env.DEEPL_API_URL || 'https://api-free.deepl.com/v2/translate', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}` },
      body: JSON.stringify({ text: [text], source_lang: from.toUpperCase(), target_lang: to === 'en' ? 'EN-GB' : to.toUpperCase(), formality: 'prefer_more' }),
    })
    if (!r.ok) throw new APIError(`DeepL indisponible (${r.status})`, 502)
    return ((await r.json()) as { translations: { text: string }[] }).translations[0].text
  }
  if (p === 'anthropic') {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY!, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
        max_tokens: 2000,
        system: `You translate marketing website copy from ${LANG_NAME[from]} to ${LANG_NAME[to]} for a digital marketing agency in Morocco. Keep tokens like ZXQ0QXZ unchanged, keep the meaning, tone and length close to the source, never add claims. Reply with the translation only.`,
        messages: [{ role: 'user', content: text }],
      }),
    })
    if (!r.ok) throw new APIError(`Traduction IA indisponible (${r.status})`, 502)
    return ((await r.json()) as { content: { text: string }[] }).content.map((c) => c.text).join('').trim()
  }
  const url = process.env.LIBRETRANSLATE_URL!
  const r = await fetch(`${url.replace(/\/$/, '')}/translate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ q: text, source: from, target: to, format: 'text', api_key: process.env.LIBRETRANSLATE_KEY || undefined }),
  })
  if (!r.ok) throw new APIError(`Traduction indisponible (${r.status})`, 502)
  return ((await r.json()) as { translatedText: string }).translatedText
}
export async function translateText(text: string, from: Locale, to: Locale, glossary: GlossaryEntry[] = []): Promise<string> {
  const { out, restore } = protect(text, to, glossary)
  return restore(await rawTranslate(out, from, to)).replace(/\s{2,}/g, ' ').trim()
}
/** Page Builder : textes des sections (clés connues + nœuds texte de l'éditeur riche). */
const BLOCK_TEXT_KEYS = new Set(['eyebrow', 'title', 'lead', 'heading', 'text', 'intro', 'question', 'answer', 'label', 'caption', 'alt'])
async function translateBlocks(v: any, to: Locale, key?: string): Promise<any> {
  if (Array.isArray(v)) return Promise.all(v.map((x) => translateBlocks(x, to)))
  if (v && typeof v === 'object') {
    const out: any = {}
    for (const [k, x] of Object.entries(v)) {
      if (k === 'id') continue // nouvelles lignes dans la langue cible
      if (typeof x === 'string' && x.trim() && (BLOCK_TEXT_KEYS.has(k) || (k === 'text' && v.type === 'text'))) out[k] = await translateText(x, 'fr', to)
      else out[k] = await translateBlocks(x, to, k)
    }
    return out
  }
  return v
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
  // Page Builder : si la langue cible n'a encore aucune section, les sections FR sont copiées et traduites
  if (collection === 'pages' && Array.isArray(fr.layout) && fr.layout.length && !(cur.layout ?? []).length) {
    data.layout = await translateBlocks(fr.layout, to)
    done.push(`layout (${fr.layout.length} sections)`)
  }
  if (!get(cur, 'slug') && (get(data, 'title') || get(data, 'name') || get(data, 'h1'))) {
    data.slug = suggestSlug(get(data, 'h1') || get(data, 'title') || get(data, 'name'), to)
    done.push('slug')
  }
  if (!done.length) return { translated: [] }
  if (data.seo) data.seo = { ...(cur.seo ?? {}), ...data.seo }
  await payload.update({ collection, id, locale: to, draft: true, overrideAccess: true, data: { ...data, ...(['services', 'local-services', 'pages', 'cities'].includes(collection) ? { review: 'to-review' } : {}), _status: 'draft' } as never })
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
/** Texte d'exemple laissé par un modèle : « [Service] », « [80 à 180 mots] », « […] », « [القطاع] »… */
const PLACEHOLDER = /\[(?=[^\]]*[\p{L}…])[^\]\["{}]{1,40}\]/gu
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
    // Sans bloc Hero, le gabarit affiche le titre de la page en H1 (pages légales) : seul un doublon est une erreur
    push(heroes.length <= 1, 'error', heroes.length === 1 ? 'Un seul H1 (bloc Hero)' : heroes.length === 0 ? 'Un seul H1 (titre de la page, sans bloc Hero)' : `${heroes.length} blocs Hero : un seul H1 attendu`)
    if (heroes[0]?.title) doc = { ...doc, h1: heroes[0].title, image: doc.image ?? heroes[0].image ?? layout.find((b) => b?.blockType === 'media')?.image }
    const placeholders = JSON.stringify(layout).match(PLACEHOLDER) ?? []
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
    // Comparaison par racines, mots vides exclus (« seo dentiste » ↔ « SEO pour cliniques dentaires »)
    const k = topicTokens(String(doc.seo.primaryKeyword))
    const h = String(doc.h1 || title)
    const hit = k.filter((t) => hasWord(h, t)).length
    push(k.length > 0 && hit === k.length, 'warning', hit === k.length ? 'Mot-clé présent dans le H1' : `Mot-clé partiellement dans le H1 (${hit}/${k.length})`)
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
  // La publication porte sur toutes les langues : textes d'exemple du modèle recherchés aussi dans EN / AR (Page Builder)
  if (collection === 'pages' && originalDoc?.id)
    for (const l of locales.filter((x) => x !== locale)) {
      const other = (await req.payload.findByID({ collection, id: originalDoc.id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never }).catch(() => null)) as any
      const found = JSON.stringify(other?.layout ?? []).match(PLACEHOLDER) ?? []
      if (found.length) errors.push({ level: 'error', label: `${l.toUpperCase()} : texte d’exemple du modèle à remplacer : ${[...new Set(found)].slice(0, 3).join(', ')}` })
    }
  if (errors.length) throw new APIError(`Audit avant publication (${operation}) : ${errors.map((e) => e.label).join(' ; ')}`, 400, undefined, true)
  return data
}

/* ------------------------------------------------------------------ Redirections 301 automatiques */
/**
 * Redirections 301 automatiques. Avec l'enregistrement automatique (Page Builder), la « version précédente » vue au
 * moment de publier est déjà le brouillon qui porte le nouvel alias : on lit donc l'alias PUBLIÉ avant l'écriture
 * (beforeChange), puis on compare, langue par langue, avec l'alias publié après l'écriture (afterChange).
 */
/** Alias publiés lus avant l'écriture, transmis à afterChange par la requête (le contexte des hooks n'est pas
 *  partagé dans tous les chemins, et une relecture dans afterChange peut renvoyer une valeur mise en cache). */
const publishedBefore = new WeakMap<object, Map<string, Partial<Record<Locale, string>>>>()
const pubKey = (collection: Routable, id: unknown) => `${collection}:${id}`
const publishedSlugs = async (req: any, collection: Routable, id: unknown): Promise<Partial<Record<Locale, string>>> => {
  // Lecture SANS `req` : avec `req`, locale 'all' modifierait la langue de la requête en cours (l'écriture qui suit
  // serait alors appliquée à la mauvaise langue). On lit l'état publié déjà enregistré, avant l'écriture.
  const d = (await req.payload.findByID({ collection, id, locale: 'all', draft: false, depth: 0, overrideAccess: true, select: { slug: true, _status: true } as never }).catch(() => null)) as any
  if (!d || d._status !== 'published') return {}
  return typeof d.slug === 'object' && d.slug ? d.slug : {}
}
export const captureSlugsBeforePublish = (collection: Routable): CollectionBeforeChangeHook => async ({ data, originalDoc, req, operation }) => {
  if (operation === 'update' && data?._status === 'published' && originalDoc?.id) {
    const m = publishedBefore.get(req) ?? new Map()
    m.set(pubKey(collection, originalDoc.id), await publishedSlugs(req, collection, originalDoc.id))
    publishedBefore.set(req, m)
  }
  return data
}
const saveRedirect = async (req: any, from: string, to: string) => {
  if (from === to) return
  // Une restauration de version s'exécute en locale « all » : les redirections (non localisées) sont écrites en
  // locale fixe, puis la locale de la requête est rétablie pour la suite de l'opération.
  const prev = { locale: req.locale, fallbackLocale: req.fallbackLocale }
  try {
    await writeRedirect(req, from, to)
  } finally {
    req.locale = prev.locale
    req.fallbackLocale = prev.fallbackLocale
  }
}
const writeRedirect = async (req: any, from: string, to: string) => {
  const q = { depth: 0, overrideAccess: true, req, locale: 'fr' as const, fallbackLocale: false as never }
  // 1. boucle : une redirection qui part du NOUVEAU chemin (retour à un ancien alias) est supprimée en premier
  const loop = await req.payload.find({ collection: 'redirects', where: { from: { equals: to } }, limit: 10, ...q })
  for (const r of loop.docs) await req.payload.delete({ collection: 'redirects', id: r.id, ...q })
  // 2. chaînes : toute redirection qui pointait vers l'ancien chemin pointe maintenant vers le nouveau
  const chain = await req.payload.find({ collection: 'redirects', where: { to: { equals: from } }, limit: 100, ...q })
  for (const r of chain.docs) if (r.from !== to) await req.payload.update({ collection: 'redirects', id: r.id, data: { from: r.from, to, type: r.type ?? '301' }, ...q })
  // 3. ancien chemin → nouveau chemin (créée ou mise à jour)
  const existing = await req.payload.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1, ...q })
  if (existing.docs[0]) await req.payload.update({ collection: 'redirects', id: existing.docs[0].id, data: { from, to, type: '301' }, ...q })
  else await req.payload.create({ collection: 'redirects', data: { from, to, type: '301' }, ...q })
}
export const autoRedirect = (collection: Routable): CollectionAfterChangeHook => async ({ doc, previousDoc, req }) => {
  if (doc._status !== 'published') return doc // un brouillon ne crée jamais de redirection
  const asMap = (v: unknown): Partial<Record<Locale, string>> =>
    typeof v === 'string' ? { [(req.locale as Locale) || 'fr']: v } : v && typeof v === 'object' ? (v as Partial<Record<Locale, string>>) : {}
  const captured = publishedBefore.get(req)?.get(pubKey(collection, doc.id))
  const before = captured ?? (previousDoc?._status === 'published' ? asMap(previousDoc?.slug) : {})
  const after = asMap(doc.slug)
  for (const l of locales) {
    const b = before[l]
    const a = after[l]
    if (!b || !a || a === b) continue
    const from = pathOf(collection, l, b)
    const to = pathOf(collection, l, a)
    try {
      await saveRedirect(req, from, to)
    } catch (e) {
      req.payload.logger.error(`Redirection automatique ${from} → ${to} : ${(e as Error).message}`)
    }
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
    translation: { configured: translationConfigured(), engine: ({ 'claude-code': 'Claude Code (agent de traduction, validation humaine)', libretranslate: 'LibreTranslate (auto-hébergé, gratuit)', deepl: 'DeepL (payant, optionnel)', anthropic: 'IA Anthropic (payant, optionnel)' } as const)[provider()] },
    redirects,
    images: { media, avif: mediaAvif, og: mediaOg, sansAlt: mediaNoAlt },
    hreflang,
    blocking: process.env.SEO_AUDIT_BLOCKING !== 'off',
  }
}
