'use client'

import { useNav } from '@payloadcms/ui'
import { ChevronRight, ExternalLink, LogOut, PanelLeftClose, PanelLeftOpen, Search, Star, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ENV_LABEL, type OsEnv } from './env'
import { OsIcon } from './icons'
import { matchRoute, type NavGroup, type NavItem } from './navigation'
import { addRecent, readPref, useOsPref, writePref } from './prefs'

const STATUS_TAG: Record<string, string> = { credentials: 'Accès requis', planned: 'Prévu' }

function NavLink({ item, active, fav, onFav, compact }: { item: NavItem; active: boolean; fav: boolean; onFav: () => void; compact?: boolean }) {
  const tag = item.status && STATUS_TAG[item.status]
  const body = (
    <>
      <OsIcon name={item.icon} />
      <span className="hk-nav__label">{item.label}</span>
      {tag && (
        <span className="hk-nav__tag" data-kind={item.status}>
          {tag}
        </span>
      )}
    </>
  )
  if (!item.href)
    return (
      <span className="hk-nav__link" data-disabled="true" title={item.note ?? 'Fonction prévue, non disponible'} aria-disabled="true">
        {body}
      </span>
    )
  return (
    <Link href={item.href} className="hk-nav__link" aria-current={active ? 'page' : undefined} title={item.note ?? item.label} prefetch={false}>
      {body}
      {!compact && (
        <button
          type="button"
          className="hk-nav__fav"
          aria-pressed={fav}
          aria-label={fav ? `Retirer ${item.label} des favoris` : `Ajouter ${item.label} aux favoris`}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onFav()
          }}
        >
          <Star size={13} fill={fav ? 'currentColor' : 'none'} aria-hidden />
        </button>
      )}
    </Link>
  )
}

/** Barre latérale : 12 groupes repliables, favoris, pages récentes, filtre, mode rail, profil et déconnexion. */
export function OsNavClient({ groups, user, env, site }: { groups: NavGroup[]; user: { name: string; role: string }; env: OsEnv; site: string }) {
  const { navOpen, navRef, hydrated, setNavOpen } = useNav()
  const pathname = usePathname() ?? '/admin'
  const search = useSearchParams()?.toString() ?? ''
  const current = useMemo(() => matchRoute(pathname, search ? `?${search}` : ''), [pathname, search])
  const [favs, setFavs] = useOsPref<string[]>('favorites', [])
  const [recents, setRecents] = useOsPref<string[]>('recents', [])
  const [open, setOpen] = useOsPref<Record<string, boolean>>('groups', {})
  const [rail, setRail] = useState(false)
  const [filter, setFilter] = useState('')

  useEffect(() => {
    const r = readPref<boolean>('rail', false)
    setRail(r)
    document.documentElement.dataset.hkNav = r ? 'rail' : 'full'
  }, [])
  // Ordinateur et portable : menu ouvert par défaut (Payload le ferme sous 1440 px), sauf si l'utilisateur l'a fermé.
  const navReady = useRef(false)
  // Payload ferme le menu sous 1440 px dans l'effet qui marque la page « hydratée » : on le rouvre juste après.
  useEffect(() => {
    if (!hydrated) return
    const t = setTimeout(() => {
      if (window.matchMedia('(min-width: 1025px)').matches && !readPref<boolean>('nav-closed', false)) setNavOpen(true)
    }, 0)
    return () => clearTimeout(t)
  }, [hydrated]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!hydrated) return
    if (!navReady.current) {
      navReady.current = true
      return
    }
    if (window.matchMedia('(min-width: 1025px)').matches) writePref('nav-closed', !navOpen)
  }, [navOpen, hydrated])
  useEffect(() => {
    if (current?.item.href) setRecents(addRecent(current.item.id))
  }, [current?.item.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggleRail = () => {
    const next = !rail
    setRail(next)
    writePref('rail', next)
    document.documentElement.dataset.hkNav = next ? 'rail' : 'full'
  }
  const all = useMemo(() => groups.flatMap((g) => g.items), [groups])
  const byId = (id: string) => all.find((i) => i.id === id)
  const q = filter.trim().toLowerCase()
  const shown = q ? groups.map((g) => ({ ...g, items: g.items.filter((i) => `${g.label} ${i.label}`.toLowerCase().includes(q)) })).filter((g) => g.items.length) : groups
  const isOpen = (g: NavGroup) => Boolean(q) || (open[g.id] ?? g.id === current?.group.id)
  const toggleFav = (id: string) => setFavs(favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id].slice(-12))
  const favItems = favs.map(byId).filter(Boolean) as NavItem[]
  const recentItems = recents.map(byId).filter((i): i is NavItem => Boolean(i && !favs.includes(i.id))).slice(0, 5)
  const initials = user.name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const classes = ['nav', 'hk-nav', navOpen && 'nav--nav-open', hydrated && 'nav--nav-hydrated'].filter(Boolean).join(' ')
  return (
    <aside className={classes} inert={!navOpen ? true : undefined} aria-label="Navigation de Hooked OS">
      <div className="nav__scroll" ref={navRef}>
        <div className="hk-nav__top">
          <Link href="/admin" className="hk-nav__brand" aria-label="Hooked OS — tableau de bord" prefetch={false}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/hooked-logo-light.png" alt="Hooked Agency" width={92} height={26} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hk-nav__brand-mark" src="/brand/hooked-mark.svg" alt="" width={30} height={30} />
            <span className="hk-nav__brand-os">OS</span>
          </Link>
          <button type="button" className="hk-nav__iconbtn hk-nav__rail-toggle" onClick={toggleRail} aria-label={rail ? 'Déplier le menu' : 'Replier le menu (icônes seules)'} title={rail ? 'Déplier le menu' : 'Replier le menu'}>
            {rail ? <PanelLeftOpen size={17} aria-hidden /> : <PanelLeftClose size={17} aria-hidden />}
          </button>
          <button type="button" className="hk-nav__iconbtn hk-nav__mobile-close" onClick={() => setNavOpen(false)} aria-label="Fermer le menu">
            <X size={18} aria-hidden />
          </button>
        </div>

        <div className="hk-nav__filter">
          <Search size={14} aria-hidden />
          <input type="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filtrer le menu" aria-label="Filtrer le menu" />
          <kbd title="Recherche globale">Ctrl K</kbd>
        </div>

        {!q && favItems.length > 0 && (
          <div className="hk-nav__quick">
            <div className="hk-nav__section-title">Favoris</div>
            <ul className="hk-nav__group" style={{ listStyle: 'none', margin: 0 }}>
              {favItems.map((i) => (
                <li key={i.id}>
                  <NavLink item={i} active={current?.item.id === i.id} fav onFav={() => toggleFav(i.id)} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {!q && recentItems.length > 0 && (
          <div className="hk-nav__quick">
            <div className="hk-nav__section-title">Récents</div>
            <ul className="hk-nav__group" style={{ listStyle: 'none', margin: 0 }}>
              {recentItems.map((i) => (
                <li key={i.id}>
                  <NavLink item={i} active={false} fav={false} onFav={() => toggleFav(i.id)} compact />
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav aria-label="Modules">
          <div className="hk-nav__section-title">Modules</div>
          {shown.map((g) => {
            const expanded = isOpen(g)
            const activeGroup = current?.group.id === g.id
            return (
              <div key={g.id} className="hk-nav__group" data-open={expanded}>
                <button
                  type="button"
                  className="hk-nav__group-head"
                  data-active={activeGroup}
                  aria-expanded={expanded}
                  aria-controls={`hk-g-${g.id}`}
                  title={g.label}
                  onClick={() => {
                    if (rail) {
                      toggleRail()
                      setOpen({ ...open, [g.id]: true })
                    } else setOpen({ ...open, [g.id]: !expanded })
                  }}
                >
                  <OsIcon name={g.icon} size={17} />
                  <span className="hk-nav__num">{g.number}</span>
                  <span className="hk-nav__label">{g.label}</span>
                  <ChevronRight size={14} className="hk-nav__chev" aria-hidden />
                </button>
                <div className="hk-nav__items" id={`hk-g-${g.id}`}>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i.id}>
                        <NavLink item={i} active={current?.item.id === i.id} fav={favs.includes(i.id)} onFav={() => toggleFav(i.id)} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
          {q && !shown.length && <p className="hk-nav__section-title">Aucune entrée</p>}
        </nav>

        <div className="hk-nav__footer">
          <Link href="/admin/account" className="hk-nav__user" title={`${user.name} — ${user.role} (${ENV_LABEL[env]})`} prefetch={false}>
            <span className="hk-avatar" aria-hidden>
              {initials || 'H'}
            </span>
            <span className="hk-nav__user-text" style={{ minWidth: 0 }}>
              <span className="hk-nav__user-name">{user.name}</span>
              <span className="hk-nav__user-role">{user.role}</span>
            </span>
          </Link>
          <a href={site} target="_blank" rel="noopener" className="hk-nav__iconbtn" title="Voir le site public" aria-label="Voir le site public (nouvel onglet)">
            <ExternalLink size={16} aria-hidden />
          </a>
          <a href="/admin/logout" className="hk-nav__iconbtn" title="Se déconnecter" aria-label="Se déconnecter">
            <LogOut size={16} aria-hidden />
          </a>
        </div>
      </div>
    </aside>
  )
}
