import Image from 'next/image'
import Link from 'next/link'
import type { Media } from '@/payload-types'
import { mediaPath } from '@/lib/urls'
import { contextAlt } from '@/lib/media/metadata'

/** Logo officiel (fichier fourni par le client, détouré). Remplacer par le SVG officiel dès réception. */
export function Logo({
  href,
  variant = 'light',
  className = '',
}: {
  href: string
  variant?: 'light' | 'dark'
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="Hooked Agency — accueil"
    >
      <Image
        src={`/brand/hooked-logo-${variant}.png`}
        alt="Hooked Agency"
        width={480}
        height={137}
        priority
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  )
}

/** Ruban « infini » décoratif (symbole des OO du logo), rendu en SVG : léger et sans requête réseau. */
export function InfinityRibbon({
  className = '',
  id = 'inf',
}: {
  className?: string
  id?: string
}) {
  return (
    <svg viewBox="0 0 400 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B9A6FF" />
          <stop offset="0.45" stopColor="#7B5CFF" />
          <stop offset="1" stopColor="#333498" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <path
        d="M200 100c-28-38-50-56-80-56a56 56 0 0 0 0 112c30 0 52-18 80-56s50-56 80-56a56 56 0 0 1 0 112c-30 0-52-18-80-56z"
        fill="none"
        stroke="#7B5CFF"
        strokeWidth="34"
        opacity="0.55"
        filter={`url(#${id}-blur)`}
      />
      <path
        d="M200 100c-28-38-50-56-80-56a56 56 0 0 0 0 112c30 0 52-18 80-56s50-56 80-56a56 56 0 0 1 0 112c-30 0-52-18-80-56z"
        fill="none"
        stroke={`url(#${id}-g)`}
        strokeWidth="26"
        strokeLinecap="round"
      />
      {/* reflet pour un effet de volume */}
      <path
        d="M200 100c-28-38-50-56-80-56a56 56 0 0 0 0 112c30 0 52-18 80-56s50-56 80-56a56 56 0 0 1 0 112c-30 0-52-18-80-56z"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.35"
        strokeWidth="3"
        transform="translate(-3 -5)"
      />
    </svg>
  )
}

/**
 * Visuel du hero : utilise la photo du CMS si elle existe, sinon une composition de marque
 * (ruban infini + halos). Aucune photo de stock n’est utilisée sans droits.
 */
export function HeroVisual({ image, label }: { image?: Media | number | null; label?: string }) {
  const img = typeof image === 'object' && image?.url ? image : null
  return (
    <div
      className="pointer-events-none absolute inset-y-0 end-0 hidden w-[55%] lg:block"
      aria-hidden={!img}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 0 100%)' }}
      >
        {img ? (
          <Image
            src={mediaPath(img.sizes?.hero?.url || img.url!)}
            alt={contextAlt(img, label)}
            unoptimized={img.mimeType === 'image/svg+xml'}
            fill
            priority
            sizes="55vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_60%_40%,#3b2aa8_0%,#1a1462_45%,#0b0b2b_100%)]">
            <div className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(rgb(255_255_255/0.4)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.4)_1px,transparent_1px)] [background-size:48px_48px]" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/70 via-transparent to-transparent rtl:bg-gradient-to-l" />
      </div>
      {/* Le ruban de marque n'est superposé qu'au visuel par défaut : les illustrations l'intègrent déjà */}
      {!img && (
        <InfinityRibbon
          id="hero"
          className="absolute bottom-6 start-[18%] w-[70%] drop-shadow-[0_20px_60px_rgba(98,54,245,0.6)]"
        />
      )}
    </div>
  )
}

/** Vignette d’image avec repli dégradé si aucune image n’est encore fournie. */
export function MediaTile({
  image,
  alt,
  className = '',
  sizes = '(max-width: 768px) 100vw, 33vw',
  tone = 'violet',
  children,
}: {
  image?: Media | number | null
  alt: string
  className?: string
  sizes?: string
  tone?: 'violet' | 'night' | 'dusk'
  children?: React.ReactNode
}) {
  const img = typeof image === 'object' && image?.url ? image : null
  const fallback = {
    violet: 'bg-[radial-gradient(80%_90%_at_70%_20%,#8b6cff_0%,#4b33c9_45%,#1a1462_100%)]',
    night: 'bg-[radial-gradient(80%_90%_at_30%_10%,#4b4fd0_0%,#22207a_50%,#0b0b2b_100%)]',
    dusk: 'bg-[radial-gradient(90%_90%_at_50%_0%,#f2a96b_0%,#a0479e_45%,#2a1f86_100%)]',
  }[tone]
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {img ? (
        <Image
          src={mediaPath(img.sizes?.card?.url || img.url!)}
          alt={contextAlt(img, alt)}
          unoptimized={img.mimeType === 'image/svg+xml'}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className={`absolute inset-0 ${fallback}`} role="img" aria-label={alt}>
          <InfinityRibbon
            id={`t-${alt.replace(/\W/g, '')}`}
            className="absolute -end-6 -bottom-4 w-2/3 opacity-40"
          />
        </div>
      )}
      {children}
    </div>
  )
}
