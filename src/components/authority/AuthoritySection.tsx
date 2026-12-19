import type { Locale } from '@/i18n/config'
import type { CaseStudy, Media, PortfolioProject, Video } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { systemPages } from '@/i18n/config'
const casePath = (locale: Locale, slug: string) => `/${locale}/${systemPages.caseStudies[locale]}/${slug}`
import { getAuthorityFor, type AuthorityContext } from '@/lib/authority'
import { mediaPath } from '@/lib/urls'
import { embedUrl, parseYouTube } from '@/lib/youtube'
import { draftMode } from 'next/headers'
import { ProjectShowcase } from './ProjectShowcase'
import { getShowcaseSections } from './HomeExpertise'
import { toShowcase } from './portfolio-visuals'
import { YouTubeFacade } from './YouTubeFacade'
import { PF, SHOWCASE, portfolioPath } from './portfolio-i18n'

const T = {
  fr: { title: 'Réalisations liées', home: 'Nos réalisations', videos: 'En vidéo', play: 'Lire la vidéo', site: 'Voir le site', cs: 'Lire l’étude de cas' },
  en: { title: 'Related work', home: 'Our work', videos: 'On video', play: 'Play video', site: 'Visit the website', cs: 'Read the case study' },
  ar: { title: 'أعمال ذات صلة', home: 'أعمالنا', videos: 'بالفيديو', play: 'تشغيل الفيديو', site: 'زيارة الموقع', cs: 'قراءة دراسة الحالة' },
} as const

const media = (m: unknown): Media | null => (typeof m === 'object' && m && (m as Media).url ? (m as Media) : null)

/** Étude de cas liée : seulement publiée et vérifiée (comme partout ailleurs sur le site). */
const caseLink = (c: unknown): string | null => {
  const cs = typeof c === 'object' && c ? (c as CaseStudy & { _status?: string }) : null
  if (!cs?.slug || cs._status !== 'published') return null
  return CONTENT_PREVIEW || cs.verified ? cs.slug : null
}

/**
 * Section de preuves contextuelles : rien n'est rendu tant qu'aucun projet ou vidéo n'est approuvé pour cette page.
 * `withoutShowcased` : la page affiche aussi les carrousels de l'accueil ; leurs projets ne sont pas répétés ici.
 */
export async function AuthoritySection({ locale, ctx, id, withoutShowcased = false }: { locale: Locale; ctx: AuthorityContext; id: string; withoutShowcased?: boolean }) {
  const preview = (await draftMode()).isEnabled
  const found = await getAuthorityFor(locale, ctx, undefined, preview)
  const shown = withoutShowcased ? (await getShowcaseSections(locale, preview)).projectIds : null
  const projects = shown ? found.projects.filter((p) => !shown.has(p.id)) : found.projects
  const { videos } = found
  if (!projects.length && !videos.length) return null
  const t = T[locale]
  return (
    <section id={id} className="container-x py-16" data-authority-section>
      <h2 className="text-2xl font-bold text-midnight md:text-3xl">{ctx.home ? t.home : t.title}</h2>
      {projects.length ? (
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2">
          {projects.map((p: PortfolioProject) => (
            <li key={p.id} className="min-w-0">
              <ProjectShowcase data={toShowcase(p, locale, preview)} labels={SHOWCASE[locale]} />
              {caseLink(p.caseStudy) ? (
                <a href={casePath(locale, caseLink(p.caseStudy)!)} className="mt-2 inline-flex text-sm font-medium text-hooked hover:underline">
                  {t.cs}
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
      {projects.length ? (
        <p className="mt-10">
          <a href={portfolioPath(locale)} className="inline-flex rounded-full border border-midnight px-5 py-2.5 text-sm font-semibold text-midnight hover:bg-midnight hover:text-white">{PF[locale].more} <span className="flip-rtl ms-1 inline-block" aria-hidden>â</span></a>
        </p>
      ) : null}
      {videos.length ? (
        <>
          <h3 className="mt-12 text-xl font-semibold text-midnight">{t.videos}</h3>
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {videos.map((v: Video) => {
              const ref = parseYouTube(v.url)
              if (!ref) return null
              const thumb = media(v.thumbnail)
              return (
                <li key={v.id} className="min-w-0">
                  <YouTubeFacade embed={embedUrl(ref)} title={v.title} thumb={thumb ? mediaPath(thumb.sizes?.card?.url || thumb.url!) : null} playLabel={t.play} vertical={ref.kind === 'short'} />
                  <p className="mt-3 font-medium text-midnight">{v.title}</p>
                  {v.description ? <p className="mt-1 text-sm text-ink/80">{v.description}</p> : null}
                </li>
              )
            })}
          </ul>
        </>
      ) : null}
    </section>
  )
}
