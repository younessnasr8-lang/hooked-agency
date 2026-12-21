import type { Payload } from 'payload'
import {
  type GoogleStatus,
  type Inspection,
  type PageFacts,
  type SitemapUrl,
  type TechIssue,
  classify,
  contentHash,
  diagnose,
  localeOf,
  manualPriority,
  nextInspection,
  parsePage,
  parseRobots,
  parseSitemapIndex,
  parseUrlset,
  pathOf,
  robotsAllows,
  sectionOf,
  techIssues,
} from './analyze'
import {
  INDEXNOW_MIN_INTERVAL_H,
  INSPECTIONS_PER_DAY,
  INSPECTION_DELAY_MS,
  MANUAL_REQUESTS_PER_DAY,
  QUICK_SCAN_DELAY_MS,
  bingConfigured,
  fetchBase,
  gscConfigured,
  gscSitemapSubmitAllowed,
  inspectionAllowed,
  indexNowKey,
  indexationMode,
  siteUrl,
} from './config'
import { ensureGscOAuth } from '../searchconsole/oauth'
import { bingSubmitFeed, gscInspect, gscListSitemaps, gscSubmitSitemap, indexNowSubmit, readonlyToken } from './engines'

/**
 * Indexation Manager — exécution.
 * - « daily » (tâche planifiée chaque nuit sur le serveur) et « manual » (bouton) : inventaire, contrôles, IndexNow,
 *   Search Console (sitemap + inspections dans la limite du quota), file des demandes manuelles.
 * - « quick » (quelques minutes après une publication / dépublication) : inventaire, contrôles, IndexNow ; les URL
 *   nouvelles ou modifiées entrent dans la file de suivi Google (inspectées au prochain passage quotidien).
 * L'indexation n'est déclarée « indexée » que si l'API URL Inspection le confirme.
 */
export type RunKind = 'daily' | 'quick' | 'manual'

type Row = {
  id: number | string
  url: string
  active?: boolean | null
  contentHash?: string | null
  googleStatus?: GoogleStatus | null
  googleCoverage?: string | null
  googleVerdict?: string | null
  googleCanonical?: string | null
  googlePageFetchState?: string | null
  inspectedAt?: string | null
  nextInspectionAt?: string | null
  indexNowAt?: string | null
  indexNowHash?: string | null
  manualStatus?: 'none' | 'todo' | 'done' | null
  manualDoneAt?: string | null
  indexedConfirmedAt?: string | null
  removedAt?: string | null
  section?: string | null
  locale?: string | null
  techIssues?: TechIssue[] | null
  lastChangedAt?: string | null
}

const UA = 'HookedIndexationManager/1.0 (+contrôle interne)'
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const nowIso = () => new Date().toISOString()
const today = () => new Date().toISOString().slice(0, 10)

/** Chemin à demander à l'application pour une URL publique (même chemin, base interne). */
const internal = (url: string) => {
  const u = new URL(url)
  return `${fetchBase()}${u.pathname}${u.search}`
}

async function get(url: string, opts: { redirect?: RequestRedirect } = {}) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xml,text/plain' }, redirect: opts.redirect ?? 'manual', signal: AbortSignal.timeout(30000) })
    return { status: r.status, headers: r.headers, text: r.status === 200 ? await r.text() : '' }
  } catch {
    return { status: 0, headers: new Headers(), text: '' }
  }
}

/** Inventaire des URL publiques à partir du sitemap servi par l'application (source unique de vérité). */
export async function inventory(): Promise<Map<string, SitemapUrl & { section: string }>> {
  const out = new Map<string, SitemapUrl & { section: string }>()
  const idx = await get(`${fetchBase()}/sitemap.xml`)
  if (idx.status !== 200) throw new Error(`sitemap.xml : HTTP ${idx.status}`)
  for (const sm of parseSitemapIndex(idx.text)) {
    const r = await get(internal(sm))
    if (r.status !== 200) throw new Error(`${pathOf(sm)} : HTTP ${r.status}`)
    for (const u of parseUrlset(r.text)) out.set(u.url, { ...u, section: sectionOf(sm, pathOf(u.url)) })
  }
  return out
}

async function pool<T>(items: T[], n: number, fn: (x: T) => Promise<void>) {
  let i = 0
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) await fn(items[i++])
  }))
}

async function log(payload: Payload, data: { engine: string; action: string; urlCount: number; sample?: string; httpStatus?: number; ok: boolean; simulated: boolean; message: string; summary?: unknown }) {
  await payload.create({ collection: 'index-submissions', overrideAccess: true, data: { ...data, message: data.message.slice(0, 2000), sample: (data.sample ?? '').slice(0, 4000) } as never })
}

async function inspectionsToday(payload: Payload) {
  const r = await payload.find({
    collection: 'index-submissions',
    overrideAccess: true,
    limit: 0,
    pagination: false,
    depth: 0,
    where: { and: [{ engine: { equals: 'google-inspection' } }, { simulated: { equals: false } }, { createdAt: { greater_than_equal: `${today()}T00:00:00.000Z` } }] },
    select: { urlCount: true } as never,
  })
  return (r.docs as unknown as { urlCount?: number }[]).reduce((s, d) => s + (d.urlCount ?? 0), 0)
}

async function allRows(payload: Payload): Promise<Row[]> {
  const r = await payload.find({ collection: 'index-urls', overrideAccess: true, limit: 0, pagination: false, depth: 0 })
  return r.docs as unknown as Row[]
}

function inspectionFields(status: GoogleStatus, r: Inspection) {
  return {
    googleStatus: status,
    googleVerdict: r.verdict ?? null,
    googleCoverage: r.coverageState ?? null,
    googleIndexingState: r.indexingState ?? null,
    googlePageFetchState: r.pageFetchState ?? null,
    googleRobotsTxtState: r.robotsTxtState ?? null,
    googleCanonical: r.googleCanonical ?? null,
    googleLastCrawl: r.lastCrawlTime ?? null,
    inspectedAt: nowIso(),
    inspectionError: null,
    nextInspectionAt: nextInspection(status).toISOString(),
  }
}

let running: Promise<unknown> | null = null

export async function runIndexation(payload: Payload, kind: RunKind) {
  if (running) return { skipped: true, message: 'Une exécution est déjà en cours.' }
  const p = doRun(payload, kind).finally(() => {
    running = null
  })
  running = p
  return p
}

async function doRun(payload: Payload, kind: RunKind) {
  const mode = indexationMode()
  const live = mode === 'live'
  const started = Date.now()
  const origin = new URL(siteUrl()).origin

  // 1. Inventaire + fichiers de référence
  const inv = await inventory()
  const robots = parseRobots((await get(`${fetchBase()}/robots.txt`)).text)
  const llms = (await get(`${fetchBase()}/llms-full.txt`)).text
  const llmsDecoded = (() => {
    try {
      return decodeURI(llms)
    } catch {
      return llms
    }
  })()

  // 2. Exploration de toutes les URL du sitemap (maillage entrant calculé sur l'ensemble)
  const pages = new Map<string, { status: number; xRobots: string | null; facts: PageFacts | null }>()
  await pool([...inv.keys()], 3, async (url) => {
    const r = await get(internal(url))
    pages.set(url, { status: r.status, xRobots: r.headers.get('x-robots-tag'), facts: r.status === 200 ? parsePage(r.text, origin) : null })
  })
  const incoming = new Map<string, number>()
  for (const [from, pg] of pages)
    for (const to of pg.facts?.internalLinks ?? []) {
      if (to === `${origin}${pathOf(from)}`.replace(/\/$/, '')) continue
      incoming.set(to, (incoming.get(to) ?? 0) + 1)
    }

  // 3. Mise à jour du registre
  const rows = new Map((await allRows(payload)).map((r) => [r.url, r]))
  const changed: string[] = []
  const created: string[] = []
  const issuesOf = new Map<string, TechIssue[]>()
  for (const [url, s] of inv) {
    const pg = pages.get(url)!
    const path = pathOf(url)
    const inLlms = ['services', 'cities'].includes(s.section) ? llms.includes(url) || llmsDecoded.includes(`${origin}${path}`) : null
    const issues = techIssues({
      url,
      status: pg.status,
      xRobots: pg.xRobots,
      facts: pg.facts,
      sitemapAlternates: s.alternates,
      robotsAllowed: robotsAllows(robots, new URL(url).pathname) && robotsAllows(robots, path),
      expectIndexable: live || process.env.SITE_INDEXABLE === 'true',
      internalLinksIn: incoming.get(`${origin}${path}`.replace(/\/$/, '')) ?? 0,
      section: s.section,
      inLlms,
    })
    issuesOf.set(url, issues)
    const hash = contentHash(pg.facts, s.lastmod, pg.status)
    const f = pg.facts
    const base = {
      path,
      locale: localeOf(path),
      section: s.section,
      active: true,
      removedAt: null,
      sitemapLastmod: s.lastmod,
      httpStatus: pg.status,
      checkedAt: nowIso(),
      title: f?.title ?? null,
      titleLength: f?.title.length ?? null,
      descriptionLength: f?.description.length ?? null,
      h1Count: f?.h1Count ?? null,
      words: f?.words ?? null,
      canonical: f?.canonical ?? null,
      internalLinksIn: incoming.get(`${origin}${path}`.replace(/\/$/, '')) ?? 0,
      inLlms,
      techIssues: issues,
      blockingIssues: issues.filter((i) => i.severity === 'blocking').length,
      contentHash: hash,
    }
    const row = rows.get(url)
    if (!row) {
      const doc = await payload.create({
        collection: 'index-urls',
        overrideAccess: true,
        data: { url, ...base, firstSeenAt: nowIso(), lastChangedAt: nowIso(), googleStatus: 'pending', nextInspectionAt: nowIso(), manualStatus: 'none' } as never,
      })
      rows.set(url, doc as unknown as Row)
      created.push(url)
    } else {
      const isChanged = row.contentHash !== hash || !row.active
      const extra = isChanged
        ? {
            lastChangedAt: nowIso(),
            // Page modifiée : nouvelle inspection Google au prochain passage (l'état actuel reste affiché jusque-là)
            nextInspectionAt: nowIso(),
            ...(row.googleStatus === 'indexed' ? {} : { googleStatus: 'pending' }),
          }
        : {}
      const doc = await payload.update({ collection: 'index-urls', id: row.id, overrideAccess: true, data: { ...base, ...extra } as never })
      rows.set(url, doc as unknown as Row)
      if (isChanged) changed.push(url)
    }
  }
  // URL retirées du sitemap (dépubliées, supprimées, renommées)
  const removed: { url: string; status: number }[] = []
  for (const [url, row] of rows) {
    if (inv.has(url) || row.active === false) continue
    const r = await get(internal(url))
    removed.push({ url, status: r.status })
    await payload.update({
      collection: 'index-urls',
      id: row.id,
      overrideAccess: true,
      data: { active: false, removedAt: nowIso(), httpStatus: r.status, checkedAt: nowIso(), manualStatus: 'none', manualPriority: 0, diagnosis: `Retirée du sitemap (HTTP ${r.status}).` } as never,
    })
  }

  // 4. IndexNow : nouvelles, modifiées et supprimées, une seule fois par version et au plus toutes les 24 h
  const minAge = Date.now() - INDEXNOW_MIN_INTERVAL_H * 3600e3
  const toSubmit: string[] = []
  for (const [url, row] of rows) {
    if (!inv.has(url)) continue
    if ((issuesOf.get(url) ?? []).some((i) => i.severity === 'blocking')) continue
    if (row.indexNowHash === row.contentHash) continue
    if (row.indexNowAt && Date.parse(row.indexNowAt) > minAge) continue
    toSubmit.push(url)
  }
  const goneForEngines = removed.filter((r) => [404, 410, 301, 308].includes(r.status)).map((r) => r.url)
  const indexNowList = [...toSubmit, ...goneForEngines]
  let indexNow: { ok: boolean; status: number; message: string } | null = null
  if (indexNowList.length) {
    if (live && indexNowKey()) {
      indexNow = await indexNowSubmit(indexNowList)
      if (indexNow.ok)
        for (const url of toSubmit) {
          const row = rows.get(url)!
          await payload.update({ collection: 'index-urls', id: row.id, overrideAccess: true, data: { indexNowAt: nowIso(), indexNowStatus: indexNow.message, indexNowHash: row.contentHash } as never })
        }
      else
        for (const url of toSubmit)
          await payload.update({ collection: 'index-urls', id: rows.get(url)!.id, overrideAccess: true, data: { indexNowStatus: `Échec : ${indexNow.message}` } as never })
      await log(payload, { engine: 'indexnow', action: 'submit', urlCount: indexNowList.length, sample: indexNowList.slice(0, 50).map(pathOf).join('\n'), httpStatus: indexNow.status, ok: indexNow.ok, simulated: false, message: indexNow.message })
    } else {
      indexNow = { ok: true, status: 0, message: live ? 'INDEXNOW_KEY absente : aucune soumission' : 'Simulation : aucune soumission' }
      await log(payload, { engine: 'indexnow', action: 'submit', urlCount: indexNowList.length, sample: indexNowList.slice(0, 50).map(pathOf).join('\n'), ok: true, simulated: true, message: `${indexNow.message} (${indexNowList.length} URL auraient été envoyées)` })
    }
  }

  // 5. Google Search Console : sitemap et inspections (passage quotidien ou manuel uniquement)
  let inspected = 0
  // Lecture Search Console (état du sitemap, inspection d'URL) : production + connexion. Les soumissions (sitemap, Bing)
  // exigent en plus le mode « live » (INDEXATION_ENABLED=true).
  await ensureGscOAuth(payload)
  const canRead = live || inspectionAllowed()
  let googleNote = canRead ? (gscConfigured() ? '' : 'Search Console non connectée') : 'Simulation : aucune requête Google'
  if (canRead && gscConfigured() && kind !== 'quick') {
    const feed = `${siteUrl()}/sitemap.xml`
    try {
      const list = await gscListSitemaps()
      const known = list.sitemaps.find((s) => s.path === feed)
      if ((!list.ok || !known) && live && gscSitemapSubmitAllowed()) {
        const r = await gscSubmitSitemap(feed)
        await log(payload, { engine: 'google-sitemap', action: 'submit', urlCount: inv.size, sample: feed, httpStatus: r.status, ok: r.ok, simulated: false, message: r.message })
      } else if (!list.ok || !known) {
        await log(payload, { engine: 'google-sitemap', action: 'status', urlCount: 0, sample: feed, httpStatus: list.status, ok: false, simulated: false, message: list.ok ? 'Sitemap inconnu de Google ; soumission automatique désactivée (GSC_SITEMAP_SUBMIT) : le soumettre dans Search Console' : list.message })
      } else {
        await log(payload, { engine: 'google-sitemap', action: 'status', urlCount: 0, sample: feed, httpStatus: list.status, ok: !Number(known.errors ?? 0), simulated: false, message: `Dernier téléchargement par Google : ${known.lastDownloaded ?? 'jamais'} · erreurs ${known.errors ?? 0} · avertissements ${known.warnings ?? 0}${known.isPending ? ' · en attente' : ''}` })
      }
    } catch (e) {
      await log(payload, { engine: 'google-sitemap', action: 'submit', urlCount: 0, ok: false, simulated: false, message: (e as Error).message })
    }
    if (live && bingConfigured() && kind === 'daily' && new Date().getUTCDay() === 1) {
      const r = await bingSubmitFeed(feed).catch((e) => ({ ok: false, status: 0, message: (e as Error).message }))
      await log(payload, { engine: 'bing', action: 'submit-feed', urlCount: 0, sample: feed, httpStatus: r.status, ok: r.ok, simulated: false, message: r.message })
    }

    const budget = Math.max(0, INSPECTIONS_PER_DAY() - (await inspectionsToday(payload)))
    const due = [...rows.values()]
      .filter((r) => inv.has(r.url) && (!r.nextInspectionAt || Date.parse(r.nextInspectionAt) <= Date.now()))
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, budget)
    if (due.length) {
      let token = await readonlyToken()
      let tokenAt = Date.now()
      const counts: Record<string, number> = {}
      let lastError = ''
      for (const row of due) {
        if (Date.now() - tokenAt > 45 * 60e3) {
          token = await readonlyToken()
          tokenAt = Date.now()
        }
        const r = await gscInspect(row.url, token).catch((e) => ({ ok: false, status: 0, result: null, message: (e as Error).message }))
        if (!r.ok || !r.result) {
          lastError = r.message
          await payload.update({ collection: 'index-urls', id: row.id, overrideAccess: true, data: { inspectionError: r.message.slice(0, 500), nextInspectionAt: new Date(Date.now() + 864e5).toISOString() } as never })
          if (r.status === 429 || r.status === 403 || /quota/i.test(r.message)) break
          continue
        }
        const status = classify(r.result)
        counts[status] = (counts[status] ?? 0) + 1
        inspected++
        const doc = await payload.update({ collection: 'index-urls', id: row.id, overrideAccess: true, data: inspectionFields(status, r.result) as never })
        rows.set(row.url, doc as unknown as Row)
        await sleep(INSPECTION_DELAY_MS)
      }
      await log(payload, {
        engine: 'google-inspection',
        action: 'inspect',
        urlCount: inspected,
        ok: !lastError,
        simulated: false,
        message: `${inspected} URL inspectées (budget du jour ${budget}) : ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ') || '—'}${lastError ? ` · dernière erreur : ${lastError}` : ''}`,
      })
    }
    googleNote = `${inspected} inspection(s)`
  }

  // 6. Diagnostic, file des demandes manuelles, confirmation d'indexation
  for (const [url, row] of rows) {
    if (!inv.has(url)) continue
    const issues = issuesOf.get(url) ?? []
    const status = (row.googleStatus ?? 'pending') as GoogleStatus
    const ins: Inspection = { verdict: row.googleVerdict ?? undefined, coverageState: row.googleCoverage ?? undefined, googleCanonical: row.googleCanonical ?? undefined, pageFetchState: row.googlePageFetchState ?? undefined }
    const prio = manualPriority(row.section ?? 'pages', row.locale ?? null, status, issues, row.googleCoverage ?? '')
    const doneRecently = row.manualStatus === 'done' && row.manualDoneAt && Date.now() - Date.parse(row.manualDoneAt) < 14 * 864e5
    const data: Record<string, unknown> = {
      diagnosis: diagnose(status, ins, issues, url),
      manualPriority: prio,
      manualStatus: status === 'indexed' ? (row.manualStatus === 'done' ? 'done' : 'none') : prio > 0 ? (doneRecently ? 'done' : 'todo') : 'none',
    }
    if (status === 'indexed' && !row.indexedConfirmedAt) data.indexedConfirmedAt = nowIso()
    if (status !== 'indexed' && row.indexedConfirmedAt) data.indexedConfirmedAt = null
    await payload.update({ collection: 'index-urls', id: row.id, overrideAccess: true, data: data as never })
  }

  // 7. Bilan du passage (historique du tableau de bord)
  const final = (await allRows(payload)).filter((r) => r.active !== false)
  const by = (s: GoogleStatus) => final.filter((r) => r.googleStatus === s).length
  const summary = {
    kind,
    mode,
    total: final.length,
    indexed: by('indexed'),
    pending: by('pending'),
    discovered: by('discovered'),
    crawled: by('crawled'),
    notIndexed: by('not-indexed'),
    errors: by('error'),
    blocking: final.filter((r) => (r.techIssues ?? []).some((i) => i.severity === 'blocking')).length,
    warnings: final.filter((r) => (r.techIssues ?? []).some((i) => i.severity === 'warning')).length,
    created: created.length,
    changed: changed.length,
    removed: removed.length,
    indexNow: indexNowList.length,
    inspected,
    seconds: Math.round((Date.now() - started) / 1000),
  }
  await log(payload, {
    engine: 'run',
    action: kind,
    urlCount: final.length,
    ok: true,
    simulated: !live,
    message: `${kind} (${mode}) : ${summary.total} URL, ${summary.indexed} indexées, ${summary.created} nouvelles, ${summary.changed} modifiées, ${summary.removed} retirées, IndexNow ${indexNow?.message ?? '—'}, Google ${googleNote || '—'}, ${summary.blocking} anomalie(s) bloquante(s), ${summary.seconds} s`,
    summary,
  })
  return summary
}

/** Ordre d'inspection : jamais inspectées, puis modifiées, puis non indexées, puis les plus anciennes. */
function rank(r: Row) {
  if (!r.inspectedAt) return 0
  if (r.lastChangedAt && Date.parse(r.lastChangedAt) > Date.parse(r.inspectedAt)) return 1
  if (r.googleStatus !== 'indexed') return 2
  return 3 + Date.parse(r.inspectedAt) / 1e13
}

/** Inspection d'une URL à la demande (bouton du tableau de bord), dans la limite du quota journalier. */
export async function inspectOne(payload: Payload, url: string) {
  if (indexationMode() !== 'live' && !inspectionAllowed()) return { ok: false, message: 'Simulation : aucune requête Google hors production.' }
  await ensureGscOAuth(payload)
  if (!gscConfigured()) return { ok: false, message: 'Search Console non connectée.' }
  if ((await inspectionsToday(payload)) >= INSPECTIONS_PER_DAY()) return { ok: false, message: 'Quota journalier d’inspections atteint.' }
  const row = (await payload.find({ collection: 'index-urls', overrideAccess: true, where: { url: { equals: url } }, limit: 1, depth: 0 })).docs[0] as unknown as Row | undefined
  if (!row) return { ok: false, message: 'URL inconnue du registre (absente du sitemap).' }
  const r = await gscInspect(url)
  await log(payload, { engine: 'google-inspection', action: 'inspect-one', urlCount: r.ok ? 1 : 0, sample: pathOf(url), httpStatus: r.status, ok: r.ok, simulated: false, message: r.message })
  if (!r.ok || !r.result) return { ok: false, message: r.message }
  const status = classify(r.result)
  const issues = row.techIssues ?? []
  await payload.update({
    collection: 'index-urls',
    id: row.id,
    overrideAccess: true,
    data: {
      ...inspectionFields(status, r.result),
      diagnosis: diagnose(status, r.result, issues, url),
      manualPriority: manualPriority(row.section ?? 'pages', row.locale ?? null, status, issues, r.result.coverageState ?? ''),
      ...(status === 'indexed' && !row.indexedConfirmedAt ? { indexedConfirmedAt: nowIso() } : {}),
    } as never,
  })
  return { ok: true, message: `${status} — ${r.result.coverageState ?? r.result.verdict ?? ''}`, status, result: r.result }
}

/** Soumission IndexNow d'une URL (bouton) : refusée si la même version a déjà été envoyée il y a moins de 24 h. */
export async function submitOne(payload: Payload, url: string) {
  const row = (await payload.find({ collection: 'index-urls', overrideAccess: true, where: { url: { equals: url } }, limit: 1, depth: 0 })).docs[0] as unknown as Row | undefined
  if (!row) return { ok: false, message: 'URL inconnue du registre (absente du sitemap).' }
  if ((row.techIssues ?? []).some((i) => i.severity === 'blocking')) return { ok: false, message: 'Anomalie bloquante : corriger la page avant de la soumettre.' }
  if (row.indexNowHash === row.contentHash && row.indexNowAt && Date.now() - Date.parse(row.indexNowAt) < INDEXNOW_MIN_INTERVAL_H * 3600e3)
    return { ok: false, message: 'Déjà soumise dans cette version il y a moins de 24 h (soumission répétée inutile).' }
  if (indexationMode() !== 'live' || !indexNowKey()) {
    await log(payload, { engine: 'indexnow', action: 'submit-one', urlCount: 1, sample: pathOf(url), ok: true, simulated: true, message: 'Simulation : aucune soumission' })
    return { ok: true, message: 'Simulation : rien n’a été envoyé (hors production ou clé IndexNow absente).' }
  }
  const r = await indexNowSubmit([url])
  await log(payload, { engine: 'indexnow', action: 'submit-one', urlCount: 1, sample: pathOf(url), httpStatus: r.status, ok: r.ok, simulated: false, message: r.message })
  await payload.update({ collection: 'index-urls', id: row.id, overrideAccess: true, data: (r.ok ? { indexNowAt: nowIso(), indexNowStatus: r.message, indexNowHash: row.contentHash } : { indexNowStatus: `Échec : ${r.message}` }) as never })
  return r
}

/** Contrôle rapide quelques minutes après une publication, une dépublication ou une suppression (anti-rafale). */
let pendingQuick: ReturnType<typeof setTimeout> | null = null
export function scheduleIndexationScan(payload: Payload) {
  if (process.env.INDEXATION_AUTO_SCAN === 'off' || process.env.NEXT_PHASE === 'phase-production-build') return
  if (pendingQuick) clearTimeout(pendingQuick)
  pendingQuick = setTimeout(() => {
    pendingQuick = null
    runIndexation(payload, 'quick')
      .then((r) => payload.logger.info(`Indexation (contrôle rapide) : ${JSON.stringify(r)}`))
      .catch((e) => payload.logger.error(`Indexation : contrôle rapide impossible (${(e as Error).message})`))
  }, QUICK_SCAN_DELAY_MS())
}

export { MANUAL_REQUESTS_PER_DAY }
