import Link from 'next/link'
import { ArrowRight, BadgeCheck, CirclePlay, FileSearch, Quote } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import { systemPages } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { CaseStudy, Client, Media, Sector, Service, Testimonial } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { createAutoLinker } from '@/lib/autolink'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { breadcrumbJsonLd } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import { Hero } from '@/components/sections/Hero'
import { Breadcrumbs, CaseStudyCards, CTABand } from '@/components/sections/Sections'
import { MediaTile } from '@/components/brand/Brand'
import { AuthoritySection } from '@/components/authority/AuthoritySection'

export const casePath = (locale: Locale, slug: string) => `/${locale}/${systemPages.caseStudies[locale]}/${slug}`

/** Liste des études de cas (production : vérifiées et publiées uniquement). */
export function CaseStudiesIndexTemplate({ locale, cases }: { locale: Locale; cases: CaseStudy[] }) {
  const t = getDictionary(locale)
  const L = t.caseStudyPage
  return (
    <>
      <Hero eyebrow={t.common.caseStudy} title={<span>{L.indexTitle}</span>} lead={L.indexLead} />
      <section className="container-x py-12">
        {cases.length ? <CaseStudyCards locale={locale} cases={cases} /> : <p className="max-w-2xl text-muted">{L.empty}</p>}
      </section>
      <CTABand locale={locale} />
    </>
  )
}

const obj = <T,>(x: unknown): T | null => (x && typeof x === 'object' ? (x as T) : null)

export async function CaseStudyTemplate({ locale, study }: { locale: Locale; study: CaseStudy }) {
  const t = getDictionary(locale)
  const L = t.caseStudyPage
  const path = casePath(locale, study.slug as string)
  const linkify = await createAutoLinker(locale, [path], 8)
  const client = obj<Client>(study.clientRef)
  const sector = obj<Sector>(study.sector)
  const services = ((study.services ?? []) as unknown[]).map((s) => obj<Service>(s)).filter((s): s is Service => Boolean(s && s._status !== 'draft'))
  const testimonial = obj<Testimonial>(study.testimonial)
  // Un KPI n'est public que s'il est vérifié (et l'étude aussi) ; en staging, tout est visible avec la mention « en cours de vérification ».
  const kpis = (study.kpis ?? []).filter((k) => CONTENT_PREVIEW || (k.verified && study.verified))
  const gallery = (study.gallery ?? []).filter((g) => obj<Media>(g.image))
  const crumbs = [
    { name: t.common.breadcrumbHome, path: homePath(locale) },
    { name: L.indexTitle, path: systemPath(locale, 'caseStudies') },
    { name: study.title, path },
  ]
  const story: [string, string | null | undefined][] = [
    [L.client, study.clientPresentation],
    [L.context, study.context],
    [L.objectives, study.objectives],
    [L.strategy, study.strategy],
    [L.methodology, study.methodology],
  ]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Hero
        breadcrumbs={<Breadcrumbs items={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))} />}
        eyebrow={[t.common.caseStudy, sector?.name].filter(Boolean).join(' · ')}
        title={<span>{study.title}</span>}
        lead={study.summary ?? undefined}
        image={study.image}
      />

      {kpis.length > 0 && (
        <section className="container-x pt-12" aria-labelledby="cs-results">
          <h2 id="cs-results" className="text-2xl font-bold text-ink">{L.results}</h2>
          <div className="mt-6 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-white">
            <table className="w-full text-start text-sm">
              <thead className="bg-ice text-xs tracking-wide text-muted uppercase rtl:tracking-normal">
                <tr>
                  {[L.indicator, L.before, L.after, L.change, L.period, L.source].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {kpis.map((k, i) => (
                  <tr key={k.id ?? i}>
                    <th scope="row" className="px-4 py-3 text-start font-semibold text-ink">
                      {k.label}
                      {!k.verified && <span className="ms-2 rounded-full bg-amber-200 px-2 py-0.5 text-[11px] font-medium">{L.pending}</span>}
                    </th>
                    <td className="px-4 py-3">{k.before || '—'}</td>
                    <td className="px-4 py-3">{k.after || '—'}</td>
                    <td className="px-4 py-3 font-bold text-hooked">{k.change || '—'}</td>
                    <td className="px-4 py-3 text-muted">{k.period || '—'}</td>
                    <td className="px-4 py-3 text-muted">
                      {[k.source ? L.sources[k.source] : null, k.sourceDetail].filter(Boolean).join(' · ') || '—'}
                      {k.verified && <BadgeCheck className="ms-1 inline size-4 text-violet" aria-label="✓" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!study.verified && <p className="mt-3 text-sm text-muted">{L.unverified}</p>}
        </section>
      )}

      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          {story.filter(([, v]) => v).map(([h, v]) => (
            <div key={h}>
              <h2 className="text-xl font-bold text-ink">{h}</h2>
              <p className="mt-3 text-[16px] leading-relaxed whitespace-pre-line text-ink/85">{linkify(v, 2)}</p>
            </div>
          ))}
        </div>
        <aside className="space-y-6">
          {client && (
            <div className="card p-5">
              {obj<Media>(client.logo) && <MediaTile image={client.logo} alt={client.name} className="mb-4 aspect-[3/1] rounded-lg bg-white" />}
              <p className="font-bold text-ink">{client.name}</p>
              {client.website && (
                <a href={client.website} rel="noopener" target="_blank" className="text-sm text-violet underline">
                  {client.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
          )}
          {services.length > 0 && (
            <div className="card p-5">
              <h2 className="font-bold text-ink">{L.services}</h2>
              <ul className="mt-3 space-y-2">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link href={pagePath(locale, s.slug)} className="inline-flex items-center gap-2 text-sm font-medium text-hooked hover:text-violet">
                      <ArrowRight className="flip-rtl size-4" aria-hidden="true" /> {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {gallery.length > 0 && (
        <section className="container-x pb-12" aria-labelledby="cs-gallery">
          <h2 id="cs-gallery" className="text-2xl font-bold text-ink">{L.gallery}</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <li key={g.id ?? i} className="card overflow-hidden">
                <a href={(obj<Media>(g.image)?.url as string) ?? '#'} target="_blank" rel="noopener" className="block">
                  <MediaTile image={g.image} alt={g.caption || study.title} className="aspect-[16/10]" />
                </a>
                <p className="flex items-start gap-2 p-4 text-sm text-muted">
                  <FileSearch className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>
                    {g.caption}
                    {g.kind === 'illustration' && <em className="ms-1">({L.illustration})</em>}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(study.videos ?? []).length > 0 && (
        <section className="container-x pb-12">
          <h2 className="text-2xl font-bold text-ink">{L.videos}</h2>
          <ul className="mt-4 space-y-2">
            {(study.videos ?? []).map((v, i) => (
              <li key={v.id ?? i}>
                <a href={v.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-medium text-hooked underline">
                  <CirclePlay className="size-5 text-violet" aria-hidden="true" /> {v.title || v.url}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {testimonial && (testimonial.verified || CONTENT_PREVIEW) && (
        <section className="container-x pb-12">
          <figure className="card mx-auto max-w-3xl p-8">
            <Quote className="size-8 text-violet" aria-hidden="true" />
            <blockquote className="mt-3 text-lg text-ink">{testimonial.quote}</blockquote>
            <figcaption className="mt-4 text-sm text-muted">
              {testimonial.author}
              {testimonial.role ? `, ${testimonial.role}` : ''}
              {testimonial.company ? ` · ${testimonial.company}` : ''}
            </figcaption>
          </figure>
        </section>
      )}

      <section className="container-x pb-6">
        <div className="rounded-[var(--radius-panel)] border border-line bg-lavande/60 p-8 text-center">
          <h2 className="text-2xl font-bold text-ink">{study.cta?.title || L.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">{study.cta?.text || L.ctaText}</p>
          <Link href={systemPath(locale, 'quote')} className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-violet px-6 font-semibold text-white hover:bg-hooked">
            {t.nav.quote} <ArrowRight className="flip-rtl size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      {services.length > 0 && <AuthoritySection locale={locale} ctx={{ services: services.map((s) => s.id), sector: sector?.id }} id={`realisations-etude-${study.id}`} />}
    </>
  )
}
