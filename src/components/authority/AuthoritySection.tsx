import { ExternalLink } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import type { CaseStudy, Media, PortfolioProject, Video } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { systemPages } from '@/i18n/config'
const casePath = (locale: Locale, slug: string) => `/${locale}/${systemPages.caseStudies[locale]}/${slug}`
import { getAuthorityFor, type AuthorityContext } from '@/lib/authority'
import { mediaPath } from '@/lib/urls'
import { embedUrl, parseYouTube } from '@/lib/youtube'
import { MediaTile } from '../brand/Brand'
import { YouTubeFacade } from './YouTubeFacade'
import { PF, portfolioPath } from './portfolio-i18n'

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

/** Section de preuves contextuelles : rien n'est rendu tant qu'aucun projet ou vidéo n'est approuvé pour cette page. */
export async function AuthoritySection({ locale, ctx, id }: { locale: Locale; ctx: AuthorityContext; id: string }) {
  const { projects, videos } = await getAuthorityFor(locale, ctx)
  if (!projects.length && !videos.length) return null
  const t = T[locale]
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-14" data-authority-section>
      <h2 className="text-2xl font-bold text-midnight md:text-3xl">{ctx.home ? t.home : t.title}</h2>
      {projects.length ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p: PortfolioProject) => (
            <li key={p.id} className="overflow-hidden rounded-2xl border border-lavender bg-white" data-portfolio-project>
              <MediaTile image={media(p.cover)} alt={p.title} className="aspect-[16/10]" />
              <div className="p-5">
                <h3 className="font-semibold text-midnight">
                  {p.slug ? <a href={portfolioPath(locale, p.slug)} className="hover:text-violet hover:underline">{p.title}</a> : p.title}
                </h3>
                {p.summary ? <p className="mt-2 text-sm text-ink/80">{p.summary}</p> : null}
                {p.websiteUrl && /^https:\/\//.test(p.websiteUrl) ? (
                  <a href={p.websiteUrl} rel="noopener nofollow" target="_blank" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-violet hover:underline">
                    {t.site} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : null}
                {caseLink(p.caseStudy) ? (
                  <a href={casePath(locale, caseLink(p.caseStudy)!)} className="mt-3 ms-4 inline-flex text-sm font-medium text-hooked hover:underline">
                    {t.cs}
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {projects.length ? (
        <p className="mt-6">
          <a href={portfolioPath(locale)} className="font-medium text-violet hover:underline">{PF[locale].more} →</a>
        </p>
      ) : null}
      {videos.length ? (
        <>
          <h3 className="mt-12 text-xl font-semibold text-midnight">{t.videos}</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {videos.map((v: Video) => {
              const ref = parseYouTube(v.url)
              if (!ref) return null
              const thumb = media(v.thumbnail)
              return (
                <li key={v.id}>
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
