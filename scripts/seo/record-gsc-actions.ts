/**
 * Enregistre dans Hooked OS les actions faites à la main dans Search Console (demandes d'indexation, validations).
 *   npx tsx scripts/seo/record-gsc-actions.ts <fichier.json>
 * Fichier : { "date": "2026-12-22", "requests": ["/fr/blog", …], "validations": [{ "reason": "…", "paths": ["…"] }] }
 * Une demande d'indexation n'est PAS une indexation : googleStatus n'est jamais modifié ici.
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'

type Input = { date: string; requests?: string[]; validations?: { reason: string; paths: string[] }[] }
const SITE = 'https://hookeddigitalagency.com'

async function main() {
  const input = JSON.parse(readFileSync(process.argv[2], 'utf8')) as Input
  const at = new Date(`${input.date}T12:00:00.000Z`).toISOString()
  const payload = await getPayload({ config })
  const find = async (p: string) =>
    (await payload.find({ collection: 'index-urls', where: { url: { equals: p.startsWith('http') ? p : SITE + encodeURI(p) } }, limit: 1, overrideAccess: true, depth: 0 })).docs[0] as
      | { id: number; auditDiagnosis?: string | null }
      | undefined
  const note = async (p: string, text: string, extra: Record<string, unknown> = {}) => {
    const doc = await find(p)
    if (!doc) return console.log(`✘ introuvable : ${p}`)
    const prev = doc.auditDiagnosis ?? ''
    await payload.update({
      collection: 'index-urls',
      id: doc.id,
      overrideAccess: true,
      data: { ...extra, auditDiagnosis: prev.includes(text) ? prev : `${prev}\n${text}`.trim() } as never,
    })
    console.log(`✔ ${p}`)
  }
  for (const p of input.requests ?? [])
    await note(p, `[${input.date}] Indexation demandée dans Search Console (inspection d’URL). Demande ≠ indexation : statut à revérifier.`, {
      manualStatus: 'done',
      manualDoneAt: at,
    })
  for (const v of input.validations ?? []) for (const p of v.paths) await note(p, `[${input.date}] Validation « ${v.reason} » lancée dans Search Console.`)
  if (input.requests?.length)
    await payload.create({
      collection: 'index-submissions',
      overrideAccess: true,
      data: { engine: 'google-manual', action: 'request-indexing', urlCount: input.requests.length, sample: input.requests.join('\n'), ok: true, simulated: false, message: `Demandes d’indexation faites dans Search Console le ${input.date} (inspection d’URL)` } as never,
    })
  for (const v of input.validations ?? [])
    await payload.create({
      collection: 'index-submissions',
      overrideAccess: true,
      data: { engine: 'google-manual', action: 'validate-fix', urlCount: v.paths.length, sample: v.paths.join('\n'), ok: true, simulated: false, message: `Validation « ${v.reason} » lancée dans Search Console le ${input.date}` } as never,
    })
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
