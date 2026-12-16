import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { systemPages } from '@/i18n/config'
import type { CaseStudy, Client, Media, PortfolioProject, Service, Video } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { breadcrumbJsonLd } from '@/lib/seo'
import { homePath, mediaPath, pagePath } from '@/lib/urls'
import { embedUrl, parseYouTube } from '@/lib/youtube'
import { usedCategories } from '@/lib/authority'
import { getDictionary } from '@/i18n/dictionaries'
import { JsonLd } from '@/components/JsonLd'
import { Hero } from '@/components/sections/Hero'
import { Breadcrumbs, CTABand } from '@/components/sections/Sections'
import { YouTubeFacade } from './YouTubeFacade'
import { PortfolioGrid, type PortfolioCard } from './PortfolioGrid'
import { CATEGORY_LABELS, CATEGORY_ORDER, PF, portfolioPath } from './portfolio-i18n'

const obj = <T,>(x: unknown): T | null => (x && typeof x === 'object' ? (x as T) : null)
const img = (m: unknown, size: 'card' | 'hero' = 'card') => {
  const x = obj<Media>(m)
  if (!x?.url) return null
  return mediaPath((size === 'card' ? x.sizes?.card?.url : x.sizes?.hero?.url) || x.url)
}
/** Média affiché seulement s'il est lui-même autorisé (les captures suivent le statut du projet). */
const publicMedia = (list: unknown): Media[] => ((Array.isArray(list) ? list : []) as unknown[]).map((m) => obj<Media>(m)).filter((m): m is Media => Boolean(m?.url && (m.publication ?? 'authorized') === 'authorized'))
const clientName = (p: PortfolioProject) => {
  const c = obj<Client>(p.client)
  return c && (CONTENT_PREVIEW || (c.verified && c.permission === 'granted')) ? c.name : null
}

export function PortfolioIndexTemplate({ locale, projects }: { locale: Locale; projects: PortfolioProject[] }) {
  const L = PF[locale]
  const t = getDictionary(locale)
  const cats = usedCategories(projects as { categories?: string[] | null }[], [...CATEGORY_ORDER])
  const cards: PortfolioCard[] = projects.map((p) => ({
    id: p.id,
    title: p.title,
    href: p.slug ? portfolioPath(locale, p.slug) : null,
    image: img(p.cover),
    client: clientName(p),
    categories: (p.categories ?? []) as string[],
    summary: p.summary ?? null,
  }))
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: L.title, path: portfolioPath(locale) },
  ]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Hero breadcrumbs={<Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />} eyebrow={L.eyebrow} title={<span>{L.title}</span>} lead={L.lead} />
      <section className="container-x py-12" data-portfolio-index>
        <PortfolioGrid cards={cards} categories={cats} labels={CATEGORY_LABELS[locale]} allLabel={L.all} />
      </section>
      <CTABand locale={locale} />
    </>
  )
}

export function PortfolioProjectTemplate({ locale, project: p }: { locale: Locale; project: PortfolioProject }) {
  const L = PF[locale]
  const t = getDictionary(locale)
  const labels = CATEGORY_LABELS[locale]
  const services = ((p.services ?? []) as unknown[]).map((s) => obj<Service>(s)).filter((s): s is Service => Boolean(s?.slug && s._status !== 'draft'))
  const cs = obj<CaseStudy & { _status?: string }>(p.caseStudy)
  const csOk = cs?.slug && cs._status === 'published' && (CONTENT_PREVIEW || cs.verified)
  const results = (p.results ?? []).filter((r) => r.verified)
  const shots = publicMedia(p.screenshots)
  const gallery = publicMedia(p.gallery)
  const evidence = publicMedia(p.evidence)
  const videos = ((p.videos ?? []) as unknown[]).map((v) => obj<Video>(v)).filter((v): v is Video => Boolean(v && v.publication === 'authorized' && v.ownershipConfirmed && (!v.sensitive || v.consentConfirmed)))
  const client = clientName(p)
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: L.title, path: portfolioPath(locale) },
    { name: p.title, path: portfolioPath(locale, p.slug) },
  ]
  const facts: [string, string | null][] = [
    [L.client, client],
    [L.year, p.year ? String(p.year) : null],
    [L.tech, (p.technologies ?? []).join(', ') || null],
  ]
  const figure = (m: Media, i: number) => (
    <figure key={m.id ?? i} className="overflow-hidden rounded-2xl border border-lavande bg-white">
      <img src={mediaPath(m.sizes?.hero?.url || m.url!)} alt={typeof m.alt === 'string' ? m.alt : ''} loading="lazy" className="h-auto w-full" />
    </figure>
  )
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Hero
        breadcrumbs={<Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />}
        eyebrow={((p.categories ?? []) as string[]).map((c) => labels[c]).filter(Boolean).join(' · ')}
        title={<span>{p.title}</span>}
        lead={p.summary ?? undefined}
      />
      <section className="container-x grid gap-10 py-12 lg:grid-cols-[2fr_1fr]" data-portfolio-project-page>
        <div className="space-y-10">
          {img(p.cover, 'hero') ? <img src={img(p.cover, 'hero')!} alt="" className="w-full rounded-2xl" /> : null}
          {p.challenge ? (<div><h2 className="text-2xl font-bold text-midnight">{L.challenge}</h2><p className="mt-3 whitespace-pre-line text-ink/85">{p.challenge}</p></div>) : null}
          {p.work ? (<div><h2 className="text-2xl font-bold text-midnight">{L.work}</h2><p className="mt-3 whitespace-pre-line text-ink/85">{p.work}</p></div>) : null}
          {shots.length ? <div className="grid gap-4 sm:grid-cols-3">{shots.map(figure)}</div> : null}
          {results.length ? (
            <div>
              <h2 className="text-2xl font-bold text-midnight">{L.results}</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {results.map((r, i) => (
                  <div key={i} className="rounded-2xl border border-lavande bg-white p-5">
                    <dt className="text-sm text-muted">{r.label}</dt>
                    <dd className="mt-1 text-2xl font-bold text-midnight">{r.value}</dd>
                    <dd className="mt-2 text-xs text-muted">{[r.period && `${L.period} : ${r.period}`, `${L.source} : ${r.source}`].filter(Boolean).join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {evidence.length ? (<div><h2 className="text-2xl font-bold text-midnight">{L.evidence}</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">{evidence.map(figure)}</div></div>) : null}
          {gallery.length ? (<div><h2 className="text-2xl font-bold text-midnight">{L.gallery}</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">{gallery.map(figure)}</div></div>) : null}
          {videos.length ? (
            <div>
              <h2 className="text-2xl font-bold text-midnight">{L.videos}</h2>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {videos.map((v) => {
                  const ref = parseYouTube(v.url)
                  return ref ? <YouTubeFacade key={v.id} embed={embedUrl(ref)} title={v.title} thumb={img(v.thumbnail)} playLabel={L.videos} vertical={ref.kind === 'short'} /> : null
                })}
              </div>
            </div>
          ) : null}
        </div>
        <aside className="space-y-6">
          <dl className="rounded-2xl border border-lavande bg-white p-6">
            {facts.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="border-b border-line py-3 last:border-0"><dt className="text-xs uppercase tracking-wide text-muted">{k}</dt><dd className="mt-1 font-medium text-midnight">{v}</dd></div>
            ))}
            {p.websiteUrl && /^https:\/\//.test(p.websiteUrl) ? (
              <a href={p.websiteUrl} target="_blank" rel="noopener nofollow" className="mt-4 inline-flex items-center gap-1 font-medium text-violet hover:underline">{L.site} <ExternalLink className="h-4 w-4" aria-hidden /></a>
            ) : null}
          </dl>
          {services.length ? (
            <div className="rounded-2xl border border-lavande bg-white p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">{L.services}</h2>
              <ul className="mt-3 space-y-2">{services.map((s) => <li key={s.id}><Link href={pagePath(locale, s.slug)} className="text-ink hover:text-violet hover:underline">{s.title}</Link></li>)}</ul>
            </div>
          ) : null}
          {csOk ? <Link href={`/${locale}/${systemPages.caseStudies[locale]}/${cs!.slug}`} className="block rounded-2xl bg-violet p-6 font-semibold text-white hover:bg-hooked">{L.cs} →</Link> : null}
        </aside>
      </section>
      <CTABand locale={locale} />
    </>
  )
}
