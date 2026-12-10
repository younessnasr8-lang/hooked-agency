/**
 * Import en ligne de commande d'un ou plusieurs exports de mots-clés.
 * npx tsx scripts/import-keywords.ts --source keyword-planner --location "Maroc" --date 2026-12-10 fichier1.csv fichier2.csv
 */
import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { parseKeywordFile } from '../src/lib/keywords/parse'
import {
  importKeywords,
  loadMappingContext,
  pruneToReference,
  reclassifyKeywords,
} from '../src/lib/keywords/importer'
import { syncOpportunities } from '../src/lib/keywords/opportunities'

const args = process.argv.slice(2)
const opt = (name: string, def: string) => {
  const i = args.indexOf(`--${name}`)
  if (i < 0) return def
  const v = args[i + 1]
  args.splice(i, 2)
  return v
}
const source = opt('source', 'keyword-planner')
const dataLocation = opt('location', 'Maroc')
const collectedAt = opt('date', new Date().toISOString().slice(0, 10))
const language = opt('language', 'fr') as 'fr' | 'en' | 'ar'
const reclassify = args.includes('--reclassify')
if (reclassify) args.splice(args.indexOf('--reclassify'), 1)
const authoritative = args.includes('--authoritative')
if (authoritative) args.splice(args.indexOf('--authoritative'), 1)
const opportunities = args.includes('--opportunities')
if (opportunities) args.splice(args.indexOf('--opportunities'), 1)

async function main() {
  const payload = await getPayload({ config })
  const ctx = await loadMappingContext(payload)
  for (const file of args) {
    const parsed = await parseKeywordFile(file, fs.readFileSync(file))
    const t = Date.now()
    const stats = await importKeywords(
      payload,
      parsed.rows,
      { source, language, collectedAt, dataLocation, batch: path.basename(file) },
      ctx,
    )
    if (authoritative)
      console.log(
        'lignes hors référence supprimées',
        await pruneToReference(payload, parsed.rows, language),
      )
    console.log(
      path.basename(file),
      `${parsed.rows.length} lignes`,
      JSON.stringify(stats),
      `${((Date.now() - t) / 1000).toFixed(0)} s`,
    )
  }
  if (reclassify) {
    const t = Date.now()
    console.log(
      'reclassés',
      await reclassifyKeywords(payload, ctx),
      `${((Date.now() - t) / 1000).toFixed(0)} s`,
    )
  }
  if (opportunities) console.log('opportunités', JSON.stringify(await syncOpportunities(payload)))
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
