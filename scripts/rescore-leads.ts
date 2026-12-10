/** Recalcule score, note et canal de tous les leads (après modification des règles). Usage : npx tsx scripts/rescore-leads.ts */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

async function main() {
  const payload = await getPayload({ config })
  const all = await payload.find({
    collection: 'leads',
    limit: 10000,
    depth: 0,
    overrideAccess: true,
    pagination: false,
  })
  for (const l of all.docs)
    await payload.update({ collection: 'leads', id: l.id, data: {} as never, overrideAccess: true })
  console.log(`✔ ${all.docs.length} leads recalculés`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
