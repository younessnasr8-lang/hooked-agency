import { createHash } from 'node:crypto'
import { RECHECK_INDEXED_DAYS, RECHECK_NOT_INDEXED_DAYS } from './config'

/**
 * Fonctions pures de l'Indexation Manager (sans réseau ni base) : lecture des sitemaps et des pages, règles robots.txt,
 * classement des résultats de l'API URL Inspection, diagnostic et priorité des demandes manuelles. Testées dans
 * tests/unit/indexation.test.ts.
 */

export type Locale = 'fr' | 'en' | 'ar'

export type SitemapUrl = {
  url: string
  lastmod: string | null
  alternates: Record<string, string>
}

const decodeXml = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&')

/** <sitemapindex> → liste des sitemaps. */
export function parseSitemapIndex(xml: string): string[] {
  return [...xml.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>/g)].map((m) => decodeXml(m[1].trim()))
}

/** <urlset> → URL, lastmod et alternatives hreflang. */
export function parseUrlset(xml: string): SitemapUrl[] {
  const out: SitemapUrl[] = []
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const block = m[1]
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]
    if (!loc) continue
    const alternates: Record<string, string> = {}
    for (const a of block.matchAll(/<xhtml:link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)) alternates[a[1]] = decodeXml(a[2])
    out.push({ url: decodeXml(loc.trim()), lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? null, alternates })
  }
  return out
}

export function localeOf(pathname: string): Locale | null {
  const seg = pathname.split('/')[1]
  return seg === 'fr' || seg === 'en' || seg === 'ar' ? seg : null
}

/** Chemin lisible (décodé) d'une URL absolue. */
export function pathOf(url: string): string {
  try {
    return decodeURI(new URL(url).pathname)
  } catch {
    return url
  }
}

/** Comparaison d'URL insensible à l'encodage (arabe encodé ou non) et au slash final. */
export function sameUrl(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false
  const n = (u: string) => {
    try {
      const x = new URL(u)
      return `${x.protocol}//${x.host}${decodeURI(x.pathname).replace(/\/$/, '')}`
    } catch {
      return u.replace(/\/$/, '')
    }
  }
  return n(a) === n(b)
}

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1] ?? null
const decodeHtml = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')

export type PageFacts = {
  title: string
  description: string
  canonical: string | null
  robotsMeta: string
  hreflang: Record<string, string>
  h1Count: number
  words: number
  internalLinks: string[]
}

/** Lecture des éléments SEO d'une page HTML (sans dépendance). `origin` : https://domaine (liens internes). */
export function parsePage(html: string, origin: string): PageFacts {
  const head = html.slice(0, html.search(/<\/head>/i) > 0 ? html.search(/<\/head>/i) : html.length)
  const title = decodeHtml(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '')
  let description = ''
  let canonical: string | null = null
  let robotsMeta = ''
  const hreflang: Record<string, string> = {}
  for (const m of head.matchAll(/<(meta|link)\b[^>]*>/gi)) {
    const tag = m[0]
    if (m[1].toLowerCase() === 'meta') {
      const name = (attr(tag, 'name') ?? '').toLowerCase()
      if (name === 'description') description = decodeHtml(attr(tag, 'content') ?? '')
      if (name === 'robots' || name === 'googlebot') robotsMeta += `${(attr(tag, 'content') ?? '').toLowerCase()},`
    } else {
      const rel = (attr(tag, 'rel') ?? '').toLowerCase()
      if (rel === 'canonical') canonical = decodeHtml(attr(tag, 'href') ?? '')
      if (rel === 'alternate') {
        const hl = attr(tag, 'hreflang') ?? attr(tag, 'hrefLang')
        const href = attr(tag, 'href')
        if (hl && href) hreflang[hl] = decodeHtml(href)
      }
    }
  }
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
  const h1Count = (body.match(/<h1[\s>]/gi) ?? []).length
  const text = decodeHtml(body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
  const words = text ? text.split(' ').length : 0
  const internalLinks = new Set<string>()
  for (const m of body.matchAll(/<a\b[^>]*\shref="([^"#]+)/gi)) {
    const href = decodeHtml(m[1])
    try {
      const u = new URL(href, origin)
      if (u.origin === origin && /^\/(fr|en|ar)(\/|$)/.test(u.pathname)) internalLinks.add(`${u.origin}${decodeURI(u.pathname).replace(/\/$/, '')}`)
    } catch {
      /* lien invalide ignoré */
    }
  }
  // Copie détachée : les chaînes extraites par expression régulière référencent sinon tout le HTML de la page (chaînes
  // « découpées » de V8). Le passage quotidien garde les faits de ~600 pages : sans copie, ~300 Mo de HTML restaient en
  // mémoire jusqu'à saturer le tas (redémarrages du serveur toutes les ~2 h 10 depuis le 13/12/2026).
  return detach({ title, description, canonical, robotsMeta, hreflang, h1Count, words, internalLinks: [...internalLinks] })
}

/** Règles Disallow/Allow du groupe « * » et du groupe Googlebot (le plus spécifique s'applique). */
export function parseRobots(txt: string): { allow: string[]; disallow: string[] } {
  const groups: { agents: string[]; allow: string[]; disallow: string[] }[] = []
  let cur: (typeof groups)[number] | null = null
  let lastWasAgent = false
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim()
    const m = line.match(/^([a-zA-Z-]+)\s*:\s*(.*)$/)
    if (!m) continue
    const key = m[1].toLowerCase()
    const val = m[2].trim()
    if (key === 'user-agent') {
      if (!cur || !lastWasAgent) groups.push((cur = { agents: [], allow: [], disallow: [] }))
      cur.agents.push(val.toLowerCase())
      lastWasAgent = true
      continue
    }
    lastWasAgent = false
    if (!cur) continue
    if (key === 'allow' && val) cur.allow.push(val)
    if (key === 'disallow' && val) cur.disallow.push(val)
  }
  const g = groups.find((x) => x.agents.includes('googlebot')) ?? groups.find((x) => x.agents.includes('*'))
  return { allow: g?.allow ?? [], disallow: g?.disallow ?? [] }
}

/** true si le chemin est autorisé (règle la plus longue gagnante, Allow l'emporte à égalité). */
export function robotsAllows(rules: { allow: string[]; disallow: string[] }, pathname: string): boolean {
  const match = (r: string) => {
    const re = new RegExp(`^${r.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$')}`)
    return re.test(pathname)
  }
  const d = Math.max(-1, ...rules.disallow.filter(match).map((r) => r.length))
  const a = Math.max(-1, ...rules.allow.filter(match).map((r) => r.length))
  return d < 0 || a >= d
}

export type TechIssue = { code: string; label: string; severity: 'blocking' | 'warning' }

export type TechInput = {
  url: string
  status: number
  xRobots: string | null
  facts: PageFacts | null
  sitemapAlternates: Record<string, string>
  robotsAllowed: boolean
  expectIndexable: boolean
  internalLinksIn: number | null
  section: string
  inLlms: boolean | null
}

/** Contrôles techniques d'une URL publique (avant soumission). */
export function techIssues(i: TechInput): TechIssue[] {
  const out: TechIssue[] = []
  const add = (code: string, label: string, severity: TechIssue['severity']) => out.push({ code, label, severity })
  if (i.status !== 200) {
    add('http', `Réponse HTTP ${i.status || 'injoignable'} (200 attendu)`, 'blocking')
    return out
  }
  if (i.expectIndexable) {
    if (!i.robotsAllowed) add('robots', 'Bloquée par robots.txt', 'blocking')
    if (/noindex/.test(i.xRobots ?? '') || /noindex/.test(i.facts?.robotsMeta ?? '')) add('noindex', 'Balise ou en-tête noindex', 'blocking')
  }
  const f = i.facts
  if (!f) return out
  if (!f.canonical) add('canonical-missing', 'Canonical absente', 'blocking')
  else if (!sameUrl(f.canonical, i.url)) add('canonical-other', `Canonical vers une autre URL : ${pathOf(f.canonical)}`, 'blocking')
  const expected = Object.entries(i.sitemapAlternates)
  if (expected.length) {
    const missing = expected.filter(([hl, href]) => !sameUrl(f.hreflang[hl], href)).map(([hl]) => hl)
    if (missing.length) add('hreflang', `hreflang absent ou différent du sitemap : ${missing.join(', ')}`, 'warning')
  }
  if (f.h1Count !== 1) add('h1', `${f.h1Count} H1 (1 attendu)`, 'warning')
  if (!f.title) add('title-missing', 'Title absent', 'blocking')
  else if (f.title.length < 30 || f.title.length > 65) add('title-length', `Title de ${f.title.length} caractères (30 à 65 conseillés)`, 'warning')
  if (!f.description) add('description-missing', 'Meta description absente', 'warning')
  else if (f.description.length < 70 || f.description.length > 170) add('description-length', `Meta description de ${f.description.length} caractères (70 à 170 conseillés)`, 'warning')
  if (f.words < 150) add('thin', `Contenu court (${f.words} mots)`, 'warning')
  if (i.internalLinksIn === 0) add('orphan', 'Page orpheline : aucun lien interne vers elle', 'warning')
  else if (i.internalLinksIn != null && i.internalLinksIn < 3 && COMMERCIAL.has(i.section)) add('weak-links', `Maillage faible : ${i.internalLinksIn} lien(s) interne(s) entrant(s)`, 'warning')
  if (i.inLlms === false) add('llms', 'Absente de llms-full.txt', 'warning')
  return out
}

/** Empreinte des éléments significatifs : une modification mineure (horodatage, nonce) ne déclenche pas de soumission. */
export function contentHash(f: PageFacts | null, lastmod: string | null, status: number): string {
  const sig = f
    ? [status, lastmod ?? '', f.title, f.description, f.canonical ?? '', f.robotsMeta, f.h1Count, Math.round(f.words / 50), Object.entries(f.hreflang).sort().join('|')].join('\n')
    : `${status}\n${lastmod ?? ''}`
  return createHash('sha256').update(sig).digest('hex').slice(0, 32)
}

export const COMMERCIAL = new Set(['home', 'services', 'local-services', 'cities', 'pricing'])

/** Section d'une URL à partir du sitemap qui la contient. */
export function sectionOf(sitemapUrl: string, pathname: string): string {
  if (/^\/(fr|en|ar)\/?$/.test(pathname)) return 'home'
  return sitemapUrl.match(/\/sitemaps\/([a-z-]+)\.xml/)?.[1] ?? 'pages'
}

export type GoogleStatus = 'pending' | 'indexed' | 'discovered' | 'crawled' | 'not-indexed' | 'error'

export type Inspection = {
  verdict?: string
  coverageState?: string
  indexingState?: string
  robotsTxtState?: string
  pageFetchState?: string
  googleCanonical?: string
  userCanonical?: string
  lastCrawlTime?: string
}

/**
 * Classement prudent du résultat de l'API URL Inspection (langue en-US) : « indexed » uniquement si Google le dit
 * (verdict PASS ou état « … indexed » sans « not »). Toute réponse ambiguë reste « non indexée ».
 */
export function classify(r: Inspection): GoogleStatus {
  const c = (r.coverageState ?? '').toLowerCase()
  if (r.verdict === 'PASS' || (/indexed/.test(c) && !/not indexed/.test(c))) return 'indexed'
  if (/discovered/.test(c)) return 'discovered'
  if (/crawled/.test(c)) return 'crawled'
  if (/server error|5xx|not found|404|soft 404|redirect error|blocked|unauthorized|401|403|access forbidden/.test(c)) return 'error'
  if (r.pageFetchState && !['SUCCESSFUL', 'PAGE_FETCH_STATE_UNSPECIFIED'].includes(r.pageFetchState)) return 'error'
  return 'not-indexed'
}

/** Cause probable et action recommandée, à partir de l'état Google et des contrôles techniques. */
export function diagnose(status: GoogleStatus, r: Inspection, issues: TechIssue[], url: string): string {
  const blocking = issues.filter((i) => i.severity === 'blocking')
  if (blocking.length) return `Anomalie technique à corriger avant toute demande : ${blocking.map((i) => i.label).join(' ; ')}.`
  const c = (r.coverageState ?? '').toLowerCase()
  if (status === 'indexed') return 'Indexée (observé dans Search Console).'
  if (status === 'pending') return 'En attente de la première inspection Google.'
  if (/unknown/.test(c))
    return 'Inconnue de Google : vérifier sa présence dans le sitemap soumis et ajouter des liens depuis des pages déjà indexées ; demande d’indexation manuelle.'
  if (status === 'discovered')
    return 'Découverte mais pas encore explorée : Google attend (budget d’exploration, importance perçue). Renforcer les liens internes depuis les pages indexées ; demande manuelle si page commerciale.'
  if (status === 'crawled')
    return 'Explorée mais non indexée : Google juge la page pas encore assez utile ou trop proche d’une autre. Enrichir le contenu propre à la page (exemples, données, FAQ locale), la différencier des pages voisines, puis redemander.'
  if (/duplicate|different canonical|alternate/.test(c)) {
    const g = r.googleCanonical && !sameUrl(r.googleCanonical, url) ? ` Google a choisi : ${pathOf(r.googleCanonical)}.` : ''
    return `Considérée comme un doublon.${g} Différencier le contenu ou assumer la canonique choisie.`
  }
  if (/noindex/.test(c)) return 'Exclue par noindex : vérifier si c’est voulu (réglage SEO de la page).'
  if (/robots/.test(c)) return 'Bloquée par robots.txt selon Google : vérifier les règles et relancer l’inspection.'
  if (status === 'error') return `Erreur constatée par Google (${r.coverageState ?? r.pageFetchState ?? 'inconnue'}) : corriger puis relancer l’inspection.`
  return `Non indexée (${r.coverageState ?? 'état non précisé'}) : surveiller ; renforcer le maillage interne.`
}

const SECTION_WEIGHT: Record<string, number> = { home: 100, services: 80, 'local-services': 70, cities: 60, pricing: 50, sectors: 45, pages: 40, blog: 35, tools: 30 }
const LOCALE_WEIGHT: Record<string, number> = { fr: 10, en: 5, ar: 5 }
const STATUS_WEIGHT: Partial<Record<GoogleStatus, number>> = { 'not-indexed': 30, discovered: 25, crawled: 15, pending: 0 }

/**
 * Priorité d'une demande d'indexation manuelle (0 = pas de demande) : pages commerciales d'abord, français en premier,
 * URL inconnues ou découvertes avant les « explorées non indexées » (à améliorer avant de redemander).
 * Une page avec une anomalie bloquante n'est jamais proposée : il faut d'abord la corriger.
 */
export function manualPriority(section: string, locale: string | null, status: GoogleStatus, issues: TechIssue[], coverage = ''): number {
  if (issues.some((i) => i.severity === 'blocking')) return 0
  if (status === 'indexed' || status === 'pending' || status === 'error') return 0
  const unknown = /unknown/i.test(coverage) ? 10 : 0
  return (SECTION_WEIGHT[section] ?? 30) + (LOCALE_WEIGHT[locale ?? ''] ?? 0) + (STATUS_WEIGHT[status] ?? 0) + unknown
}

/** Date de la prochaine inspection Google selon l'état observé. */
export function nextInspection(status: GoogleStatus, now = new Date()): Date {
  const days = status === 'indexed' ? RECHECK_INDEXED_DAYS : status === 'pending' ? 0 : RECHECK_NOT_INDEXED_DAYS
  return new Date(now.getTime() + days * 864e5)
}

/** Copie profonde dont chaque chaîne est une allocation propre (ne retient plus le texte source). */
export function detach<T>(x: T): T {
  return JSON.parse(JSON.stringify(x)) as T
}
