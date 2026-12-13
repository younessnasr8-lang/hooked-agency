'use server'

import { cookies, headers } from 'next/headers'
import { readConsent } from '@/lib/tracking/consent'
import { sendMetaLead } from '@/lib/tracking/meta-capi'
import { logLeadConversion } from '@/lib/tracking/server-events'
import { effectiveEvents, loadTrackingState } from '@/lib/tracking/config'
import { z } from 'zod'
import { getPayloadClient } from '@/lib/payload'
import { rateLimit } from '@/lib/rateLimit'
import { clientIp, signWebhook } from '@/lib/security/core'

/** Premier contact (JSON du navigateur) : champs connus seulement, valeurs courtes. */
function parseTouch(raw: string): Record<string, string> | null {
  if (!raw) return null
  try {
    const j = JSON.parse(raw) as Record<string, unknown>
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid', 'li_fat_id', 'source', 'landing', 'referrer', 'lang', 'at']
    const out: Record<string, string> = {}
    for (const k of keys) if (typeof j[k] === 'string') out[k] = (j[k] as string).slice(0, 300)
    return Object.keys(out).length ? out : null
  } catch {
    return null
  }
}

export type QuoteState = {
  status: 'idle' | 'success' | 'error' | 'rate-limited'
  fieldErrors?: Record<string, string>
}

const optional = z.string().trim().max(300).optional().default('')

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(160),
  phone: z
    .string()
    .trim()
    .min(8)
    .max(25)
    .regex(/^[+0-9 ().-]+$/),
  sector: z.string().trim().max(80).optional().default(''),
  company: z.string().trim().max(160).optional().default(''),
  cityWanted: z.string().trim().max(80).optional().default(''),
  serviceWanted: z.string().trim().max(120).optional().default(''),
  budget: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal('on'),
  locale: z.enum(['fr', 'en', 'ar']),
  sourcePage: optional,
  pageType: optional,
  city: optional,
  service: optional,
  referrer: optional,
  utmSource: optional,
  utmMedium: optional,
  utmCampaign: optional,
  utmTerm: optional,
  gclid: optional,
  utmContent: optional,
  fbclid: optional,
  gbraid: optional,
  wbraid: optional,
  ttclid: optional,
  msclkid: optional,
  liFatId: optional,
  landingPage: optional,
  trafficSource: optional,
  firstTouch: z.string().trim().max(1500).optional().default(''),
  eventId: z.string().trim().max(64).optional().default(''),
  // Anti-spam
  website: z.string().max(0).optional().default(''), // honeypot : doit rester vide
  renderedAt: z.coerce.number(),
})

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  if (!token || token.length > 2048) return false
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY ?? '', response: token, ...(ip && ip !== 'local' ? { remoteip: ip } : {}) })
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(5000) })
    const j = (await r.json()) as { success?: boolean; hostname?: string }
    return j.success === true
  } catch {
    // Service indisponible : on refuse (fail closed) — le visiteur peut réessayer ou utiliser WhatsApp / téléphone.
    return false
  }
}

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const h = await headers()
  // IP fiable derrière les proxys (TRUSTED_IP_HEADER, X-Real-IP, dernière valeur de X-Forwarded-For) : src/lib/security/core.ts
  const ip = clientIp((n) => h.get(n))
  if (!rateLimit(`quote:${ip}`)) return { status: 'rate-limited' }

  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] = 'invalid'
    // Robot probable (honeypot rempli) : on répond « succès » sans rien enregistrer.
    if (fieldErrors.website) return { status: 'success' }
    return { status: 'error', fieldErrors }
  }
  const d = parsed.data
  // Formulaire soumis en moins de 3 secondes : robot probable.
  if (Date.now() - d.renderedAt < 3000) return { status: 'success' }
  // Cloudflare Turnstile (gratuit, facultatif) : vérifié côté serveur dès que TURNSTILE_SECRET_KEY est défini.
  if (process.env.TURNSTILE_SECRET_KEY && !(await verifyTurnstile(String(formData.get('cf-turnstile-response') ?? ''), ip)))
    return { status: 'error', fieldErrors: { captcha: 'invalid' } }

  try {
    const payload = await getPayloadClient()
    const jar = await cookies()
    const consent = readConsent(jar.get('hooked_consent')?.value)
    const lead = await payload.create({
      collection: 'leads',
      overrideAccess: true,
      data: {
        name: d.name,
        email: d.email,
        phone: d.phone,
        sector: d.sector,
        company: d.company,
        city: d.cityWanted,
        serviceWanted: d.serviceWanted,
        budget: d.budget,
        message: d.message,
        consent: true,
        status: 'new',
        attribution: {
          locale: d.locale,
          sourcePage: d.sourcePage,
          pageType: d.pageType,
          city: d.city,
          service: d.service,
          referrer: d.referrer,
          utmSource: d.utmSource,
          utmMedium: d.utmMedium,
          utmCampaign: d.utmCampaign,
          utmTerm: d.utmTerm,
          gclid: d.gclid,
          utmContent: d.utmContent,
          fbclid: d.fbclid,
          eventId: d.eventId,
          gbraid: d.gbraid,
          wbraid: d.wbraid,
          ttclid: d.ttclid,
          msclkid: d.msclkid,
          liFatId: d.liFatId,
          landingPage: d.landingPage,
          trafficSource: d.trafficSource,
          firstTouch: parseTouch(d.firstTouch),
          consentAnalytics: consent.analytics,
          consentMarketing: consent.marketing,
        },
      },
    })
    // Meta Conversions API : uniquement avec le consentement publicitaire, si l'événement « Lead » de la bibliothèque
    // est actif avec une correspondance Meta, et si le jeton est configuré (même event_id que le Pixel : déduplication).
    const eventId = d.eventId || `lead-${lead.id}`
    let capi: string | null = null
    const leadDef = effectiveEvents(await loadTrackingState(payload)).find((e) => e.key === 'lead')
    if (consent.marketing && leadDef?.enabled && leadDef.meta) {
      capi = await sendMetaLead({
        eventId,
        eventName: leadDef.meta,
        email: d.email,
        phone: d.phone,
        sourceUrl: h.get('referer') || '',
        ip,
        userAgent: h.get('user-agent') || '',
        fbp: jar.get('_fbp')?.value,
        fbc: jar.get('_fbc')?.value || (d.fbclid ? `fb.1.${Date.now()}.${d.fbclid}` : undefined),
      })
      await payload.update({
        collection: 'leads',
        id: lead.id,
        overrideAccess: true,
        data: { attribution: { ...lead.attribution, capiStatus: capi } },
      })
    }
    await logLeadConversion(payload, { leadId: lead.id, eventId, requestQuote: d.pageType === 'quote', consentMarketing: consent.marketing, capi })
    const hook = process.env.LEADS_WEBHOOK_URL
    if (hook) {
      // Notification (ex. n8n → WhatsApp / email). Échec silencieux : le lead est déjà enregistré.
      // Corps signé (X-Hooked-Signature, HMAC-SHA256 + horodatage anti-rejeu) : le récepteur vérifie l'origine.
      const body = JSON.stringify({
        type: 'new-lead',
        leadId: lead.id,
        name: d.name,
        company: d.company,
        email: d.email,
        phone: d.phone,
        city: d.cityWanted || d.city,
        service: d.serviceWanted || d.service,
        budget: d.budget,
        page: d.sourcePage,
      })
      fetch(hook, {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...signWebhook(body) },
        body,
        signal: AbortSignal.timeout(4000),
      }).catch(() => undefined)
    }
    return { status: 'success' }
  } catch (err) {
    console.error('[quote] lead creation failed', err)
    return { status: 'error' }
  }
}
