import { getPayload } from 'payload'
import config from '../src/payload.config'
const payload = await getPayload({ config })
const mode = process.argv[2]
if (mode === 'queue') {
  const d = await payload.find({ collection: 'services', where: { _status: { equals: 'draft' } }, limit: 1, page: Number(process.argv[4] || 1), depth: 0, overrideAccess: true })
  const doc = d.docs[0] as { id: number; title?: string }
  const when = new Date(Date.now() + Number(process.argv[3] || 120) * 1000)
  const j = await payload.jobs.queue({ task: 'schedulePublish', input: { type: 'publish', doc: { relationTo: 'services', value: doc.id } }, waitUntil: when } as never)
  console.log(JSON.stringify({ job: j.id, service: doc.id, waitUntil: when.toISOString() }))
} else {
  const id = Number(process.argv[3]); const sid = Number(process.argv[4])
  const j = await payload.findByID({ collection: 'payload-jobs', id, overrideAccess: true, depth: 0 }) as unknown as Record<string, unknown>
  const live = await payload.db.findOne({ collection: 'services', where: { id: { equals: sid } } }) as { _status?: string }
  console.log(JSON.stringify({ completedAt: j.completedAt, hasError: j.hasError, processing: j.processing, liveStatus: live?._status }))
}
process.exit(0)
