import type { Payload, Where } from 'payload'
import { analyseLinks, RULE_LABELS } from '../linking'

/**
 * Internal Linking Intelligence : lecture seule. Deux sources réelles, indiquées à l'écran :
 * - le registre du moteur de maillage (collection internal-links : liens contextuels gérés par Hooked OS) ;
 * - l'analyse des pages publiées par l'Indexation Manager (liens entrants comptés dans le HTML servi, statut HTTP).
 * Aucun lien n'est créé, modifié ou supprimé ici : les décisions passent par le registre (statuts suggéré, manuel, désactivé).
 */
export const COLLECTION_LABEL: Record<string, string> = { services: 'Services', 'local-services': 'Service × ville', cities: 'Villes', sectors: 'Secteurs', pages: 'Pages' }
export const BUCKETS = [
  { label: '0', min: 0, max: 0 },
  { label: '1–2', min: 1, max: 2 },
  { label: '3–5', min: 3, max: 5 },
  { label: '6–10', min: 6, max: 10 },
  { label: '11–20', min: 11, max: 20 },
  { label: '21+', min: 21, max: Infinity },
] as const

/** Anciennes ancres génériques à éviter (contrôle qualité des ancres). */
const GENERIC = /^(cliquez ici|ici|en savoir plus|lire la suite|voir plus|découvrir|click here|read more|learn more|here|اضغط هنا|اقرأ المزيد)$/i

/** Recalculs du graphe en production, consignés dans reports/AUDIT-MAILLAGE-2026-12-14.md (mesures réelles). */
export const RECALCULATIONS = [{ date: '2026-12-14', before: 2718, after: 3342, added: 636, removed: 12, source: 'reports/AUDIT-MAILLAGE-2026-12-14.md' }]

type Link = { sourceKey: string; targetKey: string; language: string; status: string; rule?: string; anchor?: string }
type Url = { id: number; path: string; url: string; locale?: string; section?: string; internalLinksIn?: number; httpStatus?: number; title?: string }

export async function linkingIntelligence(payload: Payload, opts: { lang?: string; section?: string; page?: number }) {
  const links = (
    await payload.find({ collection: 'internal-links', limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { sourceKey: true, targetKey: true, language: true, status: true, rule: true, anchor: true } })
  ).docs as unknown as Link[]
  const active = links.filter((l) => l.status === 'auto' || l.status === 'manual')
  const byStatus = Object.fromEntries(['auto', 'manual', 'suggested', 'disabled'].map((s) => [s, links.filter((l) => l.status === s).length]))
  const byLanguage = Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, active.filter((x) => x.language === l).length]))
  const byRule = Object.entries(RULE_LABELS)
    .map(([rule, label]) => ({ rule, label, count: active.filter((l) => l.rule === rule).length }))
    .filter((r) => r.count)
    .sort((a, b) => b.count - a.count)

  // Relations entre types de pages (service, secteur, ville…)
  const types = Object.keys(COLLECTION_LABEL)
  const typeOf = (key: string) => key.split(':')[0] ?? '?'
  const matrix = types.map((src) => ({ src, cells: types.map((dst) => active.filter((l) => typeOf(l.sourceKey) === src && typeOf(l.targetKey) === dst).length) }))

  // Ancres
  const anchorCount = new Map<string, number>()
  for (const l of active) if (l.anchor) anchorCount.set(l.anchor, (anchorCount.get(l.anchor) ?? 0) + 1)
  const anchors = [...anchorCount.entries()].sort((a, b) => b[1] - a[1])
  const generic = active.filter((l) => l.anchor && GENERIC.test(l.anchor.trim())).length

  // Graphe du CMS (orphelines, liens excessifs, liens vers une page non publiée)
  const cms = await analyseLinks(payload)

  // Pages servies (Indexation Manager)
  const where: Where[] = [{ active: { equals: true } }]
  if (opts.lang) where.push({ locale: { equals: opts.lang } })
  if (opts.section) where.push({ section: { equals: opts.section } })
  const urls = (
    await payload.find({ collection: 'index-urls', where: { and: where }, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { path: true, url: true, locale: true, section: true, internalLinksIn: true, httpStatus: true, title: true } })
  ).docs as unknown as Url[]
  const home = new Set(['/fr', '/en', '/ar'])
  const measured = urls.filter((u) => typeof u.internalLinksIn === 'number')
  const distribution = BUCKETS.map((b) => ({ label: b.label, count: measured.filter((u) => (u.internalLinksIn ?? 0) >= b.min && (u.internalLinksIn ?? 0) <= b.max && !home.has(u.path)).length }))
  const weakAll = measured.filter((u) => !home.has(u.path) && (u.internalLinksIn ?? 0) < 3).sort((a, b) => (a.internalLinksIn ?? 0) - (b.internalLinksIn ?? 0) || a.path.localeCompare(b.path))
  const PAGE = 50
  const page = Math.max(1, opts.page ?? 1)
  const sections = [...new Set(urls.map((u) => u.section).filter(Boolean))].sort() as string[]

  return {
    generatedAt: new Date().toISOString(),
    registry: { total: links.length, active: active.length, byStatus, byLanguage, byRule },
    matrix: { types, rows: matrix },
    anchors: { distinct: anchors.length, top: anchors.slice(0, 15), generic },
    cms: { nodes: cms.nodes, byLanguage: cms.byLanguage as Record<string, { links: number; orphans: string[]; excessive: string[]; broken: string[] }> },
    pages: {
      analysed: measured.length,
      distribution,
      redirected: urls.filter((u) => (u.httpStatus ?? 0) >= 300 && (u.httpStatus ?? 0) < 400).length,
      broken: urls.filter((u) => (u.httpStatus ?? 0) >= 400).length,
      weakTotal: weakAll.length,
      weak: weakAll.slice((page - 1) * PAGE, page * PAGE),
      page,
      pages: Math.max(1, Math.ceil(weakAll.length / PAGE)),
      sections,
    },
    recalculations: RECALCULATIONS,
  }
}
