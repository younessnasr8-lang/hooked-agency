'use client'

import { useNav } from '@payloadcms/ui'
import { ChevronRight, ExternalLink, LogOut, PanelLeftClose, PanelLeftOpen, Search, Star, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { ENV_LABEL, type OsEnv } from './env'
import { OsIcon } from './icons'
import { flatItems, matchRoute, navFromIds, type NavGroup, type NavItem } from './navigation'
import { addRecent, readPref, useOsPref, writePref } from './prefs'

const STATUS_TAG: Record<string, string> = { credentials: 'Accès requis', planned: 'Prévu' }

function NavLink({ item, active, fav, onFav, compact, sub }: { item: NavItem; active: boolean; fav: boolean; onFav: () => void; compact?: boolean; sub?: boolean }) {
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
    <Link href={item.href} className={sub ? 'hk-nav__link hk-nav__link--sub' : 'hk-nav__link'} aria-current={active ? 'page' : undefined} title={item.note ?? item.label} prefetch={false}>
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

/**
 * Barre latérale : 8 modules en accordéon (un seul ouvert ; celui de la page active s'ouvre et reste ouvert),
 * sous-entrées sous la rubrique active, favoris, récents, filtre, mode rail (icônes), profil et déconnexion.
 */
export function OsNavClient({ ids, user, env, site }: { ids: string[]; user: { name: string; role: string }; env: OsEnv; site: string }) {
  const groups = useMemo(() => navFromIds(ids), [ids])
  const { navOpen, navRef, hydrated, setNavOpen } = useNav()
  const pathname = usePathname() ?? '/admin'
  const search = useSearchParams()?.toString() ?? ''
  const [hash, setHash] = useState('')
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    on()
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [pathname])
  const current = useMemo(() => matchRoute(pathname, search ? `?${search}` : '', hash), [pathname, search, hash])
  const [favs, setFavs] = useOsPref<string[]>('favorites', [])
  const [recents, setRecents] = useOsPref<string[]>('recents', [])
  // Accordéon : identifiant du seul module ouvert (mémorisé ; le module de la page active l'emporte)
  const [openId, setOpenId] = useOsPref<string | null>('openGroup', null)
  useEffect(() => {
    if (current?.group.id) setOpenId(current.group.id)
  }, [current?.group.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const [rail, setRail] = useState(false)
  const [filter, setFilter] = useState('')

  useEffect(() => {
    const r = readPref<boolean>('rail', false)
    setRail(r)
    document.documentElement.dataset.hkNav = r ? 'rail' : 'full'
  }, [])
  // Ordinateur (> 1024 px) : barre latérale toujours affichée (le repli se fait en mode rail, icônes seules) ;
  // en dessous, tiroir de Payload (bouton hamburger).
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)')
    const on = () => setDesktop(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  useEffect(() => {
    if (current?.item.href) setRecents(addRecent(current.item.id))
  }, [current?.item.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggleRail = () => {
    const next = !rail
    setRail(next)
    writePref('rail', next)
    document.documentElement.dataset.hkNav = next ? 'rail' : 'full'
  }
  const all = useMemo(() => groups.flatMap(flatItems), [groups])
  const byId = (id: string) => all.find((i) => i.id === id)
  const q = filter.trim().toLowerCase()
  // Filtre : toutes les entrées, sous-entrées comprises, à plat
  const shown = q
    ? groups.map((g) => ({ ...g, items: flatItems(g).map((i) => ({ ...i, children: undefined })).filter((i) => `${g.label} ${i.label} ${i.legacy ?? ''}`.toLowerCase().includes(q)) })).filter((g) => g.items.length)
    : groups
  const isOpen = (g: NavGroup) => Boolean(q) || openId === g.id
  const toggleFav = (id: string) => setFavs(favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id].slice(-12))
  const favItems = favs.map(byId).filter(Boolean) as NavItem[]
  const recentItems = recents.map(byId).filter((i): i is NavItem => Boolean(i && !favs.includes(i.id))).slice(0, 5)
  const initials = user.name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const visible = navOpen || desktop
  const classes = ['nav', 'hk-nav', visible && 'nav--nav-open', hydrated && 'nav--nav-hydrated'].filter(Boolean).join(' ')
  return (
    <aside className={classes} inert={!visible ? true : undefined} aria-label="Navigation de Hooked OS">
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
                      setOpenId(g.id)
                    } else setOpenId(expanded ? null : g.id)
                  }}
                >
                  <OsIcon name={g.icon} size={17} />
                  <span className="hk-nav__num">{g.number}</span>
                  <span className="hk-nav__label">{g.label}</span>
                  <ChevronRight size={14} className="hk-nav__chev" aria-hidden />
                </button>
                <div className="hk-nav__items" id={`hk-g-${g.id}`}>
                  <ul>
                    {g.items.map((i) => {
                      const showKids = Boolean(i.children?.length) && current?.parent.id === i.id
                      return (
                        <li key={i.id} data-parent-active={current?.parent.id === i.id && current?.item.id !== i.id ? 'true' : undefined}>
                          <NavLink item={i} active={current?.item.id === i.id} fav={favs.includes(i.id)} onFav={() => toggleFav(i.id)} />
                          {showKids && (
                            <ul className="hk-nav__sub" aria-label={`Écrans de ${i.label}`}>
                              {i.children!.map((ch) => (
                                <li key={ch.id}>
                                  <NavLink item={ch} active={current?.item.id === ch.id} fav={favs.includes(ch.id)} onFav={() => toggleFav(ch.id)} sub />
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      )
                    })}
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
