'use client'
import { useState } from 'react'
import { Play } from 'lucide-react'

/**
 * Lecteur YouTube chargé seulement au clic (aucun cookie ni requête YouTube avant l'action du visiteur).
 * La vignette est servie par le site (médiathèque optimisée), jamais directement par YouTube.
 */
export function YouTubeFacade({ embed, title, thumb, playLabel, vertical = false }: { embed: string; title: string; thumb?: string | null; playLabel: string; vertical?: boolean }) {
  const [on, setOn] = useState(false)
  const ratio = vertical ? 'aspect-[9/16] max-w-xs' : 'aspect-video'
  if (on)
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-midnight ${ratio}`}>
        <iframe src={embed} title={title} className="absolute inset-0 h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    )
  return (
    <button type="button" onClick={() => setOn(true)} className={`group relative w-full overflow-hidden rounded-2xl bg-midnight text-start ${ratio}`} aria-label={`${playLabel} : ${title}`} data-youtube-facade>
      {thumb ? <img src={thumb} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" /> : null}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-violet shadow-lg transition-transform group-hover:scale-105">
          <Play className="h-6 w-6 ms-0.5" aria-hidden />
        </span>
      </span>
    </button>
  )
}
