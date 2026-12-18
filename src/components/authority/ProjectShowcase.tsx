'use client'
import { useRef, useState } from 'react'
import { Lightbox } from './Lightbox'
import type { Shot, Showcase } from './portfolio-visuals'

export type ShowcaseLabels = { desktop: string; mobile: string; fullscreen: string; site: string; details: string; close: string; prev: string; next: string; preview: string }

const host = (u: string | null) => (u ? u.replace(/^https?:\/\//, '').replace(/\/$/, '') : '')

/**
 * Capture réelle qui défile au survol (souris) ou au doigt (écran tactile : défilement natif dans le cadre).
 * La page complète n'est chargée qu'au premier survol ou contact ; mouvement réduit respecté (pas d'animation).
 */
function ScrollShot({ still, full, ratio, title }: { still: Shot | null; full: Shot | null; ratio: string; title: string }) {
  const [armed, setArmed] = useState(false)
  const [offset, setOffset] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const canScroll = Boolean(full?.w && full?.h && full.h / full.w > 0.9)
  const start = () => {
    setArmed(true)
    if (!canScroll || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return
    const b = box.current?.clientHeight ?? 0
    const h = img.current?.clientHeight ?? 0
    setOffset(Math.max(0, h - b))
  }
  const stop = () => setOffset(0)
  const duration = Math.min(14, Math.max(3, offset / 450))
  const shown = armed && full ? full : still ?? full
  if (!shown) return <div className={`${ratio} bg-lavande`} />
  return (
    <div
      ref={box}
      className={`relative ${ratio} overflow-hidden bg-white [@media(hover:none)]:overflow-y-auto [@media(hover:none)]:overscroll-contain`}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      onTouchStart={() => setArmed(true)}
    >
      <img
        ref={img}
        src={shown.full === shown.src || !armed ? shown.src : shown.full}
        alt={shown.alt || title}
        width={shown.w ?? undefined}
        height={shown.h ?? undefined}
        loading="lazy"
        decoding="async"
        onLoad={() => armed && offset === 0 && box.current?.matches(':hover') && start()}
        className="block h-auto min-h-full w-full object-cover object-top will-change-transform motion-reduce:!transform-none motion-reduce:!transition-none"
        style={{ transform: `translateY(-${offset}px)`, transition: `transform ${offset ? duration : 0.8}s ${offset ? 'linear' : 'ease-out'}` }}
      />
    </div>
  )
}

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-30px_rgba(11,11,43,.45)] ring-1 ring-midnight/10">
      <div className="flex items-center gap-2 border-b border-line bg-ice px-3 py-2" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ms-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-muted ring-1 ring-line" dir="ltr">{url}</span>
      </div>
      {children}
    </div>
  )
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[46%] min-w-[150px] max-w-[260px] rounded-[2rem] bg-midnight p-2 shadow-[0_30px_60px_-30px_rgba(11,11,43,.6)]">
      <div className="overflow-hidden rounded-[1.6rem]">{children}</div>
    </div>
  )
}

/** Carte projet premium : capture réelle en grand (site web) ou planche (branding, photo), plein écran, liens. */
export function ProjectShowcase({ data, labels, headingLevel = 'h3', large = false, bare = false }: { data: Showcase; labels: ShowcaseLabels; headingLevel?: 'h2' | 'h3'; large?: boolean; bare?: boolean }) {
  const [mode, setMode] = useState<'desktop' | 'mobile'>('desktop')
  const [open, setOpen] = useState<number | null>(null)
  const H = headingLevel
  const hasMobile = Boolean(data.mobile || data.mobileFull)
  const tab = (on: boolean) => `rounded-full px-3 py-1 text-xs font-semibold transition ${on ? 'bg-midnight text-white' : 'text-ink/70 hover:text-midnight'}`
  const openAt = (s: Shot | null) => setOpen(Math.max(0, data.gallery.findIndex((g) => g.full === s?.full)))
  return (
    <article className="group flex flex-col" data-portfolio-project data-kind={data.kind}>
      <div className={`relative rounded-2xl ${data.kind === 'website' ? 'bg-gradient-to-br from-lavande via-ice to-white p-4 sm:p-6' : ''}`}>
        {data.kind === 'website' ? (
          mode === 'desktop' || !hasMobile ? (
            <BrowserFrame url={host(data.site) || data.title}>
              <ScrollShot still={data.desktop} full={data.desktopFull ?? data.desktop} ratio="aspect-[16/10]" title={data.title} />
            </BrowserFrame>
          ) : (
            <PhoneFrame>
              <ScrollShot still={data.mobile} full={data.mobileFull ?? data.mobile} ratio="aspect-[390/780]" title={data.title} />
            </PhoneFrame>
          )
        ) : (
          <button type="button" onClick={() => setOpen(0)} className="block w-full overflow-hidden rounded-2xl bg-lavande text-start" aria-label={`${labels.fullscreen} : ${data.title}`}>
            {data.cover ? (
              <img src={data.cover.src} alt={data.cover.alt} width={data.cover.w ?? undefined} height={data.cover.h ?? undefined} loading="lazy" decoding="async" className={`${large ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none`} />
            ) : (
              <div className="aspect-[4/3]" />
            )}
          </button>
        )}
        <div className="absolute end-3 top-3 flex items-center gap-1 rounded-full bg-white/90 p-1 shadow-sm backdrop-blur">
          {data.kind === 'website' && hasMobile ? (
            <div role="group" aria-label={`${labels.desktop} / ${labels.mobile}`} className="flex">
              <button type="button" className={tab(mode === 'desktop')} aria-pressed={mode === 'desktop'} onClick={() => setMode('desktop')}>{labels.desktop}</button>
              <button type="button" className={tab(mode === 'mobile')} aria-pressed={mode === 'mobile'} onClick={() => setMode('mobile')}>{labels.mobile}</button>
            </div>
          ) : null}
          {data.gallery.length ? (
            <button type="button" className="grid h-7 w-7 place-items-center rounded-full text-midnight hover:bg-lavande" aria-label={`${labels.fullscreen} : ${data.title}`} onClick={() => openAt(mode === 'mobile' ? data.mobileFull ?? data.mobile : data.desktopFull ?? data.desktop)}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
            </button>
          ) : null}
        </div>
        {data.preview ? <span className="absolute start-3 top-3 rounded-full bg-amber-300 px-2.5 py-1 text-[11px] font-semibold text-ink">{labels.preview}</span> : null}
      </div>
      {bare ? null : (
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          {data.labels.length ? <p className="text-xs font-semibold uppercase tracking-wide text-violet rtl:tracking-normal">{data.labels.join(' · ')}</p> : null}
          <H className={`mt-1 font-bold text-midnight ${large ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {data.href ? <a href={data.href} hrefLang={data.hrefLang ?? undefined} className="hover:text-violet">{data.title}</a> : data.title}
          </H>
          {data.client && data.client !== data.title ? <p className="mt-0.5 text-sm text-muted">{data.client}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-4 pt-1 text-sm font-semibold">
          {data.site ? (
            <a href={data.site} target="_blank" rel="noopener nofollow" className="inline-flex items-center gap-1 text-ink hover:text-violet">
              {labels.site}
              <svg viewBox="0 0 24 24" className="flip-rtl h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M7 17L17 7M9 7h8v8" /></svg>
            </a>
          ) : null}
          {data.href ? <a href={data.href} hrefLang={data.hrefLang ?? undefined} className="text-violet hover:underline">{labels.details}{data.hrefNote ? <span className="font-normal text-muted"> ({data.hrefNote})</span> : null} <span className="flip-rtl inline-block" aria-hidden>→</span></a> : null}
        </div>
      </div>
      )}
      {data.gallery.length ? <Lightbox images={data.gallery.map((g) => ({ src: g.full, alt: g.alt, w: g.w, h: g.h, device: g.device }))} index={open} onClose={() => setOpen(null)} labels={labels} /> : null}
    </article>
  )
}
