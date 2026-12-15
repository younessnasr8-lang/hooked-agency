import type { ResourceVisibility } from '@/lib/resources'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import type { HomeContent } from '@/content/home'
import { serviceLinkMap } from '@/lib/serviceLinks'
import { systemPath, pagePath } from '@/lib/urls'
import { TOOLS, toolPath } from '@/lib/tools/registry'
import { SectionHeading } from '../ui/Button'
import { Icon } from '../ui/Icon'

const FEATURED_TOOLS = [
  'ads-budget',
  'roas',
  'cpa-target',
  'utm',
  'geo-checklist',
  'llms-txt',
] as const

/** Présentation factuelle (réponse directe réutilisable par les moteurs IA). */
export function HomeIntro({
  c,
  aboutHref,
}: {
  c: HomeContent['intro']
  aboutHref?: string | null
}) {
  return (
    <section
      className="container-x grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:items-start"
      aria-labelledby="home-intro"
    >
      <div>
        <p className="eyebrow">{c.eyebrow}</p>
        <h2
          id="home-intro"
          className="mt-3 text-[28px] leading-tight font-bold text-ink md:text-[34px]"
        >
          {c.title}
        </h2>
        {c.answer.map((p) => (
          <p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-ink/85">
            {p}
          </p>
        ))}
        {aboutHref && (
          <Link
            href={aboutHref}
            className="mt-5 inline-flex items-center gap-1.5 font-semibold text-violet hover:underline"
          >
            {c.aboutLabel}
            <ArrowRight className="flip-rtl size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
      <ul className="card space-y-4 p-6">
        {c.facts.map((f) => (
          <li key={f} className="flex gap-3 text-sm text-ink/85">
            <Check className="mt-0.5 size-5 shrink-0 text-violet" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
    </section>
  )
}

export async function HomeLeads({ locale, c }: { locale: Locale; c: HomeContent['leads'] }) {
  const links = await serviceLinkMap(locale)
  return (
    <section className="bg-soft py-16" aria-labelledby="home-leads">
      <div className="container-x">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id="home-leads" className="mt-3 max-w-3xl text-[28px] leading-tight font-bold text-ink">
          {c.title}
        </h2>
        <p className="mt-3 max-w-3xl text-muted">{c.text}</p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((s, i) => {
            const l = s.service ? links.get(s.service) : null
            return (
              <li key={s.title} className="card p-5">
                <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-violet to-hooked text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
                {l && (
                  <Link
                    href={l.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-violet hover:underline"
                  >
                    {l.label}
                    <ArrowRight className="flip-rtl size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export async function HomeSeoGeo({ locale, c }: { locale: Locale; c: HomeContent['seoGeo'] }) {
  const links = await serviceLinkMap(locale)
  return (
    <section className="container-x py-16" aria-labelledby="home-seogeo">
      <div className="max-w-3xl">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id="home-seogeo" className="mt-3 text-[28px] leading-tight font-bold text-ink">
          {c.title}
        </h2>
        <p className="mt-3 text-muted">{c.text}</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {c.points.map((p) => {
          const l = p.service ? links.get(p.service) : null
          const tool = p.tool ? TOOLS.find((x) => x.key === p.tool) : null
          return (
            <div key={p.title} className="card flex flex-col p-6">
              <h3 className="font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
              <div className="mt-auto flex flex-col gap-1.5 pt-4 text-sm">
                {l && (
                  <Link href={l.href} className="font-semibold text-violet hover:underline">
                    {l.label}
                  </Link>
                )}
                {tool && (
                  <Link
                    href={toolPath(locale, tool)}
                    className="text-ink/80 hover:text-violet hover:underline"
                  >
                    {tool.loc[locale].title}
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function HomeTech({ c }: { c: HomeContent['tech'] }) {
  return (
    <section className="container-x py-14" aria-labelledby="home-tech">
      <SectionHeading id="home-tech" eyebrow={c.eyebrow} titleA={c.title} />
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{c.text}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.groups.map((g) => (
          <div key={g.name} className="card p-5">
            <h3 className="font-bold text-ink">{g.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((x) => (
                <li
                  key={x}
                  className="rounded-full bg-lavande px-3 py-1 text-xs font-medium text-hooked"
                  dir="auto"
                >
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HomeSectorLinks({
  locale,
  sectors,
  c,
}: {
  locale: Locale
  sectors: {
    id: number
    name: string
    slug?: string | null
    icon?: string | null
    pageEnabled?: boolean | null
  }[]
  c: HomeContent['sectors']
}) {
  if (!sectors.length) return null
  return (
    <section className="container-x py-14" aria-labelledby="home-sectors">
      <p className="eyebrow">{c.eyebrow}</p>
      <h2 id="home-sectors" className="mt-3 text-[28px] leading-tight font-bold text-ink">
        {c.title}
      </h2>
      <p className="mt-3 max-w-3xl text-muted">{c.text}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {sectors.filter((s) => s.pageEnabled && s.slug).map((s) => {
          const inner = (
            <>
              <Icon name={s.icon} className="size-4" />
              {s.name}
            </>
          )
          const cls =
            'inline-flex items-center gap-2 rounded-full bg-lavande px-4 py-2 text-sm font-medium text-hooked'
          return (
            <li key={s.id}>
              {s.pageEnabled && s.slug ? (
                <Link
                  href={pagePath(locale, s.slug)}
                  className={`${cls} hover:bg-violet hover:text-white`}
                >
                  {inner}
                </Link>
              ) : (
                <span className={cls}>{inner}</span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function HomeEcosystem({
  locale,
  c,
  academyName,
  observatoryName,
  insightsName,
  visible = { observatory: false, academy: false, blog: false },
}: {
  locale: Locale
  c: HomeContent['ecosystem']
  academyName: string
  observatoryName: string
  insightsName: string
  visible?: ResourceVisibility
}) {
  // Seulement les ressources publiées et indexables (jamais de lien vers une 404 ou une page noindex).
  const cards = [
    ...(visible.academy ? [{ href: systemPath(locale, 'academy'), title: academyName, text: c.academyText, icon: 'sparkles' }] : []),
    ...(visible.observatory ? [{ href: systemPath(locale, 'observatory'), title: observatoryName, text: c.observatoryText, icon: 'bar-chart' }] : []),
    ...(visible.blog ? [{ href: `/${locale}/blog`, title: insightsName, text: c.insightsText, icon: 'search' }] : []),
  ]
  return (
    <section className="bg-soft py-16" aria-labelledby="home-eco">
      <div className="container-x">
        <SectionHeading id="home-eco" eyebrow={c.eyebrow} titleA={cards.length ? c.title : c.titleToolsOnly} />
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{cards.length ? c.text : c.textToolsOnly}</p>
        {/* Les outils sont publiés et indexables : toujours liés. Les ressources, seulement si publiées. */}
        <div className={`mt-10 grid gap-6 ${cards.length ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}>
          <div className="card p-6">
            <h3 className="text-xl font-bold text-ink">
              <Link href={systemPath(locale, 'tools')} className="hover:text-violet">
                {c.toolsTitle}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted">{c.toolsText}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {FEATURED_TOOLS.map((k) => {
                const tool = TOOLS.find((x) => x.key === k)!
                return (
                  <li key={k}>
                    <Link
                      href={toolPath(locale, tool)}
                      className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2 text-sm text-ink hover:border-violet hover:text-violet"
                    >
                      {tool.loc[locale].title}
                      <ArrowRight className="flip-rtl size-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
          {cards.length > 0 && (
          <div className="grid gap-4">
            {cards.map((x) => (
              <Link key={x.href} href={x.href} className="card card-hover flex gap-4 p-5">
                <Icon name={x.icon} className="size-7 shrink-0 text-violet" />
                <span>
                  <span className="block font-bold text-ink">{x.title}</span>
                  <span className="mt-1 block text-sm text-muted">{x.text}</span>
                </span>
              </Link>
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  )
}
