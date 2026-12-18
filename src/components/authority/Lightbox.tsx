'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

export type LightboxImage = { src: string; alt: string; w?: number | null; h?: number | null; caption?: string | null; device?: string | null }

const DESKTOP = new Set(['fullpage', 'desktop', 'tablet'])
/** Sur téléphone, une capture ordinateur ouvre sur la version mobile du même projet (plus légère et lisible). */
function startIndex(images: LightboxImage[], index: number): number {
  if (typeof window === 'undefined' || !window.matchMedia('(max-width: 639px)').matches) return index
  if (!DESKTOP.has(images[index]?.device ?? '')) return index
  const m = images.findIndex((x) => x.device === 'fullpage-mobile')
  const s = m >= 0 ? m : images.findIndex((x) => x.device === 'mobile')
  return s >= 0 ? s : index
}

/**
 * Plein écran accessible : <dialog> natif (piège du focus, Échap), flèches gauche / droite, bouton fermer.
 * Les longues captures (pages complètes, planches) défilent verticalement dans la fenêtre.
 */
export function Lightbox({ images, index, onClose, labels }: { images: LightboxImage[]; index: number | null; onClose: () => void; labels: { close: string; prev: string; next: string } }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(index ?? 0)
  const [loaded, setLoaded] = useState<string | null>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (index === null) {
      if (d.open) d.close()
      return
    }
    setI(startIndex(images, index))
    if (!d.open) d.showModal()
  // eslint-disable-next-line react-hooks/exhaustive-deps -- ouverture : seul l'index demandé compte
  }, [index])
  const go = useCallback((delta: number) => setI((x) => (x + delta + images.length) % images.length), [images.length])
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(document.dir === 'rtl' ? -1 : 1)
    if (e.key === 'ArrowLeft') go(document.dir === 'rtl' ? 1 : -1)
  }
  const img = images[i]
  const tall = img?.w && img?.h ? img.h / img.w > 1.8 : false
  const btn = 'grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={onKey}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-midnight/95 p-0 text-white backdrop:bg-midnight/80"
      aria-label={img?.alt || 'Galerie'}
    >
      {img ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="tabular-nums text-white/70">{i + 1} / {images.length}</span>
            {img.caption ? <span className="truncate text-white/80">{img.caption}</span> : <span />}
            <button type="button" className={btn} onClick={() => ref.current?.close()} aria-label={labels.close} autoFocus>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className={`relative flex-1 px-4 pb-4 ${tall ? 'overflow-y-auto' : 'grid place-items-center overflow-hidden'}`}>
            {loaded !== img.src ? (
              <span className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
                <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/25 border-t-white motion-reduce:animate-none" />
              </span>
            ) : null}
            <img key={img.src} src={img.src} alt={img.alt} width={img.w ?? undefined} height={img.h ?? undefined} decoding="async" onLoad={() => setLoaded(img.src)} ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(img.src) }} className={`${tall ? 'mx-auto h-auto w-full max-w-5xl rounded-lg' : 'max-h-full max-w-full rounded-lg object-contain'} transition-opacity duration-300 ${loaded === img.src ? 'opacity-100' : 'opacity-0'}`} />
          </div>
          {images.length > 1 ? (
            <div className="flex justify-center gap-3 pb-5">
              <button type="button" className={btn} onClick={() => go(-1)} aria-label={labels.prev}>
                <svg viewBox="0 0 24 24" className="flip-rtl h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button type="button" className={btn} onClick={() => go(1)} aria-label={labels.next}>
                <svg viewBox="0 0 24 24" className="flip-rtl h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  )
}
