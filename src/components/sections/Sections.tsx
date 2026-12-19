import Link from 'next/link'
import type React from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Home, MapPin } from 'lucide-react'
import { systemPages, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { CaseStudy, City, Client, Post, Sector, Service, SiteSetting } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { mediaPath, pagePath, systemPath } from '@/lib/urls'
import { InfinityRibbon, MediaTile } from '../brand/Brand'
import { Button, SectionHeading } from '../ui/Button'
import { Icon } from '../ui/Icon'

/* ---------- Fil d’Ariane (affiché + JSON-LD côté page) ---------- */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d’Ariane" className="text-[13px] text-white/75">
      <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
        {items.map((it, i) => (
          <li key={i} className="inline-flex items-center gap-1.5">
            {i === 0 && <Home className="size-3.5" aria-hidden="true" />}
            {it.href ? (
              <Link href={it.href} className="hover:text-white">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {it.name}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* ---------- Chiffres clés ---------- */
export function visibleStats(settings: SiteSetting) {
  return (settings.stats || []).filter((s) => CONTENT_PREVIEW || s.verified)
}

export function StatsRow({ settings, dark = true }: { settings: SiteSetting; dark?: boolean }) {
  const stats = visibleStats(settings)
  if (!stats.length) return null
  return (
    <dl className="flex flex-wrap gap-y-4">
      {stats.map((s, i) => (
        <div
          key={s.id ?? i}
          className={`pe-6 sm:pe-8 ${i > 0 ? `border-s ps-6 sm:ps-8 ${dark ? 'border-white/20' : 'border-line'}` : ''}`}
        >
          <dt className="sr-only">{s.label}</dt>
          <dd
            className={`text-[26px] font-bold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}
          >
            {s.value}
          </dd>
          <dd className={`text-[13px] ${dark ? 'text-white/75' : 'text-muted'}`}>{s.label}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ---------- Bandeau clients ---------- */
export function ClientsBar({ locale, clients }: { locale: Locale; clients: Client[] }) {
  if (!clients.length) return null
  const t = getDictionary(locale)
  return (
    <section className="border-b border-line bg-white" aria-label={t.common.trustedBy}>
      <div className="container-x flex flex-col items-center gap-6 py-7 md:flex-row">
        <p className="shrink-0 text-[15px] leading-tight font-semibold text-ink md:w-32 md:border-e md:border-violet/40 md:pe-6">
          {t.common.trustedBy}
        </p>
        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-4 md:justify-between">
          {clients.map((c) => {
            const logo = typeof c.logo === 'object' && c.logo?.url ? c.logo : null
            return (
              <li key={c.id} className="flex h-10 items-center">
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mediaPath(logo.url!)}
                    alt={c.name}
                    className="max-h-10 w-auto object-contain grayscale-[30%]"
                    loading="lazy"
                  />
                ) : (
                  <span
                    className="text-lg font-bold tracking-tight text-hooked/80"
                    title={c.verified ? undefined : t.common.example}
                  >
                    {c.name}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Cartes services ---------- */
export function ServiceCards({
  locale,
  services,
  layout = 'row',
  limit,
}: {
  locale: Locale
  services: Service[]
  layout?: 'row' | 'stack'
  limit?: number
}) {
  const t = getDictionary(locale)
  return (
    <ul
      className={`grid gap-4 sm:grid-cols-2 ${layout === 'row' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}
    >
      {(limit ? services.slice(0, limit) : services).map((s) => (
        <li key={s.id}>
          <Link
            href={pagePath(locale, s.slug)}
            className={`card card-hover group flex h-full gap-4 p-5 ${layout === 'row' ? 'items-start' : 'flex-col'}`}
          >
            <Icon name={s.icon} className="size-9 shrink-0 text-violet" />
            <span className="flex flex-1 flex-col">
              <span className="text-[17px] font-bold text-ink">{s.title}</span>
              <span className="mt-1 text-[14px] leading-snug text-muted">{s.cardDescription}</span>
              <span className="mt-4 ms-auto grid size-8 place-items-center rounded-full border border-violet/40 text-violet transition group-hover:bg-violet group-hover:text-white">
                <ArrowRight className="flip-rtl size-4" aria-hidden="true" />
                <span className="sr-only">{t.common.learnMore}</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Bannière IA ---------- */
export function AIBanner({ locale, href }: { locale: Locale; href: string }) {
  const t = getDictionary(locale)
  return (
    <section className="container-x py-6">
      <div className="bg-cta relative overflow-hidden rounded-[var(--radius-panel)] px-6 py-10 sm:px-10 lg:ps-[300px]">
        <InfinityRibbon
          id="ai"
          className="absolute start-6 top-1/2 hidden w-60 -translate-y-1/2 lg:block"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <span className="rounded-full bg-violet-light px-2.5 py-0.5 text-xs font-semibold text-white">
              {t.home.aiBadge}
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{t.home.aiTitle}</h2>
            <p className="mt-2 text-white/80">{t.home.aiText}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/90">
              {t.home.aiPoints.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-violet-light" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <Button href={href} variant="light" className="shrink-0">
            {t.home.aiCta}
          </Button>
        </div>
      </div>
    </section>
  )
}

/* ---------- Bandeau villes ---------- */
export function CitiesBand({ locale, cities }: { locale: Locale; cities: City[] }) {
  const t = getDictionary(locale)
  const tones = ['night', 'dusk', 'violet'] as const
  return (
    <section className="container-x py-6">
      <div className="bg-panel grid gap-6 rounded-[var(--radius-panel)] p-6 sm:p-8 lg:grid-cols-[260px_1fr] lg:items-center">
        <h2 className="text-2xl leading-tight font-bold text-white sm:text-[28px]">
          {t.home.citiesTitleA} <span className="text-gradient">{t.home.citiesTitleB}</span>
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {cities.slice(0, 5).map((c, i) => (
            <li key={c.id}>
              <Link
                href={pagePath(locale, c.slug)}
                className="group block overflow-hidden rounded-2xl ring-1 ring-white/10"
              >
                <MediaTile
                  image={c.cardImage || c.heroImage}
                  alt={c.name}
                  tone={tones[i % 3]}
                  className="aspect-[4/5]"
                  sizes="200px"
                >
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-3 text-sm font-semibold text-white">
                    {c.name}
                    <ArrowUpRight
                      className="flip-rtl size-4 transition group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </MediaTile>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={systemPath(locale, 'cities')}
              className="glass flex aspect-[4/5] flex-col items-center justify-center gap-2 rounded-2xl text-center text-sm font-semibold text-white hover:bg-white/10"
            >
              <MapPin className="size-6 text-violet-light" aria-hidden="true" />
              {t.nav.allCities}
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}

/* ---------- Études de cas ---------- */
export function CaseStudyCards({ locale, cases }: { locale: Locale; cases: CaseStudy[] }) {
  const t = getDictionary(locale)
  if (!cases.length) return null
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {cases.map((c, i) => {
        const sector = typeof c.sector === 'object' ? c.sector : null
        return (
          <li key={c.id} className="card card-hover relative overflow-hidden">
            {c.slug && (
              <Link href={`/${locale}/${systemPages.caseStudies[locale]}/${c.slug}`} className="absolute inset-0 z-10" aria-label={c.title} />
            )}
            <MediaTile
              image={c.image}
              alt={c.title}
              tone={(['dusk', 'night', 'violet'] as const)[i % 3]}
              className="aspect-[16/9]"
            >
              {sector && (
                <span className="absolute start-3 bottom-3 rounded-full bg-violet px-2.5 py-0.5 text-xs font-semibold text-white">
                  {sector.name}
                </span>
              )}
              {!c.verified && (
                <span className="absolute end-3 top-3 rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-semibold text-ink">
                  {t.common.example}
                </span>
              )}
            </MediaTile>
            <div className="flex items-start gap-3 p-5">
              <div className="flex-1">
                {c.metrics?.[0] && (
                  <p className="text-lg font-bold text-ink">
                    {c.metrics[0].value} {c.metrics[0].label}
                  </p>
                )}
                <p className="mt-1 text-sm text-muted">{c.summary || c.title}</p>
              </div>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-violet/40 text-violet">
                <ArrowRight className="flip-rtl size-4" aria-hidden="true" />
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function CaseStudyBanner({ locale, study }: { locale: Locale; study?: CaseStudy }) {
  if (!study) return null
  const t = getDictionary(locale)
  return (
    <section className="container-x py-6">
      <div className="bg-panel relative grid overflow-hidden rounded-[var(--radius-panel)] lg:grid-cols-[38%_1fr]">
        <MediaTile image={study.image} alt={study.title} tone="night" className="min-h-48" />
        <div className="relative p-7 sm:p-9">
          <InfinityRibbon id="csb" className="absolute -end-10 -bottom-12 w-72 opacity-40" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className="rounded-full bg-violet-light px-2.5 py-0.5 text-xs font-semibold text-white">
                {t.common.caseStudy}
              </span>
              {!study.verified && (
                <span className="ms-2 rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-semibold text-ink">
                  {t.common.example}
                </span>
              )}
              <h2 className="mt-3 max-w-lg text-2xl font-bold text-white">{study.title}</h2>
              {study.summary && (
                <p className="mt-2 max-w-lg text-sm text-white/75">{study.summary}</p>
              )}
            </div>
            <span className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink">
              {t.common.seeCase} <ArrowUpRight className="flip-rtl size-4" aria-hidden="true" />
            </span>
          </div>
          {study.metrics && study.metrics.length > 0 && (
            <dl className="relative mt-6 flex flex-wrap gap-3">
              {study.metrics.map((m) => (
                <div key={m.id ?? m.label} className="glass rounded-xl px-4 py-2.5">
                  <dd className="text-xl font-bold text-white">{m.value}</dd>
                  <dt className="text-xs text-white/75">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- Articles ---------- */
/**
 * Cartes d'articles (accueil) : chaque carte entière est cliquable par un seul vrai lien HTML (le titre), étendu à
 * toute la carte, image comprise. Seuls les articles ayant un slug dans la langue sont listés (aucun lien vers une 404).
 */
export function InsightCards({ locale, posts }: { locale: Locale; posts: Post[] }) {
  const list = posts.filter((p) => p.slug && p.title)
  if (!list.length) return null
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {list.map((p, i) => (
        <li key={p.id} className="card card-hover relative flex overflow-hidden focus-within:ring-2 focus-within:ring-violet">
          <MediaTile
            image={p.image}
            alt={p.title}
            tone={(['violet', 'night', 'dusk'] as const)[i % 3]}
            className="w-[42%] shrink-0"
          />
          <div className="flex flex-1 flex-col p-4">
            {p.category && (
              <span className="w-fit rounded-full bg-lavande px-2 py-0.5 text-[11px] font-semibold text-violet">
                {p.category}
              </span>
            )}
            <p className="mt-2 text-[15px] leading-snug font-bold text-ink">
              <Link href={`/${locale}/blog/${p.slug}`} className="after:absolute after:inset-0 hover:text-violet focus-visible:outline-none">
                {p.title}
              </Link>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Secteurs ---------- */
export function SectorsBand({
  locale,
  sectors,
  eyebrow,
}: {
  locale: Locale
  sectors: Sector[]
  eyebrow: string
}) {
  if (!sectors.length) return null
  const t = getDictionary(locale)
  return (
    <section className="container-x grid gap-8 py-14 lg:grid-cols-[320px_1fr] lg:items-center">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-[28px] leading-tight font-bold text-ink">{t.city.sectorsTitle}</h2>
        <p className="mt-3 text-muted">{t.city.sectorsText}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {sectors.slice(0, 6).map((s, i) => {
          const tile = (
            <MediaTile
              image={s.image}
              alt={s.name}
              tone={(['dusk', 'night', 'violet'] as const)[i % 3]}
              className="aspect-[3/4] rounded-2xl"
            >
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-3">
                <Icon name={s.icon} className="mb-auto size-6 text-white/90" />
                <span className="text-sm leading-tight font-semibold text-white">{s.name}</span>
              </span>
            </MediaTile>
          )
          // Carte secteur : vrai lien HTML dès que la page secteur est publiée
          return (
            <li key={s.id}>
              {s.pageEnabled && s.slug ? (
                <Link href={pagePath(locale, s.slug)} className="block rounded-2xl transition hover:-translate-y-0.5 hover:shadow-lg">
                  {tile}
                </Link>
              ) : (
                tile
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ---------- Explorer (maillage) ---------- */
export function ExploreLinks({
  locale,
  cities,
  currentCityId,
}: {
  locale: Locale
  cities: City[]
  currentCityId?: number
}) {
  const t = getDictionary(locale)
  const others = cities.filter((c) => c.id !== currentCityId)
  return (
    <section className="container-x grid gap-6 py-12 lg:grid-cols-[300px_1fr] lg:items-center">
      <div>
        <h2 className="text-2xl leading-tight font-bold text-ink">{t.city.exploreTitle}</h2>
        <p className="mt-2 text-sm text-muted">{t.city.exploreText}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-5">
          <MapPin className="size-6 text-violet" aria-hidden="true" />
          <p className="mt-3 font-bold text-ink">{t.city.otherCitiesCard}</p>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
            {others.map((c) => (
              <li key={c.id}>
                <Link href={pagePath(locale, c.slug)} className="text-muted hover:text-violet">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link href={systemPath(locale, 'services')} className="card card-hover p-5">
          <Icon name="layers" className="size-6 text-violet" />
          <p className="mt-3 font-bold text-ink">{t.city.allServicesCard}</p>
          <p className="mt-1 text-sm text-muted">SEO, Ads, Social Media, Web, IA…</p>
        </Link>
        <Link href={systemPath(locale, 'quote')} className="card card-hover p-5">
          <Icon name="sparkles" className="size-6 text-violet" />
          <p className="mt-3 font-bold text-ink">{t.city.guidesCard}</p>
          <p className="mt-1 text-sm text-muted">{t.city.guidesCardText}</p>
        </Link>
      </div>
    </section>
  )
}

/* ---------- FAQ (contenu visible = contenu balisé) ---------- */
export function FAQ({
  locale,
  faqs,
}: {
  locale: Locale
  faqs?: { question: string; answer: string | React.ReactNode; id?: string | null }[] | null
}) {
  if (!faqs?.length) return null
  const t = getDictionary(locale)
  return (
    <section className="container-x py-14">
      <SectionHeading titleA={t.common.faqTitle} />
      <div className="mx-auto mt-8 max-w-3xl divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
        {faqs.map((f, i) => (
          <details key={f.id ?? i} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
              {f.question}
              <ChevronDown
                className="size-5 shrink-0 text-violet transition group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------- Bandeau CTA final ---------- */
export function CTABand({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  return (
    <section className="container-x py-10">
      <div className="bg-cta relative overflow-hidden rounded-[var(--radius-panel)] px-6 py-10 sm:px-10 lg:ps-[300px]">
        <InfinityRibbon
          id="cta"
          className="absolute start-4 top-1/2 hidden w-64 -translate-y-1/2 lg:block"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-[30px]">{t.cta.title}</h2>
            <p className="mt-2 text-white/80">{t.cta.text}</p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <Button href={systemPath(locale, 'quote')} variant="light">
              {t.cta.primary}
            </Button>
            <Link
              href={systemPath(locale, 'quote')}
              className="text-sm text-white/85 underline underline-offset-4 hover:text-white"
            >
              {t.cta.secondary} <span className="flip-rtl inline-block" aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Pourquoi Hooked ---------- */
export function WhyHooked({
  locale,
  city,
  max = 3,
}: {
  locale: Locale
  city?: string
  max?: number
}) {
  const t = getDictionary(locale)
  const icons = ['layers', 'sparkles', 'target', 'search', 'globe', 'bar-chart'] as const
  return (
    <section className="container-x py-12">
      <div className="grid gap-8 rounded-[var(--radius-panel)] border border-line bg-white p-7 sm:p-10 lg:grid-cols-[340px_1fr] lg:items-center">
        <div>
          <p className="eyebrow">{city ? `${t.why.eyebrow} — ${city}` : t.why.eyebrow}</p>
          <h2 className="mt-3 text-[26px] leading-tight font-bold text-ink">
            {city ? (
              <>
                {t.why.cityTitleA} <span className="text-gradient-dark">{t.why.cityTitleB}</span>
              </>
            ) : (
              t.why.title
            )}
          </h2>
        </div>
        <ul
          className={`grid gap-6 sm:grid-cols-2 ${max === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}
        >
          {t.why.points.slice(0, max).map((p, i) => (
            <li
              key={p.title}
              className={max === 3 && i > 0 ? 'lg:border-s lg:border-line lg:ps-6' : ''}
            >
              <Icon name={icons[i]} className="size-7 text-violet" />
              <p className="mt-3 font-bold text-ink">{p.title}</p>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Méthode (5 étapes) ---------- */
export function MethodSteps({
  locale,
  steps,
}: {
  locale: Locale
  steps?: { title: string; text?: string | null; id?: string | null }[] | null
}) {
  const t = getDictionary(locale)
  const list = steps?.length ? steps : t.method.steps
  return (
    <section className="bg-soft py-16">
      <div className="container-x">
        <SectionHeading eyebrow={t.method.eyebrow} titleA={t.method.title} />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {list.map((m, i) => (
            <li key={m.title} className="card relative p-5">
              <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-violet to-hooked text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="mt-3 font-bold text-ink">{m.title}</p>
              {m.text && <p className="mt-1 text-sm text-muted">{m.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Pastilles secteurs ---------- */
/** Secteurs liés : lien HTML vers la page secteur quand elle est active, simple étiquette sinon. */
export function SectorChips({ title, sectors, locale }: { title: string; sectors: Sector[]; locale?: Locale }) {
  if (!sectors.length) return null
  const chip = 'inline-flex items-center gap-2 rounded-full bg-lavande px-4 py-2 text-sm font-medium text-hooked'
  return (
    <section className="container-x pb-12">
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {sectors.map((s) => (
          <li key={s.id}>
            {locale && s.pageEnabled && s.slug ? (
              <Link href={pagePath(locale, s.slug)} data-sector-chip className={`${chip} transition-colors hover:bg-violet hover:text-white`}>
                <Icon name={s.icon} className="size-4" />
                {s.name}
              </Link>
            ) : (
              <span className={chip}>
                <Icon name={s.icon} className="size-4" />
                {s.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
