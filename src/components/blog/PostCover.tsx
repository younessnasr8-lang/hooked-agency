import type { Media } from '@/payload-types'
import { absolute, mediaPath } from '@/lib/urls'

/**
 * Couverture d'article : <picture> AVIF / WebP à partir des tailles déjà générées par Payload (aucune
 * optimisation à la volée sur le serveur). « card » 640×400 pour les cartes du blog, « hero » 1600×900 pour
 * l'en-tête de l'article. Rien n'est rendu si le média n'a pas d'URL publique (média retiré ou non autorisé).
 */
type Variant = 'card' | 'hero'
const SPEC: Record<Variant, { main: 'card' | 'hero'; avif: 'cardAvif' | 'heroAvif'; small?: 'thumb'; w: number; h: number }> = {
  card: { main: 'card', avif: 'cardAvif', small: 'thumb', w: 640, h: 400 },
  hero: { main: 'hero', avif: 'heroAvif', w: 1600, h: 900 },
}

export const coverOf = (m: unknown): Media | null => {
  const media = m && typeof m === 'object' ? (m as Media) : null
  return media?.url ? media : null
}

export function PostCover({
  media,
  variant,
  sizes,
  priority = false,
  className = '',
  alt,
}: {
  media: Media
  variant: Variant
  sizes: string
  priority?: boolean
  className?: string
  /** Texte alternatif imposé ; '' pour une image décorative (carte dont le titre suit). */
  alt?: string
}) {
  const s = SPEC[variant]
  const sz = media.sizes as Record<string, { url?: string | null; width?: number | null } | undefined> | undefined
  const main = sz?.[s.main]?.url ? mediaPath(sz[s.main]!.url!) : mediaPath(media.url!)
  const avif = sz?.[s.avif]?.url ? mediaPath(sz[s.avif]!.url!) : null
  const small = s.small && sz?.[s.small]?.url ? mediaPath(sz[s.small]!.url!) : null
  const webpSet = small ? `${small} ${sz![s.small!]!.width ?? 400}w, ${main} ${s.w}w` : `${main} ${s.w}w`
  return (
    <picture>
      {avif && <source type="image/avif" srcSet={`${avif} ${s.w}w`} sizes={sizes} />}
      <source type="image/webp" srcSet={webpSet} sizes={sizes} />
      <img
        src={main}
        alt={alt ?? media.alt ?? ''}
        width={s.w}
        height={s.h}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority && variant === 'hero' ? { fetchPriority: 'high' as const } : {})}
        className={className}
      />
    </picture>
  )
}

/** URL absolues de la couverture pour le schéma BlogPosting (Open Graph 1200×630, hero 16:9, carte 16:10). */
export function coverJsonLdImages(media: Media | null): string[] | undefined {
  if (!media?.url) return undefined
  const sz = media.sizes as Record<string, { url?: string | null } | undefined> | undefined
  const urls = [sz?.og?.url, sz?.hero?.url, sz?.card?.url, media.url]
    .filter((u): u is string => Boolean(u))
    .map((u) => absolute(mediaPath(u)))
  return [...new Set(urls)]
}

/**
 * Couverture de remplacement quand un article publié n'a pas d'image : visuel décoratif aux couleurs Hooked
 * (dégradé, marque, libellé), sans média ni requête supplémentaire. Masqué aux lecteurs d'écran.
 */
export function CoverFallback({ label, variant }: { label: string; variant: Variant }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full items-end overflow-hidden bg-gradient-to-br from-midnight via-midnight-2 to-violet ${variant === 'hero' ? 'aspect-video p-8 sm:p-12' : 'p-5'}`}
    >
      <img src="/brand/hooked-mark.svg" alt="" width={64} height={64} className={`absolute end-5 top-5 opacity-80 ${variant === 'hero' ? 'h-16 w-16' : 'h-10 w-10'}`} />
      <span className={`font-bold leading-tight text-white ${variant === 'hero' ? 'text-3xl sm:text-4xl' : 'text-lg'}`}>{label}</span>
    </div>
  )
}
