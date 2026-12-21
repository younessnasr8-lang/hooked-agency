import type { Payload } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import { googleToken } from '../google/serviceAccount'
import { gscListSitemaps } from '../indexation/engines'
import { gscConfigured, gscSite } from '../indexation/config'
import { ensureGscOAuth } from './oauth'
import { attribute, docKey, type DocRef, type Locale, type PageKind } from './attribution'

/**
 * Search Console → Hooked OS (lecture seule, portée webmasters.readonly).
 * - Historique : tous les jours disponibles (16 mois maximum chez Google) absents de la base.
 * - Quotidien : les 5 derniers jours finalisés sont rejoués (Google consolide ses chiffres pendant ~3 jours).
 * Deux niveaux par jour : « page » (totaux exacts, requêtes anonymisées comprises) et « requête × page ».
 * Chaque jour importé remplace entièrement les lignes API du même jour : relancer est sans effet de bord.
 */
const API = 'https://www.googleapis.com/webmasters/v3'
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'
const PAGE = 25000
const REPLAY_DAYS = 5

type ApiRow = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }
const iso = (d: Date) => d.toISOString().slice(0, 10)
const addDays = (d: string, n: number) => iso(new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5))

async function query(token: string, body: Record<string, unknown>): Promise<ApiRow[]> {
  const out: ApiRow[] = []
  for (let startRow = 0; ; startRow += PAGE) {
    const r = await fetch(`${API}/sites/${encodeURIComponent(gscSite()!)}/searchAnalytics/query`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ ...body, rowLimit: PAGE, startRow, dataState: 'final', type: 'web' }),
      signal: AbortSignal.timeout(60000),
    })
    const j = (await r.json().catch(() => ({}))) as { rows?: ApiRow[]; error?: { message?: string } }
    if (!r.ok || j.error) throw new Error(`Search Console ${r.status} : ${j.error?.message ?? 'réponse invalide'}`)
    out.push(...(j.rows ?? []))
    if ((j.rows?.length ?? 0) < PAGE) return out
  }
}

/** Table langue + slug → document Hooked OS (services, villes, pages locales, secteurs, pages, articles). */
export async function docIndex(payload: Payload): Promise<Map<string, DocRef>> {
  const map = new Map<string, DocRef>()
  const kinds: [string, PageKind][] = [['services', 'service'], ['cities', 'city'], ['local-services', 'local'], ['sectors', 'sector'], ['pages', 'page'], ['posts', 'post']]
  for (const [collection, kind] of kinds) {
    const docs = (
      await payload.find({ collection: collection as never, locale: 'all' as never, depth: 0, limit: 0, pagination: false, overrideAccess: true, select: { slug: true, service: true, city: true } as never })
    ).docs as unknown as { id: number; slug?: Partial<Record<Locale, string>> | string; service?: number | { id: number }; city?: number | { id: number } }[]
    for (const d of docs) {
      const rel = (v?: number | { id: number }) => (typeof v === 'object' && v ? v.id : v)
      const ref: DocRef = {
        collection,
        id: d.id,
        kind,
        serviceId: kind === 'service' ? d.id : rel(d.service),
        cityId: kind === 'city' ? d.id : rel(d.city),
      }
      for (const l of ['fr', 'en', 'ar'] as Locale[]) {
        const s = typeof d.slug === 'string' ? d.slug : d.slug?.[l]
        if (s) map.set(docKey(l, kind === 'post' ? `blog/${s}` : s), ref)
      }
    }
  }
  return map
}

type Insert = { date: string; grain: 'page' | 'query'; query: string | null; page: string; country: string | null; device: string | null; clicks: number; impressions: number; ctr: number; position: number }

async function replaceDay(payload: Payload, day: string, rows: Insert[], docs: Map<string, DocRef>, batch: string) {
  const db = payload.db.drizzle
  await db.execute(sql`delete from search_performance where source = 'gsc' and method = 'api' and date = ${`${day}T00:00:00.000Z`}::timestamptz`)
  for (let i = 0; i < rows.length; i += 500) {
    const values = rows.slice(i, i + 500).map((r) => {
      const a = attribute(r.page, docs)
      return sql`('gsc', 'api', ${`${day}T00:00:00.000Z`}::timestamptz, ${`${day}T00:00:00.000Z`}::timestamptz, ${`${day}T00:00:00.000Z`}::timestamptz, ${r.grain}, ${a.locale}, ${a.kind}, ${r.query}, ${r.page}, ${a.path}, ${a.serviceId ?? null}, ${a.cityId ?? null}, ${a.docCollection ?? null}, ${a.docId ?? null}, ${r.clicks}, ${r.impressions}, ${r.ctr}, ${r.position}, ${r.country}, ${r.device}, ${batch})`
    })
    await db.execute(sql`insert into search_performance (source, method, date, period_start, period_end, grain, locale, page_kind, query, page, path, service_id, city_id, doc_collection, doc_id, clicks, impressions, ctr, position, country, device, batch) values ${sql.join(values, sql`, `)}`)
  }
}

async function importDay(payload: Payload, token: string, day: string, docs: Map<string, DocRef>, batch: string) {
  const base = { startDate: day, endDate: day }
  const pages = await query(token, { ...base, dimensions: ['page', 'country', 'device'] })
  const queries = await query(token, { ...base, dimensions: ['query', 'page', 'country'] })
  const rows: Insert[] = [
    ...pages.map((r) => ({ date: day, grain: 'page' as const, query: null, page: r.keys[0], country: r.keys[1] ?? null, device: r.keys[2] ?? null, clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position })),
    ...queries.map((r) => ({ date: day, grain: 'query' as const, query: r.keys[0], page: r.keys[1], country: r.keys[2] ?? null, device: null, clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position })),
  ]
  await replaceDay(payload, day, rows, docs, batch)
  return rows.length
}

/** Jours présents dans la base (lignes API). */
async function storedDays(payload: Payload): Promise<Set<string>> {
  const r = await payload.db.drizzle.execute(sql`select distinct to_char(date at time zone 'UTC', 'YYYY-MM-DD') as d from search_performance where source = 'gsc' and method = 'api' and date is not null`)
  return new Set((r.rows as { d: string }[]).map((x) => x.d))
}

/** Position moyenne réelle (28 derniers jours) reportée sur les mots-clés suivis dont la requête apparaît telle quelle. */
async function updateKeywordPositions(payload: Payload) {
  const r = await payload.db.drizzle.execute(sql`
    with q as (
      select lower(query) as q, locale, sum(position * impressions) / nullif(sum(impressions), 0) as pos
      from search_performance
      where source = 'gsc' and method = 'api' and grain = 'query' and date >= now() - interval '31 days'
      group by 1, 2
    )
    update keywords k set position = round(q.pos::numeric, 1), updated_at = now()
    from q where lower(k.keyword) = q.q and (k.language::text = q.locale::text or q.locale is null)
    returning k.id`)
  return r.rows.length
}

async function log(payload: Payload, status: 'ok' | 'error' | 'skipped', imported: number, message: string) {
  await payload.create({ collection: 'integration-runs', overrideAccess: true, data: { integration: 'gsc', status, imported, message: message.slice(0, 2000), costUsd: 0 } as never })
  return { status, imported, message }
}

let running = false

/**
 * mode « daily » : 5 derniers jours rejoués + jours manquants (au plus `maxBackfillDays`).
 * mode « backfill » : tout l'historique disponible absent de la base.
 */
export async function syncSearchConsole(payload: Payload, mode: 'daily' | 'backfill' = 'daily', maxBackfillDays = 60) {
  await ensureGscOAuth(payload)
  if (!gscConfigured()) return log(payload, 'skipped', 0, 'Search Console non connectée : clé du compte de service absente ou GSC_SITE_URL manquant.')
  if (running) return { status: 'skipped' as const, imported: 0, message: 'Synchronisation déjà en cours.' }
  running = true
  const started = Date.now()
  try {
    const token = await googleToken(SCOPE)
    // Jours disponibles chez Google (une ligne par jour avec des impressions)
    const end = iso(new Date(Date.now() - 864e5))
    const start = addDays(end, -486)
    const available = (await query(token, { startDate: start, endDate: end, dimensions: ['date'] })).map((r) => r.keys[0]).sort()
    const stored = await storedDays(payload)
    const recent = available.slice(-REPLAY_DAYS)
    const missing = available.filter((d) => !stored.has(d) && !recent.includes(d))
    const todo = [...recent, ...(mode === 'backfill' ? missing : missing.slice(-maxBackfillDays))]
    const docs = await docIndex(payload)
    const batch = `gsc-api-${new Date().toISOString().slice(0, 16)}`
    let rows = 0
    for (const day of todo) rows += await importDay(payload, token, day, docs, batch)
    const kw = await updateKeywordPositions(payload)
    // Sitemaps connus de Google (lecture seule)
    const sm = await gscListSitemaps().catch((e) => ({ ok: false, status: 0, sitemaps: [], message: (e as Error).message }))
    await payload.create({
      collection: 'index-submissions',
      overrideAccess: true,
      data: {
        engine: 'google-sitemap',
        action: 'status',
        urlCount: sm.sitemaps.reduce((s, x) => s + Number((x as { contents?: { submitted?: string }[] }).contents?.reduce((a, c) => a + Number(c.submitted ?? 0), 0) ?? 0), 0),
        sample: JSON.stringify(sm.sitemaps).slice(0, 4000),
        httpStatus: sm.status,
        ok: sm.ok && sm.sitemaps.every((x) => !Number(x.errors ?? 0)),
        simulated: false,
        message: sm.ok ? sm.sitemaps.map((x) => `${x.path} : lu le ${x.lastDownloaded?.slice(0, 10) ?? 'jamais'}, erreurs ${x.errors ?? 0}, avertissements ${x.warnings ?? 0}`).join(' · ') || 'Aucun sitemap connu de Google' : sm.message,
      } as never,
    })
    const missingLeft = mode === 'backfill' ? 0 : Math.max(0, missing.length - maxBackfillDays)
    return log(
      payload,
      'ok',
      rows,
      `${todo.length} jour(s) importé(s) (${available[0] ?? '—'} → ${available.at(-1) ?? '—'} disponibles chez Google), ${rows} lignes, ${kw} position(s) de mots-clés mises à jour, ${Math.round((Date.now() - started) / 1000)} s${missingLeft ? ` · ${missingLeft} jour(s) d’historique restant(s), repris au prochain passage` : ''}`,
    )
  } catch (e) {
    return log(payload, 'error', 0, (e as Error).message)
  } finally {
    running = false
  }
}
