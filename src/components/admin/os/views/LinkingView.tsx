import type { AdminViewServerProps } from 'payload'
import { Anchor, ArrowRightLeft, Download, GitCompareArrows, Network, TriangleAlert } from 'lucide-react'
import Link from 'next/link'
import { hasRole, type Role } from '@/access/roles'
import { COLLECTION_LABEL, linkingIntelligence } from '@/lib/os/linking'
import { Badge, Bar, formatDate, MetricGrid, nf, OsPage, Section } from '../ui'

const LANGS = ['', 'fr', 'en', 'ar']

/** SEO Intelligence → Maillage interne : tableau de bord en lecture seule, export et file de validation. */
export async function LinkingView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const sp = props.searchParams ?? {}
  const allowed = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')
  if (!allowed)
    return (
      <OsPage props={props} itemId="linking" eyebrow="03 · SEO Intelligence" title="Maillage interne">
        <p className="hk-empty">Réservé aux rôles administrateur, SEO et analyste.</p>
      </OsPage>
    )
  const lang = LANGS.includes(String(sp.lang ?? '')) ? String(sp.lang ?? '') : ''
  const section = typeof sp.section === 'string' ? sp.section : ''
  const page = Number(sp.page) || 1
  const d = await linkingIntelligence(req.payload, { lang: lang || undefined, section: section || undefined, page })
  const qs = (patch: Record<string, string | number>) => {
    const p = new URLSearchParams({ ...(lang && { lang }), ...(section && { section }), ...Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, String(v)])) })
    for (const [k, v] of [...p.entries()]) if (!v) p.delete(k)
    const s = p.toString()
    return `/admin/linking${s ? `?${s}` : ''}`
  }
  const maxBucket = Math.max(1, ...d.pages.distribution.map((b) => b.count))
  const maxCell = Math.max(1, ...d.matrix.rows.flatMap((r) => r.cells))
  const cmsOrphans = Object.values(d.cms.byLanguage).reduce((a, l) => a + l.orphans.length, 0)
  const cmsBroken = Object.values(d.cms.byLanguage).reduce((a, l) => a + l.broken.length, 0)
  const cmsExcessive = Object.values(d.cms.byLanguage).reduce((a, l) => a + l.excessive.length, 0)
  const measuredPages = d.pages.analysed > 0

  return (
    <OsPage
      props={props}
      itemId="linking"
      eyebrow="03 · SEO Intelligence"
      title="Maillage interne"
      lead="Registre du moteur de maillage et analyse des pages servies. Lecture seule : les décisions se prennent dans le registre (valider une suggestion, passer un lien en manuel ou le désactiver)."
      actions={
        <>
          <nav className="hk-seg" aria-label="Langue">
            {LANGS.map((l) => (
              <Link key={l || 'all'} href={qs({ lang: l, page: '' })} aria-current={l === lang ? 'true' : undefined} prefetch={false}>
                {l ? l.toUpperCase() : 'Toutes'}
              </Link>
            ))}
          </nav>
          <a className="hk-actions__btn" href={`/api/os/linking/export?kind=weak${lang ? `&lang=${lang}` : ''}`}>
            <Download size={15} aria-hidden /> Pages faibles (CSV)
          </a>
          <a className="hk-actions__btn" href="/api/os/linking/export?kind=registry">
            <Download size={15} aria-hidden /> Registre (CSV)
          </a>
        </>
      }
    >
      <MetricGrid
        metrics={[
          { id: 'active', label: 'Liens contextuels actifs', value: d.registry.active, state: 'measured', source: 'Registre du maillage', href: '/admin/collections/internal-links?where[status][in]=auto,manual', note: `FR ${nf(d.registry.byLanguage.fr ?? 0)} · EN ${nf(d.registry.byLanguage.en ?? 0)} · AR ${nf(d.registry.byLanguage.ar ?? 0)}` },
          { id: 'manual', label: 'Liens gérés à la main', value: d.registry.byStatus.manual ?? 0, state: 'measured', source: 'Registre du maillage', href: '/admin/collections/internal-links?where[status][equals]=manual', note: 'Jamais écrasés par le recalcul' },
          { id: 'suggested', label: 'Suggestions à valider', value: d.registry.byStatus.suggested ?? 0, state: 'measured', source: 'Registre du maillage', href: '/admin/collections/internal-links?where[status][equals]=suggested', tone: 'accent' },
          { id: 'disabled', label: 'Liens désactivés', value: d.registry.byStatus.disabled ?? 0, state: 'measured', source: 'Registre du maillage', href: '/admin/collections/internal-links?where[status][equals]=disabled' },
          { id: 'orphans', label: 'Pages sans lien entrant (CMS)', value: cmsOrphans, state: 'measured', source: 'Graphe du CMS', href: '#cms', tone: cmsOrphans ? 'danger' : 'success' },
          { id: 'weak', label: 'Pages faiblement liées (< 3)', value: measuredPages ? d.pages.weakTotal : null, state: measuredPages ? 'measured' : 'unavailable', source: 'Pages servies (Indexation Manager)', href: '#faibles', note: measuredPages ? `Sur ${nf(d.pages.analysed)} pages analysées` : 'Analyse des pages pas encore effectuée dans cet environnement.' },
          { id: 'broken', label: 'Liens vers une page non publiée', value: cmsBroken, state: 'measured', source: 'Graphe du CMS', href: '#cms', tone: cmsBroken ? 'danger' : 'success' },
          { id: 'redirected', label: 'Pages en redirection ou en erreur', value: measuredPages ? d.pages.redirected + d.pages.broken : null, state: measuredPages ? 'measured' : 'unavailable', source: 'Statut HTTP (Indexation Manager)', href: '/admin/collections/index-urls?where[httpStatus][greater_than_equal]=300' },
        ]}
      />

      <div className="hk-grid hk-grid--2" style={{ alignItems: 'start' }}>
        <Section id="distribution" title="Répartition des liens entrants par page" icon={<Network size={18} aria-hidden />}>
          <div className="hk-card">
            {measuredPages ? (
              <table className="hk-table">
                <tbody>
                  {d.pages.distribution.map((b) => (
                    <tr key={b.label}>
                      <th scope="row" style={{ width: 70, position: 'static', textTransform: 'none' }}>
                        {b.label}
                      </th>
                      <td style={{ width: '100%' }}>
                        <Bar value={b.count} max={maxBucket} label={`${b.label} lien(s) entrant(s)`} />
                      </td>
                      <td className="hk-table__num">{nf(b.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="hk-empty">Pas encore de données : l’analyse des pages servies n’a pas tourné dans cet environnement.</p>
            )}
            <p className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)', margin: '10px 0 0' }}>
              Profondeur de clic : mesurée par le crawl d’audit (reports/AUDIT-MAILLAGE-2026-12-14.md), pas encore calculée en continu par Hooked OS.
            </p>
          </div>
        </Section>

        <Section id="relations" title="Relations entre types de pages" icon={<ArrowRightLeft size={18} aria-hidden />}>
          <div className="hk-scroll-x">
            <table className="hk-table">
              <caption className="hk-muted" style={{ captionSide: 'bottom', padding: 8, fontSize: 'var(--hk-text-xs)', textAlign: 'start' }}>
                Lignes : type de la page source. Colonnes : type de la page cible. Liens actifs du registre, toutes langues.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Source → cible</th>
                  {d.matrix.types.map((t) => (
                    <th key={t} scope="col" className="hk-table__num">
                      {COLLECTION_LABEL[t]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {d.matrix.rows.map((r) => (
                  <tr key={r.src}>
                    <th scope="row" style={{ position: 'static', textTransform: 'none' }}>
                      {COLLECTION_LABEL[r.src]}
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={i} className="hk-table__num" style={{ background: c ? `rgb(122 60 255 / ${Math.round((c / maxCell) * 35) + 4}%)` : undefined }}>
                        {c ? nf(c) : '·'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>

      <Section
        id="faibles"
        title={`Pages faiblement liées à renforcer${measuredPages ? ` (${nf(d.pages.weakTotal)})` : ''}`}
        icon={<TriangleAlert size={18} aria-hidden />}
        aside={
          d.pages.sections.length > 0 && (
            <nav className="hk-filters" aria-label="Section">
              <Link className="hk-badge" data-tone={!section ? 'accent' : undefined} href={qs({ section: '', page: '' })} prefetch={false}>
                Toutes
              </Link>
              {d.pages.sections.map((s) => (
                <Link key={s} className="hk-badge" data-tone={s === section ? 'accent' : undefined} href={qs({ section: s, page: '' })} prefetch={false}>
                  {s}
                </Link>
              ))}
            </nav>
          )
        }
      >
        {d.pages.weak.length ? (
          <>
            <div className="hk-scroll-x">
              <table className="hk-table">
                <thead>
                  <tr>
                    <th scope="col">Page</th>
                    <th scope="col">Langue</th>
                    <th scope="col">Section</th>
                    <th scope="col" className="hk-table__num">
                      Liens entrants
                    </th>
                    <th scope="col">Action proposée</th>
                  </tr>
                </thead>
                <tbody>
                  {d.pages.weak.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <a href={u.url} target="_blank" rel="noopener">
                          {u.path}
                        </a>
                        {u.title && <div className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)' }}>{u.title}</div>}
                      </td>
                      <td>{(u.locale ?? '').toUpperCase()}</td>
                      <td>{u.section ?? '—'}</td>
                      <td className="hk-table__num">{u.internalLinksIn === 0 ? <Badge tone="danger">0</Badge> : nf(u.internalLinksIn ?? 0)}</td>
                      <td className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)' }}>
                        Ajouter des liens contextuels depuis les pages de même service, ville ou secteur (registre, statut manuel)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {d.pages.pages > 1 && (
              <nav className="hk-filters" aria-label="Pagination" style={{ marginTop: 12 }}>
                {d.pages.page > 1 && (
                  <Link className="hk-actions__btn" href={qs({ page: d.pages.page - 1 })} prefetch={false}>
                    Précédent
                  </Link>
                )}
                <span className="hk-muted">
                  Page {d.pages.page} / {d.pages.pages}
                </span>
                {d.pages.page < d.pages.pages && (
                  <Link className="hk-actions__btn" href={qs({ page: d.pages.page + 1 })} prefetch={false}>
                    Suivant
                  </Link>
                )}
              </nav>
            )}
          </>
        ) : (
          <p className="hk-empty">{measuredPages ? 'Aucune page sous le seuil de 3 liens entrants pour ce filtre.' : 'Pas encore de données dans cet environnement.'}</p>
        )}
      </Section>

      <div className="hk-grid hk-grid--2" style={{ alignItems: 'start' }}>
        <Section id="ancres" title="Ancres" icon={<Anchor size={18} aria-hidden />}>
          <div className="hk-scroll-x">
            <table className="hk-table">
              <thead>
                <tr>
                  <th scope="col">Ancre la plus utilisée</th>
                  <th scope="col" className="hk-table__num">
                    Liens
                  </th>
                </tr>
              </thead>
              <tbody>
                {d.anchors.top.map(([a, n]) => (
                  <tr key={a}>
                    <td>{a}</td>
                    <td className="hk-table__num">{nf(n)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)' }}>
            {nf(d.anchors.distinct)} ancres distinctes · {d.anchors.generic ? <Badge tone="warning">{d.anchors.generic} ancre(s) génériques</Badge> : 'aucune ancre générique (« cliquez ici », « en savoir plus »)'}
          </p>
        </Section>

        <Section id="regles" title="Liens par règle" icon={<Network size={18} aria-hidden />}>
          <div className="hk-card">
            <table className="hk-table">
              <tbody>
                {d.registry.byRule.map((r) => (
                  <tr key={r.rule}>
                    <td>{r.label}</td>
                    <td style={{ width: '40%' }}>
                      <Bar value={r.count} max={d.registry.byRule[0]?.count ?? 1} label={r.label} />
                    </td>
                    <td className="hk-table__num">{nf(r.count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>

      <Section id="cms" title="Contrôles du graphe du CMS" icon={<TriangleAlert size={18} aria-hidden />}>
        <div className="hk-grid">
          {Object.entries(d.cms.byLanguage).map(([l, v]) => (
            <div key={l} className="hk-card">
              <div className="hk-card__label">{l.toUpperCase()}</div>
              <dl className="hk-dl">
                <dt>Liens actifs</dt>
                <dd>{nf(v.links)}</dd>
                <dt>Sans lien entrant</dt>
                <dd>{v.orphans.length ? <Badge tone="danger">{v.orphans.length}</Badge> : '0'}</dd>
                <dt>Liens sortants excessifs</dt>
                <dd>{v.excessive.length ? <Badge tone="warning">{v.excessive.length}</Badge> : '0'}</dd>
                <dt>Vers une page non publiée</dt>
                <dd>{v.broken.length ? <Badge tone="danger">{v.broken.length}</Badge> : '0'}</dd>
              </dl>
              {[...v.orphans, ...v.broken].length > 0 && (
                <details style={{ marginTop: 8 }}>
                  <summary className="hk-link">Voir les pages concernées</summary>
                  <ul style={{ fontSize: 'var(--hk-text-xs)', paddingInlineStart: 18 }}>
                    {[...v.orphans, ...v.broken].slice(0, 40).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          ))}
        </div>
        <p className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)' }}>
          {cmsExcessive} page(s) au-delà de la limite de liens sortants. Graphe calculé sur {nf(d.cms.nodes)} pages publiées du CMS.
        </p>
      </Section>

      <Section id="historique" title="Avant / après les recalculs du graphe" icon={<GitCompareArrows size={18} aria-hidden />}>
        <div className="hk-scroll-x">
          <table className="hk-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col" className="hk-table__num">
                  Avant
                </th>
                <th scope="col" className="hk-table__num">
                  Après
                </th>
                <th scope="col" className="hk-table__num">
                  Ajoutés
                </th>
                <th scope="col" className="hk-table__num">
                  Retirés
                </th>
                <th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {d.recalculations.map((r) => (
                <tr key={r.date}>
                  <td>{formatDate(r.date, false)}</td>
                  <td className="hk-table__num">{nf(r.before)}</td>
                  <td className="hk-table__num">{nf(r.after)}</td>
                  <td className="hk-table__num">+{nf(r.added)}</td>
                  <td className="hk-table__num">−{nf(r.removed)}</td>
                  <td className="hk-muted">{r.source} (production)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </OsPage>
  )
}
