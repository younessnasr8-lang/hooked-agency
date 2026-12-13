import type { Payload, PayloadRequest } from 'payload'
import { DEFAULT_EVENT_DOCS, PROVIDERS, validId, type ProviderKey } from './catalog'
import { invalidateTrackingCache } from './cache'

/** Conteneur GTM de Hooked (identifiant public). Renseigné à l'initialisation, activé par la direction. */
export const HOOKED_GTM_ID = 'GTM-PQ3D5HD2'

/**
 * Crée les fiches d'intégration manquantes (n'écrase jamais une fiche existante).
 * Identifiants déjà présents dans les Paramètres du site : repris à l'identique et activés (aucun changement de
 * comportement). Intégrations sans identifiant : créées DÉSACTIVÉES. Intégrations système (Consent Mode, scripts,
 * vérifications) : activées (elles ne chargent rien par elles-mêmes).
 */
export async function seedIntegrations(payload: Payload, req?: Partial<PayloadRequest>) {
  const existing = await payload.find({ collection: 'tracking-integrations' as never, limit: 100, depth: 0, overrideAccess: true, pagination: false })
  const have = new Set((existing.docs as unknown as { key: string }[]).map((d) => d.key))
  const l = (await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as unknown as Record<string, string | null | undefined>
  const legacy: Partial<Record<ProviderKey, string | null>> = { gtm: validId('gtm', l.gtmId), ga4: validId('ga4', l.ga4Id), 'google-ads': validId('google-ads', l.googleAdsId), meta: validId('meta', l.metaPixelId) }
  const created: string[] = []
  for (const p of PROVIDERS) {
    if (have.has(p.key)) continue
    const id = legacy[p.key] ?? null
    const data: Record<string, unknown> = { key: p.key, enabled: Boolean(id), productionId: id, loadVia: legacy.gtm ? 'gtm' : 'direct' }
    if (p.key === 'gtm' && !id) data.productionId = HOOKED_GTM_ID
    if (['ga4', 'google-ads', 'meta', 'tiktok', 'linkedin', 'microsoft-uet', 'clarity'].includes(p.key) && !id) data.loadVia = 'gtm'
    if (p.key === 'google-ads' && l.googleAdsLeadLabel) data.settings = { adsLeadLabel: l.googleAdsLeadLabel }
    if (p.key === 'search-console' && l.googleSiteVerification) data.verifications = [{ name: 'google-site-verification', content: l.googleSiteVerification }]
    if (p.key === 'bing-indexnow' && l.bingVerification) data.verifications = [{ name: 'msvalidate.01', content: l.bingVerification }]
    if (['consent-mode', 'custom-scripts', 'domain-verification', 'search-console', 'bing-indexnow'].includes(p.key)) data.enabled = true
    await payload.create({ collection: 'tracking-integrations' as never, data: data as never, req: req as PayloadRequest | undefined, overrideAccess: true })
    created.push(p.key)
  }
  invalidateTrackingCache()
  return { created, legacy: Object.entries(legacy).filter(([, v]) => v).map(([k]) => k) }
}

/** Crée les événements standard manquants (n'écrase jamais un événement existant). */
export async function seedEvents(payload: Payload, req?: Partial<PayloadRequest>) {
  const existing = await payload.find({ collection: 'tracking-events' as never, limit: 300, depth: 0, overrideAccess: true, pagination: false })
  const have = new Set((existing.docs as unknown as { key: string }[]).map((d) => d.key))
  const created: string[] = []
  for (const e of DEFAULT_EVENT_DOCS) {
    if (have.has(e.key)) continue
    await payload.create({ collection: 'tracking-events' as never, data: e as never, req: req as PayloadRequest | undefined, overrideAccess: true })
    created.push(e.key)
  }
  invalidateTrackingCache()
  return { created, total: DEFAULT_EVENT_DOCS.length }
}
