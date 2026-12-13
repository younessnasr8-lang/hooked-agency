import type { Payload } from 'payload'
import { cached } from './cache'
import {
  DEFAULT_EVENTS,
  GTM_AUTH_RE,
  GTM_PREVIEW_RE,
  PROVIDERS,
  VERIFICATION_META,
  provider,
  scriptMatches,
  trackingEnv,
  validId,
  type ConsentCategory,
  type ProviderKey,
  type TrackingEnv,
} from './catalog'

/** Configuration envoyée au navigateur : identifiants publics et règles uniquement, aucun secret. */
export type PublicTag = { key: ProviderKey; id: string; consent: ConsentCategory; direct: boolean; extra?: Record<string, string | boolean> }
export type PublicEvent = {
  key: string
  name: string
  enabled: boolean
  trigger: string
  value?: string
  meta?: string
  tiktok?: string
  linkedin?: string
  uet?: string
  adsLabel?: string
  conversion: boolean
  params?: { name: string; source: string; value?: string }[]
}
export type PublicScript = { id: string; kind: string; position: string; consent: ConsentCategory; priority: number; code?: string; src?: string; pathInclude?: string; pathExclude?: string }
export type PublicTracking = {
  v: 1
  env: TrackingEnv
  killed: boolean
  pageType: string
  locale: string
  tags: PublicTag[]
  events: PublicEvent[]
  scripts: PublicScript[]
  attributionDays: number
  clickIdDays: number
}
export type ServerMeta = { name: string; content: string }

type Integration = {
  key: ProviderKey
  enabled?: boolean | null
  productionId?: string | null
  stagingId?: string | null
  loadVia?: 'gtm' | 'direct' | null
  settings?: { adsLeadLabel?: string | null; gtmAuth?: string | null; gtmPreview?: string | null; clarityMask?: boolean | null } | null
  verifications?: { name: string; content: string }[] | null
}
type EventDoc = {
  key: string
  label: string
  enabled?: boolean | null
  trigger?: string | null
  triggerValue?: string | null
  isConversion?: boolean | null
  destinations?: { ga4?: string | null; adsLabel?: string | null; meta?: string | null; tiktok?: string | null; linkedin?: string | null; uet?: string | null; server?: boolean | null } | null
  params?: { name: string; source?: string | null; value?: string | null }[] | null
}
type ScriptDoc = {
  id: number | string
  kind: string
  code?: string | null
  src?: string | null
  metaName?: string | null
  metaContent?: string | null
  position?: string | null
  consentCategory?: ConsentCategory | null
  priority?: number | null
  environments?: string[] | null
  /** Langues ciblées (champ « languages » : « locales » est un nom de table réservé par Payload). */
  languages?: string[] | null
  pageTypes?: string[] | null
  pathInclude?: string | null
  pathExclude?: string | null
  active?: boolean | null
  fingerprint?: string | null
  validatedFingerprint?: string | null
}
type Control = { killSwitch?: boolean | null; gtmCentral?: boolean | null; attributionDays?: number | null; clickIdDays?: number | null }
type LegacySettings = { consentEnabled?: boolean | null; gtmId?: string | null; ga4Id?: string | null; metaPixelId?: string | null; googleAdsId?: string | null; googleAdsLeadLabel?: string | null; bingVerification?: string | null; googleSiteVerification?: string | null }

export type TrackingState = {
  env: TrackingEnv
  killed: boolean
  killedBy: 'env' | 'admin' | null
  gtmCentral: boolean
  attributionDays: number
  clickIdDays: number
  integrations: Integration[]
  /** Vrai : aucune fiche d'intégration créée, les identifiants des « Paramètres du site » s'appliquent (compatibilité). */
  legacy: boolean
  legacySettings: LegacySettings
  events: EventDoc[]
  scripts: ScriptDoc[]
}

export const envKilled = () => process.env.TRACKING_KILL_SWITCH === 'true'

/** Lecture complète (cache 30 s). En cas d'erreur de base : configuration vide et coupure (rien ne se charge). */
export function loadTrackingState(payload: Payload): Promise<TrackingState> {
  return cached('state', async () => {
    const env = trackingEnv()
    try {
      const [ints, evs, scr, control, settings] = await Promise.all([
        payload.find({ collection: 'tracking-integrations' as never, limit: 100, depth: 0, overrideAccess: true, pagination: false }),
        payload.find({ collection: 'tracking-events' as never, limit: 300, depth: 0, overrideAccess: true, pagination: false }),
        payload.find({ collection: 'tracking-scripts' as never, limit: 300, depth: 0, overrideAccess: true, pagination: false, where: { active: { equals: true } } as never }),
        payload.findGlobal({ slug: 'tracking-control' as never, depth: 0, overrideAccess: true }) as Promise<Control>,
        payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true }) as Promise<LegacySettings>,
      ])
      const killedBy = envKilled() ? 'env' : control?.killSwitch ? 'admin' : null
      return {
        env,
        killed: Boolean(killedBy),
        killedBy,
        gtmCentral: control?.gtmCentral !== false,
        attributionDays: control?.attributionDays ?? 90,
        clickIdDays: control?.clickIdDays ?? 90,
        integrations: ints.docs as unknown as Integration[],
        legacy: ints.docs.length === 0,
        legacySettings: settings ?? {},
        events: evs.docs as unknown as EventDoc[],
        scripts: scr.docs as unknown as ScriptDoc[],
      }
    } catch (e) {
      payload.logger?.error?.(`Tracking : configuration illisible, aucune balise chargée (${(e as Error).message})`)
      return { env, killed: true, killedBy: 'env', gtmCentral: true, attributionDays: 90, clickIdDays: 90, integrations: [], legacy: false, legacySettings: {}, events: [], scripts: [] }
    }
  })
}

/** Identifiant applicable dans l'environnement courant (production : productionId ; staging : stagingId uniquement). */
export function idFor(i: Integration, env: TrackingEnv): string | null {
  if (!i.enabled) return null
  const raw = env === 'production' ? i.productionId : i.stagingId
  return validId(i.key, raw)
}

/** Balises effectivement chargées dans cet environnement. */
export function activeTags(s: TrackingState): PublicTag[] {
  if (s.killed) return []
  if (s.legacy) {
    // Compatibilité : identifiants des Paramètres du site, comportement d'avant le module (GTM sinon gtag direct, Pixel Meta).
    const l = s.legacySettings
    if (l.consentEnabled === false) return []
    const out: PublicTag[] = []
    const gtm = validId('gtm', l.gtmId)
    if (gtm) out.push({ key: 'gtm', id: gtm, consent: 'analytics', direct: true })
    const ga4 = validId('ga4', l.ga4Id)
    if (ga4) out.push({ key: 'ga4', id: ga4, consent: 'analytics', direct: !gtm })
    const ads = validId('google-ads', l.googleAdsId)
    if (ads) out.push({ key: 'google-ads', id: ads, consent: 'marketing', direct: !gtm, extra: l.googleAdsLeadLabel ? { adsLeadLabel: l.googleAdsLeadLabel } : undefined })
    const meta = validId('meta', l.metaPixelId)
    if (meta) out.push({ key: 'meta', id: meta, consent: 'marketing', direct: true })
    return out
  }
  const byKey = new Map(s.integrations.map((i) => [i.key, i]))
  const gtmInt = byKey.get('gtm')
  const gtmId = gtmInt ? idFor(gtmInt, s.env) : null
  const out: PublicTag[] = []
  for (const p of PROVIDERS) {
    const i = byKey.get(p.key)
    if (!i || !p.idPattern || ['search-console', 'bing-indexnow'].includes(p.key)) continue
    const id = idFor(i, s.env)
    if (!id) continue
    if (p.key === 'gtm') {
      const extra: Record<string, string> = {}
      if (s.env !== 'production' && i.settings?.gtmAuth && GTM_AUTH_RE.test(i.settings.gtmAuth) && i.settings.gtmPreview && GTM_PREVIEW_RE.test(i.settings.gtmPreview)) {
        extra.gtmAuth = i.settings.gtmAuth
        extra.gtmPreview = i.settings.gtmPreview
      }
      out.push({ key: 'gtm', id, consent: 'analytics', direct: true, extra })
      continue
    }
    // GTM central : une balise « via GTM » n'est pas chargée par le site (évite la double installation)
    const direct = !(p.gtmCapable && gtmId && s.gtmCentral && i.loadVia !== 'direct')
    const extra: Record<string, string | boolean> = {}
    if (p.key === 'google-ads' && i.settings?.adsLeadLabel) extra.adsLeadLabel = i.settings.adsLeadLabel
    if (p.key === 'clarity') extra.mask = i.settings?.clarityMask !== false
    out.push({ key: p.key, id, consent: p.consent, direct, extra })
  }
  return out
}

/** Balises meta (vérifications de domaine + scripts « balise meta » validés) rendues côté serveur dans <head>. */
export function serverMetas(s: TrackingState, ctx: { locale: string; pageType: string; path: string }): ServerMeta[] {
  const out: ServerMeta[] = []
  const push = (name: string, content?: string | null) => {
    const re = VERIFICATION_META[name]
    const v = (content ?? '').trim()
    if (v && (!re || re.test(v)) && !out.some((m) => m.name === name && m.content === v)) out.push({ name, content: v })
  }
  if (s.legacy || !s.integrations.length) {
    push('google-site-verification', s.legacySettings.googleSiteVerification)
    push('msvalidate.01', s.legacySettings.bingVerification)
  } else {
    // Les vérifications ne dépendent pas de la coupure d'urgence (aucun script, aucune donnée collectée)
    for (const i of s.integrations) if (i.enabled !== false) for (const v of i.verifications ?? []) push(v.name, v.content)
    // Anciennes valeurs conservées tant qu'aucune fiche ne les remplace (pas de perte de validation)
    if (!out.some((m) => m.name === 'google-site-verification')) push('google-site-verification', s.legacySettings.googleSiteVerification)
    if (!out.some((m) => m.name === 'msvalidate.01')) push('msvalidate.01', s.legacySettings.bingVerification)
  }
  if (!s.killed)
    // Balises meta : rendues côté serveur sans ciblage par chemin (une balise ciblée par chemin est ignorée)
    for (const sc of servedScripts(s, ctx).filter((x) => x.kind === 'meta-tag' && !x.pathInclude?.trim()))
      if (sc.metaName && sc.metaContent && /^[a-zA-Z][a-zA-Z0-9:._-]{1,60}$/.test(sc.metaName) && !/[<>"`]/.test(sc.metaContent)) out.push({ name: sc.metaName, content: sc.metaContent })
  return out
}

/** Scripts actifs, validés (empreinte identique), de cet environnement, ciblant cette langue / ce type de page. */
export function servedScripts(s: TrackingState, ctx: { locale: string; pageType: string }): ScriptDoc[] {
  if (s.killed) return []
  const ci = s.integrations.find((i) => i.key === 'custom-scripts')
  if (ci && ci.enabled === false) return []
  return s.scripts
    .filter((x) => x.active && x.fingerprint && x.fingerprint === x.validatedFingerprint)
    .filter((x) => (x.environments ?? []).includes(s.env === 'production' ? 'production' : 'staging'))
    // Chemins : filtrés dans le navigateur (le gabarit commun ne connaît pas le chemin)
    .filter((x) => scriptMatches({ locales: x.languages, pageTypes: x.pageTypes }, { locale: ctx.locale, pageType: ctx.pageType, path: '' }))
    .sort((a, b) => (a.priority ?? 100) - (b.priority ?? 100))
}

/** Événements effectifs : bibliothèque en base, sinon valeurs par défaut (tant qu'elle n'est pas initialisée). */
export function effectiveEvents(s: TrackingState): PublicEvent[] {
  const docs: EventDoc[] = s.events.length
    ? s.events
    : DEFAULT_EVENTS.map((e) => ({ key: e.key, label: e.label, enabled: e.enabled, trigger: e.trigger, triggerValue: e.triggerValue, isConversion: e.isConversion, destinations: { ga4: e.ga4, meta: e.meta, tiktok: e.tiktok } }))
  return docs.map((e) => ({
    key: e.key,
    name: e.destinations?.ga4 || e.key,
    enabled: e.enabled !== false,
    trigger: e.trigger ?? 'custom',
    value: e.triggerValue ?? undefined,
    meta: e.destinations?.meta || undefined,
    tiktok: e.destinations?.tiktok || undefined,
    linkedin: e.destinations?.linkedin || undefined,
    uet: e.destinations?.uet || undefined,
    adsLabel: e.destinations?.adsLabel || undefined,
    conversion: Boolean(e.isConversion),
    params: (e.params ?? []).map((p) => ({ name: p.name, source: p.source ?? 'static', value: p.value ?? undefined })),
  }))
}

/** Configuration publique d'une page (la page Hooked OS n'utilise jamais PageShell : rien n'y est chargé). */
export async function publicTracking(payload: Payload, ctx: { locale: string; pageType: string }): Promise<{ config: PublicTracking; metas: ServerMeta[]; consentEnabled: boolean }> {
  const s = await loadTrackingState(payload)
  const scripts: PublicScript[] = servedScripts(s, ctx)
    .filter((x) => x.kind !== 'meta-tag')
    .map((x) => ({
      id: String(x.id),
      kind: x.kind,
      position: x.position ?? 'head',
      consent: x.consentCategory ?? 'marketing',
      priority: x.priority ?? 100,
      code: x.code ?? undefined,
      src: x.src ?? undefined,
      pathInclude: x.pathInclude ?? undefined,
      pathExclude: x.pathExclude ?? undefined,
    }))
  return {
    config: {
      v: 1,
      env: s.env,
      killed: s.killed,
      pageType: ctx.pageType,
      locale: ctx.locale,
      tags: activeTags(s),
      events: effectiveEvents(s),
      scripts,
      attributionDays: s.attributionDays,
      clickIdDays: s.clickIdDays,
    },
    metas: serverMetas(s, { ...ctx, path: '' }),
    // Bandeau : réglage historique des Paramètres du site (désactivé = ni bandeau ni balise)
    consentEnabled: s.legacySettings.consentEnabled !== false,
  }
}

export { provider }
