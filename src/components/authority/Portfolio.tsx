import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { systemPages } from '@/i18n/config'
import type { CaseStudy, Media, PortfolioProject, Sector, Service, Video } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { breadcrumbJsonLd } from '@/lib/seo'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { mediaPath } from '@/lib/urls'
import { embedUrl, parseYouTube } from '@/lib/youtube'
import { usedCategories } from '@/lib/authority'
import { getDictionary } from '@/i18n/dictionaries'
import { JsonLd } from '@/components/JsonLd'
import { Hero } from '@/components/sections/Hero'
import { Breadcrumbs, CTABand } from '@/components/sections/Sections'
import { YouTubeFacade } from './YouTubeFacade'
import { PortfolioGrid, type PortfolioCard } from './PortfolioGrid'
import { ProjectShowcase } from './ProjectShowcase'
import { ProjectGallery } from './ProjectGallery'
import { CATEGORY_LABELS, CATEGORY_ORDER, PF, PROJECT, SHOWCASE, portfolioPath } from './portfolio-i18n'
import { shot, toShowcase, visible, type Shot } from './portfolio-visuals'

const obj = <T,>(x: unknown): T | null => (x && typeof x === 'object' ? (x as T) : null)

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-bold text-midnight md:text-3xl">{children}</h2>
}

function PreviewBanner({ locale }: { locale: Locale }) {
  return <div className="bg-amber-300 px-4 py-2 text-center text-sm font-medium text-ink" role="status">{PROJECT[locale].previewBanner}</div>
}

export function PortfolioIndexTemplate({ locale, projects, preview = false }: { locale: Locale; projects: PortfolioProject[]; preview?: boolean }) {
  const L = PF[locale]
  const t = getDictionary(locale)
  const cats = usedCategories(projects as { categories?: string[] | null }[], [...CATEGORY_ORDER])
  const cards: PortfolioCard[] = projects.map((p) => ({ ...toShowcase(p, locale, preview), categories: (p.categories ?? []) as string[] }))
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: L.title, path: portfolioPath(locale) },
  ]
  return (
    <>
      {preview ? <PreviewBanner locale={locale} /> : null}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Hero breadcrumbs={<Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />} eyebrow={L.eyebrow} title={<span>{L.title}</span>} lead={L.lead} />
      <section className="container-x py-14" data-portfolio-index>
        <PortfolioGrid cards={cards} categories={cats} labels={CATEGORY_LABELS[locale]} allLabel={L.all} showcase={SHOWCASE[locale]} />
      </section>
      <CTABand locale={locale} />
    </>
  )
}

export function PortfolioProjectTemplate({ locale, project: p, related = [], preview = false }: { locale: Locale; project: PortfolioProject; related?: PortfolioProject[]; preview?: boolean }) {
  const L = PF[locale]
  const P = PROJECT[locale]
  const S = SHOWCASE[locale]
  const t = getDictionary(locale)
  const labels = CATEGORY_LABELS[locale]
  const sc = toShowcase(p, locale, preview)
  const services = ((p.services ?? []) as unknown[]).map((s) => obj<Service>(s)).filter((s): s is Service => Boolean(s?.slug && s._status !== 'draft'))
  const sectors = ((p.sectors ?? []) as unknown[]).map((s) => obj<Sector>(s)).filter((s): s is Sector => Boolean(s?.name))
  const cs = obj<CaseStudy & { _status?: string }>(p.caseStudy)
  const csOk = cs?.slug && cs._status === 'published' && (CONTENT_PREVIEW || cs.verified)
  const results = (p.results ?? []).filter((r) => r.verified)
  const list = (v: unknown) => ((Array.isArray(v) ? v : []) as unknown[]).map((m) => obj<Media>(m)).filter((m): m is Media => Boolean(m?.url && visible(m, preview)))
  const gallery: Shot[] = list(p.gallery).map((m) => shot(m, p.title, 'full'))
  const evidence: Shot[] = list(p.evidence).map((m) => shot(m, p.title, 'full'))
  const devices = [sc.desktop && { ...sc.desktop, src: sc.desktop.full }, sc.tablet, sc.mobile].filter(Boolean) as Shot[]
  const videos = ((p.videos ?? []) as unknown[]).map((v) => obj<Video>(v)).filter((v): v is Video => Boolean(v && (preview || (v.publication === 'authorized' && v.ownershipConfirmed && (!v.sensitive || v.consentConfirmed)))))
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: L.title, path: portfolioPath(locale) },
    { name: p.title, path: portfolioPath(locale, p.slug) },
  ]
  const facts: [string, React.ReactNode][] = [
    [L.client, sc.client],
    [P.sector, sectors.length ? sectors.map((s) => s.name).join(', ') : null],
    [P.type, sc.labels.join(' · ') || null],
    [L.year, p.year ? String(p.year) : null],
    [L.tech, (p.technologies ?? []).join(', ') || null],
  ]
  return (
    <>
      {preview ? <PreviewBanner locale={locale} /> : null}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Hero
        breadcrumbs={<Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />}
        eyebrow={((p.categories ?? []) as string[]).map((c) => labels[c]).filter(Boolean).join(' · ')}
        title={<span>{p.title}</span>}
        lead={p.summary ?? undefined}
      />
      <section className="container-x pt-12" data-portfolio-project-page>
        {sc.kind === 'website' || sc.cover ? <ProjectShowcase data={sc} labels={S} bare large /> : null}
      </section>
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-14">
          {p.challenge ? (<div><H2>{L.challenge}</H2><p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink/85">{p.challenge}</p></div>) : null}
          {p.work ? (<div><H2>{L.work}</H2><p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink/85">{p.work}</p></div>) : null}
          {sc.kind === 'website' && devices.length > 1 ? (<div><H2>{P.devices}</H2><div className="mt-6"><ProjectGallery shots={devices} layout="devices" labels={S} /></div></div>) : null}
          {sc.pages.length ? (<div><H2>{P.pages}</H2><div className="mt-6"><ProjectGallery shots={sc.pages} layout="pages" labels={S} /></div></div>) : null}
          {gallery.length ? (<div><H2>{sc.kind === 'website' ? L.gallery : P.boards}</H2><div className="mt-6"><ProjectGallery shots={gallery} layout="boards" labels={S} /></div></div>) : null}
          {results.length ? (
            <div>
              <H2>{L.results}</H2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {results.map((r, i) => (
                  <div key={i} className="rounded-2xl border border-lavande bg-white p-6">
                    <dt className="text-sm text-muted">{r.label}</dt>
                    <dd className="mt-1 text-3xl font-bold text-midnight">{r.value}</dd>
                    <dd className="mt-2 text-xs text-muted">{[r.period && `${L.period} : ${r.period}`, `${L.source} : ${r.source}`].filter(Boolean).join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {evidence.length ? (<div><H2>{L.evidence}</H2><div className="mt-6"><ProjectGallery shots={evidence} layout="pages" labels={S} /></div></div>) : null}
          {videos.length ? (
            <div>
              <H2>{L.videos}</H2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {videos.map((v) => {
                  const ref = parseYouTube(v.url)
                  const th = obj<Media>(v.thumbnail)
                  return ref ? <YouTubeFacade key={v.id} embed={embedUrl(ref)} title={v.title} thumb={th?.url ? mediaPath(th.sizes?.card?.url || th.url) : null} playLabel={L.videos} vertical={ref.kind === 'short'} /> : null
                })}
              </div>
            </div>
          ) : null}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <dl className="rounded-2xl border border-lavande bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-violet rtl:tracking-normal">{P.overview}</p>
            {facts.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="border-b border-line py-3 last:border-0"><dt className="text-xs uppercase tracking-wide text-muted rtl:tracking-normal">{k}</dt><dd className="mt-1 font-medium text-midnight">{v}</dd></div>
            ))}
            {sc.site ? (
              <a href={sc.site} target="_blank" rel="noopener nofollow" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-midnight px-5 py-3 text-sm font-semibold text-white hover:bg-hooked">
                {L.site} <svg viewBox="0 0 24 24" className="flip-rtl h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M7 17L17 7M9 7h8v8" /></svg>
              </a>
            ) : null}
          </dl>
          {services.length ? (
            <div className="rounded-2xl border border-lavande bg-white p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted rtl:tracking-normal">{L.services}</h2>
              <ul className="mt-3 space-y-2">{services.map((s) => <li key={s.id}><Link href={pagePath(locale, s.slug)} className="text-ink hover:text-violet hover:underline">{s.title}</Link></li>)}</ul>
            </div>
          ) : null}
          {csOk ? <Link href={`/${locale}/${systemPages.caseStudies[locale]}/${cs!.slug}`} className="block rounded-2xl bg-violet p-6 font-semibold text-white hover:bg-hooked">{L.cs} <span className="flip-rtl inline-block" aria-hidden>→</span></Link> : null}
          <div className="rounded-2xl bg-midnight p-6 text-white">
            <p className="text-lg font-bold">{P.ctaTitle}</p>
            <p className="mt-2 text-sm text-white/75">{P.ctaText}</p>
            <a href={systemPath(locale, 'quote')} className="mt-4 inline-flex rounded-full bg-violet px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-midnight">{P.cta}</a>
          </div>
        </aside>
      </section>
      {related.length ? (
        <section className="container-x pb-16">
          <H2>{P.related}</H2>
          <ul className="mt-8 grid gap-x-10 gap-y-14 lg:grid-cols-2">
            {related.slice(0, 2).map((r) => <li key={r.id}><ProjectShowcase data={toShowcase(r, locale, preview)} labels={S} /></li>)}
          </ul>
        </section>
      ) : null}
      <CTABand locale={locale} />
    </>
  )
}
