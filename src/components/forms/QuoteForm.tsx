'use client'

import { useActionState, useEffect, useState } from 'react'
import { trackEvent } from '@/lib/tracking/client'
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  Wallet,
} from 'lucide-react'
import type { Dictionary } from '@/i18n/dictionaries'
import type { Locale } from '@/i18n/config'
import { submitQuote, type QuoteState } from '@/app/(frontend)/[locale]/actions'

type Props = {
  locale: Locale
  t: Dictionary['form']
  sectors: string[]
  cities?: string[]
  services?: string[]
  context: { sourcePage: string; pageType: string; city?: string; service?: string }
  title?: string
}

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
] as const

export function QuoteForm({
  locale,
  t,
  sectors,
  cities = [],
  services = [],
  context,
  title,
}: Props) {
  const [state, action, pending] = useActionState<QuoteState, FormData>(submitQuote, {
    status: 'idle',
  })
  const [renderedAt, setRenderedAt] = useState('0')
  const [attr, setAttr] = useState<Record<string, string>>({})
  // Identifiant d'événement partagé navigateur / serveur (déduplication Meta Pixel ↔ Conversions API)
  const [eventId, setEventId] = useState('')

  useEffect(() => {
    setRenderedAt(String(Date.now()))
    setEventId(
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : String(Date.now()),
    )
    const q = new URLSearchParams(window.location.search)
    const out: Record<string, string> = { referrer: document.referrer.slice(0, 300) }
    for (const k of UTM_KEYS) {
      const v = q.get(k) || sessionStorage.getItem(k)
      if (v) {
        sessionStorage.setItem(k, v)
        out[k] = v.slice(0, 300)
      }
    }
    setAttr(out)
  }, [])

  useEffect(() => {
    if (state.status !== 'success') return
    // Conversion : événement dataLayer (GTM / GA4 / Google Ads) ; le Pixel Meta ne se déclenche
    // que si le consentement publicitaire a été donné (vérifié dans trackEvent).
    trackEvent('generate_lead', {
      form_type: context.pageType === 'quote' ? 'quote' : 'form',
      page_type: context.pageType,
      event_id: eventId,
    })
  }, [state.status, context.pageType, eventId])

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-[var(--radius-card)] border border-line bg-white p-8 text-center"
      >
        <CheckCircle2 className="size-10 text-violet" aria-hidden="true" />
        <p className="font-semibold text-ink">{t.success}</p>
      </div>
    )
  }

  const err = (f: string) => state.fieldErrors?.[f]
  const field =
    'h-11 w-full rounded-xl border bg-white ps-10 pe-3 text-sm text-ink placeholder:text-muted/80 focus:border-violet focus:ring-2 focus:ring-violet/20 focus:outline-none'
  const border = (f: string) => (err(f) ? 'border-red-400' : 'border-line')

  return (
    <form
      action={action}
      className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-7"
      noValidate={false}
    >
      {title && <h2 className="mb-5 text-xl font-bold text-ink">{title}</h2>}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="relative block">
          <span className="sr-only">{t.name}</span>
          <User
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <input
            name="name"
            required
            minLength={2}
            autoComplete="name"
            placeholder={`${t.name} *`}
            className={`${field} ${border('name')}`}
            aria-invalid={!!err('name')}
          />
        </label>
        <label className="relative block">
          <span className="sr-only">{t.email}</span>
          <Mail
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={`${t.email} *`}
            className={`${field} ${border('email')}`}
            aria-invalid={!!err('email')}
            dir="ltr"
          />
        </label>
        <label className="relative block">
          <span className="sr-only">{t.phone}</span>
          <Phone
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder={`${t.phone} *`}
            className={`${field} ${border('phone')}`}
            aria-invalid={!!err('phone')}
            dir="ltr"
          />
        </label>
        <label className="relative block">
          <span className="sr-only">{t.company}</span>
          <Building2
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <input
            name="company"
            autoComplete="organization"
            placeholder={t.company}
            className={`${field} border-line`}
          />
        </label>
        {cities.length > 0 && (
          <label className="relative block">
            <span className="sr-only">{t.city}</span>
            <MapPin
              className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
              aria-hidden="true"
            />
            <select
              name="cityWanted"
              defaultValue={context.city ?? ''}
              className={`${field} border-line appearance-none`}
            >
              <option value="">{t.cityPlaceholder}</option>
              {cities.map((c) => (
                <option key={c}>{c}</option>
              ))}
              <option>{t.otherSector}</option>
            </select>
          </label>
        )}
        {services.length > 0 && (
          <label className="relative block">
            <span className="sr-only">{t.service}</span>
            <Layers
              className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
              aria-hidden="true"
            />
            <select
              name="serviceWanted"
              defaultValue={context.service ?? ''}
              className={`${field} border-line appearance-none`}
            >
              <option value="">{t.servicePlaceholder}</option>
              {services.map((sv) => (
                <option key={sv}>{sv}</option>
              ))}
            </select>
          </label>
        )}
        <label className="relative block">
          <span className="sr-only">{t.budget}</span>
          <Wallet
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <select name="budget" defaultValue="" className={`${field} border-line appearance-none`}>
            <option value="">{t.budgetPlaceholder}</option>
            {t.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="relative block">
          <span className="sr-only">{t.sector}</span>
          <Briefcase
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <select
            name="sector"
            defaultValue=""
            className={`${field} ${border('sector')} appearance-none`}
          >
            <option value="" disabled>
              {t.sectorPlaceholder}
            </option>
            {sectors.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>{t.otherSector}</option>
          </select>
        </label>
        <label className="relative block sm:col-span-2">
          <span className="sr-only">{t.message}</span>
          <MessageSquare
            className="pointer-events-none absolute start-3 top-3.5 size-4 text-muted"
            aria-hidden="true"
          />
          <textarea
            name="message"
            required
            minLength={10}
            rows={3}
            placeholder={`${t.message} *`}
            className={`${field} ${border('message')} h-auto py-3`}
            aria-invalid={!!err('message')}
          />
        </label>
      </div>

      <label className="mt-3 flex items-start gap-2 text-xs text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-violet" />
        {t.consent}
      </label>

      {/* Champ piège anti-robots : invisible pour les humains */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="renderedAt" value={renderedAt} />
      {/* Cloudflare Turnstile (facultatif, gratuit) : affiché seulement si une clé de site est configurée */}
      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
        <>
          <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile mt-4" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} data-language={locale} />
        </>
      )}
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="sourcePage" value={context.sourcePage} />
      <input type="hidden" name="pageType" value={context.pageType} />
      <input type="hidden" name="city" value={context.city ?? ''} />
      <input type="hidden" name="service" value={context.service ?? ''} />
      <input type="hidden" name="referrer" value={attr.referrer ?? ''} />
      <input type="hidden" name="utmSource" value={attr.utm_source ?? ''} />
      <input type="hidden" name="utmMedium" value={attr.utm_medium ?? ''} />
      <input type="hidden" name="utmCampaign" value={attr.utm_campaign ?? ''} />
      <input type="hidden" name="utmTerm" value={attr.utm_term ?? ''} />
      <input type="hidden" name="gclid" value={attr.gclid ?? ''} />
      <input type="hidden" name="utmContent" value={attr.utm_content ?? ''} />
      <input type="hidden" name="fbclid" value={attr.fbclid ?? ''} />
      <input type="hidden" name="eventId" value={eventId} />

      {(state.status === 'error' || state.status === 'rate-limited') && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {state.status === 'rate-limited' ? t.rateLimited : t.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-[#7b5cff] font-semibold text-white shadow-[var(--shadow-glow)] transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? t.sending : t.submit}
        <ArrowUpRight className="flip-rtl size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
