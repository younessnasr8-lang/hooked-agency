import { draftMode } from 'next/headers'
import type { Where } from 'payload'
import type { Locale } from '@/i18n/config'
import type { CaseStudy, Media, PortfolioProject, Service } from '@/payload-types'
import { PUBLIC_APPROVED } from '@/fields/publication'
import { getPayloadClient } from '@/lib/payload'
import { systemPages } from '@/i18n/config'
import { pagePath } from '@/lib/urls'
import { ProjectShowcase } from './ProjectShowcase'
import { ProjectGallery } from './ProjectGallery'
import { CATEGORY_LABELS, SHOWCASE, portfolioPath } from './portfolio-i18n'
import { shot, toShowcase, visible } from './portfolio-visuals'

const T = {
  fr: { eyebrow: 'Expertises', title: 'Nos expertises, illustrées par de vrais projets', service: 'Découvrir le service', work: 'Voir les réalisations', cs: 'Lire l’étude de cas' },
  en: { eyebrow: 'Expertise', title: 'Our expertise, shown through real projects', service: 'Explore the service', work: 'See the work', cs: 'Read the case study' },
  ar: { eyebrow: 'خبراتنا', title: 'خبراتنا من خلال مشاريع حقيقية', service: 'اكتشف الخدمة', work: 'عرض الأعمال', cs: 'قراءة دراسة الحالة' },
} as const

type Block = { id?: string; category: string; enabled?: boolean | null; title: string; description?: string | null; service?: Service | number | null; projects?: (PortfolioProject | number)[] | null; visuals?: (Media | number)[] | null; caseStudy?: CaseStudy | number | null; ctaLabel?: string | null }
const obj = <T,>(x: unknown): T | null => (x && typeof x === 'object' ? (x as T) : null)

/**
 * Accueil : blocs d'expertise (réglés dans Hooked OS → Accueil — expertises illustrées), en mise en page éditoriale
 * alternée. Un bloc sans visuel approuvé n'est pas rendu ; sans aucun bloc rendu, la section entière disparaît.
 */
export async function HomeExpertiseSection({ locale }: { locale: Locale }) {
  const preview = (await draftMode()).isEnabled
  const payload = await getPayloadClient()
  const g = (await payload.findGlobal({ slug: 'home-expertise' as never, locale, depth: 2, overrideAccess: true }).catch(() => null)) as { enabled?: boolean; eyebrow?: string; title?: string; blocks?: Block[] } | null
  if (!g?.enabled || !g.blocks?.length) return null
  const t = T[locale]
  const approved = (p: PortfolioProject) => preview ? p.publication !== 'refused' : p.publication === 'authorized' && p.ownershipConfirmed && (!p.sensitive || p.consentConfirmed)
  const rows = []
  for (const b of g.blocks.filter((x) => x.enabled !== false)) {
    let projects = (b.projects ?? []).map((p) => obj<PortfolioProject>(p)).filter((p): p is PortfolioProject => Boolean(p && approved(p)))
    if (!projects.length) {
      const where: Where = { and: [preview ? { publication: { not_equals: 'refused' } } : PUBLIC_APPROVED, { categories: { contains: b.category } }, { 'placement.exclude': { not_equals: true } }] }
      const r = await payload.find({ collection: 'portfolio-projects', locale, depth: 1, limit: 3, sort: ['-featured', 'order'] as never, where, overrideAccess: true }).catch(() => ({ docs: [] }))
      projects = r.docs as PortfolioProject[]
    }
    const shows = projects.slice(0, 3).map((p) => toShowcase(p, locale, preview)).filter((s) => s.cover || s.desktop || s.desktopFull)
    const visuals = (b.visuals ?? []).map((m) => obj<Media>(m)).filter((m): m is Media => Boolean(m?.url && visible(m, preview))).map((m) => shot(m, b.title, 'full'))
    if (!shows.length && !visuals.length) continue
    const svc = obj<Service>(b.service)
    const cs = obj<CaseStudy & { _status?: string }>(b.caseStudy)
    rows.push({ b, shows, visuals, svc: svc?.slug && svc._status !== 'draft' ? svc : null, cs: cs?.slug && cs._status === 'published' && cs.verified ? cs : null })
  }
  if (!rows.length) return null
  return (
    <section className="container-x py-20" data-home-expertise>
      <p className="text-sm font-semibold uppercase tracking-wide text-violet rtl:tracking-normal">{g.eyebrow || t.eyebrow}</p>
      <h2 className="mt-2 max-w-3xl text-3xl font-bold text-midnight md:text-5xl">{g.title || t.title}</h2>
      <div className="mt-16 space-y-24">
        {rows.map(({ b, shows, visuals, svc, cs }, i) => (
          <article key={b.id ?? i} className="grid items-center gap-10 lg:grid-cols-12" data-expertise={b.category}>
            <div className={`lg:col-span-4 ${i % 2 ? 'lg:order-2' : ''}`}>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-violet rtl:tracking-normal">{String(i + 1).padStart(2, '0')} · {CATEGORY_LABELS[locale][b.category]}</p>
              <h3 className="mt-3 text-2xl font-bold text-midnight md:text-3xl">{b.title}</h3>
              {b.description ? <p className="mt-4 leading-relaxed text-ink/80">{b.description}</p> : null}
              <div className="mt-6 flex flex-wrap gap-3">
                {svc ? <a href={pagePath(locale, svc.slug!)} className="rounded-full bg-midnight px-5 py-2.5 text-sm font-semibold text-white hover:bg-hooked">{b.ctaLabel || t.service}</a> : null}
                {shows.length ? <a href={portfolioPath(locale)} className="rounded-full border border-midnight px-5 py-2.5 text-sm font-semibold text-midnight hover:bg-midnight hover:text-white">{t.work}</a> : null}
              </div>
              {cs ? <a href={`/${locale}/${systemPages.caseStudies[locale]}/${cs.slug}`} className="mt-4 inline-block text-sm font-medium text-hooked hover:underline">{t.cs} →</a> : null}
            </div>
            <div className={`min-w-0 lg:col-span-8 ${i % 2 ? 'lg:order-1' : ''}`}>
              {shows[0] ? <ProjectShowcase data={shows[0]} labels={SHOWCASE[locale]} large /> : null}
              {shows.length > 1 ? (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                  {shows.slice(1).map((s) => (
                    <li key={s.id}>
                      <a href={s.href ?? portfolioPath(locale)} className="group block">
                        <img src={(s.cover ?? s.desktop)!.src} alt={(s.cover ?? s.desktop)!.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-xl object-cover object-top ring-1 ring-midnight/10 transition group-hover:ring-violet" />
                        <span className="mt-2 block text-sm font-semibold text-midnight group-hover:text-violet">{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {visuals.length ? <div className="mt-8"><ProjectGallery shots={visuals} layout="pages" labels={SHOWCASE[locale]} /></div> : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
