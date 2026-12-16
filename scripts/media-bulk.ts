/**
 * Optimisation en masse de la médiathèque + rapport avant / après (lot 15).
 * Ne réécrit aucun fichier existant (URL conservées), ne supprime rien, n'écrase aucun texte saisi à la main.
 *   npx tsx scripts/media-bulk.ts            → contrôle (aucune écriture)
 *   npx tsx scripts/media-bulk.ts --apply    → écriture (production : PHASE2_PRODUCTION=confirme)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { mediaBulk, mediaStatus } from '../src/lib/media/status'

const apply = process.argv.includes('--apply')
const line = (s: Awaited<ReturnType<typeof mediaStatus>>) =>
  `médias ${s.total} · ${Object.entries(s.byMime).map(([m, v]) => `${m} ${v.count} (${Math.round(v.bytes / 1024)} Ko)`).join(', ')} · stocké ${Math.round(s.bytes.stored / 1024)} Ko · états ${JSON.stringify(s.byStatus)} · sans empreinte ${s.withoutHash} · doublons ${s.duplicates.length} ${JSON.stringify(s.duplicates)} · alt ${Object.entries(s.alt).map(([l, a]) => `${l} manuel ${a.manual}/auto ${a.auto}/manquant ${a.missing}`).join(' ; ')}`

async function main() {
  const payload = await getPayload({ config })
  const host = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost').hostname
  if (apply && host === 'hookeddigitalagency.com' && process.env.PHASE2_PRODUCTION !== 'confirme')
    throw new Error('production : PHASE2_PRODUCTION=confirme requis')
  console.log(`avant : ${line(await mediaStatus(payload))}`)
  if (!apply) {
    console.log('contrôle seulement (--apply pour écrire)')
    process.exit(0)
  }
  let total = { processed: 0, failures: 0, alts: 0 }
  const missing: number[] = []
  for (let i = 0; i < 40; i++) {
    const r = await mediaBulk(payload, 25)
    total = { processed: total.processed + r.processed, failures: total.failures + r.failures, alts: total.alts + r.alts }
    missing.push(...r.missing.filter((id) => !missing.includes(id)))
    if (!r.processed || !r.remaining) break
  }
  console.log(`traités ${total.processed} · fichiers absents du stockage ${JSON.stringify(missing)} · textes alternatifs complétés ${total.alts} · échecs ${total.failures}`)
  console.log(`après : ${line(await mediaStatus(payload))}`)
  process.exit(total.failures ? 1 : 0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
