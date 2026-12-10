import Link from 'next/link'
import { ArrowUpRight, Play } from 'lucide-react'

type Variant = 'primary' | 'light' | 'outline-dark' | 'outline-light' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-violet to-[#7b5cff] text-white shadow-[var(--shadow-glow)] hover:brightness-110 ring-1 ring-inset ring-white/20',
  light: 'bg-white text-ink hover:bg-lavande',
  'outline-dark': 'border border-ink/80 text-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-violet-light/80 text-white hover:bg-violet/30',
  ghost: 'text-violet hover:text-hooked underline-offset-4 hover:underline',
}

export function Button({
  href,
  children,
  variant = 'primary',
  icon = 'arrow',
  size = 'md',
  className = '',
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  icon?: 'arrow' | 'play' | 'none'
  size?: 'sm' | 'md'
  className?: string
}) {
  const sizing = size === 'sm' ? 'h-10 px-5 text-sm' : 'h-12 px-6 text-[15px]'
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition duration-200 ${sizing} ${styles[variant]} ${className}`}
    >
      {icon === 'play' && (
        <span className="grid size-7 place-items-center rounded-full border border-ink/70">
          <Play className="size-3 fill-current" aria-hidden="true" />
        </span>
      )}
      <span>{children}</span>
      {icon === 'arrow' && <ArrowUpRight className="flip-rtl size-4" aria-hidden="true" />}
    </Link>
  )
}

export function SectionHeading({
  eyebrow,
  titleA,
  titleB,
  align = 'center',
  dark = false,
  as: Tag = 'h2',
  id,
}: {
  id?: string
  eyebrow?: string
  titleA: string
  titleB?: string
  align?: 'center' | 'start'
  dark?: boolean
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className={`eyebrow ${align === 'center' ? 'eyebrow-line justify-center' : ''}`}>
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={`mt-3 text-[28px] leading-[1.15] font-bold tracking-tight text-balance sm:text-[36px] ${dark ? 'text-white' : 'text-ink'}`}
      >
        {titleA}{' '}
        {titleB && <span className={dark ? 'text-gradient' : 'text-gradient-dark'}>{titleB}</span>}
      </Tag>
    </div>
  )
}
