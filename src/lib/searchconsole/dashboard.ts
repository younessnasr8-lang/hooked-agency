import type { Payload } from 'payload'
import { sql } from '@payloadcms/db-postgres'

type SQL = ReturnType<typeof sql>
import { gscConfigured, gscServiceAccountEmail, gscSite } from '../indexation/config'
import { cannibalisation, recommendations, type Row } from './analysis'
import { editHref } from './attribution'
import { ensureGscOAuth, oauthClient, readGscConnection } from './oauth'

/**
 * Données du tableau de bord Search Console (Hooked OS → SEO Intelligence → Search Console).
 * Uniquement des lignes importées de l'API Search Console : aucune estimation, aucun volume inventé.
 * Clics / impressions / CTR / position pondérée par les impressions, comme dans Search Console.
 */
export type Lang = 'all' | 'fr' | 'en' | 'ar'
type Agg = { clicks: number; impressions: number; ctr: number; position: number | null }

const num = (v: unknown) => (v == null ? 0 : Number(v))
const agg = (r: Record<string, unknown>): Agg => {
  const clicks = num(r.clicks)
  const impressions = num(r.impressions)
  return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: r.position == null ? null : Number(r.position) }
}
const METRICS = sql`sum(clicks)::float as clicks, sum(impressions)::float as impressions, (sum(position * impressions) / nullif(sum(impressions), 0))::float as position`

export async function searchConsoleDashboard(payload: Payload, opts: { lang?: Lang; days?: number } = {}) {
  await ensureGscOAuth(payload)
  const conn = await readGscConnection(payload).catch(() => null)
  const db = payload.db.drizzle
  const lang: Lang = opts.lang ?? 'all'
  const days = Math.min(Math.max(opts.days ?? 28, 7), 486)
  const q = async <T = Record<string, unknown>>(s: SQL) => (await db.execute(s)).rows as T[]

  const range = (await q<{ first: string | null; last: string | null; n: number }>(sql`select min(date)::date::text as first, max(date)::date::text as last, count(*)::int as n from search_performance where source = 'gsc' and method = 'api'`))[0]
  const lastRun = (
    await payload.find({ collection: 'integration-runs', where: { integration: { equals: 'gsc' } }, sort: '-createdAt', limit: 5, depth: 0, overrideAccess: true })
  ).docs as unknown as { status: string; message: string; imported: number; createdAt: string }[]
  const sitemaps = (
    await payload.find({ collection: 'index-submissions', where: { and: [{ engine: { equals: 'google-sitemap' } }, { action: { equals: 'status' } }] }, sort: '-createdAt', limit: 1, depth: 0, overrideAccess: true })
  ).docs[0] as unknown as { createdAt: string; ok: boolean; message: string; sample?: string } | undefined
  let sitemapList: { path: string; lastSubmitted?: string; lastDownloaded?: string; errors?: string; warnings?: string; isPending?: boolean; contents?: { type?: string; submitted?: string; indexed?: string }[] }[] = []
  try {
    sitemapList = sitemaps?.sample?.startsWith('[') ? JSON.parse(sitemaps.sample) : []
  } catch {
    sitemapList = []
  }
  const indexation = await q<{ locale: string | null; status: string | null; n: number }>(sql`select locale::text as locale, google_status::text as status, count(*)::int as n from index_urls where active is not false group by 1, 2`).catch(() => [])

  const status = {
    configured: gscConfigured(),
    serviceAccount: gscServiceAccountEmail(),
    oauth: { clientReady: Boolean(oauthClient()), status: conn?.status ?? 'disconnected', permissionLevel: conn?.permissionLevel ?? null, connectedAt: conn?.connectedAt ?? null, lastError: conn?.lastError ?? null },
    site: gscSite(),
    first: range?.first ?? null,
    last: range?.last ?? null,
    rows: range?.n ?? 0,
    runs: lastRun,
    sitemaps: sitemaps ? { checkedAt: sitemaps.createdAt, ok: sitemaps.ok, message: sitemaps.message, list: sitemapList } : null,
    indexation,
  }
  if (!range?.last) return { status, lang, days, empty: true as const }

  const end = range.last
  const where = (grain: 'page' | 'query', from: string, to: string) =>
    sql`source = 'gsc' and method = 'api' and grain = ${grain} and date >= ${from}::date and date <= ${to}::date${lang === 'all' ? sql`` : sql` and locale = ${lang}`}`
  const shift = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
  const start = shift(end, -(days - 1))
  const prevEnd = shift(start, -1)
  const prevStart = shift(prevEnd, -(days - 1))
  const P = where('page', start, end)
  const Q = where('query', start, end)

  const [total, prev, byLocale, daily, byKind, byCountry, byDevice, byService, byCity, pages, queries, qp] = await Promise.all([
    q(sql`select ${METRICS} from search_performance where ${P}`),
    q(sql`select ${METRICS} from search_performance where ${where('page', prevStart, prevEnd)}`),
    q(sql`select coalesce(locale::text, 'autre') as key, ${METRICS} from search_performance where source = 'gsc' and method = 'api' and grain = 'page' and date >= ${start}::date and date <= ${end}::date group by 1 order by 3 desc`),
    q(sql`select date::date::text as day, coalesce(locale::text, 'autre') as locale, ${METRICS} from search_performance where ${P} group by 1, 2 order by 1`),
    q(sql`select coalesce(page_kind::text, 'other') as key, ${METRICS} from search_performance where ${P} group by 1 order by 3 desc`),
    q(sql`select upper(coalesce(country, '?')) as key, ${METRICS} from search_performance where ${P} group by 1 order by 3 desc limit 25`),
    q(sql`select coalesce(device, '?') as key, ${METRICS} from search_performance where ${P} group by 1 order by 3 desc`),
    q(sql`select sp.service_id as id, (select title from services_locales where _parent_id = sp.service_id and _locale = 'fr' limit 1) as key, ${METRICS} from search_performance sp where ${P} and sp.service_id is not null group by 1 order by 4 desc limit 40`),
    q(sql`select sp.city_id as id, (select name from cities_locales where _parent_id = sp.city_id and _locale = 'fr' limit 1) as key, ${METRICS} from search_performance sp where ${P} and sp.city_id is not null group by 1 order by 4 desc`),
    q(sql`select path as key, max(locale::text) as locale, max(page_kind::text) as kind, max(doc_collection) as coll, max(doc_id) as doc, ${METRICS} from search_performance where ${P} group by 1 order by impressions desc limit 200`),
    q(sql`select query as key, max(locale::text) as locale, count(distinct path)::int as pages, ${METRICS} from search_performance where ${Q} group by 1 order by impressions desc limit 200`),
    q(sql`select query, path, ${METRICS} from search_performance where ${Q} group by 1, 2`),
  ])

  const rows = (list: Record<string, unknown>[]) => list.map((r) => ({ ...r, ...agg(r) })) as (Agg & Record<string, unknown> & { key: string })[]
  const qpRows: Row[] = qp.map((r) => ({ query: String(r.query), path: String(r.path), clicks: num(r.clicks), impressions: num(r.impressions), position: num(r.position) }))
  const cannibals = cannibalisation(qpRows)
  const pageRows = rows(pages)
  const editByPath = new Map(pageRows.map((p) => [p.key, editHref(p.coll as string, p.doc == null ? undefined : Number(p.doc))]))
  const recos = recommendations(pageRows, qpRows, cannibals).slice(0, 60).map((r) => ({ ...r, edit: editByPath.get(r.path) ?? null }))

  return {
    status,
    lang,
    days,
    empty: false as const,
    period: { start, end, prevStart, prevEnd },
    total: agg(total[0] ?? {}),
    prev: agg(prev[0] ?? {}),
    byLocale: rows(byLocale),
    daily: daily.map((r) => ({ day: String(r.day), locale: String(r.locale), ...agg(r) })),
    byKind: rows(byKind),
    byCountry: rows(byCountry),
    byDevice: rows(byDevice),
    byService: rows(byService),
    byCity: rows(byCity),
    pages: pageRows.map((p) => ({ ...p, edit: editByPath.get(p.key) ?? null })),
    queries: rows(queries),
    cannibals: cannibals.slice(0, 50).map((c) => ({ ...c, pages: c.pages.map((p) => ({ ...p, edit: editByPath.get(p.path) ?? null })) })),
    recos,
  }
}

/** Performances d'un document (panneau de l'éditeur SEO) : par langue et ses requêtes, sur 28 jours. */
export async function documentPerformance(payload: Payload, collection: string, id: number) {
  const db = payload.db.drizzle
  const last = ((await db.execute(sql`select max(date)::date::text as d from search_performance where source = 'gsc' and method = 'api'`)).rows[0] as { d: string | null })?.d
  if (!last) return { last: null, byLocale: [], queries: [] }
  const from = new Date(Date.parse(`${last}T00:00:00Z`) - 27 * 864e5).toISOString().slice(0, 10)
  const base = sql`source = 'gsc' and method = 'api' and doc_collection = ${collection} and doc_id = ${id} and date >= ${from}::date`
  const byLocale = (await db.execute(sql`select locale::text as key, max(path) as path, ${METRICS} from search_performance where ${base} and grain = 'page' group by 1 order by 1`)).rows as Record<string, unknown>[]
  const queries = (await db.execute(sql`select query as key, locale::text as locale, ${METRICS} from search_performance where ${base} and grain = 'query' group by 1, 2 order by impressions desc limit 15`)).rows as Record<string, unknown>[]
  return { last, from, byLocale: byLocale.map((r) => ({ ...r, ...agg(r) })), queries: queries.map((r) => ({ ...r, ...agg(r) })) }
}
