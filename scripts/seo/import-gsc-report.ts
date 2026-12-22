/**
 * Importe dans Hooked OS (Indexation : URL) le diagnostic des URL du rapport Search Console « Indexation des pages ».
 *   npx tsx scripts/seo/import-gsc-report.ts <fichier.json> [--dry]
 * Fichier : [{ "path": "/fr/...", "reason": "Exclue par la balise noindex", "action": "legitimate", "diagnosis": "…",
 *             "requestIndexing": true }]
 * Met à jour la ligne existante (URL du sitemap) ou en crée une inactive (URL hors sitemap : 404, catégories vides…).
 * N'écrit que les champs d'audit (et « À demander » pour les demandes d'indexation) : rien sur le site public.
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { localeOf } from '../../src/lib/indexation/analyze'

type Row = { path: string; url?: string; reason: string; action: string; diagnosis: string; requestIndexing?: boolean }
const [file, flag] = process.argv.slice(2)
const dry = flag === '--dry'
const SITE = 'https://hookeddigitalagency.com'
const ACTIONS = ['fixed', 'legitimate', 'enrich', 'links', 'request', 'watch']

async function main() {
  const rows = JSON.parse(readFileSync(file, 'utf8')) as Row[]
  const payload = await getPayload({ config })
  const now = new Date().toISOString()
  let updated = 0
  let created = 0
  for (const r of rows) {
    if (!ACTIONS.includes(r.action)) throw new Error(`Action inconnue : ${r.action} (${r.path})`)
    const url = r.url ?? SITE + encodeURI(r.path)
    const found = await payload.find({ collection: 'index-urls', where: { url: { equals: url } }, limit: 1, overrideAccess: true, depth: 0 })
    const audit = {
      gscReportReason: r.reason,
      gscReportSeenAt: '2026-12-21T00:00:00.000Z',
      auditAction: r.action,
      auditDiagnosis: r.diagnosis,
      auditAt: now,
      ...(r.requestIndexing ? { manualStatus: 'todo' } : {}),
    }
    if (dry) {
      console.log(`${found.docs[0] ? 'maj ' : 'créer'} ${r.path} → ${r.action}`)
      continue
    }
    if (found.docs[0]) {
      await payload.update({ collection: 'index-urls', id: found.docs[0].id, overrideAccess: true, data: audit as never })
      updated++
    } else {
      await payload.create({
        collection: 'index-urls',
        overrideAccess: true,
        data: { url, path: r.url ? r.url : r.path, locale: r.url ? null : localeOf(r.path), section: r.url ? 'redirection' : 'hors-sitemap', active: false, googleStatus: 'not-indexed', ...audit } as never,
      })
      created++
    }
  }
  console.log(`${rows.length} URL : ${updated} mises à jour, ${created} créées (hors sitemap)${dry ? ' — simulation' : ''}`)
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
