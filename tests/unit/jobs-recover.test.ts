import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Payload } from 'payload'
import { releaseStaleJobs, STALE_JOB_MS } from '../../src/lib/jobs/recover'

test('tâches interrompues : seules les tâches « en cours » depuis plus de 2 h sont libérées, et journalisées', async () => {
  const calls: { where: unknown; data: unknown }[] = []
  const logs: string[] = []
  const payload = {
    update: async (args: { where: unknown; data: unknown }) => {
      calls.push(args)
      return { docs: [{ id: 63, taskSlug: 'indexationDaily' }] }
    },
    logger: { warn: (m: string) => logs.push(m), error: () => {} },
  } as unknown as Payload
  const now = Date.parse('2026-12-15T10:00:00Z')
  const n = await releaseStaleJobs(payload, now)
  assert.equal(n, 1)
  assert.deepEqual(calls[0]!.data, { processing: false })
  assert.deepEqual(calls[0]!.where, {
    and: [{ processing: { equals: true } }, { updatedAt: { less_than: new Date(now - STALE_JOB_MS).toISOString() } }],
  })
  assert.equal(STALE_JOB_MS, 2 * 60 * 60 * 1000)
  assert.match(logs[0]!, /indexationDaily \(#63\)/)
})
