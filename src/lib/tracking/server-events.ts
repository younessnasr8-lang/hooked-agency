import type { CollectionAfterChangeHook, Payload } from 'payload'
import { CONTACT_CLICKS } from './catalog'
import { effectiveEvents, loadTrackingState } from './config'
import { alreadySent, logTracking } from './log'
import { sendMetaEvent } from './meta-capi'

type LeadDoc = {
  id: number
  email?: string | null
  phone?: string | null
  status?: string | null
  attribution?: {
    eventId?: string | null
    gclid?: string | null
    gbraid?: string | null
    wbraid?: string | null
    fbclid?: string | null
    consentMarketing?: boolean | null
    sourcePage?: string | null
  } | null
}

/**
 * Étapes du CRM → événements de conversion (QualifiedLead, Schedule, opportunité, ConvertedLead…), selon la
 * bibliothèque d'événements (déclencheur « Étape du CRM »). Règles :
 * - une seule fois par lead et par événement (clé de déduplication `événement:lead-ID`, aussi en cas de retour arrière) ;
 * - un clic de contact n'est jamais promu en lead qualifié (règle bloquante de la bibliothèque) ;
 * - envoi serveur à Meta seulement si l'événement le demande, avec l'accord publicitaire enregistré sur le lead ;
 * - Google Ads : conversion prête pour l'import hors ligne (GCLID / GBRAID / WBRAID), export CSV dans le tableau de bord ;
 * - GA4, TikTok, LinkedIn côté serveur : préparés, non envoyés (journalisés comme simulation).
 */
export async function crmStageEvents(payload: Payload, lead: LeadDoc, stage: string): Promise<void> {
  const s = await loadTrackingState(payload)
  const events = effectiveEvents(s).filter((e) => e.enabled && e.trigger === 'crm_stage' && e.value === stage && !CONTACT_CLICKS.includes(e.key))
  for (const ev of events) {
    const dedupKey = `${ev.key}:lead-${lead.id}`
    if (await alreadySent(payload, dedupKey)) {
      await logTracking(payload, { kind: 'server-event', eventKey: ev.key, dedupKey, lead: lead.id, ok: true, duplicate: true, simulated: true, message: `${ev.key} déjà traité pour ce lead : ignoré (déduplication)` }, true)
      continue
    }
    const eventId = `${lead.attribution?.eventId || `lead-${lead.id}`}:${ev.key}`
    const consent = lead.attribution?.consentMarketing === true
    const destinations: Record<string, string> = {}
    if (s.killed) destinations.all = 'coupure d’urgence : rien envoyé'
    else {
      const doc = s.events.find((e) => e.key === ev.key)
      if (ev.meta && doc?.destinations?.server) {
        if (!consent) destinations.meta = 'non envoyé : pas d’accord publicitaire enregistré sur le lead'
        else {
          const r = await sendMetaEvent({ eventName: ev.meta, eventId, email: lead.email ?? undefined, phone: lead.phone ?? undefined, actionSource: 'system_generated', sourceUrl: lead.attribution?.sourcePage ?? undefined }, payload)
          destinations.meta = `${r.status} — ${r.message}`
        }
      }
      const click = lead.attribution?.gclid || lead.attribution?.gbraid || lead.attribution?.wbraid
      if (ev.conversion) destinations.googleAds = click ? (consent ? 'prête pour l’import hors ligne (export CSV)' : 'identifiant de clic présent mais pas d’accord publicitaire : exclue de l’export') : 'pas d’identifiant de clic Google'
      if (ev.name) destinations.ga4 = 'préparé (Measurement Protocol non activé) : non envoyé'
    }
    const sent = Object.values(destinations).some((v) => v.startsWith('sent'))
    await logTracking(
      payload,
      {
        kind: 'server-event',
        eventKey: ev.key,
        dedupKey,
        eventId,
        lead: lead.id,
        ok: !Object.values(destinations).some((v) => v.startsWith('error')),
        simulated: !sent,
        message: `${ev.key} (étape ${stage}) — ${Object.entries(destinations).map(([k, v]) => `${k} : ${v}`).join(' · ') || 'aucune destination serveur'}`,
        detail: { stage, conversion: ev.conversion, consentMarketing: consent, destinations },
      },
      true,
    )
  }
}

/** Hook « leads » : changement d'étape → événements de conversion (après l'enregistrement, sans bloquer l'équipe). */
export const leadStageTracking: CollectionAfterChangeHook = ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update' || !doc?.status || doc.status === previousDoc?.status) return doc
  const lead = doc as LeadDoc
  const stage = String(doc.status)
  setImmediate(() => void crmStageEvents(req.payload, lead, stage).catch((e) => req.payload.logger.error(`Tracking CRM : ${(e as Error).message}`)))
  return doc
}

/** Journal de la conversion « Lead » du formulaire (navigateur + serveur, même event_id). */
export async function logLeadConversion(payload: Payload, a: { leadId: number; eventId: string; requestQuote: boolean; consentMarketing: boolean; capi?: string | null }) {
  const dedupKey = `lead:${a.eventId}`
  const dup = await alreadySent(payload, dedupKey)
  await logTracking(payload, {
    kind: 'server-event',
    eventKey: 'lead',
    dedupKey,
    eventId: a.eventId,
    lead: a.leadId,
    ok: true,
    duplicate: dup,
    simulated: !(a.capi ?? '').startsWith('envoyé'),
    message: `Lead enregistré${a.requestQuote ? ' (demande de devis)' : ''} — Meta CAPI : ${a.capi ?? (a.consentMarketing ? 'non appelée' : 'pas d’accord publicitaire')}${dup ? ' — DOUBLON (même event_id)' : ''}`,
    detail: { requestQuote: a.requestQuote, consentMarketing: a.consentMarketing },
  })
}
