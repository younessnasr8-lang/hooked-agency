/**
 * Export des conversions hors ligne Google Ads (fonctions pures, testées par tests/unit/tracking.test.ts).
 *
 * Deux formats :
 * - « legacy » : modèle historique « Conversions from clicks » (Google Click ID seul), inchangé ;
 * - « data-manager » : import par le Data Manager de Google Ads (offline conversions + Enhanced Conversions for Leads) :
 *   GCLID, GBRAID, WBRAID, Order ID, date ISO 8601 avec fuseau, e-mail et téléphone normalisés puis hachés (SHA-256 hex).
 *
 * Règles :
 * - une ligne n'est produite qu'avec l'accord « publicité » donné au moment de la demande (consentMarketing) ;
 * - au moins un identifiant (GCLID, GBRAID, WBRAID) OU une donnée utilisateur hachée (Enhanced Conversions for Leads) ;
 * - aucune donnée personnelle en clair : l'e-mail et le téléphone ne sortent qu'en empreinte SHA-256 ;
 * - Order ID stable (lead + événement) : Google Ads ignore une ligne déjà importée (pas de double comptage).
 */
import crypto from 'node:crypto'

const CLICK_ID = /^[A-Za-z0-9_-]{10,300}$/

export const cleanClickId = (v: string | null | undefined): string => {
  const s = (v ?? '').trim()
  return CLICK_ID.test(s) ? s : '' // sensible à la casse : jamais de changement de casse
}

/** Normalisation Google : espaces retirés, minuscules, points retirés avant @gmail.com / @googlemail.com. */
export function normalizeEmail(v: string | null | undefined): string {
  const s = (v ?? '').trim().toLowerCase()
  const m = s.match(/^([^@\s]+)@([^@\s]+\.[a-z]{2,})$/)
  if (!m) return ''
  const [, local, domain] = m
  return /^(gmail|googlemail)\.com$/.test(domain) ? `${local.replace(/\./g, '')}@${domain}` : `${local}@${domain}`
}

/** Téléphone au format E.164 (Maroc par défaut : 06… / 07… / 05… → +212…). Vide si le numéro n'est pas exploitable. */
export function normalizePhone(v: string | null | undefined, defaultCountry = '212'): string {
  let s = (v ?? '').trim().replace(/[\s().-]/g, '')
  if (s.startsWith('00')) s = `+${s.slice(2)}`
  if (!s.startsWith('+')) {
    if (/^0\d{9}$/.test(s)) s = `+${defaultCountry}${s.slice(1)}`
    else if (new RegExp(`^${defaultCountry}\\d{9}$`).test(s)) s = `+${s}`
    else return ''
  }
  return /^\+[1-9]\d{7,14}$/.test(s) ? s : ''
}

export const sha256 = (v: string) => (v ? crypto.createHash('sha256').update(v, 'utf8').digest('hex') : '')

/** Date ISO 8601 avec fuseau explicite (UTC) : 2026-12-22T21:05:00+00:00. */
export const isoWithOffset = (d: string | Date) => new Date(d).toISOString().replace(/\.\d+Z$/, '+00:00')

/**
 * Valeur de conversion fondée sur les données commerciales réelles : uniquement pour le contrat signé
 * (converted_lead), à partir du montant saisi dans le CRM (dealValue, MAD HT, à mettre au montant signé lors du passage
 * en « Gagné »). Toute autre étape : pas de valeur (jamais de valeur estimée ou inventée).
 */
export function conversionValue(eventKey: string, dealValue: number | null | undefined): number | null {
  if (eventKey !== 'converted_lead') return null
  return typeof dealValue === 'number' && Number.isFinite(dealValue) && dealValue > 0 ? Math.round(dealValue * 100) / 100 : null
}

export type OfflineInput = {
  leadId: string | number
  eventKey: string
  conversionName: string
  at: string | Date
  consentMarketing: boolean
  gclid?: string | null
  gbraid?: string | null
  wbraid?: string | null
  email?: string | null
  phone?: string | null
  value?: number | null
  currency?: string
}

export const LEGACY_HEADER = ['Google Click ID', 'Conversion Name', 'Conversion Time', 'Conversion Value', 'Conversion Currency']
export const DATA_MANAGER_HEADER = ['Conversion Name', 'Google Click ID', 'GBRAID', 'WBRAID', 'Email', 'Phone Number', 'Conversion Time', 'Conversion Value', 'Conversion Currency', 'Order ID']

export type OfflineSkip = 'no-consent' | 'no-identifier' | 'no-gclid'

/** Ligne du modèle historique : GCLID obligatoire (les clics iOS GBRAID/WBRAID passent par le format data-manager). */
export function legacyRow(i: OfflineInput): { row: string[] } | { skip: OfflineSkip } {
  if (!i.consentMarketing) return { skip: 'no-consent' }
  const gclid = cleanClickId(i.gclid)
  if (!gclid) return { skip: 'no-gclid' }
  const t = new Date(i.at).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '+00:00')
  return { row: [gclid, i.conversionName, t, i.value ? String(i.value) : '', i.currency ?? 'MAD'] }
}

/** Ligne Data Manager : identifiants de clic + données utilisateur hachées (Enhanced Conversions for Leads). */
export function dataManagerRow(i: OfflineInput): { row: string[] } | { skip: OfflineSkip } {
  if (!i.consentMarketing) return { skip: 'no-consent' }
  const gclid = cleanClickId(i.gclid)
  // Un seul identifiant iOS si aucun GCLID (règle Google : GCLID, sinon GBRAID, sinon WBRAID)
  const gbraid = gclid ? '' : cleanClickId(i.gbraid)
  const wbraid = gclid || gbraid ? '' : cleanClickId(i.wbraid)
  const email = sha256(normalizeEmail(i.email))
  const phone = sha256(normalizePhone(i.phone))
  if (!gclid && !gbraid && !wbraid && !email && !phone) return { skip: 'no-identifier' }
  return {
    row: [i.conversionName, gclid, gbraid, wbraid, email, phone, isoWithOffset(i.at), i.value ? String(i.value) : '', i.currency ?? 'MAD', `lead-${i.leadId}-${i.eventKey}`],
  }
}
