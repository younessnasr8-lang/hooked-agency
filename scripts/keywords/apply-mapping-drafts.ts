/**
 * Renseigne dans le CMS, EN BROUILLON, le mapping final (reports/keywords/mapping-final.json) :
 * intention de recherche sur chaque page commerciale ; mot-clé principal et secondaires seulement s'ils sont vides
 * (un choix déjà déclaré n'est jamais écrasé). Les pages en ligne ne changent pas avant publication.
 *   Simulation : npx tsx scripts/keywords/apply-mapping-drafts.ts      Application : --apply
 */
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'

type Row = { collection: string; id: number; lang: 'fr' | 'en' | 'ar'; primary: string; secondary: string[]; pageIntent: string; declared: boolean; primarySource: string }
const { rows } = JSON.parse(fs.readFileSync('reports/keywords/mapping-final.json', 'utf8')) as { rows: Row[] }
const INTENT: Record<string, string> = { commercial: 'commercial', 'commercial local': 'local-commercial', transactionnel: 'transactional', informationnel: 'informational' }
const apply = process.argv.includes('--apply')
const payload = await getPayload({ config })
let n = 0
for (const r of rows) {
  const cur = (await payload.findByID({ collection: r.collection as never, id: r.id, locale: r.lang, fallbackLocale: false as never, draft: true, depth: 0, overrideAccess: true })) as { seo?: Record<string, unknown> }
  const seo = { ...(cur.seo ?? {}) }
  const next: Record<string, unknown> = { ...seo, intent: seo.intent || INTENT[r.pageIntent] }
  if (!seo.primaryKeyword) next.primaryKeyword = r.primary
  if (!(seo.secondaryKeywords as string[] | undefined)?.length && r.secondary.length) next.secondaryKeywords = r.secondary
  const changed = JSON.stringify(next) !== JSON.stringify(seo)
  if (!changed) continue
  n++
  if (apply)
    await payload.update({ collection: r.collection as never, id: r.id, locale: r.lang, draft: true, overrideAccess: true, data: { seo: next, _status: 'draft' } as never, context: { skipSeoAudit: true } })
}
console.log(`${n} fiche(s)×langue ${apply ? 'mises à jour en brouillon' : 'à mettre à jour (simulation)'}`)
process.exit(0)
