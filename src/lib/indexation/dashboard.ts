import type { Payload } from 'payload'
import type { TechIssue } from './analyze'
import { ensureGscOAuth } from '../searchconsole/oauth'
import {
  INSPECTIONS_PER_DAY,
  MANUAL_REQUESTS_PER_DAY,
  bingConfigured,
  gscConfigured,
  gscServiceAccountEmail,
  gscSite,
  indexNowKey,
  indexationMode,
  modeReason,
  siteUrl,
} from './config'

/** Données du tableau de bord Indexation Manager : uniquement ce qui a été observé (aucune estimation). */
export async function indexationDashboard(payload: Payload) {
  await ensureGscOAuth(payload).catch(() => undefined)
  const urls = (
    await payload.find({ collection: 'index-urls', overrideAccess: true, limit: 0, pagination: false, depth: 0, sort: '-manualPriority' })
  ).docs as unknown as {
    id: number
    url: string
    path: string
    locale?: string
    section?: string
    active?: boolean
    googleStatus?: string
    googleCoverage?: string
    googleLastCrawl?: string
    inspectedAt?: string
    indexNowAt?: string
    indexNowStatus?: string
    diagnosis?: string
    techIssues?: TechIssue[]
    manualStatus?: string
    manualPriority?: number
    internalLinksIn?: number
    httpStatus?: number
    firstSeenAt?: string
    indexedConfirmedAt?: string
  }[]
  const active = urls.filter((u) => u.active !== false)
  const count = (s: string) => active.filter((u) => u.googleStatus === s).length
  const byLocale = (['fr', 'en', 'ar'] as const).map((l) => {
    const a = active.filter((u) => u.locale === l)
    return { locale: l, total: a.length, indexed: a.filter((u) => u.googleStatus === 'indexed').length }
  })
  const subs = (
    await payload.find({ collection: 'index-submissions', overrideAccess: true, limit: 60, depth: 0, sort: '-createdAt' })
  ).docs as unknown as { id: number; createdAt: string; engine: string; action: string; urlCount: number; ok: boolean; simulated: boolean; httpStatus?: number; message: string; sample?: string; summary?: Record<string, number> }[]
  const runs = (
    await payload.find({ collection: 'index-submissions', overrideAccess: true, limit: 60, depth: 0, sort: '-createdAt', where: { engine: { equals: 'run' } } })
  ).docs as unknown as { createdAt: string; summary?: Record<string, number> }[]
  // Un point par jour (dernier passage du jour)
  const history = new Map<string, { day: string; total: number; indexed: number }>()
  for (const r of [...runs].reverse()) {
    if (!r.summary) continue
    const day = r.createdAt.slice(0, 10)
    history.set(day, { day, total: r.summary.total ?? 0, indexed: r.summary.indexed ?? 0 })
  }
  const lastIndexNow = subs.find((s) => s.engine === 'indexnow')
  const lastCrawl = active.map((u) => u.googleLastCrawl).filter(Boolean).sort().pop() ?? null
  const issues = active.filter((u) => (u.techIssues ?? []).length)
  const issueCounts = new Map<string, { label: string; severity: string; count: number }>()
  for (const u of issues)
    for (const i of u.techIssues ?? []) {
      const k = `${i.severity}:${i.code}`
      const c = issueCounts.get(k) ?? { label: i.label.replace(/\d+/g, 'n'), severity: i.severity, count: 0 }
      c.count++
      issueCounts.set(k, c)
    }
  return {
    generatedAt: new Date().toISOString(),
    site: siteUrl(),
    mode: indexationMode(),
    modeReason: modeReason(),
    connections: {
      gsc: gscConfigured(),
      gscSite: gscSite(),
      gscAccount: gscServiceAccountEmail(),
      indexNow: Boolean(indexNowKey()),
      bing: bingConfigured(),
      inspectionsPerDay: INSPECTIONS_PER_DAY(),
      manualPerDay: MANUAL_REQUESTS_PER_DAY,
    },
    totals: {
      total: active.length,
      indexed: count('indexed'),
      notIndexed: count('discovered') + count('crawled') + count('not-indexed') + count('error'),
      pending: count('pending'),
      discovered: count('discovered'),
      crawled: count('crawled'),
      otherNotIndexed: count('not-indexed'),
      googleErrors: count('error'),
      blocking: active.filter((u) => (u.techIssues ?? []).some((i) => i.severity === 'blocking')).length,
      removed: urls.length - active.length,
    },
    byLocale,
    lastCrawl,
    lastIndexNow: lastIndexNow ? { at: lastIndexNow.createdAt, ok: lastIndexNow.ok, simulated: lastIndexNow.simulated, message: lastIndexNow.message } : null,
    history: [...history.values()].slice(-30),
    submissions: subs.filter((s) => s.engine !== 'run').slice(0, 40),
    runs: subs.filter((s) => s.engine === 'run').slice(0, 10),
    issueCounts: [...issueCounts.values()].sort((a, b) => (a.severity === b.severity ? b.count - a.count : a.severity === 'blocking' ? -1 : 1)),
    manualQueue: active.filter((u) => u.manualStatus === 'todo').slice(0, 50),
    notIndexed: active.filter((u) => u.googleStatus && !['indexed', 'pending'].includes(u.googleStatus)).slice(0, 100),
    withIssues: issues
      .sort((a, b) => Number((b.techIssues ?? []).some((i) => i.severity === 'blocking')) - Number((a.techIssues ?? []).some((i) => i.severity === 'blocking')))
      .slice(0, 100),
    urls: active.map((u) => ({ url: u.url, path: u.path, locale: u.locale, section: u.section, googleStatus: u.googleStatus })),
  }
}

export type IndexationDashboard = Awaited<ReturnType<typeof indexationDashboard>>
