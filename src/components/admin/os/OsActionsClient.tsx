'use client'

import { useTheme } from '@payloadcms/ui'
import { Bell, CornerDownLeft, FileText, Moon, Plus, Search, Sun } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ENV_LABEL, type OsEnv } from './env'
import { OsIcon } from './icons'
import { flatItems, navFromIds } from './navigation'

type Page = { id: string; label: string; group: string; href: string; icon: string }
type Hit = { key: string; label: string; meta: string; href: string; icon?: string; kind: 'page' | 'create' | 'record' }
type Notif = { id: string; tone: 'danger' | 'warning' | 'info'; text: string; href: string; meta?: string }

const CREATABLE: Record<string, string> = { pages: 'une page', posts: 'un article', leads: 'un lead', 'lead-tasks': 'une tâche commerciale', keywords: 'un mot-clé', redirects: 'une redirection', faqs: 'une FAQ' }

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

function Palette({ pages, onClose }: { pages: Page[]; onClose: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [records, setRecords] = useState<Hit[]>([])
  const [loading, setLoading] = useState(false)
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => input.current?.focus(), [])

  useEffect(() => {
    const term = q.trim()
    if (term.length < 2) {
      setRecords([])
      return
    }
    const ctl = new AbortController()
    setLoading(true)
    const t = setTimeout(() => {
      fetch(`/api/os/search?q=${encodeURIComponent(term)}`, { credentials: 'include', signal: ctl.signal })
        .then((r) => (r.ok ? r.json() : { hits: [] }))
        .then((j: { hits: { label: string; collection: string; collectionLabel: string; href: string }[] }) =>
          setRecords(j.hits.map((h, i) => ({ key: `r${i}`, label: h.label, meta: h.collectionLabel, href: h.href, kind: 'record' as const }))),
        )
        .catch(() => undefined)
        .finally(() => setLoading(false))
    }, 180)
    return () => {
      clearTimeout(t)
      ctl.abort()
    }
  }, [q])

  const hits = useMemo<Hit[]>(() => {
    const n = norm(q.trim())
    const pageHits = pages
      .filter((p) => !n || norm(`${p.label} ${p.group}`).includes(n))
      .slice(0, n ? 8 : 6)
      .map((p) => ({ key: `p${p.id}`, label: p.label, meta: p.group, href: p.href, icon: p.icon, kind: 'page' as const }))
    const creates = pages
      .map((p) => /^\/admin\/collections\/([a-z-]+)$/.exec(p.href)?.[1])
      .filter((slug): slug is string => Boolean(slug && CREATABLE[slug]))
      .filter((slug, i, a) => a.indexOf(slug) === i)
      .map((slug) => ({ key: `c${slug}`, label: `Créer ${CREATABLE[slug]}`, meta: 'Action rapide', href: `/admin/collections/${slug}/create`, kind: 'create' as const }))
      .filter((h) => !n || norm(h.label).includes(n))
      .slice(0, n ? 3 : 4)
    return [...pageHits, ...creates, ...records]
  }, [pages, q, records])

  useEffect(() => setSel(0), [q])
  const go = useCallback(
    (h?: Hit) => {
      if (!h) return
      onClose()
      router.push(h.href)
    },
    [onClose, router],
  )
  const sections: [string, Hit['kind']][] = [
    ['Modules', 'page'],
    ['Actions rapides', 'create'],
    ['Contenus et données', 'record'],
  ]
  let idx = -1
  return (
    <div
      className="hk-palette__backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="hk-palette" role="dialog" aria-modal="true" aria-label="Recherche globale">
        <div className="hk-palette__input">
          <Search size={18} aria-hidden />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher un module, une page, un lead, un mot-clé…"
            aria-label="Rechercher"
            role="combobox"
            aria-expanded="true"
            aria-controls="hk-palette-list"
            aria-activedescendant={hits[sel] ? `hk-hit-${hits[sel].key}` : undefined}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setSel((s) => Math.min(s + 1, hits.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setSel((s) => Math.max(s - 1, 0))
              } else if (e.key === 'Enter') {
                e.preventDefault()
                go(hits[sel])
              } else if (e.key === 'Escape') onClose()
            }}
          />
          {loading && <span className="hk-skeleton" style={{ width: 60, height: 10 }} aria-label="Recherche en cours" />}
        </div>
        <ul className="hk-palette__list" id="hk-palette-list" role="listbox">
          {sections.map(([title, kind]) => {
            const list = hits.filter((h) => h.kind === kind)
            if (!list.length) return null
            return (
              <li key={kind} role="presentation">
                <div className="hk-palette__section">{title}</div>
                <ul role="group" aria-label={title} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {list.map((h) => {
                    idx = hits.indexOf(h)
                    const i = idx
                    return (
                      <li key={h.key} id={`hk-hit-${h.key}`} role="option" aria-selected={i === sel} className="hk-palette__item" onMouseEnter={() => setSel(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => go(h)}>
                        {h.kind === 'create' ? <Plus size={16} aria-hidden /> : h.kind === 'record' ? <FileText size={16} aria-hidden /> : <OsIcon name={h.icon ?? ''} />}
                        <span>{h.label}</span>
                        <small>{h.meta}</small>
                      </li>
                    )
                  })}
                </ul>
              </li>
            )
          })}
          {!hits.length && <li className="hk-palette__empty">{loading ? 'Recherche…' : 'Aucun résultat'}</li>}
        </ul>
        <div className="hk-palette__foot">
          <span>
            <kbd className="hk-kbd">↑</kbd> <kbd className="hk-kbd">↓</kbd> naviguer
          </span>
          <span>
            <kbd className="hk-kbd">
              <CornerDownLeft size={10} aria-hidden />
            </kbd>{' '}
            ouvrir
          </span>
          <span>
            <kbd className="hk-kbd">Échap</kbd> fermer
          </span>
        </div>
      </div>
    </div>
  )
}

function Notifications() {
  const [items, setItems] = useState<Notif[] | null>(null)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const load = useCallback(() => {
    fetch('/api/os/notifications', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((j: { items: Notif[] }) => setItems(j.items))
      .catch(() => setItems([]))
  }, [])
  useEffect(() => {
    load()
    const t = setInterval(load, 5 * 60_000)
    return () => clearInterval(t)
  }, [load])
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false)
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  const count = items?.length ?? 0
  return (
    <div ref={box} style={{ position: 'relative' }}>
      <button type="button" className="hk-actions__btn hk-actions__btn--icon" aria-label={`Notifications (${count})`} aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
        <Bell size={16} aria-hidden />
        {count > 0 && <span className="hk-actions__dot">{count > 9 ? '9+' : count}</span>}
      </button>
      {open && (
        <div className="hk-popover" role="dialog" aria-label="Centre de notifications">
          <div className="hk-popover__title">Notifications</div>
          {items == null && <div className="hk-skeleton" style={{ height: 40, margin: 8 }} />}
          {items?.length === 0 && <p className="hk-palette__empty">Rien à signaler : aucune alerte ouverte.</p>}
          {items?.map((n) => (
            <Link key={n.id} href={n.href} className="hk-notif" onClick={() => setOpen(false)} prefetch={false}>
              <span className="hk-badge" data-tone={n.tone} style={{ alignSelf: 'flex-start' }}>
                {n.tone === 'danger' ? 'Critique' : n.tone === 'warning' ? 'À traiter' : 'Info'}
              </span>
              <span className="hk-notif__text">
                {n.text}
                {n.meta && <span className="hk-notif__meta">{n.meta}</span>}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

/** Actions de l'en-tête : badge d'environnement, recherche (Ctrl+K), notifications, bascule clair/sombre. */
export function OsActionsClient({ env, ids }: { env: OsEnv; ids: string[] }) {
  const pages = useMemo<Page[]>(
    () => navFromIds(ids).flatMap((g) => flatItems(g).filter((i) => i.href).map((i) => ({ id: i.id, label: i.label, group: g.label, href: i.href!, icon: i.icon }))),
    [ids],
  )
  const [palette, setPalette] = useState(false)
  const { theme, setTheme } = useTheme()
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => !p)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])
  return (
    <div className="hk-actions">
      <span className="hk-env" data-env={env} title={`Environnement : ${ENV_LABEL[env]}`}>
        <span className="hk-env__label">{ENV_LABEL[env]}</span>
      </span>
      <button type="button" className="hk-actions__btn" onClick={() => setPalette(true)} aria-label="Recherche globale (Ctrl+K)">
        <Search size={15} aria-hidden />
        <span className="hk-actions__label">Rechercher</span>
        <kbd className="hk-kbd hk-actions__label">Ctrl K</kbd>
      </button>
      <Notifications />
      <button
        type="button"
        className="hk-actions__btn hk-actions__btn--icon"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label={theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
        title={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
      >
        {theme === 'dark' ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
      </button>
      {palette && <Palette pages={pages} onClose={() => setPalette(false)} />}
    </div>
  )
}
