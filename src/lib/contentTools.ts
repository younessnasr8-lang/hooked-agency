import ExcelJS from 'exceljs'
import Papa from 'papaparse'
import { inspectZip, neutralizeFormula, unneutralizeFormula } from './security/core'
import { logSecurityEvent } from './security/events'
import type { Endpoint, Field, Payload, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { locales, type Locale } from '@/i18n/config'
import { logAutomation } from './translationMemory'

/**
 * Import / export Excel et CSV des champs simples (titres, alias, SEO, textes courts) en FR / EN / AR.
 * Export : une ligne par contenu, une colonne par champ et par langue (ex. « title (fr) »).
 * Import : mise à jour des contenus existants (colonne « id »), simulation obligatoire avec aperçu des différences,
 * écriture en brouillon ; contenus publiés seulement si demandé (nouvelle version brouillon). Aucune création ni suppression.
 */
export const IO_COLLECTIONS = ['services', 'cities', 'local-services', 'sectors', 'pages', 'posts', 'faqs', 'keywords', 'service-categories', 'redirects'] as const
type IOColl = (typeof IO_COLLECTIONS)[number]
type Col = { path: string; localized: boolean; type: string; options?: string[] }

/** Champs « plats » d'une collection (hors tableaux, sections, relations, médias, textes riches). */
export function flatColumns(fields: Field[], prefix = '', parentLocalized = false, out: Col[] = []): Col[] {
  for (const f of fields as any[]) {
    if (f.type === 'tabs') {
      for (const t of f.tabs) t.name ? flatColumns(t.fields, `${prefix}${t.name}.`, parentLocalized || !!t.localized, out) : flatColumns(t.fields, prefix, parentLocalized, out)
      continue
    }
    if (f.type === 'row' || f.type === 'collapsible') {
      flatColumns(f.fields, prefix, parentLocalized, out)
      continue
    }
    if (!f.name || f.admin?.hidden || f.admin?.readOnly || f.name === 'id') continue
    const localized = parentLocalized || !!f.localized
    if (f.type === 'group') flatColumns(f.fields, `${prefix}${f.name}.`, localized, out)
    else if (['text', 'textarea', 'number', 'checkbox', 'email', 'date'].includes(f.type) && !f.hasMany) out.push({ path: `${prefix}${f.name}`, localized, type: f.type })
    else if (f.type === 'select' && !f.hasMany) out.push({ path: `${prefix}${f.name}`, localized, type: 'select', options: (f.options ?? []).map((o: any) => (typeof o === 'string' ? o : o.value)) })
  }
  return out
}
const getAt = (o: any, p: string) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o)
const setAt = (o: any, p: string, v: unknown) => {
  const parts = p.split('.')
  let t = o
  for (const k of parts.slice(0, -1)) t = t[k] ??= {}
  t[parts[parts.length - 1]] = v
}
const header = (c: Col, l?: Locale) => (c.localized ? `${c.path} (${l})` : c.path)
const norm = (v: unknown) => (v === null || v === undefined ? '' : typeof v === 'boolean' ? (v ? 'oui' : 'non') : String(v))

async function readAll(payload: Payload, collection: IOColl, ids?: number[]) {
  const where = ids?.length ? { id: { in: ids } } : undefined
  const per: Record<string, any[]> = {}
  for (const l of locales)
    per[l] = (await payload.find({ collection, locale: l, draft: true, depth: 0, overrideAccess: true, pagination: false, limit: 5000, where, fallbackLocale: false as never } as never)).docs as any[]
  return per
}

export async function exportRows(payload: Payload, collection: IOColl) {
  const cols = flatColumns(payload.collections[collection].config.fields)
  const per = await readAll(payload, collection)
  const headers = ['id', '_status', ...cols.flatMap((c) => (c.localized ? locales.map((l) => header(c, l)) : [header(c)]))]
  const rows = per.fr.map((d) => {
    const row: Record<string, string> = { id: String(d.id), _status: norm(d._status) }
    for (const c of cols) {
      if (c.localized) for (const l of locales) row[header(c, l)] = norm(getAt(per[l].find((x) => x.id === d.id), c.path))
      else row[header(c)] = norm(getAt(d, c.path))
    }
    return row
  })
  return { headers, rows }
}

/** Limite d'import (fichier) ; l'archive est inspectée par inspectZip (bombe zip, chemins, ZIP64). */
export const IMPORT_MAX_BYTES = 5 * 1024 * 1024
export async function toFile(headers: string[], rawRows: Record<string, string>[], format: 'xlsx' | 'csv', sheet: string) {
  // Injection de formules (CSV / Excel) : toute valeur commençant par = + - @ est préfixée d'une apostrophe.
  const rows = rawRows.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, neutralizeFormula(v) as string])))
  if (format === 'csv') return Buffer.from('﻿' + Papa.unparse({ fields: headers, data: rows.map((r) => headers.map((h) => r[h] ?? '')) }), 'utf8')
  const wb = new ExcelJS.Workbook()
  const ws = wb.addWorksheet(sheet.slice(0, 31))
  ws.columns = headers.map((h) => ({ header: h, key: h, width: Math.min(60, Math.max(12, h.length + 4)) }))
  rows.forEach((r) => ws.addRow(r))
  ws.getRow(1).font = { bold: true, name: 'Arial' }
  ws.views = [{ state: 'frozen', xSplit: 1, ySplit: 1 }]
  // Consignes dans une feuille séparée (pas de commentaire de cellule : certains tableurs les réécrivent mal)
  const help = wb.addWorksheet('Mode d’emploi')
  for (const line of [
    'Modifier uniquement les cellules à changer, puis importer le fichier dans Hooked OS → Import / export (simulation obligatoire).',
    'Ne pas modifier les colonnes « id » et « _status ». Ne pas renommer les en-têtes ; une colonne supprimée est ignorée.',
    'Une cellule vidée efface la valeur à l’import (l’aperçu l’indique « — (effacé) »).',
    'L’import met à jour des contenus existants en brouillon ; il ne crée ni ne supprime aucun contenu.',
  ])
    help.addRow([line])
  help.getColumn(1).width = 130
  return Buffer.from(await wb.xlsx.writeBuffer())
}

export async function parseFile(name: string, data: Buffer): Promise<Record<string, string>[]> {
  const rows = await parseRaw(name, data)
  return rows.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, unneutralizeFormula(v) as string])))
}
async function parseRaw(name: string, data: Buffer): Promise<Record<string, string>[]> {
  if (data.length > IMPORT_MAX_BYTES) throw new Error('Fichier trop volumineux (5 Mo maximum)')
  if (/\.csv$/i.test(name)) {
    const r = Papa.parse<Record<string, string>>(data.toString('utf8').replace(/^﻿/, ''), { header: true, skipEmptyLines: true })
    return r.data
  }
  if (!/\.xlsx$/i.test(name)) throw new Error('Format accepté : .xlsx ou .csv')
  inspectZip(data)
  const wb = new ExcelJS.Workbook()
  await wb.xlsx.load(data as unknown as ArrayBuffer)
  const ws = wb.worksheets.find((w) => w.name !== 'Mode d’emploi') ?? wb.worksheets[0]
  const heads: string[] = []
  ws.getRow(1).eachCell((c, i) => (heads[i] = String(c.value ?? '').trim()))
  const rows: Record<string, string>[] = []
  ws.eachRow((r, n) => {
    if (n === 1) return
    const o: Record<string, string> = {}
    heads.forEach((h, i) => {
      if (!h) return
      const v = r.getCell(i).value as any
      o[h] = v == null ? '' : typeof v === 'object' ? String(v.text ?? v.result ?? v.richText?.map((x: any) => x.text).join('') ?? '') : String(v)
    })
    if (Object.values(o).some((x) => x !== '')) rows.push(o)
  })
  return rows
}

type Diff = { id: number; locale: Locale | '—'; field: string; before: string; after: string; status: 'proposé' | 'appliqué' | 'ignoré' | 'erreur'; note?: string }

export async function importRows(payload: Payload, collection: IOColl, rows: Record<string, string>[], opts: { apply: boolean; includePublished?: boolean }) {
  const cols = flatColumns(payload.collections[collection].config.fields)
  const ids = rows.map((r) => Number(r.id)).filter(Boolean)
  const per = await readAll(payload, collection, ids)
  const diffs: Diff[] = []
  const conv = (c: Col, raw: string) => (c.type === 'number' ? (raw === '' ? null : Number(raw)) : c.type === 'checkbox' ? ['oui', 'true', '1', 'yes', 'vrai'].includes(raw.toLowerCase()) : raw === '' ? null : raw)
  for (const r of rows) {
    const id = Number(r.id)
    const fr = per.fr.find((d) => d.id === id)
    if (!fr) {
      diffs.push({ id, locale: '—', field: 'id', before: '', after: r.id ?? '', status: 'erreur', note: 'contenu introuvable (l’import ne crée pas de contenu)' })
      continue
    }
    // Statut de la version en ligne (un contenu publié peut avoir un brouillon plus récent)
    const published = ((await payload.db.findOne({ collection: collection as never, where: { id: { equals: id } } }).catch(() => null)) as { _status?: string } | null)?._status === 'published'
    const canWrite = opts.apply && (!published || opts.includePublished)
    const byLocale: Partial<Record<Locale | 'shared', Record<string, unknown>>> = {}
    for (const c of cols) {
      for (const l of c.localized ? locales : (['fr'] as Locale[])) {
        const h = header(c, l)
        if (!(h in r)) continue
        const raw = String(r[h] ?? '').trim()
        const cur = norm(getAt(c.localized ? per[l].find((d) => d.id === id) : fr, c.path))
        const next = c.type === 'checkbox' ? norm(conv(c, raw)) : raw
        if (next === cur) continue
        if (c.type === 'select' && raw && c.options && !c.options.includes(raw)) {
          diffs.push({ id, locale: c.localized ? l : '—', field: c.path, before: cur, after: raw, status: 'erreur', note: `valeur non autorisée (${c.options.join(', ')})` })
          continue
        }
        if (c.type === 'number' && raw && Number.isNaN(Number(raw))) {
          diffs.push({ id, locale: c.localized ? l : '—', field: c.path, before: cur, after: raw, status: 'erreur', note: 'nombre attendu' })
          continue
        }
        const k = c.localized ? l : 'shared'
        setAt((byLocale[k] ??= {}), c.path, conv(c, raw))
        diffs.push({ id, locale: c.localized ? l : '—', field: c.path, before: cur, after: raw, status: canWrite ? 'appliqué' : opts.apply ? 'ignoré' : 'proposé', note: published && !opts.includePublished && opts.apply ? 'contenu publié non modifié (option non cochée)' : published ? 'contenu publié : nouvelle version brouillon' : undefined })
      }
    }
    if (!canWrite) continue
    const hasDrafts = !!payload.collections[collection].config.versions?.drafts
    try {
      for (const [k, data] of Object.entries(byLocale)) {
        const locale = (k === 'shared' ? 'fr' : k) as Locale
        await payload.update({ collection, id, locale, overrideAccess: true, ...(hasDrafts ? { draft: true } : {}), data: { ...(data as object), ...(hasDrafts ? { _status: 'draft' } : {}) } as never })
      }
    } catch (e) {
      for (const d of diffs.filter((x) => x.id === id && x.status === 'appliqué')) Object.assign(d, { status: 'erreur', note: (e as Error).message })
    }
  }
  return diffs
}

const can = (req: PayloadRequest, ...roles: Role[]) => hasRole(req.user as { roles?: Role[] }, ...roles)
const asColl = (v: unknown): IOColl => {
  if (!IO_COLLECTIONS.includes(v as IOColl)) throw new Error('Collection non prise en charge')
  return v as IOColl
}

export const contentEndpoints: Endpoint[] = [
  {
    path: '/content/export',
    method: 'get',
    handler: async (req) => {
      if (!can(req, 'admin', 'seo', 'editor', 'translator', 'analyst')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
      try {
        const collection = asColl(req.searchParams.get('collection'))
        const format = req.searchParams.get('format') === 'csv' ? 'csv' : 'xlsx'
        const { headers, rows } = await exportRows(req.payload, collection)
        const file = await toFile(headers, rows, format, collection)
        await logAutomation(req.payload, { type: 'import', action: `Export ${format.toUpperCase()} ${collection}`, mode: 'application', status: 'ok', user: (req.user as { id?: number } | null)?.id ?? null, counts: { lignes: rows.length, colonnes: headers.length } })
        await logSecurityEvent(req.payload, { type: 'export', summary: `Export ${format.toUpperCase()} ${collection} (${rows.length} lignes) par ${(req.user as { email?: string } | null)?.email}`, user: (req.user as { id?: number } | null)?.id ?? null, email: (req.user as { email?: string } | null)?.email ?? null, req })
        const name = `hooked-${collection}-${new Date().toISOString().slice(0, 10)}.${format}`
        return new Response(new Uint8Array(file), {
          headers: {
            'content-type': format === 'csv' ? 'text/csv; charset=utf-8' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'content-disposition': `attachment; filename="${name}"`,
          },
        })
      } catch (e) {
        return Response.json({ error: (e as Error).message }, { status: 400 })
      }
    },
  },
  {
    path: '/content/import',
    method: 'post',
    handler: async (req) => {
      if (!req.user) return Response.json({ error: 'Non authentifié' }, { status: 401 })
      let b: Record<string, any> = {}
      try {
        b = ((await req.json?.()) ?? {}) as Record<string, any>
      } catch {
        return Response.json({ error: 'Requête invalide : fichier attendu en JSON (base64).' }, { status: 400 })
      }
      // base64 ≈ 4/3 de la taille du fichier
      if (typeof b.data === 'string' && b.data.length > Math.ceil((IMPORT_MAX_BYTES * 4) / 3) + 16) return Response.json({ error: 'Fichier trop volumineux (5 Mo maximum)' }, { status: 413 })
      const apply = b.apply === true
      if (!can(req, ...(apply ? (['admin', 'seo', 'editor'] as Role[]) : (['admin', 'seo', 'editor', 'translator'] as Role[])))) return Response.json({ error: 'Accès refusé pour votre rôle' }, { status: 403 })
      try {
        const collection = asColl(b.collection)
        const rows = await parseFile(String(b.filename ?? 'import.xlsx'), Buffer.from(String(b.data ?? ''), 'base64'))
        if (rows.length > 5000) throw new Error('Fichier trop volumineux (5 000 lignes max.)')
        const diffs = await importRows(req.payload, collection, rows, { apply, includePublished: b.includePublished === true })
        const counts = diffs.reduce((a, d) => ((a[d.status] = (a[d.status] ?? 0) + 1), a), { lignes: rows.length } as Record<string, number>)
        await logAutomation(req.payload, {
          type: 'import',
          action: `Import ${collection}${apply ? '' : ' (simulation)'}`,
          mode: apply ? 'application' : 'simulation',
          status: counts['erreur'] ? 'partial' : 'ok',
          user: (req.user as { id?: number } | null)?.id ?? null,
          scope: `${b.filename} · ${rows.length} ligne(s)${b.includePublished ? ' · publiés inclus (brouillons)' : ''}`,
          counts,
          details: diffs.filter((d) => d.status === 'appliqué').slice(0, 500),
          errors: diffs.filter((d) => d.status === 'erreur'),
        })
        return Response.json({ apply, counts, diffs })
      } catch (e) {
        return Response.json({ error: (e as Error).message }, { status: 400 })
      }
    },
  },
]
