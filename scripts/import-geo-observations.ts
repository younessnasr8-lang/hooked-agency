/**
 * Import d'un relevé GEO manuel (CSV, modèle reports/geo/releve-geo-modele.csv) dans « Observations IA ».
 *   npx tsx scripts/import-geo-observations.ts chemin/releve.csv
 * Colonnes : date, moteur, prompt, hooked_mentionnee, site_hooked_cite, rang, concurrents, sources, resume, capture.
 * Retrouve la requête par son texte exact ; ignore les lignes sans date ; refuse les doublons (requête × moteur × jour).
 */
import 'dotenv/config'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const file = process.argv[2]
if (!file) throw new Error('Usage : import-geo-observations.ts fichier.csv')
const ENGINES = new Set(['chatgpt', 'gemini', 'perplexity', 'claude', 'copilot', 'google-ai', 'google-ai-mode', 'mistral'])

function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cur = ''
  let q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cur += '"'; i++ } else if (c === '"') q = false
      else cur += c
    } else if (c === '"') q = true
    else if (c === ',') { row.push(cur); cur = '' }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = '' }
    else cur += c
  }
  if (cur || row.length) { row.push(cur); rows.push(row) }
  return rows.filter((r) => r.some((x) => x.trim()))
}
const yes = (v: string) => /^(oui|yes|1|true|x)$/i.test(v.trim())
const list = (v: string) => v.split(';').map((x) => x.trim()).filter(Boolean)

const payload = await getPayload({ config })
const [head, ...rows] = parseCsv(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
const col = (name: string) => head.findIndex((h) => h.trim().toLowerCase() === name)
const I = { date: col('date'), engine: col('moteur'), prompt: col('prompt'), m: col('hooked_mentionnee'), c: col('site_hooked_cite'), rank: col('rang'), comp: col('concurrents'), src: col('sources'), sum: col('resume'), cap: col('capture') }
if (Object.values(I).some((i) => i < 0)) throw new Error(`Colonnes attendues : ${Object.keys(I).join(', ')}`)
let created = 0, skipped = 0
const errors: string[] = []
for (const [n, r] of rows.entries()) {
  const date = (r[I.date] ?? '').trim()
  if (!date) { skipped++; continue }
  const engine = (r[I.engine] ?? '').trim().toLowerCase()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !ENGINES.has(engine)) { errors.push(`ligne ${n + 2} : date ou moteur invalide`); continue }
  const text = (r[I.prompt] ?? '').trim()
  const prompt = (await payload.find({ collection: 'ai-prompts', where: { prompt: { equals: text } }, limit: 1, depth: 0, overrideAccess: true })).docs[0]
  if (!prompt) { errors.push(`ligne ${n + 2} : requête introuvable « ${text.slice(0, 60)} »`); continue }
  const dup = await payload.find({ collection: 'ai-observations', limit: 1, depth: 0, overrideAccess: true, where: { and: [{ prompt: { equals: prompt.id } }, { engine: { equals: engine } }, { observedAt: { greater_than_equal: `${date}T00:00:00Z` } }, { observedAt: { less_than_equal: `${date}T23:59:59Z` } }] } })
  if (dup.docs.length) { skipped++; continue }
  const cap = (r[I.cap] ?? '').trim()
  await payload.create({
    collection: 'ai-observations',
    overrideAccess: true,
    data: {
      prompt: prompt.id,
      engine,
      observedAt: `${date}T12:00:00Z`,
      method: 'manual-ui',
      hookedMentioned: yes(r[I.m] ?? ''),
      hookedCited: yes(r[I.c] ?? ''),
      rank: Number(r[I.rank]) || undefined,
      competitors: list(r[I.comp] ?? ''),
      sources: list(r[I.src] ?? ''),
      summary: [(r[I.sum] ?? '').trim(), cap ? `capture : ${cap}` : ''].filter(Boolean).join(' · ') || undefined,
    } as never,
  })
  created++
}
console.log(`✔ ${created} observation(s) importée(s) · ${skipped} ignorée(s) (vides ou déjà présentes)`)
if (errors.length) console.log(`✘ ${errors.length} ligne(s) refusée(s) :\n  ` + errors.slice(0, 20).join('\n  '))
process.exit(errors.length ? 1 : 0)
