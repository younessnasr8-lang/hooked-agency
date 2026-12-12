'use server'

import { cookies, headers } from 'next/headers'
import { readConsent } from '@/lib/tracking/consent'
import { sendMetaLead } from '@/lib/tracking/meta-capi'
import { z } from 'zod'
import { getPayloadClient } from '@/lib/payload'
import { rateLimit } from '@/lib/rateLimit'
import { clientIp, signWebhook } from '@/lib/security/core'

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
        },
      },
    })
    // Meta Conversions API : uniquement avec le consentement publicitaire et si le jeton est configuré.
    if (consent.marketing) {
      const capi = await sendMetaLead({
        eventId: d.eventId || String(lead.id),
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
