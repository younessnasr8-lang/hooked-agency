import type { Payload } from 'payload'
import { PROVIDERS, trackingEnv } from './catalog'
import { activeTags, effectiveEvents, loadTrackingState } from './config'

type Log = { id: number; createdAt: string; kind: string; provider?: string; eventKey?: string; ok?: boolean; simulated?: boolean; duplicate?: boolean; message?: string; path?: string; env?: string }

/** Données du tableau de bord Marketing & Tracking (aucun secret : présence des variables seulement). */
export async function trackingDashboard(payload: Payload) {
  const s = await loadTrackingState(payload)
  const since = new Date(Date.now() - 7 * 86400_000).toISOString()
  const [logs, week, dupes, errors, scripts] = await Promise.all([
    payload.find({ collection: 'tracking-logs' as never, overrideAccess: true, depth: 0, limit: 60, sort: '-createdAt' }),
    payload.find({ collection: 'tracking-logs' as never, overrideAccess: true, depth: 0, limit: 2000, pagination: false, where: { and: [{ createdAt: { greater_than: since } }, { kind: { in: ['server-event', 'browser-debug'] } }] } as never }),
    payload.count({ collection: 'tracking-logs' as never, overrideAccess: true, where: { and: [{ createdAt: { greater_than: since } }, { duplicate: { equals: true } }] } as never }),
    payload.count({ collection: 'tracking-logs' as never, overrideAccess: true, where: { and: [{ createdAt: { greater_than: since } }, { ok: { equals: false } }] } as never }),
    payload.find({ collection: 'tracking-scripts' as never, overrideAccess: true, depth: 0, limit: 300, pagination: false }),
  ])
  const tags = activeTags(s)
  const events = effectiveEvents(s)
  const byEvent = new Map<string, { server: number; browser: number; dup: number }>()
  for (const l of week.docs as unknown as Log[]) {
    const k = l.eventKey ?? '?'
    const e = byEvent.get(k) ?? { server: 0, browser: 0, dup: 0 }
    if (l.kind === 'server-event') e.server++
    else e.browser++
    if (l.duplicate) e.dup++
    byEvent.set(k, e)
  }
  const sc = scripts.docs as unknown as { id: number; name: string; kind: string; active?: boolean; reviewStatus?: string; environments?: string[]; consentCategory?: string; position?: string; fingerprint?: string; validatedFingerprint?: string; updatedAt: string }[]
  return {
    generatedAt: new Date().toISOString(),
    env: trackingEnv(),
    killed: s.killed,
    killedBy: s.killedBy,
    legacy: s.legacy,
    gtmCentral: s.gtmCentral,
    integrations: PROVIDERS.map((p) => {
      const i = s.integrations.find((x) => x.key === p.key) as (typeof s.integrations)[number] & { id?: number; status?: string; lastCheckAt?: string; lastCheckMessage?: string }
      const tag = tags.find((t) => t.key === p.key)
      return {
        key: p.key,
        label: p.label,
        group: p.group,
        id: i?.id ?? null,
        exists: Boolean(i),
        enabled: Boolean(i?.enabled),
        productionId: i?.productionId ?? null,
        stagingId: i?.stagingId ?? null,
        loadVia: i?.loadVia ?? null,
        loadedHere: tag ? (tag.direct ? 'site' : 'gtm') : null,
        status: i?.status ?? 'unknown',
        lastCheckAt: i?.lastCheckAt ?? null,
        lastCheckMessage: i?.lastCheckMessage ?? null,
        serverEnv: p.serverEnv.map((k) => ({ key: k, present: Boolean(process.env[k]) })),
        help: p.help,
      }
    }),
    events: events.map((e) => ({ ...e, week: byEvent.get(e.key) ?? { server: 0, browser: 0, dup: 0 } })),
    eventsSeeded: s.events.length > 0,
    scripts: sc.map((x) => ({ id: x.id, name: x.name, kind: x.kind, active: Boolean(x.active), reviewStatus: x.fingerprint && x.fingerprint === x.validatedFingerprint ? 'validated' : (x.reviewStatus ?? 'pending'), environments: x.environments ?? [], consent: x.consentCategory, position: x.position, updatedAt: x.updatedAt })),
    totals: {
      tagsLoaded: tags.length,
      viaGtm: tags.filter((t) => !t.direct).length,
      eventsEnabled: events.filter((e) => e.enabled).length,
      scriptsActive: sc.filter((x) => x.active && x.fingerprint === x.validatedFingerprint).length,
      scriptsPending: sc.filter((x) => x.active && x.fingerprint !== x.validatedFingerprint).length,
      weekServer: (week.docs as unknown as Log[]).filter((l) => l.kind === 'server-event').length,
      weekBrowser: (week.docs as unknown as Log[]).filter((l) => l.kind === 'browser-debug').length,
      weekDuplicates: dupes.totalDocs,
      weekErrors: errors.totalDocs,
    },
    logs: (logs.docs as unknown as Log[]).map((l) => ({ id: l.id, createdAt: l.createdAt, kind: l.kind, provider: l.provider, eventKey: l.eventKey, ok: l.ok, simulated: l.simulated, duplicate: l.duplicate, message: l.message, path: l.path })),
  }
}
export type TrackingDashboard = Awaited<ReturnType<typeof trackingDashboard>>
