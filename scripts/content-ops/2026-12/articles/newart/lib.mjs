// Lot « 16 articles » (27/12/2026) : construction des articles en brouillon (FR, EN, AR) pour Hooked OS.
// Liens internes écrits en FR avec « = » : (=/fr/tarifs) → traduits par urlmap.json ; (=blog:clé) → slug de l'article dans la langue.
import fs from 'fs'
import crypto from 'crypto'
export const S = decodeURIComponent(new URL('../', import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1')
const URLMAP = JSON.parse(fs.readFileSync(S + 'art2/urlmap.json', 'utf8'))
export const L = (fr, en, ar) => ({ fr, en, ar })
export const LANGS = ['fr', 'en', 'ar']

// Slugs des articles du blog (existants et nouveaux) pour le maillage
export const BLOG = {
  choose: L('comment-choisir-agence-marketing-digital-maroc', 'how-to-choose-digital-marketing-agency-morocco', 'كيف-تختار-وكالة-تسويق-رقمي-في-المغرب'),
  mdm: L('meilleures-agences-marketing-digital-maroc', 'best-digital-marketing-agencies-morocco', 'أفضل-وكالات-التسويق-الرقمي-بالمغرب'),
  gads: L('meilleures-agences-google-ads-maroc', 'best-google-ads-agencies-morocco', 'أفضل-وكالات-إعلانات-جوجل-في-المغرب'),
  geo: L('meilleures-agences-geo-maroc', 'best-geo-agencies-morocco', 'أفضل-وكالات-geo-في-المغرب'),
  seo: L('agences-seo-maroc-par-profil', 'best-seo-agencies-morocco', 'أفضل-وكالات-السيو-في-المغرب'),
  leads: L('meilleures-agences-generation-leads-maroc', 'best-lead-generation-agencies-morocco', 'أفضل-وكالات-توليد-العملاء-المحتملين-في-المغرب'),
  com: L('meilleures-agences-de-communication-maroc', 'best-communication-agencies-morocco', 'أفضل-وكالات-التواصل-في-المغرب'),
  ia: L('meilleures-agences-ia-maroc', 'best-ai-agencies-morocco', 'أفضل-شركات-الذكاء-الاصطناعي-في-المغرب'),
  // nouveaux
  prix: L('combien-coute-agence-marketing-digital-maroc', 'digital-marketing-agency-prices-morocco', 'أسعار-وكالة-التسويق-الرقمي-في-المغرب'),
  cm: L('tarifs-community-management-maroc', 'community-management-pricing-morocco', 'أسعار-إدارة-حسابات-التواصل-الاجتماعي-في-المغرب'),
  ads: L('prix-google-ads-meta-ads-maroc', 'google-ads-meta-ads-cost-morocco', 'تكلفة-إعلانات-جوجل-وميتا-في-المغرب'),
  seogeo: L('prix-seo-geo-maroc', 'seo-geo-pricing-morocco', 'أسعار-السيو-و-geo-في-المغرب'),
  budget: L('budget-marketing-digital-pme-maroc', 'digital-marketing-budget-small-business-morocco', 'ميزانية-التسويق-الرقمي-للمقاولات-الصغرى-والمتوسطة'),
  roi: L('calculer-roi-marketing-digital', 'how-to-calculate-digital-marketing-roi', 'حساب-العائد-على-الاستثمار-في-التسويق-الرقمي'),
  site: L('prix-creation-site-web-maroc', 'website-development-cost-morocco', 'سعر-تصميم-موقع-إلكتروني-في-المغرب'),
  meta: L('meilleures-agences-meta-ads-maroc', 'best-meta-ads-agencies-morocco', 'أفضل-وكالات-إعلانات-ميتا-في-المغرب'),
  perf: L('meilleures-agences-performance-marketing-maroc', 'best-performance-marketing-agencies-morocco', 'أفضل-وكالات-التسويق-بالأداء-في-المغرب'),
  pub: L('meilleures-agences-de-publicite-maroc', 'best-advertising-agencies-morocco', 'أفضل-وكالات-الإعلان-في-المغرب'),
  chatgpt: L('apparaitre-sur-chatgpt-gemini-perplexity', 'how-to-appear-in-chatgpt-gemini-perplexity', 'كيف-تظهر-في-شات-جي-بي-تي-وجيميني-وبيربليكسيتي'),
  shopify: L('meilleures-agences-shopify-maroc', 'best-shopify-agencies-morocco', 'أفضل-وكالات-شوبيفاي-في-المغرب'),
  mb: L('meilleures-agences-media-buying-maroc', 'best-media-buying-agencies-morocco', 'أفضل-وكالات-شراء-الإعلانات-في-المغرب'),
  brand: L('meilleures-agences-branding-maroc', 'best-branding-agencies-morocco', 'أفضل-وكالات-الهوية-البصرية-في-المغرب'),
  genleads: L('generer-leads-qualifies-maroc', 'how-to-generate-qualified-leads-morocco', 'كيف-تحصل-على-عملاء-محتملين-مؤهلين-في-المغرب'),
}

export function loc(l, s) {
  return s
    .replace(/\(=blog:([a-z]+)\)/g, (_, k) => {
      if (!BLOG[k]) throw new Error('article inconnu ' + k)
      return `(/${l}/blog/${BLOG[k][l]})`
    })
    .replace(/\(=(\/fr[^)]*)\)/g, (_, p) => {
      if (l === 'fr') { if (!URLMAP[p]) throw new Error('URL FR inconnue ' + p); return `(${p})` }
      const t = URLMAP[p]?.[l]
      if (!t) throw new Error(`URL ${l} inconnue pour ${p}`)
      return `(${t})`
    })
}

const oid = (seed) => crypto.createHash('md5').update(seed).digest('hex').slice(0, 24)
const txt = (t, f = 0) => ({ type: 'text', text: t, format: f, detail: 0, mode: 'normal', style: '', version: 1 })
function inline(s) {
  const out = []; const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g; let i = 0, m
  while ((m = re.exec(s))) {
    if (m.index > i) out.push(txt(s.slice(i, m.index)))
    if (m[1]) { const inner = inline(m[1]); inner.forEach((n) => { if (n.type === 'text') n.format |= 1; else n.children.forEach((c) => (c.format |= 1)) }); out.push(...inner) }
    else out.push({ type: 'link', version: 3, fields: { linkType: 'custom', url: m[3], newTab: /^https?:/.test(m[3]) }, children: [txt(m[2])], direction: null, format: '', indent: 0 })
    i = m.index + m[0].length
  }
  if (i < s.length) out.push(txt(s.slice(i)))
  return out
}
// Marque RTL : parenthèses latines suivies d'un LRM en arabe (affichage correct)
const fxAr = (s) => s.replace(/(\([A-Za-z0-9][^()\u0600-\u06FF]*\))(?!\u200E)/g, '$1\u200E')

/** Bloc tableau (bloc compareTable existant, intitulés libres). rows : [colonne2, colonne3, colonne4, colonne5] ; publisher = 1re ligne Hooked. */
export const tbl = (caption, labels, rows, publisherFirst = false) => ['tbl', { caption, labels, rows, publisherFirst }]

export function lex(blocks, l, key) {
  const dir = l === 'ar' ? 'rtl' : 'ltr'
  let t = 0
  return { root: { type: 'root', format: '', indent: 0, version: 1, direction: dir, children: blocks.map(([type, v]) => {
    const base = { format: '', indent: 0, version: 1, direction: dir }
    if (type === 'p') return { ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: inline(v) }
    if (/^h[2-4]$/.test(type)) return { ...base, type: 'heading', tag: type, children: inline(v) }
    if (type === 'ul' || type === 'ol') return { ...base, type: 'list', listType: type === 'ul' ? 'bullet' : 'number', tag: type, start: 1, children: v.map((x, k) => ({ ...base, type: 'listitem', value: k + 1, children: inline(x) })) }
    if (type === 'tbl') {
      t++
      const rows = v.rows.map((r, i) => ({ id: oid(`${key}${l}${t}r${i}`), rank: i + 1, agency: r[0], city: r[1] || null, specialty: r[2], source: r[3], publisher: v.publisherFirst && i === 0 }))
      return { type: 'block', version: 2, format: '', fields: { id: oid(`${key}${l}tbl${t}`), blockName: '', blockType: 'compareTable', caption: v.caption, labels: v.labels, rows } }
    }
    throw new Error('bloc ' + type)
  }) } }
}

/** Localise et contrôle un article ; renvoie l'entrée posts JSON. */
export function build(A) {
  const locales = {}; const issues = []
  for (const l of LANGS) {
    const x = A.loc[l]
    let blocks = x.body.map(([t, v]) => {
      if (t === 'tbl') return [t, { ...v, rows: v.rows.map((r) => r.map((c) => (c ? loc(l, c) : c))) }]
      return [t, Array.isArray(v) ? v.map((s) => loc(l, s)) : loc(l, v)]
    })
    if (l === 'ar') blocks = blocks.map(([t, v]) => [t, t === 'tbl' ? v : Array.isArray(v) ? v.map(fxAr) : fxAr(v)])
    const flat = JSON.stringify(blocks)
    if (/undefined|\(=/.test(flat)) issues.push(`${A.key} ${l} : undefined ou lien non traduit`)
    for (const bad of ['meilleure agence du Maroc', 'n°1 au Maroc', 'nous garantissons', 'résultats garantis', 'we guarantee', 'guaranteed results', 'نضمن لك', 'نتائج مضمونة']) if (flat.toLowerCase().includes(bad.toLowerCase())) issues.push(`${A.key} ${l} : contient « ${bad} »`)
    const words = blocks.map(([t, v]) => (t === 'tbl' ? v.rows.flat().join(' ') : Array.isArray(v) ? v.join(' ') : v)).join(' ').replace(/\]\([^)]*\)/g, '').split(/\s+/).length
    const links = [...new Set((flat.match(/\]\((\/[^)]+)\)/g) || []).map((s) => s.slice(2, -1)))]
    if (x.seo.title.length > 70) issues.push(`${A.key} ${l} : title ${x.seo.title.length} car.`)
    if (x.seo.description.length > 165 || x.seo.description.length < 110) issues.push(`${A.key} ${l} : meta description ${x.seo.description.length} car.`)
    if (x.faqs.length < 6 || x.faqs.length > 8) issues.push(`${A.key} ${l} : ${x.faqs.length} FAQ`)
    locales[l] = {
      words, links,
      data: {
        title: x.title, slug: BLOG[A.key][l], excerpt: x.excerpt,
        body: lex(blocks, l, A.key),
        sources: A.sources, faqs: x.faqs.map((f) => ({ question: f.q, answer: l === 'ar' ? fxAr(loc(l, f.a)) : loc(l, f.a) })),
        cta: x.cta, seo: { ...x.seo, noindex: false }, geo: x.geo,
      },
    }
  }
  return { key: A.key, reuse: A.reuse || null, shared: A.shared, image: A.image, locales, issues }
}
