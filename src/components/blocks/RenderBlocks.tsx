import Link from 'next/link'
import { RETENTION_MS } from '@/lib/gbp/config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { Faq, Page, PricingOffer, Review, Service, SiteSetting } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'
import { getCaseStudies, getCities, getClients, getSectors, getServices } from '@/lib/data'
import { pagePath } from '@/lib/urls'
import { Hero } from '@/components/sections/Hero'
import {
  CaseStudyCards,
  CitiesBand,
  ClientsBar,
  FAQ,
  ServiceCards,
} from '@/components/sections/Sections'
import { Button, SectionHeading } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { MediaTile } from '@/components/brand/Brand'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { autoLinksFor } from '@/lib/linking'

type Blocks = NonNullable<Page['layout']>
type Block = Blocks[number]
type LinkValue = {
  type?: 'internal' | 'external' | 'anchor' | null
  reference?: {
    relationTo: string
    value: number | { slug?: string | null; _status?: string | null }
  } | null
  url?: string | null
  anchor?: string | null
  label?: string | null
  newTab?: boolean | null
  style?: 'primary' | 'light' | 'text' | null
}

/** Résout un lien : page interne publiée uniquement (pas de lien vers un brouillon), URL externe ou ancre. */
export function resolveLink(
  locale: Locale,
  l?: LinkValue | null,
): { href: string; external: boolean } | null {
  if (!l) return null
  if (l.type === 'external') return l.url ? { href: l.url, external: true } : null
  if (l.type === 'anchor') return { href: `#${l.anchor || 'devis'}`, external: false }
  const v = l.reference?.value
  if (!v || typeof v !== 'object' || !v.slug) return null
  if (v._status && v._status !== 'published') return null
  return { href: pagePath(locale, v.slug), external: false }
}

function SmartLink({
  locale,
  link,
  className,
  children,
}: {
  locale: Locale
  link: LinkValue
  className?: string
  children: React.ReactNode
}) {
  const r = resolveLink(locale, link)
  if (!r) return null
  return r.external ? (
    <a
      href={r.href}
      className={className}
      target={link.newTab ? '_blank' : undefined}
      rel={link.newTab ? 'noopener' : undefined}
    >
      {children}
    </a>
  ) : (
    <Link href={r.href} className={className}>
      {children}
    </Link>
  )
}

const H = ({
  level,
  children,
  className = '',
}: {
  level?: string | null
  children: React.ReactNode
  className?: string
}) =>
  level === 'h3' ? (
    <h3 className={`text-xl font-bold text-ink ${className}`}>{children}</h3>
  ) : (
    <h2 className={`text-2xl font-bold text-ink sm:text-3xl ${className}`}>{children}</h2>
  )

function priceLabel(locale: Locale, o: PricingOffer) {
  const t = getDictionary(locale).pricing
  if (!o.validated || o.priceType === 'quote' || o.amount == null) return t.onQuote
  const n = new Intl.NumberFormat(
    locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en-US' : 'fr-FR',
  ).format(o.amount)
  const base = `${n} MAD ${t.ht}`
  return o.priceType === 'from'
    ? t.from(base)
    : o.priceType === 'monthly'
      ? t.monthly(base)
      : o.priceType === 'project'
        ? t.project(base)
        : base
}

/** Questions FAQ de tous les blocs FAQ de la page (pour le balisage FAQPage). */
export function collectFaqs(blocks?: Blocks | null) {
  const out: { question: string; answer: string }[] = []
  for (const b of blocks ?? []) {
    if (b.blockType !== 'faq') continue
    if (b.source === 'inline')
      for (const i of b.items ?? []) out.push({ question: i.question, answer: i.answer })
    else
      for (const f of (b.faqs ?? []) as (Faq | number)[])
        if (typeof f === 'object' && f.status === 'published')
          out.push({ question: f.question, answer: f.answer })
  }
  return out
}

export async function RenderBlocks({
  locale,
  blocks,
  settings,
  page,
  path,
  breadcrumbs,
}: {
  locale: Locale
  blocks?: Blocks | null
  settings: SiteSetting
  page: Page
  path: string
  /** Fil d'Ariane affiché dans le premier bloc Hero (sur fond sombre, sous l'en-tête transparent). */
  breadcrumbs?: React.ReactNode
}) {
  const t = getDictionary(locale)
  const out: React.ReactNode[] = []
  for (const [i, b] of (blocks ?? []).entries())
    out.push(
      <Block
        key={b.id ?? i}
        locale={locale}
        b={b}
        settings={settings}
        page={page}
        path={path}
        t={t}
        breadcrumbs={i === 0 ? breadcrumbs : undefined}
      />,
    )
  return <>{out}</>
}

async function Block({
  locale,
  b,
  settings,
  page,
  path,
  t,
  breadcrumbs,
}: {
  locale: Locale
  b: Block
  settings: SiteSetting
  page: Page
  path: string
  t: ReturnType<typeof getDictionary>
  breadcrumbs?: React.ReactNode
}) {
  switch (b.blockType) {
    case 'hero':
      return (
        <Hero
          compact
          breadcrumbs={breadcrumbs}
          eyebrow={b.eyebrow ?? undefined}
          title={<span>{b.title}</span>}
          lead={b.lead}
          image={b.image}
          actions={
            b.buttons?.length ? (
              <>
                {b.buttons.map((btn, k) => {
                  const r = resolveLink(locale, btn as LinkValue)
                  return r ? (
                    <Button
                      key={btn.id ?? k}
                      href={r.href}
                      variant={btn.style === 'light' ? 'light' : 'primary'}
                    >
                      {btn.label}
                    </Button>
                  ) : null
                })}
              </>
            ) : undefined
          }
        />
      )
    case 'richText':
      return (
        <section className={`container-x py-10 ${b.narrow ? 'max-w-3xl' : ''}`}>
          {b.heading && <H level={b.headingLevel}>{b.heading}</H>}
          <div className="prose-hooked mt-4">
            <RichText data={b.content} />
          </div>
        </section>
      )
    case 'cards': {
      const cols =
        b.columns === '2'
          ? 'md:grid-cols-2'
          : b.columns === '4'
            ? 'sm:grid-cols-2 lg:grid-cols-4'
            : 'md:grid-cols-3'
      return (
        <section className="container-x py-12">
          {b.heading && <SectionHeading titleA={b.heading} />}
          {b.intro && <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{b.intro}</p>}
          <ul className={`mt-8 grid gap-4 ${cols}`}>
            {(b.items ?? []).map((it, k) => (
              <li key={it.id ?? k} className="card p-6">
                {it.icon && <Icon name={it.icon} className="size-7 text-violet" />}
                <h3 className="mt-3 font-bold text-ink">{it.title}</h3>
                {it.text && <p className="mt-1 text-sm leading-relaxed text-muted">{it.text}</p>}
                {it.link && (
                  <SmartLink
                    locale={locale}
                    link={it.link as LinkValue}
                    className="mt-3 inline-block text-sm font-semibold text-violet"
                  >
                    {it.link.label || t.common.learnMore}
                  </SmartLink>
                )}
              </li>
            ))}
          </ul>
        </section>
      )
    }
    case 'services': {
      const all = await getServices(locale)
      const chosen = (b.services ?? []).map((s) => (typeof s === 'object' ? s.id : s))
      const list = chosen.length ? all.filter((s) => chosen.includes(s.id)) : all
      return (
        <section className="container-x py-12">
          {b.heading && <SectionHeading titleA={b.heading} />}
          <div className="mt-8">
            <ServiceCards locale={locale} services={list as Service[]} layout="stack" />
          </div>
        </section>
      )
    }
    case 'cities':
      return <CitiesBand locale={locale} cities={await getCities(locale)} />
    case 'faq': {
      const faqs = collectFaqs([b])
      return faqs.length ? (
        <div id="faq">
          <FAQ locale={locale} faqs={faqs} />
        </div>
      ) : null
    }
    case 'cta':
      return (
        <section className="container-x py-12">
          <div className="bg-panel flex flex-col items-start gap-5 rounded-[var(--radius-panel)] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-bold">{b.heading}</h2>
              {b.text && <p className="mt-2 max-w-2xl text-sm text-white/80">{b.text}</p>}
            </div>
            <div className="flex flex-wrap gap-3">
              {(b.buttons ?? []).map((btn, k) => {
                const r = resolveLink(locale, btn as LinkValue)
                return r ? (
                  <Button key={btn.id ?? k} href={r.href} variant="light">
                    {btn.label}
                  </Button>
                ) : null
              })}
            </div>
          </div>
        </section>
      )
    case 'form': {
      const [sectors, cities, services] = await Promise.all([
        getSectors(locale),
        getCities(locale),
        getServices(locale),
      ])
      return (
        <section
          id={b.formType === 'contact' ? 'contact' : 'devis'}
          className="scroll-mt-24 bg-[linear-gradient(180deg,#ffffff_0%,#ede9ff_100%)] py-16"
        >
          <div className="container-x max-w-3xl">
            {b.intro && <p className="mb-4 text-center text-muted">{b.intro}</p>}
            <QuoteForm
              locale={locale}
              t={t.form}
              title={b.heading || t.service.formTitle}
              sectors={sectors.map((s) => s.name)}
              cities={cities.map((c) => c.name)}
              services={services.map((s) => s.title)}
              context={{
                sourcePage: path,
                pageType: b.formType === 'contact' ? 'contact' : `page-${page.pageType}`,
              }}
            />
          </div>
        </section>
      )
    }
    case 'team': {
      const payload = await getPayloadClient()
      const experts = (
        await payload.find({
          collection: 'experts',
          locale,
          depth: 1,
          limit: 50,
          sort: 'order',
          where: process.env.CONTENT_PREVIEW === 'true' ? { published: { equals: true } } : { and: [{ published: { equals: true } }, { consentConfirmed: { equals: true } }] },
        })
      ).docs
      if (!experts.length) return null
      return (
        <section className="container-x py-12">
          {b.heading && <SectionHeading titleA={b.heading} />}
          {b.intro && <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{b.intro}</p>}
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {experts.map((e) => (
              <li key={e.id} className="card overflow-hidden">
                {typeof e.photo === 'object' && e.photo?.url ? (
                  <MediaTile image={e.photo} alt={e.name} tone="night" className="aspect-square" />
                ) : (
                  <div
                    className="bg-panel grid aspect-square place-items-center"
                    aria-hidden="true"
                  >
                    <span className="text-gradient text-6xl font-bold">{e.name.slice(0, 1)}</span>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-bold text-ink">{e.name}</h3>
                  <p className="text-sm text-muted">{e.jobTitle}</p>
                  {b.showBio && e.bio && <p className="mt-2 text-sm text-ink/80">{e.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )
    }
    case 'references': {
      const clients = await getClients()
      return (
        <section className="py-12">
          <div className="container-x">{b.heading && <SectionHeading titleA={b.heading} />}</div>
          {clients.length ? (
            <ClientsBar locale={locale} clients={clients} />
          ) : b.emptyText ? (
            <p className="container-x mt-4 text-center text-muted">{b.emptyText}</p>
          ) : null}
        </section>
      )
    }
    case 'caseStudies': {
      const cases = await getCaseStudies(locale, undefined, 9)
      if (!cases.length && !b.emptyText) return null
      return (
        <section className="container-x py-12">
          {b.heading && <SectionHeading titleA={b.heading} />}
          {cases.length ? (
            <div className="mt-8">
              <CaseStudyCards locale={locale} cases={cases} />
            </div>
          ) : (
            <p className="mt-4 text-center text-muted">{b.emptyText}</p>
          )}
        </section>
      )
    }
    case 'reviews': {
      const payload = await getPayloadClient()
      const reviews = (
        await payload.find({
          collection: 'reviews',
          depth: 0,
          limit: 12,
          sort: '-reviewedAt',
          // Avis issus de l'API Google : seulement s'ils sont à jour (conservation ≤ 30 jours, politique Google).
          where: {
            and: [
              { published: { equals: true } },
              { or: [{ source: { not_equals: 'google-api' } }, { syncedAt: { greater_than: new Date(Date.now() - RETENTION_MS).toISOString() } }] },
            ],
          } as never,
        })
      ).docs as Review[]
      if (!reviews.length && !b.emptyText) return null
      return (
        <section className="container-x py-12">
          {b.heading && <SectionHeading titleA={b.heading} />}
          {reviews.length ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.id} className="card p-6">
                  {r.rating && (
                    <p className="flex gap-0.5 text-amber-500" aria-label={`${r.rating}/5`}>
                      {Array.from({ length: r.rating }).map((_, k) => (
                        <Star key={k} className="size-4 fill-current" aria-hidden="true" />
                      ))}
                    </p>
                  )}
                  <p className="mt-3 text-ink/85" dir="auto">{r.text}</p>
                  <p className="mt-4 text-sm font-semibold text-ink" dir="auto">{r.author}</p>
                  <a
                    href={r.sourceUrl}
                    target="_blank"
                    rel="noopener"
                    className="text-xs text-violet"
                  >
                    {r.platform === 'google'
                      ? 'Avis Google'
                      : r.platform === 'clutch'
                        ? 'Clutch'
                        : r.platform}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-center text-muted">{b.emptyText}</p>
          )}
        </section>
      )
    }
    case 'pricing': {
      const payload = await getPayloadClient()
      const chosen = (b.offers ?? []).map((o) => (typeof o === 'object' ? o.id : o))
      const offers = (
        await payload.find({
          collection: 'pricing-offers',
          locale,
          depth: 1,
          limit: 60,
          sort: 'order',
          where: {
            and: [
              { status: { equals: 'published' } },
              ...(chosen.length ? [{ id: { in: chosen } }] : []),
            ],
          },
        })
      ).docs as PricingOffer[]
      return (
        <section className="container-x py-12">
          {b.heading && <SectionHeading titleA={b.heading} />}
          {b.intro && <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{b.intro}</p>}
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <li key={o.id} className="card flex flex-col p-6">
                <h3 className="text-lg font-bold text-ink">{o.name}</h3>
                {o.summary && <p className="mt-1 text-sm text-muted">{o.summary}</p>}
                <p className="mt-4 text-2xl font-bold text-hooked">{priceLabel(locale, o)}</p>
                {o.validated && o.promotion && (
                  <p className="mt-1 text-sm font-semibold text-violet">{o.promotion}</p>
                )}
                {o.adBudgetNote && <p className="mt-1 text-xs text-muted">{o.adBudgetNote}</p>}
                {o.deliverables && o.deliverables.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-ink/85">
                    {o.deliverables.map((d) => (
                      <li key={d} className="flex gap-2">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-violet"
                          aria-hidden="true"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
                {o.commitment && <p className="mt-3 text-xs text-muted">{o.commitment}</p>}
                <Button href="#devis" className="mt-6" size="sm">
                  {o.ctaLabel || t.pricing.cta}
                </Button>
              </li>
            ))}
          </ul>
          {!offers.length && <p className="mt-6 text-center text-muted">{t.pricing.empty}</p>}
        </section>
      )
    }
    case 'table':
      return (
        <section className="container-x py-10">
          {b.heading && <H level={b.headingLevel}>{b.heading}</H>}
          <div className="mt-4 overflow-x-auto rounded-xl border border-line">
            <table className="w-full text-start text-sm">
              {b.caption && <caption className="p-3 text-start text-muted">{b.caption}</caption>}
              {b.columns && b.columns.length > 0 && (
                <thead className="bg-lavande/60">
                  <tr>
                    {b.columns.map((c) => (
                      <th key={c} scope="col" className="p-3 text-start font-semibold text-ink">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {(b.rows ?? []).map((r, k) => (
                  <tr key={r.id ?? k} className="border-t border-line">
                    {(r.cells ?? []).map((c, j) => (
                      <td key={j} className="p-3 text-ink/85">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )
    case 'media': {
      const m = typeof b.media === 'object' ? b.media : null
      if (!m?.url) return null
      return (
        <figure className={`container-x py-8 ${b.size === 'narrow' ? 'max-w-3xl' : ''}`}>
          {m.mimeType?.startsWith('video/') ? (
            <video
              src={m.url}
              controls
              preload="metadata"
              className="w-full rounded-[var(--radius-card)]"
            />
          ) : (
            <MediaTile
              image={m}
              alt={b.caption || m.alt || ''}
              className="aspect-video rounded-[var(--radius-card)]"
            />
          )}
          {b.caption && (
            <figcaption className="mt-2 text-center text-sm text-muted">{b.caption}</figcaption>
          )}
        </figure>
      )
    }
    case 'contactInfo': {
      const a = settings.address
      return (
        <section className="container-x py-12">
          {b.heading && <H level={b.headingLevel}>{b.heading}</H>}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {a?.street && (
              <div className="card p-6">
                <MapPin className="size-6 text-violet" aria-hidden="true" />
                <p className="mt-3 font-semibold text-ink">{t.contact.address}</p>
                <p className="text-ink/80">
                  {[a.street, a.office, a.city].filter(Boolean).join(', ')}
                </p>
                {settings.googleMapsUrl && (
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-violet"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" /> Google Maps
                  </a>
                )}
              </div>
            )}
            {settings.phone && (
              <div className="card p-6">
                <Phone className="size-6 text-violet" aria-hidden="true" />
                <p className="mt-3 font-semibold text-ink">{t.contact.phone}</p>
                <a
                  href={`tel:${settings.phone.replace(/\s/g, '')}`}
                  dir="ltr"
                  data-track="phone_click"
                  className="text-ink/80 hover:text-violet"
                >
                  {settings.phone}
                </a>
                {settings.whatsapp && (
                  <a
                    href={`https://wa.me/${settings.whatsapp}`}
                    target="_blank"
                    rel="noopener"
                    data-track="whatsapp_click"
                    className="mt-2 flex items-center gap-1 text-sm text-violet"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                  </a>
                )}
              </div>
            )}
            {settings.email && (
              <div className="card p-6">
                <Mail className="size-6 text-violet" aria-hidden="true" />
                <p className="mt-3 font-semibold text-ink">{t.contact.email}</p>
                <a
                  href={`mailto:${settings.email}`}
                  data-track="email_click"
                  className="text-ink/80 hover:text-violet"
                >
                  {settings.email}
                </a>
              </div>
            )}
          </div>
          {b.showLegal && (
            <dl className="mt-6 grid gap-x-8 gap-y-2 rounded-xl bg-soft p-6 text-sm sm:grid-cols-2">
              {[
                [t.contact.legalName, settings.legalName],
                [t.contact.legalForm, settings.legalForm],
                [t.common.capital, settings.shareCapital],
                ['RC', settings.rc],
                ['ICE', settings.ice],
                ['IF', settings.ifNumber],
                ['CNSS', settings.cnss],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="flex gap-2">
                    <dt className="font-semibold text-ink">{k}</dt>
                    <dd className="text-ink/80" dir="ltr">
                      {v}
                    </dd>
                  </div>
                ))}
            </dl>
          )}
        </section>
      )
    }
    case 'links': {
      const items =
        b.mode === 'auto'
          ? await autoLinksFor(locale, { collection: 'pages', id: page.id })
          : (b.items ?? [])
              .map((l) => ({ ...resolveLink(locale, l as LinkValue), label: l.label }))
              .filter((x) => x.href)
      if (!items.length) return null
      return (
        <nav aria-label={b.heading || undefined} className="container-x py-10">
          {b.heading && <H level={b.headingLevel}>{b.heading}</H>}
          <ul className="mt-4 flex flex-wrap gap-2">
            {items.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href!}
                  className="inline-block rounded-full border border-violet/40 px-4 py-2 text-sm font-medium text-violet hover:bg-violet hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )
    }
    default:
      return null
  }
}
