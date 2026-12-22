import type { AdminViewServerProps } from 'payload'
import { Download, ExternalLink, PencilLine, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { hasRole, type Role } from '@/access/roles'
import { locales, type Locale } from '@/i18n/config'
import { absolute } from '@/lib/urls'
import { LEVEL_LABEL } from '@/lib/os/pageScore'
import {
  FILTER_KEYS,
  GOOGLE_LABEL,
  PRIO_LABEL,
  STATUS_LABEL,
  TYPE_LABEL,
  applyFilters,
  editHref,
  getInventory,
  priorityOf,
  readFilters,
  shownLocale,
  type InventoryPage,
  type LocaleFacts,
} from '@/lib/os/pageInventory'
import { Badge, formatDate, MetricGrid, nf, OsPage, Section } from '../ui'
import { PageSelection } from './PageSelection'

const PER_PAGE = 50
const TONE = { green: 'success', orange: 'warning', red: 'danger' } as const

function Score({ s }: { s: LocaleFacts['seo'] }) {
  if (!s) return <span className="hk-muted" title="Page générée (hub, outil, tarifs) : pas d’éditeur SEO page par page">—</span>
  return (
    <span className="hk-badge" data-tone={TONE[s.level]} title={`${LEVEL_LABEL[s.level]} — score interne Hooked OS, pas une note Google`}>
      {s.score}
    </span>
  )
}

function IndexCell({ x }: { x: LocaleFacts }) {
  const i = x.index
  if (x.noindex) return <Badge>noindex (voulu)</Badge>
  if (!i) return <span className="hk-muted">Hors inventaire</span>
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 2 }}>
      <Badge tone={i.googleStatus === 'indexed' ? 'success' : i.googleStatus && i.googleStatus !== 'pending' ? 'warning' : undefined}>{GOOGLE_LABEL[i.googleStatus ?? 'pending'] ?? i.googleStatus}</Badge>
      {i.gscReportReason && <span className="hk-muted" style={{ fontSize: 11 }} title="Motif relevé dans le rapport Search Console">{i.gscReportReason}</span>}
      {i.manualStatus === 'done' && <span className="hk-muted" style={{ fontSize: 11 }}>Indexation demandée (≠ indexée)</span>}
    </span>
  )
}

/** Site web → Toutes les pages : inventaire central des pages publiques (hors articles), filtres, tri, export. */
export async function PageManagerView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const user = req.user as { roles?: Role[] } | null
  if (!hasRole(user, 'admin', 'seo', 'editor', 'analyst', 'translator'))
    return (
      <OsPage props={props} itemId="all-pages" eyebrow="02 · Site web" title="Toutes les pages">
        <p className="hk-empty">Réservé aux rôles administrateur, SEO, rédacteur, traducteur et analyste.</p>
      </OsPage>
    )
  const sp = (props.searchParams ?? {}) as Record<string, string>
  const f = readFilters(sp)
  const all = await getInventory(req.payload, sp.refresh === '1')
  const rows = applyFilters(all, f)
  const page = Math.max(1, Number(sp.page) || 1)
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE))
  const shown = rows.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const qs = (patch: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams()
    for (const k of [...FILTER_KEYS, 'page'] as string[]) {
      const v = k in patch ? patch[k] : k === 'page' ? undefined : (f as Record<string, unknown>)[k]
      if (v !== undefined && v !== '') p.set(k, String(v))
    }
    const s = p.toString()
    return `/admin/pages${s ? `?${s}` : ''}`
  }
  const services = [...new Map(all.filter((p) => p.type === 'service').map((p) => [String(p.serviceId), p.label])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'fr'))
  const cities = [...new Map(all.filter((p) => p.type === 'city').map((p) => [String(p.cityId), p.label])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'fr'))
  const urlCount = all.reduce((a, p) => a + Object.keys(p.locales).length, 0)
  const byType = (t: InventoryPage['type']) => all.filter((p) => p.type === t)
  const localPub = byType('local').filter((p) => p.status === 'published')
  const prio = (k: string) => all.filter((p) => priorityOf(p) === k).length
  const canBulk = hasRole(user, 'admin', 'seo')
  // SEO / GEO en masse sur toutes les pages filtrées (ex. les P1), collection par collection, 300 au plus
  const bulkGroups = new Map<string, number[]>()
  for (const p of rows)
    if (p.source.kind === 'collection' && p.source.editable && p.type !== 'pricing' && priorityOf(p) !== 'protect') bulkGroups.set(p.source.collection, [...(bulkGroups.get(p.source.collection) ?? []), p.source.id])
  const bulkLinks = [...bulkGroups.entries()].map(([c, ids]) => ({ c, ids: [...new Set(ids)].slice(0, 300), total: new Set(ids).size }))
  const select = (name: string, label: string, opts: [string, string][]) => (
    <label className="hk-field">
      <span>{label}</span>
      <select name={name} defaultValue={(f as Record<string, string | undefined>)[name] ?? ''}>
        <option value="">Tous</option>
        {opts.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  )

  return (
    <OsPage
      props={props}
      itemId="all-pages"
      eyebrow="02 · Site web"
      title="Toutes les pages"
      lead="Inventaire central des pages publiques (hors articles, qui gardent leur rubrique). Chaque ligne mène à la vraie source éditable ; les scores SEO et GEO sont des indicateurs internes Hooked OS, pas des notes Google."
      actions={
        <>
          <Link className="hk-actions__btn" href={`${qs({})}${qs({}).includes('?') ? '&' : '?'}refresh=1`} prefetch={false}>
            <RefreshCw size={15} aria-hidden /> Actualiser
          </Link>
          <a className="hk-actions__btn" href={`/api/os/pages/export${qs({}).replace('/admin/pages', '')}`}>
            <Download size={15} aria-hidden /> Exporter (CSV)
          </a>
        </>
      }
    >
      <MetricGrid
        metrics={[
          { id: 'urls', label: 'URL publiques inventoriées', value: urlCount, state: 'measured', source: 'CMS + code (hors articles)', note: `${nf(all.length)} pages, toutes langues` },
          { id: 'local', label: 'Pages service × ville publiées', value: localPub.length, state: 'measured', source: 'local-services', note: `${nf(localPub.reduce((a, p) => a + Object.keys(p.locales).length, 0))} URL (FR/EN/AR)`, href: qs({ type: 'local', status: 'published' }) },
          { id: 'p1', label: 'Priorité P1 (enrichissement)', value: prio('p1'), state: 'measured', source: 'Plan d’enrichissement', note: `P2 ${prio('p2')} · P3 ${prio('p3')} · protégées ${prio('protect')}`, href: qs({ prio: 'p1' }) },
          { id: 'audit', label: 'Pages avec diagnostic Search Console', value: all.filter((p) => Object.values(p.locales).some((x) => x?.index?.auditAction)).length, state: 'measured', source: 'Audit des 83 URL (index-urls)', href: qs({ index: 'audit' }) },
        ]}
      />

      <Section id="filtres" title="Rechercher et filtrer">
        <form method="get" action="/admin/pages" className="hk-filterbar">
          <label className="hk-field hk-field--grow">
            <span>Recherche</span>
            <input type="search" name="q" defaultValue={f.q ?? ''} placeholder="Titre, URL, mot-clé…" />
          </label>
          {select('type', 'Type', Object.entries(TYPE_LABEL))}
          {select('lang', 'Langue', locales.map((l) => [l, l.toUpperCase()]))}
          {select('status', 'Statut', Object.entries(STATUS_LABEL))}
          {select('service', 'Service', services)}
          {select('city', 'Ville', cities)}
          {select('seo', 'SEO', [['red', 'Problèmes'], ['orange', 'À améliorer'], ['green', 'Optimisé'], ['none', 'Non évalué']])}
          {select('geo', 'GEO', [['red', 'Problèmes'], ['orange', 'À améliorer'], ['green', 'Optimisé'], ['none', 'Non évalué']])}
          {select('index', 'Indexation', [...Object.entries(GOOGLE_LABEL), ['unknown', 'État Google inconnu'], ['audit', 'Avec diagnostic Search Console'], ['none', 'Hors inventaire']])}
          {select('prio', 'Priorité', [...Object.entries(PRIO_LABEL), ['none', 'Sans priorité']])}
          {select('sort', 'Tri', [['prio', 'Priorité'], ['seo', 'SEO croissant'], ['-seo', 'SEO décroissant'], ['geo', 'GEO croissant'], ['-geo', 'GEO décroissant'], ['-updated', 'Modifiées récemment'], ['title', 'Titre']])}
          <div className="hk-filterbar__actions">
            <button type="submit" className="hk-actions__btn hk-actions__btn--primary">
              Filtrer
            </button>
            <Link href="/admin/pages" className="hk-link" prefetch={false}>
              Réinitialiser
            </Link>
          </div>
        </form>
      </Section>

      <Section
        id="liste"
        title={`${nf(rows.length)} page${rows.length > 1 ? 's' : ''}${f.lang ? ` en ${f.lang.toUpperCase()}` : ''}`}
        aside={<PageSelection canBulk={canBulk} />}
      >
        <div className="hk-scroll-x">
          <table className="hk-table hk-table--pages">
            <thead>
              <tr>
                <th scope="col">
                  <span className="hk-sr">Sélection</span>
                </th>
                <th scope="col">Titre</th>
                <th scope="col">URL</th>
                <th scope="col">Type</th>
                <th scope="col">Langues</th>
                <th scope="col">Statut</th>
                <th scope="col" className="hk-table__num">SEO</th>
                <th scope="col" className="hk-table__num">GEO</th>
                <th scope="col">Mot-clé principal</th>
                <th scope="col">Indexation</th>
                <th scope="col">Priorité</th>
                <th scope="col">Modifiée</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((p) => {
                const l = shownLocale(p, f.lang) as Locale
                const x = p.locales[l]!
                const pr = priorityOf(p)
                const src = p.source
                return (
                  <tr key={p.key}>
                    <td>{src.kind === 'collection' && src.editable && <input type="checkbox" className="hk-pagesel" value={`${src.collection}:${src.id}`} aria-label={`Sélectionner ${p.label}`} />}</td>
                    <td>
                      <Link href={editHref(p, l)} className="hk-link" prefetch={false}>
                        {x.title || p.label}
                      </Link>
                      {x.title && x.title !== p.label && <div className="hk-muted" style={{ fontSize: 11 }}>{p.label}</div>}
                    </td>
                    <td dir="ltr" style={{ maxWidth: 260, wordBreak: 'break-all', fontSize: 12 }}>
                      {decodeURI(x.path)}
                    </td>
                    <td>{TYPE_LABEL[p.type]}</td>
                    <td>
                      <span style={{ display: 'inline-flex', gap: 4 }}>
                        {locales.map((k) =>
                          p.locales[k] ? (
                            <Link key={k} href={editHref(p, k)} className="hk-badge" data-tone={k === l ? 'accent' : undefined} prefetch={false} title={`Modifier la version ${k.toUpperCase()}`}>
                              {k.toUpperCase()}
                            </Link>
                          ) : (
                            <span key={k} className="hk-badge" data-tone="danger" title={`Version ${k.toUpperCase()} absente`}>
                              <s>{k.toUpperCase()}</s>
                            </span>
                          ),
                        )}
                      </span>
                    </td>
                    <td>
                      <Badge tone={p.status === 'published' ? 'success' : p.status === 'draft' ? 'warning' : undefined}>{STATUS_LABEL[p.status]}</Badge>
                    </td>
                    <td className="hk-table__num">
                      <Score s={x.seo} />
                    </td>
                    <td className="hk-table__num">
                      <Score s={x.geo} />
                    </td>
                    <td style={{ fontSize: 12 }}>{x.keyword || <span className="hk-muted">—</span>}</td>
                    <td>
                      <IndexCell x={x} />
                    </td>
                    <td>{pr ? <Badge tone={pr === 'p1' ? 'danger' : pr === 'p2' ? 'warning' : pr === 'protect' ? 'success' : 'info'}>{PRIO_LABEL[pr]}</Badge> : <span className="hk-muted">—</span>}</td>
                    <td style={{ fontSize: 12, whiteSpace: 'nowrap' }}>{formatDate(p.updatedAt, false)}</td>
                    <td>
                      <span style={{ display: 'inline-flex', gap: 6 }}>
                        <Link href={editHref(p, l)} className="hk-actions__btn hk-actions__btn--icon" title={src.kind === 'collection' && src.editable ? 'Ouvrir l’éditeur' : src.kind === 'code' ? src.note : 'Ouvrir la source'} prefetch={false}>
                          <PencilLine size={14} aria-hidden />
                          <span className="hk-sr">Modifier</span>
                        </Link>
                        <a href={absolute(x.path)} target="_blank" rel="noopener noreferrer" className="hk-actions__btn hk-actions__btn--icon" title="Voir la page publique">
                          <ExternalLink size={14} aria-hidden />
                          <span className="hk-sr">Voir</span>
                        </a>
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {!shown.length && <p className="hk-empty">Aucune page ne correspond à ces filtres.</p>}
        {canBulk && rows.length > 0 && rows.length < all.length && (
          <div className="hk-note" style={{ marginTop: 12 }}>
            <strong>Optimisation en masse des {nf(rows.length)} pages filtrées</strong> (simulation, puis brouillons validés par une personne ; rien n’est publié) :{' '}
            {bulkLinks.map((b) => (
              <a key={b.c} className="hk-link" style={{ marginInlineEnd: 12 }} href={`/admin/seo-bulk?collection=${b.c}&ids=${b.ids.join(',')}`}>
                {b.c} ({nf(b.ids.length)}{b.total > b.ids.length ? ` sur ${nf(b.total)}` : ''})
              </a>
            ))}
            {rows.some((p) => priorityOf(p) === 'protect') && <span className="hk-badge" data-tone="warning">Pages protégées exclues (aucune réécriture)</span>}
          </div>
        )}
        <nav className="hk-pager" aria-label="Pagination">
          {page > 1 && (
            <Link href={qs({ page: page - 1 })} className="hk-link" prefetch={false}>
              ← Précédente
            </Link>
          )}
          <span className="hk-muted">
            Page {page} / {pages}
          </span>
          {page < pages && (
            <Link href={qs({ page: page + 1 })} className="hk-link" prefetch={false}>
              Suivante →
            </Link>
          )}
        </nav>
      </Section>
    </OsPage>
  )
}
