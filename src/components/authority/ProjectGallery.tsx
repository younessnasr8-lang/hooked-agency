'use client'
import { useState } from 'react'
import { Lightbox } from './Lightbox'
import type { Shot } from './portfolio-visuals'

/**
 * Galeries de la page projet, toutes ouvrables en plein écran :
 * - devices : ordinateur, tablette, mobile côte à côte (captures réelles, proportions conservées) ;
 * - pages : pages intérieures (haut de page lisible, page entière en plein écran) ;
 * - boards : planches en pleine largeur, empilées (présentation de type Behance, rien n'est recadré).
 */
export function ProjectGallery({ shots, layout, labels }: { shots: Shot[]; layout: 'devices' | 'pages' | 'boards'; labels: { fullscreen: string; close: string; prev: string; next: string } }) {
  const [open, setOpen] = useState<number | null>(null)
  if (!shots.length) return null
  const item = (s: Shot, i: number, cls: string, imgCls: string) => (
    <li key={s.full + i} className={cls}>
      <button type="button" onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-xl bg-white text-start ring-1 ring-midnight/10 transition hover:ring-violet focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet" aria-label={`${labels.fullscreen} : ${s.alt}`}>
        <img src={s.src} alt={s.alt} width={s.w ?? undefined} height={s.h ?? undefined} loading="lazy" decoding="async" className={imgCls} />
      </button>
      {s.caption ? <p className="mt-2 text-sm text-muted">{s.caption}</p> : null}
    </li>
  )
  return (
    <>
      {layout === 'devices' ? (
        <ul className="grid items-end gap-6 sm:grid-cols-[3fr_1.4fr_1fr]">
          {shots.map((s, i) => item(s, i, '', 'h-auto w-full'))}
        </ul>
      ) : layout === 'pages' ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((s, i) => item(s, i, '', 'aspect-[16/11] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none'))}
        </ul>
      ) : (
        <ul className="space-y-6">
          {shots.map((s, i) => item(s, i, '', 'h-auto w-full'))}
        </ul>
      )}
      <Lightbox images={shots.map((g) => ({ src: g.full, alt: g.alt, w: g.w, h: g.h, caption: g.caption }))} index={open} onClose={() => setOpen(null)} labels={labels} />
    </>
  )
}
