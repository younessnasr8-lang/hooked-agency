'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { BookOpen, ChevronDown, GraduationCap, LineChart, Menu, MessageCircle, Newspaper, Wrench, X } from 'lucide-react'
import type { Locale } from '@/i18n/config'

export type MenuLink = { href: string; label: string; newTab?: boolean; description?: string; icon?: 'blog' | 'guides' | 'academy' | 'tools' | 'observatory' }
const LINK_ICON = { blog: Newspaper, guides: BookOpen, academy: GraduationCap, tools: Wrench, observatory: LineChart } as const
export type MenuGroup = { key: string; label: string; links: MenuLink[]; footer?: MenuLink }
export type MobileMenuData = {
  locale: Locale
  home: string
  /** Premier niveau : groupes (accordéons) ou liens directs, dans l'ordre du menu administré. */
  entries: ({ type: 'heading'; label: string } | { type: 'group'; group: MenuGroup } | { type: 'link'; link: MenuLink })[]
  languages: { code: Locale; label: string; href: string; hreflang: string; current: boolean }[]
  cta: MenuLink
  whatsapp?: string | null
  labels: { open: string; close: string; language: string; whatsapp: string }
}

/**
 * Menu mobile (< lg) : panneau plein écran, catégories en accordéons (un seul ouvert à la fois).
 * - Tous les liens sont rendus côté serveur et présents dans le HTML, accordéons fermés compris (exploration SEO).
 * - Défilement de la page bloqué, défilement interne contenu, zones de sécurité iPhone respectées.
 * - Fermeture : bouton, Échap, clic sur un lien, changement de page. Focus piégé dans le panneau, rendu au bouton.
 * - Le bouton WhatsApp flottant est masqué pendant l'ouverture (html[data-menu-open]).
 */
export function MobileMenu({ data, logo }: { data: MobileMenuData; logo: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const uid = useId()

  const close = useCallback(() => setOpen(false), [])

  // Fermeture à chaque changement de page.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Verrou du défilement, masquage du WhatsApp flottant, focus.
  useEffect(() => {
    const root = document.documentElement
    if (open) {
      root.dataset.menuOpen = 'true'
      root.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => closeRef.current?.focus())
      return () => {
        delete root.dataset.menuOpen
        root.style.overflow = ''
        document.body.style.overflow = ''
      }
    }
  }, [open])

  const wasOpen = useRef(false)
  useEffect(() => {
    if (wasOpen.current && !open) triggerRef.current?.focus()
    wasOpen.current = open
  }, [open])

  // Fermeture automatique en passant en affichage desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
      return
    }
    if (e.key !== 'Tab' || !panelRef.current) return
    const f = [...panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
      (el) => !el.closest('[inert]') && el.offsetParent !== null,
    )
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  // Un clic sur n'importe quel lien du panneau ferme le menu (navigation interne ou externe).
  function onClick(e: React.MouseEvent) {
    if ((e.target as HTMLElement).closest('a')) close()
  }

  const wa = (data.whatsapp ?? '').replace(/\D/g, '')

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={`${uid}-panel`}
        className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">{data.labels.open}</span>
      </button>

      {/* Voile */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-[70] bg-midnight/60 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <div
        id={`${uid}-panel`}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={data.labels.open}
        inert={!open}
        onKeyDown={onKeyDown}
        onClick={onClick}
        className={`fixed inset-y-0 end-0 z-[71] flex w-full max-w-[440px] flex-col bg-white text-ink shadow-2xl transition duration-300 ease-out motion-reduce:transition-none sm:rounded-s-3xl ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full rtl:-translate-x-full'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        {/* En-tête du panneau */}
        <div className="flex h-[68px] shrink-0 items-center justify-between gap-3 border-b border-line px-5">
          {logo}
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="grid size-11 place-items-center rounded-full bg-ice text-ink transition hover:bg-lavande focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">{data.labels.close}</span>
          </button>
        </div>

        {/* Contenu défilant */}
        <nav aria-label={data.labels.open} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 [-webkit-overflow-scrolling:touch]">
          <ul className="space-y-0.5">
            {data.entries.map((entry, i) => {
              if (entry.type === 'heading')
                return (
                  <li key={`h${i}`} className="px-3 pt-4 pb-1 text-[11px] font-semibold tracking-[0.14em] text-violet uppercase rtl:tracking-normal">
                    {entry.label}
                  </li>
                )
              if (entry.type === 'link')
                return (
                  <li key={entry.link.href}>
                    <Link
                      href={entry.link.href}
                      {...(entry.link.newTab ? { target: '_blank', rel: 'noopener' } : {})}
                      className="flex min-h-12 items-center rounded-2xl px-3 text-[16px] font-semibold text-ink transition hover:bg-ice focus-visible:outline-2 focus-visible:outline-violet"
                    >
                      {entry.link.label}
                    </Link>
                  </li>
                )
              const g = entry.group
              const isOpen = expanded === g.key
              const pid = `${uid}-${g.key}`
              return (
                <li key={g.key}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={pid}
                    onClick={() => setExpanded(isOpen ? null : g.key)}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl px-3 text-start text-[16px] font-semibold transition focus-visible:outline-2 focus-visible:outline-violet ${isOpen ? 'bg-lavande text-hooked' : 'text-ink hover:bg-ice'}`}
                  >
                    <span>{g.label}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-xs font-medium text-muted">{g.links.length}</span>
                      <ChevronDown className={`size-4 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </span>
                  </button>
                  {/* Contenu toujours présent dans le HTML ; masqué visuellement et inerte quand fermé. */}
                  <div
                    id={pid}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <ul className="ms-3 border-s-2 border-lavande py-1 ps-2">
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              {...(l.newTab ? { target: '_blank', rel: 'noopener' } : {})}
                              className="flex min-h-11 items-center rounded-xl px-3 text-[15px] text-ink/85 transition hover:bg-ice hover:text-ink focus-visible:outline-2 focus-visible:outline-violet"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                        {g.footer && (
                          <li>
                            <Link href={g.footer.href} className="flex min-h-11 items-center rounded-xl px-3 text-[14px] font-semibold text-violet hover:bg-ice">
                              {g.footer.label} <span className="flip-rtl ms-1" aria-hidden="true">→</span>
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {/* Langues */}
          <div className="mt-5 border-t border-line px-3 pt-4">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase rtl:tracking-normal">{data.labels.language}</p>
            <ul className="mt-2 flex gap-2">
              {data.languages.map((l) => (
                <li key={l.code}>
                  <Link
                    href={l.href}
                    hrefLang={l.hreflang}
                    lang={l.code}
                    aria-current={l.current ? 'true' : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold transition ${l.current ? 'border-violet bg-violet text-white' : 'border-line text-ink hover:border-violet'}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Actions fixes */}
        <div className="shrink-0 border-t border-line bg-white px-5 pt-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
          <div className="flex gap-2">
            <Link
              href={data.cta.href}
              data-track="cta_quote_menu"
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-violet px-5 text-[15px] font-semibold text-white shadow-lg shadow-violet/25 transition hover:bg-hooked focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              {data.cta.label}
            </Link>
            {wa.length >= 8 && (
              <a
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noopener"
                data-track="whatsapp_click"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition hover:brightness-95"
              >
                <MessageCircle className="size-6" aria-hidden="true" />
                <span className="sr-only">{data.labels.whatsapp}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
