'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Lightbox, type LightboxImage } from './Lightbox'

export type SlideImage = { src: string; srcSet?: string; avifSet?: string; w?: number | null; h?: number | null; alt: string }
export type Slide = {
  key: string
  title: string
  tags: string[]
  href: string | null
  /** Langue de la page liée si elle diffère de la page courante, et mention affichée */
  hrefLang?: string | null
  hrefNote?: string | null
  image: SlideImage
  /** Aperçu mobile superposé (sites web) */
  mobile?: SlideImage | null
  /** Images agrandies au clic (plein écran) */
  gallery: LightboxImage[]
}
export type SliderLabels = { prev: string; next: string; imgPrev: string; imgNext: string; close: string; enlarge: string; details: string; slide: string }

const SIZES = '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw'

function Picture({ img, className, sizes = SIZES }: { img: SlideImage; className: string; sizes?: string }) {
  return (
    <picture>
      {img.avifSet ? <source type="image/avif" srcSet={img.avifSet} sizes={sizes} /> : null}
      <img src={img.src} srcSet={img.srcSet} sizes={img.srcSet ? sizes : undefined} alt={img.alt} width={img.w ?? undefined} height={img.h ?? undefined} loading="lazy" decoding="async" className={className} />
    </picture>
  )
}

/**
 * Carrousel horizontal compact : défilement natif (scroll-snap, glisser au doigt), flèches, points de pagination,
 * 3 cartes en ordinateur, 2 en tablette, 1 en mobile. RTL géré ; mouvement réduit respecté ; images agrandies au clic.
 */
export function ShowcaseSlider({ id, eyebrow, title, description, cta, slides, labels }: {
  id: string
  eyebrow: string
  title: string
  description?: string | null
  cta: { href: string; label: string } | null
  slides: Slide[]
  labels: SliderLabels
}) {
  const track = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ index: 0, perView: 1, atStart: true, atEnd: slides.length <= 1 })
  const [open, setOpen] = useState<number | null>(null)

  // Plein écran limité aux images du projet cliqué.
  const opened = open === null ? null : slides[open] ?? null

  const measure = useCallback(() => {
    const el = track.current
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first) return
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || '0')
    const x = Math.abs(el.scrollLeft)
    const perView = Math.max(1, Math.round((el.clientWidth + 1) / step))
    setPos({ index: Math.round(x / step), perView, atStart: x < 4, atEnd: x + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    measure()
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.addEventListener('scroll', measure, { passive: true })
    return () => { ro.disconnect(); el.removeEventListener('scroll', measure) }
  }, [measure])

  const go = (to: number) => {
    const el = track.current
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first) return
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || '0')
    const rtl = getComputedStyle(el).direction === 'rtl'
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: (rtl ? -1 : 1) * Math.max(0, to) * step, behavior: reduce ? 'auto' : 'smooth' })
  }
  const pages = Math.max(1, slides.length - pos.perView + 1)
  const arrow = 'grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-midnight transition hover:border-violet hover:text-violet disabled:pointer-events-none disabled:opacity-35'

  return (
    <section className="py-8 md:py-10" aria-labelledby={`${id}-title`} data-home-showcase={id}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-violet rtl:tracking-normal">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-1.5 text-xl font-bold text-midnight md:text-2xl">{title}</h2>
          {description ? <p className="mt-2 text-sm leading-relaxed text-ink/75 md:text-[15px]">{description}</p> : null}
        </div>
        <div className="flex items-center gap-3">
          {cta ? <a href={cta.href} className="me-2 text-sm font-semibold text-violet hover:underline">{cta.label} <span className="flip-rtl inline-block" aria-hidden>→</span></a> : null}
          {slides.length > 1 ? (
            <>
              <button type="button" className={arrow} onClick={() => go(pos.index - pos.perView)} disabled={pos.atStart} aria-label={labels.prev} aria-controls={`${id}-track`}>
                <svg viewBox="0 0 24 24" className="flip-rtl h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button type="button" className={arrow} onClick={() => go(pos.index + pos.perView)} disabled={pos.atEnd} aria-label={labels.next} aria-controls={`${id}-track`}>
                <svg viewBox="0 0 24 24" className="flip-rtl h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </>
          ) : null}
        </div>
      </div>

      {/* scroll-px-1 = px-1 : la première carte est déjà sur sa position d'aimantation. Sans cela, le navigateur décalait la
          piste de 4 px au premier affichage, ce que Chrome compte comme un défilement : la mesure du LCP s'arrêtait
          (PageSpeed « NO_LCP », 18/12/2026). Même rendu ; go() tombe aussi exactement sur les positions d'aimantation. */}
      <div
        id={`${id}-track`}
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label={title}
        className="-mx-1 mt-5 flex snap-x snap-mandatory scroll-px-1 gap-5 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <article key={s.key} role="group" aria-roledescription="slide" aria-label={`${i + 1} ${labels.slide} ${slides.length} : ${s.title}`} className="group w-[88%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)]">
            <button type="button" onClick={() => setOpen(i)} className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-ice text-start ring-1 ring-midnight/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet" aria-label={`${labels.enlarge} : ${s.title}`}>
              <Picture img={s.image} className="h-full w-full object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]" />
              {s.mobile ? (
                <span className="absolute bottom-2.5 end-2.5 w-[21%] overflow-hidden rounded-[10px] border-[3px] border-midnight bg-midnight shadow-lg">
                  <Picture img={s.mobile} sizes="90px" className="aspect-[390/780] w-full object-cover object-top" />
                </span>
              ) : null}
              <span className="absolute end-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-midnight opacity-0 shadow-sm transition group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden>
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
              </span>
            </button>
            <div className="mt-3">
              {s.tags.length ? <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-violet rtl:tracking-normal">{s.tags.join(' · ')}</p> : null}
              <h3 className="mt-0.5 text-[15px] font-semibold leading-snug text-midnight">
                {s.href ? <a href={s.href} hrefLang={s.hrefLang ?? undefined} className="hover:text-violet">{s.title}</a> : s.title}
              </h3>
              {s.href ? <a href={s.href} hrefLang={s.hrefLang ?? undefined} tabIndex={-1} className="mt-1 inline-block text-[13px] font-semibold text-violet hover:underline">{labels.details}{s.hrefNote ? <span className="font-normal text-muted"> ({s.hrefNote})</span> : null} <span className="flip-rtl inline-block" aria-hidden>→</span></a> : null}
            </div>
          </article>
        ))}
      </div>

      {pages > 1 ? (
        <div className="mt-3 flex justify-center gap-1.5" role="group" aria-label={title}>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1} / ${pages}`}
              aria-current={Math.min(pos.index, pages - 1) === i ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all ${Math.min(pos.index, pages - 1) === i ? 'w-6 bg-violet' : 'w-1.5 bg-midnight/20 hover:bg-midnight/40'}`}
            />
          ))}
        </div>
      ) : null}

      {opened?.gallery.length ? <Lightbox images={opened.gallery} index={0} onClose={() => setOpen(null)} labels={{ close: labels.close, prev: labels.imgPrev, next: labels.imgNext }} /> : null}
    </section>
  )
}
