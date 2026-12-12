import { inspectZip } from '../security/core'
import ExcelJS from 'exceljs'
import Papa from 'papaparse'

/** Ligne de mot-clé normalisée, quelle que soit la source de l’export. */
export type ParsedKeyword = {
  keyword: string
  volume: number | null
  difficulty: number | null
  cpc: number | null
  competition: string | null
  intent: string | null
  position: number | null
  clicks: number | null
  impressions: number | null
  url: string | null
  cpcLow: number | null
  trend3m: string | null
  trendYoY: string | null
  language: string | null
}

export type KeywordSource =
  'keyword-planner' | 'ahrefs' | 'semrush' | 'keyword-tool' | 'search-console' | 'other'

/** Variantes d’en-têtes rencontrées dans les exports (minuscules, sans accents). */
const HEADERS: Record<keyof ParsedKeyword, string[]> = {
  keyword: [
    'keyword',
    'keywords',
    'mot cle',
    'mots cles',
    'query',
    'top queries',
    'requetes les plus frequentes',
    'search term',
  ],
  volume: [
    'avg. monthly searches',
    'avg monthly searches',
    'volume',
    'search volume',
    'volume de recherche',
    'recherches mensuelles moyennes',
    'global volume',
  ],
  difficulty: ['kd', 'keyword difficulty', 'difficulty', 'difficulte', 'keyword difficulty index'],
  cpc: [
    'cpc',
    'cpc (usd)',
    'cpc (eur)',
    'cpc (mad)',
    'top of page bid (high range)',
    'enchere en haut de page (plage haute)',
    'top of page bid (high range) (usd)',
  ],
  competition: ['competition', 'concurrence', 'competition (indexed value)'],
  intent: ['intent', 'intents', 'intention', 'search intent'],
  position: [
    'position',
    'current position',
    'avg. position',
    'average position',
    'position moyenne',
  ],
  clicks: ['clicks', 'clics'],
  impressions: ['impressions'],
  url: ['url', 'current url', 'page', 'target url'],
  cpcLow: [
    'top of page bid (low range)',
    'enchere en haut de page (plage basse)',
    'top of page bid (low range) (usd)',
  ],
  trend3m: [
    'variation sur trois mois',
    'three month change',
    'evolution sur trois mois',
    'tendance sur trois mois',
  ],
  language: ['target_language_assumed', 'language', 'langue', 'lang'],
  trendYoY: ['variation yoy', 'yoy change', 'evolution sur un an', 'variation sur un an'],
}

const norm = (s: unknown) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

/** « 1,200 », « 1 200 », « 1K », « 10K – 100K », « 8.88 » → nombre (borne basse pour une plage). */
export function toNumber(v: unknown): number | null {
  if (v == null || v === '') return null
  if (typeof v === 'number') return Number.isFinite(v) ? v : null
  let s = String(v).trim().toLowerCase()
  if (!s || s === '-' || s === '—' || s === 'n/a') return null
  s = s.split(/[–-]/)[0].trim() // plage : borne basse
  const mult = s.endsWith('k') ? 1000 : s.endsWith('m') ? 1_000_000 : 1
  s = s.replace(/[km]$/, '').replace(/[^\d.,]/g, '')
  if (/,\d{1,2}$/.test(s) && !/\.\d/.test(s)) s = s.replace(/\./g, '').replace(',', '.')
  else s = s.replace(/,/g, '')
  const n = parseFloat(s)
  return Number.isFinite(n) ? n * mult : null
}

/** Décode un CSV (UTF-8 ou UTF-16 de Keyword Planner) et repère la ligne d’en-têtes. */
function rowsFromCsv(buf: Buffer): string[][] {
  let text: string
  if (buf[0] === 0xff && buf[1] === 0xfe) text = buf.subarray(2).toString('utf16le')
  else if (buf[0] === 0xfe && buf[1] === 0xff)
    text = Buffer.from(buf.subarray(2)).swap16().toString('utf16le')
  else text = buf.toString('utf8').replace(/^﻿/, '')
  // Keyword Planner exporte en tabulations : la détection automatique de Papa se trompe parfois
  // (lignes de titre sans séparateur, virgules décimales « 4,12 »).
  const head = text.split(/\r?\n/, 6).join('\n')
  const delimiter = head.includes('\t')
    ? '\t'
    : head.split(';').length > head.split(',').length
      ? ';'
      : ''
  const parsed = Papa.parse<string[]>(text, { skipEmptyLines: true, delimiter })
  return parsed.data
}

async function rowsFromXlsx(buf: Buffer): Promise<string[][]> {
  const wb = new ExcelJS.Workbook()
  inspectZip(buf)
  await wb.xlsx.load(buf as unknown as ArrayBuffer)
  const ws = wb.worksheets[0]
  const rows: string[][] = []
  ws?.eachRow((row) => {
    const values = (row.values as unknown[]).slice(1).map((c) => {
      if (c && typeof c === 'object' && 'result' in (c as object))
        return String((c as { result: unknown }).result ?? '')
      if (c && typeof c === 'object' && 'text' in (c as object))
        return String((c as { text: unknown }).text ?? '')
      return c == null ? '' : String(c)
    })
    rows.push(values)
  })
  return rows
}

export type ParseResult = { rows: ParsedKeyword[]; maskedMetrics: boolean; headerRow: string[] }

export async function parseKeywordFile(filename: string, buf: Buffer): Promise<ParseResult> {
  const raw = /\.xlsx$/i.test(filename) ? await rowsFromXlsx(buf) : rowsFromCsv(buf)
  const headerIndex = raw.findIndex((r) => r.some((c) => HEADERS.keyword.includes(norm(c))))
  if (headerIndex < 0)
    throw new Error('Colonne « Keyword » / « Mot-clé » / « Query » introuvable dans le fichier.')
  const header = raw[headerIndex].map(norm)
  const col = (k: keyof ParsedKeyword) => header.findIndex((h) => HEADERS[k].includes(h))
  const idx = Object.fromEntries(
    (Object.keys(HEADERS) as (keyof ParsedKeyword)[]).map((k) => [k, col(k)]),
  ) as Record<keyof ParsedKeyword, number>
  const get = (r: string[], k: keyof ParsedKeyword) => (idx[k] >= 0 ? r[idx[k]] : undefined)

  const rows: ParsedKeyword[] = []
  for (const r of raw.slice(headerIndex + 1)) {
    const keyword = String(get(r, 'keyword') ?? '').trim()
    if (!keyword) continue
    rows.push({
      keyword,
      volume: toNumber(get(r, 'volume')),
      difficulty: toNumber(get(r, 'difficulty')),
      cpc: toNumber(get(r, 'cpc')),
      competition: get(r, 'competition') ? String(get(r, 'competition')) : null,
      intent: get(r, 'intent') ? String(get(r, 'intent')) : null,
      position: toNumber(get(r, 'position')),
      clicks: toNumber(get(r, 'clicks')),
      impressions: toNumber(get(r, 'impressions')),
      url: get(r, 'url') ? String(get(r, 'url')) : null,
      cpcLow: toNumber(get(r, 'cpcLow')),
      trend3m:
        get(r, 'trend3m')?.trim() && get(r, 'trend3m')?.trim() !== '--'
          ? String(get(r, 'trend3m')).trim()
          : null,
      trendYoY:
        get(r, 'trendYoY')?.trim() && get(r, 'trendYoY')?.trim() !== '--'
          ? String(get(r, 'trendYoY')).trim()
          : null,
      language: ['fr', 'en', 'ar'].includes(String(get(r, 'language') ?? '').trim())
        ? String(get(r, 'language')).trim()
        : null,
    })
  }

  // Exports d’outils gratuits qui masquent les données (ex. 88,888 partout) : métriques ignorées.
  const vols = rows.map((r) => r.volume).filter((v): v is number => v != null)
  const maskedMetrics = vols.length > 5 && new Set(vols).size === 1
  if (maskedMetrics)
    for (const r of rows)
      Object.assign(r, { volume: null, cpc: null, cpcLow: null, difficulty: null })
  return { rows, maskedMetrics, headerRow: raw[headerIndex] }
}

/** Langue probable d’un mot-clé (écriture arabe → ar ; sinon la langue choisie à l’import). */
export function detectLanguage(keyword: string, fallback: 'fr' | 'en' | 'ar'): 'fr' | 'en' | 'ar' {
  if (/[؀-ۿ]/.test(keyword)) return 'ar'
  return fallback
}
