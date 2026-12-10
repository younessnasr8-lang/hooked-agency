import type { CollectionAfterChangeHook, CollectionBeforeChangeHook } from 'payload'
import { QUALIFIED_STAGES, stageLabel } from './pipeline'
import { scoreLead } from './scoring'

type Activity = { at: string; type: string; text: string; by?: string }

/** Score, canal, horodatages d'étape et historique automatique des changements. */
export const leadBeforeChange: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  req,
  operation,
}) => {
  const merged = { ...(originalDoc ?? {}), ...data }
  const s = scoreLead(merged)
  data.score = s.score
  data.grade = s.grade
  data.channel = s.channel
  data.scoreDetails = s.parts
  const now = new Date().toISOString()
  const by = (req.user as { email?: string } | null)?.email ?? 'système'
  const activity: Activity[] = [...((originalDoc?.activity as Activity[]) ?? [])]
  if (operation === 'create')
    activity.push({
      at: now,
      type: 'created',
      text: `Lead créé (score ${s.score}, canal ${s.channel})`,
      by,
    })
  const prev = originalDoc?.status as string | undefined
  if (operation === 'update' && data.status && data.status !== prev) {
    activity.push({
      at: now,
      type: 'status',
      text: `${stageLabel(prev)} → ${stageLabel(data.status)}`,
      by,
    })
    if (!originalDoc?.firstResponseAt && !['new', 'to-contact', 'spam'].includes(data.status))
      data.firstResponseAt = now
    if (QUALIFIED_STAGES.includes(data.status) && !originalDoc?.qualifiedAt) data.qualifiedAt = now
    if (['won', 'lost'].includes(data.status)) data.closedAt = now
  }
  if (
    operation === 'update' &&
    data.assignedTo &&
    data.assignedTo !==
      (typeof originalDoc?.assignedTo === 'object'
        ? originalDoc?.assignedTo?.id
        : originalDoc?.assignedTo)
  )
    activity.push({ at: now, type: 'assign', text: 'Lead réassigné', by })
  data.activity = activity.slice(-100)
  return data
}

/**
 * Attribution automatique à la création : commercial (rôle « sales ») ayant le moins de leads ouverts.
 * Sans commercial, le lead reste non assigné (visible par l'administration).
 */
export const leadAfterCreate: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create' || doc.assignedTo) return doc
  const sales = await req.payload.find({
    collection: 'users',
    where: { roles: { in: ['sales'] } },
    limit: 50,
    depth: 0,
    overrideAccess: true,
    req,
  })
  if (!sales.docs.length) return doc
  let best: { id: number | string; n: number } | null = null
  for (const u of sales.docs) {
    const n = (
      await req.payload.count({
        collection: 'leads',
        where: {
          and: [{ assignedTo: { equals: u.id } }, { status: { not_in: ['won', 'lost', 'spam'] } }],
        },
        overrideAccess: true,
        req,
      })
    ).totalDocs
    if (!best || n < best.n) best = { id: u.id, n }
  }
  if (best)
    await req.payload.update({
      collection: 'leads',
      id: doc.id,
      data: { assignedTo: best.id, status: 'to-contact' } as never,
      overrideAccess: true,
      req,
      context: { skipAssign: true },
    })
  return doc
}
