import crypto from 'node:crypto'
import type { Payload, Where } from 'payload'
import { AI_AGENTS, aiPlatformLabel, detectAiPlatform } from './agents'

/** Secret de l'appel interne proxy → API (dérivé de PAYLOAD_SECRET, jamais exposé). */
export const aiTrafficSecret = () =>
  crypto.createHash('sha256').update(`${process.env.PAYLOAD_SECRET || ''}::ai-traffic`).digest('hex')

const today = () => new Date().toISOString().slice(0, 10)

/** Incrémente le compteur jour × type × agent × page (agrégé : aucune donnée personnelle). */
export async function recordAiTraffic(payload: Payload, h: { kind: 'bot' | 'referral'; agent: string; category: string; path: string; verification?: 'verified' | 'spoofed' | 'unverifiable' }) {
  const verification = h.verification ?? 'unverifiable'
  const day = today()
  const path = h.path.slice(0, 300)
  const agent = h.agent.slice(0, 60)
  const where: Where = { and: [{ day: { equals: day } }, { kind: { equals: h.kind } }, { agent: { equals: agent } }, { path: { equals: path } }, { verification: { equals: verification } }] }
  const found = await payload.find({ collection: 'ai-traffic', where, limit: 1, depth: 0, overrideAccess: true })
  const doc = found.docs[0] as { id: number; hits?: number } | undefined
  if (doc) await payload.update({ collection: 'ai-traffic', id: doc.id, data: { hits: (doc.hits ?? 0) + 1 }, overrideAccess: true, depth: 0 })
  else await payload.create({ collection: 'ai-traffic', data: { day, kind: h.kind, agent, category: h.category.slice(0, 30), path, verification, hits: 1 }, overrideAccess: true, depth: 0 })
}

// ---------- Tableau de bord ----------

/** Lundi (ISO) de la semaine d'une date AAAA-MM-JJ. */
function weekOf(d: string): string {
  const t = new Date(`${d.slice(0, 10)}T00:00:00Z`)
  const dow = (t.getUTCDay() + 6) % 7
  t.setUTCDate(t.getUTCDate() - dow)
  return t.toISOString().slice(0, 10)
}
function lastWeeks(n: number): string[] {
  const out: string[] = []
  const start = weekOf(today())
  for (let i = n - 1; i >= 0; i--) {
    const t = new Date(`${start}T00:00:00Z`)
    t.setUTCDate(t.getUTCDate() - 7 * i)
    out.push(t.toISOString().slice(0, 10))
  }
  return out
}
const inc = (m: Map<string, number>, k: string, n = 1) => m.set(k, (m.get(k) ?? 0) + n)
const top = (m: Map<string, number>, n = 10) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([name, value]) => ({ name, value }))
const rate = (num: number, den: number) => (den ? num / den : null)
const domainOf = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, '')
  } catch {
    return u
  }
}

type TrafficRow = { day: string; kind: 'bot' | 'referral'; agent: string; category?: string; path: string; hits: number; verification?: 'verified' | 'spoofed' | 'unverifiable' }
type LeadRow = { createdAt: string; channel?: string; attribution?: { referrer?: string; utmSource?: string; sourcePage?: string; locale?: string } }
type ObsRow = {
  observedAt: string
  engine: string
  method?: string
  hookedMentioned?: boolean
  hookedCited?: boolean
  competitors?: string[]
  sources?: string[]
  prompt?: { language?: string; city?: { name?: string } | number | null; service?: { title?: string } | number | null } | number | null
}

export async function geoDashboard(payload: Payload, weeks = 12) {
  const series = lastWeeks(weeks)
  const since = series[0]
  const since30 = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10)

  const [traffic, leads, obs] = await Promise.all([
    payload.find({ collection: 'ai-traffic', where: { day: { greater_than_equal: since } }, limit: 100000, depth: 0, pagination: false, overrideAccess: true }),
    payload.find({ collection: 'leads', where: { createdAt: { greater_than_equal: `${since}T00:00:00Z` } }, limit: 100000, depth: 0, pagination: false, overrideAccess: true, select: { createdAt: true, channel: true, attribution: true } as never }),
    payload.find({ collection: 'ai-observations', where: { observedAt: { greater_than_equal: `${since}T00:00:00Z` } }, limit: 100000, depth: 2, pagination: false, overrideAccess: true }),
  ])
  const rows = traffic.docs as unknown as TrafficRow[]

  // 1. Robots IA (visites déclarées par user-agent)
  const agentInfo = new Map<string, { category: string; vendor: string }>(AI_AGENTS.map((a) => [a.token, { category: a.category, vendor: a.vendor }]))
  const botRows = rows.filter((r) => r.kind === 'bot')
  const botsByAgent = new Map<string, number>()
  const botsByCategory = new Map<string, number>()
  const botPages = new Map<string, number>()
  const botWeekly = new Map<string, number>()
  const seenTokens = new Set<string>()
  const verif = new Map<string, { verified: number; spoofed: number; unverifiable: number }>()
  for (const r of botRows) {
    botWeekly.set(weekOf(r.day), (botWeekly.get(weekOf(r.day)) ?? 0) + r.hits)
    seenTokens.add(r.agent)
    if (r.day < since30) continue
    inc(botsByAgent, r.agent, r.hits)
    const v = verif.get(r.agent) ?? { verified: 0, spoofed: 0, unverifiable: 0 }
    v[r.verification ?? 'unverifiable'] += r.hits
    verif.set(r.agent, v)
    inc(botsByCategory, r.category || agentInfo.get(r.agent)?.category || 'autre', r.hits)
    inc(botPages, r.path, r.hits)
  }

  // 2. Visites humaines depuis les plateformes IA
  const refRows = rows.filter((r) => r.kind === 'referral')
  const refByPlatform = new Map<string, number>()
  const refPages = new Map<string, number>()
  const refWeekly = new Map<string, number>()
  for (const r of refRows) {
    inc(refWeekly, weekOf(r.day), r.hits)
    if (r.day < since30) continue
    inc(refByPlatform, aiPlatformLabel(r.agent), r.hits)
    inc(refPages, r.path, r.hits)
  }

  // 3. Conversions : leads attribués à une plateforme IA
  const leadRows = leads.docs as unknown as LeadRow[]
  const aiLeads = leadRows
    .map((l) => ({ l, p: detectAiPlatform(l.attribution?.referrer, l.attribution?.utmSource) ?? (l.channel === 'ai' ? 'autre IA' : null) }))
    .filter((x) => x.p)
  const leadsByPlatform = new Map<string, number>()
  const leadsWeekly = new Map<string, number>()
  for (const { l, p } of aiLeads) {
    inc(leadsByPlatform, aiPlatformLabel(p as string))
    inc(leadsWeekly, weekOf(l.createdAt))
  }

  // 4. Réponses des moteurs IA : mentions ≠ citations (relevés manuels ou API, jamais estimés)
  const o = obs.docs as unknown as ObsRow[]
  const label = (v: unknown, k: 'name' | 'title') => (v && typeof v === 'object' ? ((v as Record<string, string>)[k] ?? '—') : '—')
  type Agg = { total: number; mentions: number; citations: number }
  const blank = (): Agg => ({ total: 0, mentions: 0, citations: 0 })
  const by = { engine: new Map<string, Agg>(), language: new Map<string, Agg>(), service: new Map<string, Agg>(), city: new Map<string, Agg>() }
  const add = (m: Map<string, Agg>, k: string, x: ObsRow) => {
    const a = m.get(k) ?? blank()
    a.total++
    if (x.hookedMentioned) a.mentions++
    if (x.hookedCited) a.citations++
    m.set(k, a)
  }
  const competitors = new Map<string, number>()
  const sourceDomains = new Map<string, number>()
  const hookedUrls = new Map<string, number>()
  const obsWeekly = new Map<string, Agg>()
  for (const x of o) {
    const p = x.prompt && typeof x.prompt === 'object' ? x.prompt : null
    add(by.engine, x.engine, x)
    add(by.language, p?.language ?? '—', x)
    add(by.service, label(p?.service, 'title'), x)
    add(by.city, label(p?.city, 'name'), x)
    add(obsWeekly, weekOf(x.observedAt), x)
    for (const c of x.competitors ?? []) if (c.trim()) inc(competitors, c.trim())
    for (const s of x.sources ?? []) {
      const d = domainOf(s)
      inc(sourceDomains, d)
      if (/hookeddigitalagency\.com/i.test(d)) inc(hookedUrls, s)
    }
  }
  const table = (m: Map<string, Agg>) =>
    [...m.entries()]
      .map(([name, a]) => ({ name, ...a, mentionRate: rate(a.mentions, a.total), citationRate: rate(a.citations, a.total) }))
      .sort((a, b) => b.total - a.total)
  const totalObs = o.length
  const mentions = o.filter((x) => x.hookedMentioned).length
  const citations = o.filter((x) => x.hookedCited).length

  return {
    generatedAt: new Date().toISOString(),
    period: { weeks: series, last30Since: since30 },
    bots: {
      total30: [...botsByAgent.values()].reduce((s, n) => s + n, 0),
      byAgent: top(botsByAgent, 25).map((r) => ({ ...r, category: agentInfo.get(r.name)?.category ?? 'search-engine', vendor: agentInfo.get(r.name)?.vendor ?? '', ...(verif.get(r.name) ?? { verified: 0, spoofed: 0, unverifiable: 0 }) })),
      verified30: [...verif.values()].reduce((s, v) => s + v.verified, 0),
      spoofed30: [...verif.values()].reduce((s, v) => s + v.spoofed, 0),
      byCategory: top(botsByCategory),
      topPages: top(botPages, 15),
      weekly: series.map((w) => ({ week: w, value: botWeekly.get(w) ?? 0 })),
      neverSeen: AI_AGENTS.filter((a) => !('tokenOnly' in a && a.tokenOnly) && !seenTokens.has(a.token)).map((a) => a.token),
    },
    referrals: {
      total30: [...refByPlatform.values()].reduce((s, n) => s + n, 0),
      byPlatform: top(refByPlatform),
      topPages: top(refPages, 15),
      weekly: series.map((w) => ({ week: w, value: refWeekly.get(w) ?? 0 })),
    },
    leads: {
      total: aiLeads.length,
      allLeads: leadRows.length,
      byPlatform: top(leadsByPlatform),
      weekly: series.map((w) => ({ week: w, value: leadsWeekly.get(w) ?? 0 })),
    },
    answers: {
      observations: totalObs,
      manual: o.filter((x) => x.method !== 'api').length,
      api: o.filter((x) => x.method === 'api').length,
      mentions,
      citations,
      mentionRate: rate(mentions, totalObs),
      citationRate: rate(citations, totalObs),
      byEngine: table(by.engine),
      byLanguage: table(by.language),
      byService: table(by.service).slice(0, 20),
      byCity: table(by.city),
      competitors: top(competitors, 15),
      sourceDomains: top(sourceDomains, 15),
      hookedUrlsCited: top(hookedUrls, 15),
      weekly: series.map((w) => ({ week: w, ...(obsWeekly.get(w) ?? blank()) })),
    },
  }
}
export type GeoDashboard = Awaited<ReturnType<typeof geoDashboard>>
