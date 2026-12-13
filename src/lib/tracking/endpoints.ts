import crypto from 'node:crypto'
import type { Endpoint, PayloadRequest } from 'payload'
import { rateLimit } from '../rateLimit'
import { clientIp, neutralizeFormula } from '../security/core'
import { logSecurityEvent } from '../security/events'
import { DEFAULT_EVENTS, DEFAULT_EVENT_DOCS, FREE_CODE_KINDS, PROVIDERS, provider, scriptFingerprint, validId, validateScript, type ProviderKey, type ScriptKind } from './catalog'
import { invalidateTrackingCache } from './cache'
import { runAll, runAndStore } from './checks'
import { trackingDashboard } from './dashboard'
import { canEditTracking, canReadTracking, strongAdmin, strongSuperAdmin, userOf } from './guard'
import { logTracking } from './log'

const deny = (msg = 'Accès refusé') => Response.json({ ok: false, message: msg }, { status: 403 })
const body = async (req: PayloadRequest) => ((await req.json?.().catch(() => null)) ?? {}) as Record<string, unknown>
const email = (req: PayloadRequest) => (userOf(req) as { email?: string } | null)?.email ?? null

// ---------- Session de test du navigateur (cookie signé, 2 h) ----------
export const DEBUG_COOKIE = 'hooked_tdbg'
const DEBUG_TTL_S = 2 * 60 * 60
const sign = (exp: number) => crypto.createHmac('sha256', `${process.env.PAYLOAD_SECRET ?? ''}:tracking-debug`).update(String(exp)).digest('base64url').slice(0, 32)
export const debugToken = (exp = Math.floor(Date.now() / 1000) + DEBUG_TTL_S) => `${exp}.${sign(exp)}`
export function debugValid(v?: string | null): boolean {
  const [exp, sig] = (v ?? '').split('.')
  const n = Number(exp)
  if (!n || n < Date.now() / 1000 || !sig) return false
  const good = sign(n)
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))
}

const integrations: Endpoint[] = [
  {
    // POST /api/tracking-integrations/seed — crée les fiches manquantes ; reprend les identifiants des Paramètres du site
    path: '/seed',
    method: 'post',
    handler: async (req) => {
      if (!canEditTracking(req)) return deny()
      const existing = await req.payload.find({ collection: 'tracking-integrations' as never, limit: 100, depth: 0, overrideAccess: true, pagination: false })
      const have = new Set((existing.docs as unknown as { key: string }[]).map((d) => d.key))
      const l = (await req.payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as unknown as Record<string, string | null | undefined>
      const legacy: Partial<Record<ProviderKey, string | null>> = { gtm: validId('gtm', l.gtmId), ga4: validId('ga4', l.ga4Id), 'google-ads': validId('google-ads', l.googleAdsId), meta: validId('meta', l.metaPixelId) }
      const legacyTagsActive = Object.values(legacy).some(Boolean)
      let created = 0
      for (const p of PROVIDERS) {
        if (have.has(p.key)) continue
        const id = legacy[p.key] ?? null
        const data: Record<string, unknown> = { key: p.key, enabled: Boolean(id), productionId: id, loadVia: legacy.gtm ? 'gtm' : 'direct' }
        // Conteneur GTM de Hooked : renseigné, désactivé tant que la direction ne l'active pas
        if (p.key === 'gtm' && !id) data.productionId = 'GTM-PQ3D5HD2'
        if (p.key === 'meta' || p.key === 'ga4' || p.key === 'google-ads') data.loadVia = legacy.gtm ? 'gtm' : 'direct'
        if (p.key === 'google-ads' && l.googleAdsLeadLabel) data.settings = { adsLeadLabel: l.googleAdsLeadLabel }
        if (p.key === 'search-console' && l.googleSiteVerification) data.verifications = [{ name: 'google-site-verification', content: l.googleSiteVerification }]
        if (p.key === 'bing-indexnow' && l.bingVerification) data.verifications = [{ name: 'msvalidate.01', content: l.bingVerification }]
        // Intégrations système : actives par défaut (Consent Mode, scripts personnalisés soumis à validation, vérifications)
        if (['consent-mode', 'custom-scripts', 'domain-verification', 'search-console', 'bing-indexnow'].includes(p.key)) data.enabled = true
        await req.payload.create({ collection: 'tracking-integrations' as never, data: data as never, req, overrideAccess: true })
        created++
      }
      invalidateTrackingCache()
      return Response.json({ ok: true, created, message: `${created} fiche(s) créée(s).${legacyTagsActive ? ' Identifiants existants des Paramètres du site repris à l’identique.' : ''}` })
    },
  },
  {
    // POST /api/tracking-integrations/test-all
    path: '/test-all',
    method: 'post',
    handler: async (req) => {
      if (!canReadTracking(req)) return deny()
      if (!rateLimit(`tracking-test:${userOf(req)?.id}`, 6, 10 * 60_000)) return Response.json({ ok: false, message: 'Trop de tests : réessayez dans quelques minutes.' }, { status: 429 })
      const r = await runAll(req.payload, userOf(req)?.id)
      return Response.json({ ok: true, results: r })
    },
  },
  {
    // POST /api/tracking-integrations/test/:key
    path: '/test/:key',
    method: 'post',
    handler: async (req) => {
      if (!canReadTracking(req)) return deny()
      const key = String(req.routeParams?.key ?? '') as ProviderKey
      if (!provider(key)) return Response.json({ ok: false, message: 'intégration inconnue' }, { status: 400 })
      if (!rateLimit(`tracking-test1:${userOf(req)?.id}`, 30, 10 * 60_000)) return Response.json({ ok: false, message: 'Trop de tests.' }, { status: 429 })
      return Response.json({ ok: true, result: await runAndStore(req.payload, key, userOf(req)?.id) })
    },
  },
]

const scripts: Endpoint[] = [
  {
    // GET /api/tracking-scripts/:id/check — contrôles sans valider
    path: '/:id/check',
    method: 'get',
    handler: async (req) => {
      if (!canReadTracking(req)) return deny()
      const doc = (await req.payload.findByID({ collection: 'tracking-scripts' as never, id: String(req.routeParams?.id), depth: 0, overrideAccess: true })) as unknown as Record<string, unknown>
      return Response.json({ ok: true, report: validateScript(doc as never) })
    },
  },
  {
    // POST /api/tracking-scripts/:id/validate { confirm } — validation (nom du script recopié en confirmation)
    path: '/:id/validate',
    method: 'post',
    handler: async (req) => {
      if (!canEditTracking(req)) return deny()
      const id = String(req.routeParams?.id)
      const doc = (await req.payload.findByID({ collection: 'tracking-scripts' as never, id, depth: 0, overrideAccess: true })) as unknown as { id: number; name: string; kind: ScriptKind; fingerprint?: string; updatedBy?: unknown } & Record<string, unknown>
      const free = FREE_CODE_KINDS.includes(doc.kind)
      if (free ? !strongSuperAdmin(req) : !strongAdmin(req))
        return deny(free ? 'Code libre : validation réservée au super-administrateur avec double authentification validée dans cette session.' : 'Validation réservée à un administrateur avec double authentification validée.')
      const { confirm } = await body(req)
      if (String(confirm ?? '').trim() !== doc.name.trim()) return Response.json({ ok: false, message: 'Confirmation incorrecte : recopiez exactement le nom du script.' }, { status: 400 })
      const report = validateScript(doc as never)
      if (report.blocking.length) {
        await logTracking(req.payload, { kind: 'validation', provider: 'custom-scripts', ok: false, message: `Validation refusée : « ${doc.name} » — ${report.blocking.join(' ')}`, user: userOf(req)?.id ?? null }, true)
        return Response.json({ ok: false, message: 'Contrôles bloquants en échec.', report }, { status: 400 })
      }
      const fp = scriptFingerprint(doc as never)
      await req.payload.update({
        collection: 'tracking-scripts' as never,
        id,
        overrideAccess: true,
        context: { trackingInternal: true },
        data: { validatedFingerprint: fp, validatedBy: userOf(req)?.id, validatedAt: new Date().toISOString(), validationReport: { ...report, by: email(req), at: new Date().toISOString() } } as never,
      })
      invalidateTrackingCache()
      await logTracking(req.payload, { kind: 'validation', provider: 'custom-scripts', ok: true, message: `Script « ${doc.name} » validé par ${email(req)}${report.warnings.length ? ` (avertissements : ${report.warnings.join(' ')})` : ''}`, user: userOf(req)?.id ?? null }, true)
      logSecurityEvent(req.payload, { type: 'settings-changed', severity: free ? 'warning' : 'info', summary: `Tracking — script « ${doc.name} » (${doc.kind}) validé`, user: userOf(req)?.id ?? null, email: email(req), req })
      return Response.json({ ok: true, report })
    },
  },
]

const events: Endpoint[] = [
  {
    // POST /api/tracking-events/seed — crée les événements standard manquants (n'écrase rien)
    path: '/seed',
    method: 'post',
    handler: async (req) => {
      if (!canEditTracking(req)) return deny()
      const existing = await req.payload.find({ collection: 'tracking-events' as never, limit: 300, depth: 0, overrideAccess: true, pagination: false })
      const have = new Set((existing.docs as unknown as { key: string }[]).map((d) => d.key))
      let created = 0
      for (const e of DEFAULT_EVENT_DOCS) {
        if (have.has(e.key)) continue
        await req.payload.create({ collection: 'tracking-events' as never, data: e as never, req, overrideAccess: true })
        created++
      }
      invalidateTrackingCache()
      return Response.json({ ok: true, created, total: DEFAULT_EVENTS.length })
    },
  },
]

const logs: Endpoint[] = [
  {
    // GET /api/tracking-logs/dashboard
    path: '/dashboard',
    method: 'get',
    handler: async (req) => (canReadTracking(req) ? Response.json(await trackingDashboard(req.payload)) : deny()),
  },
  {
    // POST /api/tracking-logs/kill-switch { on, reason } — coupure d'urgence (administrateur + 2FA)
    path: '/kill-switch',
    method: 'post',
    handler: async (req) => {
      if (!strongAdmin(req)) return deny('Coupure d’urgence : administrateur avec double authentification validée.')
      const { on, reason } = await body(req)
      const why = String(reason ?? '').trim().slice(0, 300)
      if (on === true && !why) return Response.json({ ok: false, message: 'Indiquez la raison de la coupure.' }, { status: 400 })
      await req.payload.updateGlobal({ slug: 'tracking-control' as never, overrideAccess: true, data: { killSwitch: on === true, killSwitchReason: on === true ? why : null, killSwitchAt: on === true ? new Date().toISOString() : null } as never })
      invalidateTrackingCache()
      await logTracking(req.payload, { kind: 'kill-switch', ok: true, message: `${on === true ? 'Coupure d’urgence ACTIVÉE' : 'Coupure d’urgence levée'} par ${email(req)}${why ? ` : ${why}` : ''}`, user: userOf(req)?.id ?? null }, true)
      logSecurityEvent(req.payload, { type: on === true ? 'incident' : 'settings-changed', severity: on === true ? 'warning' : 'info', summary: `Tracking : coupure d’urgence ${on === true ? 'activée' : 'levée'}${why ? ` (${why})` : ''}`, user: userOf(req)?.id ?? null, email: email(req), req })
      return Response.json({ ok: true, killSwitch: on === true })
    },
  },
  {
    // POST /api/tracking-logs/debug-session { on } — session de test dans ce navigateur (2 h)
    path: '/debug-session',
    method: 'post',
    handler: async (req) => {
      if (!canReadTracking(req)) return deny()
      const { on } = await body(req)
      const secure = (process.env.NEXT_PUBLIC_SITE_URL || '').startsWith('https://') ? '; Secure' : ''
      const cookie = on === false ? `${DEBUG_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}` : `${DEBUG_COOKIE}=${debugToken()}; Path=/; Max-Age=${DEBUG_TTL_S}; SameSite=Lax${secure}`
      return new Response(JSON.stringify({ ok: true, debug: on !== false }), { headers: { 'content-type': 'application/json', 'set-cookie': cookie } })
    },
  },
  {
    // POST /api/tracking-logs/debug — événements reçus du navigateur pendant une session de test uniquement
    path: '/debug',
    method: 'post',
    handler: async (req) => {
      const c = req.headers.get('cookie')?.match(new RegExp(`${DEBUG_COOKIE}=([^;]+)`))?.[1]
      if (!debugValid(c)) return new Response(null, { status: 204 })
      const ip = clientIp((n) => req.headers.get(n))
      if (!rateLimit(`tracking-debug:${ip}`, 300, 10 * 60_000)) return new Response(null, { status: 429 })
      const b = await body(req)
      const str = (v: unknown, n = 120) => (typeof v === 'string' ? v.slice(0, n) : null)
      const eventId = str(b.eventId, 80)
      const key = str(b.key, 40)
      const recent = eventId
        ? await req.payload.count({ collection: 'tracking-logs' as never, overrideAccess: true, where: { and: [{ kind: { equals: 'browser-debug' } }, { eventId: { equals: eventId } }, { eventKey: { equals: key } }] } as never })
        : { totalDocs: 0 }
      await logTracking(
        req.payload,
        {
          kind: 'browser-debug',
          eventKey: key,
          eventId,
          path: str(b.path, 300),
          ok: b.blocked !== true,
          duplicate: recent.totalDocs > 0,
          simulated: true,
          message: `${key} → ${str(b.name, 60) ?? '?'}${b.blocked ? ` (bloqué : ${str(b.reason, 120)})` : ''} · destinations : ${Array.isArray(b.sentTo) ? (b.sentTo as unknown[]).map(String).slice(0, 8).join(', ') || 'dataLayer' : 'dataLayer'}`,
          detail: { consent: b.consent ?? null, pageType: str(b.pageType, 40), sentTo: Array.isArray(b.sentTo) ? (b.sentTo as unknown[]).slice(0, 8) : [] },
        },
        true,
      )
      return new Response(null, { status: 204 })
    },
  },
  {
    // GET /api/tracking-logs/ads-offline.csv — conversions qualifiées prêtes pour l'import hors ligne Google Ads
    path: '/ads-offline.csv',
    method: 'get',
    handler: async (req) => {
      if (!canEditTracking(req)) return deny()
      const rows = await req.payload.find({ collection: 'tracking-logs' as never, overrideAccess: true, depth: 0, limit: 1000, sort: '-createdAt', where: { and: [{ kind: { equals: 'server-event' } }, { duplicate: { equals: false } }, { lead: { exists: true } }] } as never })
      const evs = await req.payload.find({ collection: 'tracking-events' as never, overrideAccess: true, depth: 0, limit: 300, pagination: false })
      const labels = new Map((evs.docs as unknown as { key: string; label: string; isConversion?: boolean; destinations?: { adsLabel?: string } }[]).filter((e) => e.isConversion).map((e) => [e.key, e.destinations?.adsLabel || e.label]))
      const lines = ['Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency']
      for (const r of rows.docs as unknown as { eventKey: string; lead: number; createdAt: string; detail?: { consentMarketing?: boolean } }[]) {
        if (!labels.has(r.eventKey) || r.detail?.consentMarketing !== true) continue
        const lead = (await req.payload.findByID({ collection: 'leads', id: r.lead, depth: 0, overrideAccess: true }).catch(() => null)) as { attribution?: { gclid?: string | null } } | null
        const gclid = lead?.attribution?.gclid
        if (!gclid || !/^[A-Za-z0-9_-]{10,200}$/.test(gclid)) continue
        const t = new Date(r.createdAt).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '+00:00')
        lines.push([gclid, labels.get(r.eventKey), t, '', 'MAD'].map((v) => `"${String(neutralizeFormula(v ?? '')).replace(/"/g, '""')}"`).join(','))
      }
      logSecurityEvent(req.payload, { type: 'export', summary: `Export conversions hors ligne Google Ads (${lines.length - 1} lignes)`, user: userOf(req)?.id ?? null, email: email(req), req })
      return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="google-ads-conversions-hors-ligne.csv"', 'cache-control': 'no-store' } })
    },
  },
]

export const trackingEndpoints = { integrations, scripts, events, logs }
