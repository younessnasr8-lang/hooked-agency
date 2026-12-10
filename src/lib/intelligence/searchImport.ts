import Papa from 'papaparse'
import type { Payload } from 'payload'

/**
 * Import des exports CSV Google Search Console (« Requêtes » ou « Pages ») et Bing Webmaster.
 * Colonnes reconnues en FR et EN. Les valeurs sont stockées telles qu'exportées (aucune extrapolation).
 */
const COLS = {
  query: [
    'requêtes les plus fréquentes',
    'top queries',
    'query',
    'requête',
    'keyword',
    'mot clé',
    'mot-clé',
  ],
  page: ['pages les plus populaires', 'top pages', 'page', 'url'],
  clicks: ['clics', 'clicks'],
  impressions: ['impressions'],
  ctr: ['ctr'],
  position: ['position', 'avg. position', 'position moyenne', 'avg position'],
}
const num = (v: unknown) => {
  if (v == null || v === '') return undefined
  const s = String(v).replace('%', '').replace(/\s/g, '').replace(',', '.')
  const n = Number(s)
  return Number.isFinite(n) ? n : undefined
}

export async function importSearchCsv(
  payload: Payload,
  source: 'gsc' | 'bing',
  text: string,
  periodEnd?: string,
) {
  const parsed = Papa.parse<Record<string, string>>(text.replace(/^﻿/, ''), {
    header: true,
    skipEmptyLines: true,
  })
  const headers = (parsed.meta.fields ?? []).map((h) => h.trim())
  const find = (names: string[]) => headers.find((h) => names.includes(h.toLowerCase()))
  const c = Object.fromEntries(Object.entries(COLS).map(([k, v]) => [k, find(v)])) as Record<
    keyof typeof COLS,
    string | undefined
  >
  if (!c.query && !c.page) throw new Error(`Colonnes non reconnues : ${headers.join(', ')}`)
  if (!c.clicks && !c.impressions) throw new Error('Colonnes Clics / Impressions introuvables')
  const batch = `${source}-${Date.now()}`
  let imported = 0
  for (const r of parsed.data) {
    const query = c.query ? r[c.query]?.trim() : undefined
    const page = c.page ? r[c.page]?.trim() : undefined
    if (!query && !page) continue
    const ctr = num(c.ctr ? r[c.ctr] : undefined)
    await payload.create({
      collection: 'search-performance',
      overrideAccess: true,
      data: {
        source,
        method: 'csv',
        query,
        page,
        batch,
        periodEnd: periodEnd || new Date().toISOString(),
        clicks: num(c.clicks ? r[c.clicks] : undefined),
        impressions: num(c.impressions ? r[c.impressions] : undefined),
        ctr: ctr != null && ctr > 1 ? ctr / 100 : ctr,
        position: num(c.position ? r[c.position] : undefined),
      } as never,
    })
    imported++
  }
  await payload.create({
    collection: 'integration-runs',
    overrideAccess: true,
    data: {
      integration: source,
      status: 'ok',
      imported,
      message: `Import CSV (${batch})`,
    } as never,
  })
  return { imported, batch, columns: c }
}
