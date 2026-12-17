'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

export type LightboxImage = { src: string; alt: string; w?: number | null; h?: number | null; caption?: string | null }

/**
 * Plein écran accessible : <dialog> natif (piège du focus, Échap), flèches gauche / droite, bouton fermer.
 * Les longues captures (pages complètes, planches) défilent verticalement dans la fenêtre.
 */
export function Lightbox({ images, index, onClose, labels }: { images: LightboxImage[]; index: number | null; onClose: () => void; labels: { close: string; prev: string; next: string } }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(index ?? 0)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (index === null) {
      if (d.open) d.close()
      return
    }
    setI(index)
    if (!d.open) d.showModal()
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
            <img src={img.src} alt={img.alt} className={tall ? 'mx-auto h-auto w-full max-w-5xl rounded-lg' : 'max-h-full max-w-full rounded-lg object-contain'} />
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
