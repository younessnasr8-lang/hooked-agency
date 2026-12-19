import { cache } from 'react'
import { draftMode } from 'next/headers'
import type { Where } from 'payload'
import type { Locale } from '@/i18n/config'
import type { Media, PortfolioProject, Service } from '@/payload-types'
import { PUBLIC_APPROVED } from '@/fields/publication'
import { getPayloadClient } from '@/lib/payload'
import { getServices } from '@/lib/data'
import { mediaPath, pagePath } from '@/lib/urls'
import { HOME_SHOWCASE_CATEGORIES } from '@/globals/HomeExpertise'
import { ShowcaseSlider, type Slide, type SlideImage } from './ShowcaseSlider'
import { SHOWCASE } from './portfolio-i18n'
import { linkWithNote, visible } from './portfolio-visuals'
import { withProjectLinks } from '@/lib/authority'

const T = {
  fr: { eyebrow: 'Réalisations', prev: 'Projets précédents', next: 'Projets suivants', service: 'Découvrir le service', slide: 'sur', enlarge: 'Agrandir', empty: 'Aperçu équipe : aucune preuve approuvée, section masquée en production.' },
  en: { eyebrow: 'Our work', prev: 'Previous projects', next: 'Next projects', service: 'Explore the service', slide: 'of', enlarge: 'Enlarge', empty: 'Team preview: no approved proof yet, section hidden in production.' },
  ar: { eyebrow: 'أعمالنا', prev: 'المشاريع السابقة', next: 'المشاريع التالية', service: 'اكتشف الخدمة', slide: 'من', enlarge: 'تكبير', empty: 'معاينة الفريق: لا توجد أدلة معتمدة، القسم مخفي في الموقع.' },
} as const

type Block = { id?: string; category: string; enabled?: boolean | null; title: string; description?: string | null; service?: Service | number | null; projects?: (PortfolioProject | number)[] | null; visuals?: (Media | number)[] | null; ctaLabel?: string | null }
const obj = <T,>(x: unknown): T | null => (x && typeof x === 'object' ? (x as T) : null)
const list = (v: unknown) => (Array.isArray(v) ? v : v ? [v] : []).map((m) => obj<Media>(m)).filter((m): m is Media => Boolean(m?.url))
const MAX = 9

type Sized = { url?: string | null; width?: number | null } | null | undefined
/** Image de carte : WebP 640 et 1600, AVIF 640 et 1600 si disponibles (srcset), sinon l'original. */
function cardImage(m: Media, alt: string): SlideImage {
  const s = (m.sizes ?? {}) as Record<string, Sized>
  const set = (a: Sized, b: Sized) => [a, b].filter((x): x is { url: string; width: number } => Boolean(x?.url && x.width)).map((x) => `${mediaPath(x.url)} ${x.width}w`).join(', ') || undefined
  return {
    src: mediaPath(s.card?.url ?? m.url!),
    srcSet: set(s.card, s.hero),
    avifSet: set(s.cardAvif, s.heroAvif),
    w: s.card?.url ? 640 : m.width,
    h: s.card?.url ? 400 : m.height,
    alt: (typeof m.alt === 'string' && m.alt) || alt,
  }
}
const full = (m: Media, alt: string) => ({ src: mediaPath(m.url!), alt: (typeof m.alt === 'string' && m.alt) || alt, w: m.width, h: m.height, device: device(m) })
const device = (m: Media) => (m.source as { device?: string } | undefined)?.device ?? (/-(desktop|tablet|mobile|fullpage-mobile|fullpage)[-.]/.exec(m.filename ?? '')?.[1] ?? null)

/** Projet → une carte : capture ordinateur + aperçu mobile (site web), sinon couverture ; plein écran = toutes les images. */
function projectSlide(p: PortfolioProject, locale: Locale, preview: boolean): Slide | null {
  const ok = (v: unknown) => list(v).filter((m) => visible(m, preview))
  const shots = ok(p.screenshots)
  const by = (d: string) => shots.find((m) => device(m) === d) ?? null
  const desk = by('desktop') ?? by('tablet')
  const mob = by('mobile')
  const cover = ok(p.cover)[0] ?? null
  const gallery = ok(p.gallery)
  const main = desk ?? cover ?? gallery[0] ?? null
  if (!main) return null
  const pages = shots.filter((m) => device(m) === 'page')
  const big = [by('fullpage') ?? desk, by('fullpage-mobile') ?? mob, ...pages, ...(desk ? [] : cover ? [cover] : []), ...gallery, ...ok(p.evidence)]
    .filter((m): m is Media => Boolean(m))
    .filter((m, i, a) => a.findIndex((x) => x.id === m.id) === i)
  return {
    key: `p${p.id}`,
    title: p.title,
    tags: [],
    ...linkWithNote(p, locale),
    image: cardImage(main, p.title),
    mobile: desk && mob ? { src: mediaPath(mob.url!), w: mob.width, h: mob.height, alt: `${p.title} — mobile` } : null,
    gallery: big.map((m) => full(m, p.title)),
  }
}

type ShowcaseSection = { b: Block; slides: Slide[]; cta: { href: string; label: string } | null }

/**
 * Les quatre carrousels (publicité, SEO & GEO, sites web, branding), réglés dans Hooked OS (Accueil — carrousels de
 * réalisations). Une carte = un projet approuvé ou une preuve autorisée ; un projet n'apparaît qu'une fois. Un carrousel
 * sans contenu approuvé n'est pas affiché (aucune preuve inventée). Mis en cache par requête : la même sélection sert à
 * l'affichage et à l'exclusion des doublons dans la section « Réalisations liées » des pages locales.
 */
export const getShowcaseSections = cache(async (locale: Locale, preview: boolean): Promise<{ sections: ShowcaseSection[]; projectIds: Set<number> }> => {
  const none = { sections: [], projectIds: new Set<number>() }
  const payload = await getPayloadClient()
  const g = (await payload.findGlobal({ slug: 'home-expertise' as never, locale, depth: 2, overrideAccess: true }).catch(() => null)) as { enabled?: boolean; blocks?: Block[] } | null
  if (!g?.enabled || !g.blocks?.length) return none
  const t = T[locale]
  const approved = (p: PortfolioProject) => (preview ? p.publication !== 'refused' : p.publication === 'authorized' && p.ownershipConfirmed && (!p.sensitive || p.consentConfirmed))
  const used = new Set<number>()
  const seenCat = new Set<string>()
  const sections: ShowcaseSection[] = []
  for (const b of g.blocks) {
    if (b.enabled === false || !HOME_SHOWCASE_CATEGORIES.includes(b.category as never) || seenCat.has(b.category)) continue
    seenCat.add(b.category)
    let projects = (b.projects ?? []).map((p) => obj<PortfolioProject>(p)).filter((p): p is PortfolioProject => Boolean(p && approved(p)))
    if (!projects.length) {
      const where: Where = { and: [preview ? { publication: { not_equals: 'refused' } } : PUBLIC_APPROVED, { categories: { contains: b.category } }, { 'placement.exclude': { not_equals: true } }] }
      const r = await payload.find({ collection: 'portfolio-projects', locale, depth: 1, limit: MAX * 2, sort: ['-featured', 'order', '-updatedAt'] as never, where, overrideAccess: true }).catch(() => ({ docs: [] }))
      projects = r.docs as PortfolioProject[]
    }
    projects = await withProjectLinks(projects, locale)
    const slides: Slide[] = []
    // Preuves ajoutées directement au carrousel (captures publicitaires, Search Console, Ahrefs, visibilité IA)
    for (const m of list(b.visuals).filter((x) => visible(x, preview))) {
      const alt = (typeof m.alt === 'string' && m.alt) || b.title
      slides.push({ key: `m${m.id}`, title: (m as { caption?: string | null }).caption || alt, tags: [], href: null, image: cardImage(m, alt), gallery: [full(m, alt)] })
    }
    for (const p of projects) {
      if (slides.length >= MAX) break
      if (used.has(p.id)) continue
      const s = projectSlide(p, locale, preview)
      if (!s) continue
      used.add(p.id)
      slides.push(s)
    }
    if (!slides.length && !preview) continue
    const svc = obj<Service & { _status?: string }>(b.service)
    sections.push({ b, slides: slides.slice(0, MAX), cta: svc?.slug && svc._status !== 'draft' ? { href: pagePath(locale, svc.slug), label: b.ctaLabel || t.service } : null })
  }
  return { sections, projectIds: used }
})

/**
 * Pages locales qui reprennent les carrousels de l'accueil (slugs français des services) : agence de communication ×
 * ville et agence digitale × ville. Les pages ville (agence marketing digital × ville) les affichent toujours. Une page
 * locale n'existe que si elle est publiée et vérifiée dans Hooked OS : aucune page n'est créée ici.
 */
export const LOCAL_SHOWCASE_SERVICES = ['agence-de-communication', 'agence-digitale'] as const

/** La page service × ville `serviceId` reprend-elle les carrousels ? (correspondance par slug français, stable) */
export async function localShowcaseFor(serviceId: number): Promise<boolean> {
  const fr = await getServices('fr')
  return fr.some((s) => s.id === serviceId && (LOCAL_SHOWCASE_SERVICES as readonly string[]).includes(s.slug ?? ''))
}

/** Rendu des carrousels : accueil, pages ville et pages locales retenues (même réglage Hooked OS, mêmes règles). */
export async function HomeExpertiseSection({ locale, context = 'home' }: { locale: Locale; context?: 'home' | 'local' }) {
  const preview = (await draftMode()).isEnabled
  const { sections } = await getShowcaseSections(locale, preview)
  const t = T[locale]
  const L = SHOWCASE[locale]
  if (!sections.length) return null
  return (
    <div className="container-x py-6 md:py-10" data-home-expertise={context}>
      <div className="divide-y divide-line">
        {sections.map(({ b, slides, cta }) =>
          slides.length ? (
            <ShowcaseSlider
              key={b.category}
              id={`vitrine-${b.category}`}
              eyebrow={t.eyebrow}
              title={b.title}
              description={b.description}
              cta={cta}
              slides={slides}
              labels={{ prev: t.prev, next: t.next, imgPrev: L.prev, imgNext: L.next, close: L.close, enlarge: t.enlarge, details: L.details, slide: t.slide }}
            />
          ) : (
            <section key={b.category} className="py-8" data-home-showcase={`vitrine-${b.category}`}>
              <h2 className="text-xl font-bold text-midnight md:text-2xl">{b.title}</h2>
              <p className="mt-3 rounded-xl border border-dashed border-amber-400 bg-amber-50 px-4 py-6 text-sm text-ink/80">{t.empty}</p>
            </section>
          ),
        )}
      </div>
    </div>
  )
}
