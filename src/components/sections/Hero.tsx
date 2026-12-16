import Link from 'next/link'
import { Check, MapPin } from 'lucide-react'
import type { Media } from '@/payload-types'
import { HeroVisual, MediaTile } from '../brand/Brand'

/** Hero sombre commun (homepage, villes, services). Un seul H1 par page. */
export function Hero({
  eyebrow,
  title,
  lead,
  actions,
  footer,
  breadcrumbs,
  image,
  badge,
  compact = false,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: string | null
  actions?: React.ReactNode
  footer?: React.ReactNode
  breadcrumbs?: React.ReactNode
  image?: Media | number | null
  badge?: { title: string; subtitle?: string; href?: string }
  compact?: boolean
}) {
  return (
    <section className="bg-hero relative isolate overflow-hidden text-white">
      <HeroVisual image={image} label={typeof title === 'string' ? title : undefined} />
      <div
        className={`container-x relative ${compact ? 'pt-28 pb-14' : 'pt-32 pb-16 lg:pt-36 lg:pb-20'}`}
      >
        <div className="max-w-[620px]">
          {breadcrumbs && <div className="mb-5">{breadcrumbs}</div>}
          {eyebrow && (
            <p className="mb-3 text-[13px] font-semibold tracking-[0.2em] text-white/85 uppercase rtl:tracking-normal">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[40px] leading-[1.04] font-bold tracking-tight text-balance sm:text-[56px] lg:text-[60px]">
            {title}
          </h1>
          {lead && (
            <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-white/85">{lead}</p>
          )}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          {/* Mobile et tablette : l'illustration passe sous le texte (le visuel latéral n'est affiché qu'à partir de lg) */}
          {typeof image === 'object' && image?.url && (
            <MediaTile
              image={image}
              alt={typeof title === 'string' ? title : image.alt || ''}
              className="mt-8 aspect-[16/9] rounded-2xl ring-1 ring-white/15 lg:hidden"
              sizes="(max-width: 1024px) 100vw, 1px"
            />
          )}
          {footer && <div className="mt-9">{footer}</div>}
        </div>
      </div>
      {badge && (
        <div className="glass absolute end-6 bottom-6 hidden items-center gap-3 rounded-2xl px-4 py-3 lg:flex">
          <MapPin className="size-5 text-white" aria-hidden="true" />
          <span className="text-sm leading-tight">
            {badge.href ? (
              <Link href={badge.href} className="block font-bold underline-offset-2 hover:underline">
                {badge.title}
              </Link>
            ) : (
              <strong className="block">{badge.title}</strong>
            )}
            {badge.subtitle && <span className="text-white/75">{badge.subtitle}</span>}
          </span>
        </div>
      )}
    </section>
  )
}

export function Pillars({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/90">
      {items.map((p) => (
        <li key={p} className="inline-flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-full border border-violet-light">
            <Check className="size-2.5 text-violet-light" aria-hidden="true" />
          </span>
          {p}
        </li>
      ))}
    </ul>
  )
}
