import { cache } from 'react'
import { sql } from '@payloadcms/db-postgres'
import type { Locale } from '@/i18n/config'
import { getPayloadClient, CONTENT_PREVIEW } from '@/lib/payload'

/**
 * Hooked Observatory : agrégats calculés uniquement à partir des fourchettes Google Keyword Planner
 * importées (collection `keywords`, source keyword-planner, data_status range).
 * Aucun volume exact n'est affiché ni estimé : on compte des mots-clés par fourchette.
 */

/** Visible en staging (CONTENT_PREVIEW) ou après validation explicite (OBSERVATORY_PUBLIC=true). */
export const OBSERVATORY_PUBLIC = process.env.OBSERVATORY_PUBLIC === 'true'
export const observatoryVisible = () => OBSERVATORY_PUBLIC || CONTENT_PREVIEW

export const RANGES = [
  '0 – 10',
  '10 – 100',
  '100 – 1 000',
  '1 000 – 10 000',
  '10 000 – 100 000',
] as const
export type Range = (typeof RANGES)[number]

const CITIES = ['casablanca', 'rabat', 'marrakech', 'tanger', 'agadir', 'fes', 'maroc'] as const

export const THEME_LABELS: Record<string, Record<Locale, string>> = {
  'site-web': { fr: 'Création de site web', en: 'Website creation', ar: 'إنشاء المواقع' },
  seo: { fr: 'SEO / référencement', en: 'SEO', ar: 'تحسين محركات البحث' },
  branding: { fr: 'Branding & logo', en: 'Branding & logo', ar: 'الهوية والشعار' },
  'marketing-digital': { fr: 'Marketing digital', en: 'Digital marketing', ar: 'التسويق الرقمي' },
  'social-media': { fr: 'Réseaux sociaux', en: 'Social media', ar: 'وسائل التواصل' },
  communication: { fr: 'Communication', en: 'Communication', ar: 'التواصل' },
  publicite: { fr: 'Publicité', en: 'Advertising', ar: 'الإعلان' },
  'meta-ads': { fr: 'Meta Ads', en: 'Meta Ads', ar: 'إعلانات Meta' },
  'e-commerce': { fr: 'E-commerce', en: 'E-commerce', ar: 'التجارة الإلكترونية' },
  'google-ads': { fr: 'Google Ads', en: 'Google Ads', ar: 'إعلانات Google' },
  'community-management': {
    fr: 'Community management',
    en: 'Community management',
    ar: 'إدارة المجتمعات',
  },
  audiovisuel: { fr: 'Vidéo & audiovisuel', en: 'Video production', ar: 'الإنتاج السمعي البصري' },
  b2b: { fr: 'Marketing B2B', en: 'B2B marketing', ar: 'التسويق بين الشركات' },
  influence: { fr: 'Marketing d’influence', en: 'Influencer marketing', ar: 'التسويق بالمؤثرين' },
  shopify: { fr: 'Shopify', en: 'Shopify', ar: 'Shopify' },
  strategie: { fr: 'Stratégie digitale', en: 'Digital strategy', ar: 'الاستراتيجية الرقمية' },
  automatisation: {
    fr: 'Automatisation marketing',
    en: 'Marketing automation',
    ar: 'أتمتة التسويق',
  },
  'tiktok-ads': { fr: 'TikTok Ads', en: 'TikTok Ads', ar: 'إعلانات TikTok' },
  'linkedin-ads': { fr: 'LinkedIn Ads', en: 'LinkedIn Ads', ar: 'إعلانات LinkedIn' },
  data: { fr: 'Data & tracking', en: 'Data & tracking', ar: 'البيانات والتتبع' },
  ia: { fr: 'Intelligence artificielle', en: 'Artificial intelligence', ar: 'الذكاء الاصطناعي' },
  geo: { fr: 'GEO / moteurs IA', en: 'GEO / AI engines', ar: 'GEO ومحركات الذكاء الاصطناعي' },
}

/** « seo-marrakech » → { theme: 'seo', city: 'marrakech' } */
export function splitCluster(cluster: string) {
  for (const c of CITIES)
    if (cluster.endsWith(`-${c}`)) return { theme: cluster.slice(0, -c.length - 1), city: c }
  return { theme: cluster, city: null as string | null }
}

export type Trend = 'up' | 'down' | 'flat' | 'new'
export function trendOf(v: string | null | undefined): Trend {
  if (!v) return 'flat'
  if (v.includes('∞')) return 'new'
  const n = parseFloat(v.replace('%', '').replace(',', '.'))
  if (!Number.isFinite(n) || n === 0) return 'flat'
  return n > 0 ? 'up' : 'down'
}

export type ThemeStat = {
  theme: string
  total: number
  byRange: Record<string, number>
  byLang: Record<string, number>
  trends: Record<Trend, number>
  top: { keyword: string; range: string; language: string }[]
}
export type ObservatoryData = {
  total: number
  importedAt: string | null
  batches: number
  byLang: Record<string, number>
  byRange: Record<string, number>
  themes: ThemeStat[]
  cities: { city: string; total: number; upper: number }[]
}

type Row = {
  keyword: string
  language: string
  cluster: string | null
  volume_range: string
  trend_yo_y: string | null
  collected_at: string | null
  import_batch: string | null
}

const rank = (r: string) => RANGES.indexOf(r as Range)
const upperOf = (t: ThemeStat) =>
  Object.entries(t.byRange).reduce((s, [r, n]) => s + (rank(r) >= 2 ? n : 0), 0)

export const getObservatory = cache(async (): Promise<ObservatoryData> => {
  const payload = await getPayloadClient()
  const res = await payload.db.drizzle.execute(sql`
    select keyword, language, cluster, volume_range, trend_yo_y, collected_at, import_batch
    from keywords
    where source = 'keyword-planner' and data_status = 'range' and volume_range is not null
      and relevance in ('target', 'secondary')`)
  const rows = ((res as unknown as { rows?: Row[] }).rows ?? (res as unknown as Row[])) as Row[]
  const themes = new Map<string, ThemeStat>()
  const cities = new Map<string, { city: string; total: number; upper: number }>()
  const byLang: Record<string, number> = {}
  const byRange: Record<string, number> = {}
  let importedAt: string | null = null
  const batches = new Set<string>()
  for (const r of rows) {
    byLang[r.language] = (byLang[r.language] ?? 0) + 1
    byRange[r.volume_range] = (byRange[r.volume_range] ?? 0) + 1
    if (r.import_batch) batches.add(r.import_batch)
    const d = r.collected_at ? new Date(r.collected_at).toISOString().slice(0, 10) : null
    if (d && (!importedAt || d > importedAt)) importedAt = d
    const { theme, city } = splitCluster(r.cluster || 'autre')
    const upper = rank(r.volume_range) >= 2
    if (city) {
      const c = cities.get(city) ?? { city, total: 0, upper: 0 }
      c.total++
      if (upper) c.upper++
      cities.set(city, c)
    }
    if (!THEME_LABELS[theme]) continue
    const t =
      themes.get(theme) ??
      ({
        theme,
        total: 0,
        byRange: {},
        byLang: {},
        trends: { up: 0, down: 0, flat: 0, new: 0 },
        top: [],
      } as ThemeStat)
    t.total++
    t.byRange[r.volume_range] = (t.byRange[r.volume_range] ?? 0) + 1
    t.byLang[r.language] = (t.byLang[r.language] ?? 0) + 1
    t.trends[trendOf(r.trend_yo_y)]++
    if (upper) t.top.push({ keyword: r.keyword, range: r.volume_range, language: r.language })
    themes.set(theme, t)
  }
  for (const t of themes.values())
    t.top = t.top
      .sort((a, b) => rank(b.range) - rank(a.range) || a.keyword.localeCompare(b.keyword))
      .slice(0, 8)
  return {
    total: rows.length,
    importedAt,
    batches: batches.size,
    byLang,
    byRange,
    themes: [...themes.values()].sort((a, b) => upperOf(b) - upperOf(a) || b.total - a.total),
    cities: [...cities.values()].sort((a, b) => b.total - a.total),
  }
})

/** Requêtes les plus recherchées d'un thème (fourchettes Keyword Planner), pour les outils et les guides. */
export async function topSearchesForTheme(theme: string, limit = 5) {
  if (!observatoryVisible()) return []
  const d = await getObservatory()
  return (d.themes.find((t) => t.theme === theme)?.top ?? []).slice(0, limit)
}
