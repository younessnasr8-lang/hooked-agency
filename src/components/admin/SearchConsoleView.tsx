import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { hasRole, type Role } from '@/access/roles'
import { searchConsoleDashboard, type Lang } from '@/lib/searchconsole/dashboard'
import { SearchConsoleSync } from './SearchConsoleActions'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginBottom: 16, overflowX: 'auto' }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, whiteSpace: 'nowrap' }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top' }
const nf = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 0 })
const pct = (n: number) => `${(n * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %`
const pos = (n: number | null) => (n == null ? '—' : n.toLocaleString('fr-FR', { maximumFractionDigits: 1 }))
const LANGS: { v: Lang; l: string }[] = [
  { v: 'all', l: 'Toutes les langues' },
  { v: 'fr', l: 'Français' },
  { v: 'en', l: 'English' },
  { v: 'ar', l: 'العربية' },
]
const PERIODS = [7, 28, 90, 180, 486]
const KIND: Record<string, string> = { home: 'Accueil', service: 'Service', local: 'Service × ville', city: 'Ville', sector: 'Secteur', page: 'Page', post: 'Article', case: 'Étude de cas', other: 'Autre' }

type M = { key: string; clicks: number; impressions: number; ctr: number; position: number | null }

function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div style={{ ...box, padding: 12, marginBottom: 0 }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
      {hint && <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{hint}</div>}
    </div>
  )
}

function Table({ title, rows, label, first, extra, limit = 25, id }: { title: string; rows: (M & Record<string, unknown>)[]; label: string; first?: (r: M & Record<string, unknown>) => React.ReactNode; extra?: { h: string; c: (r: M & Record<string, unknown>) => React.ReactNode }[]; limit?: number; id?: string }) {
  return (
    <div style={box} id={id}>
      <h3 style={{ margin: '0 0 8px' }}>{title}</h3>
      {!rows.length ? (
        <p style={{ opacity: 0.6, margin: 0 }}>Aucune donnée sur la période.</p>
      ) : (
        <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
          <thead>
            <tr>
              <th style={th}>{label}</th>
              {extra?.map((e) => (
                <th key={e.h} style={th}>
                  {e.h}
                </th>
              ))}
              <th style={th}>Clics</th>
              <th style={th}>Impressions</th>
              <th style={th}>CTR</th>
              <th style={th}>Position</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, limit).map((r) => (
              <tr key={r.key}>
                <td style={{ ...td, wordBreak: 'break-all' }}>{first ? first(r) : r.key}</td>
                {extra?.map((e) => (
                  <td key={e.h} style={td}>
                    {e.c(r)}
                  </td>
                ))}
                <td style={td}>{nf(r.clicks)}</td>
                <td style={td}>{nf(r.impressions)}</td>
                <td style={td}>{pct(r.ctr)}</td>
                <td style={td}>{pos(r.position)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

/** Courbe quotidienne des impressions par langue (barres empilées, sans bibliothèque). */
function Daily({ data }: { data: { day: string; locale: string; impressions: number; clicks: number }[] }) {
  const days = [...new Set(data.map((d) => d.day))].sort()
  if (!days.length) return null
  const color: Record<string, string> = { fr: '#333498', en: '#6236F5', ar: '#0ea5e9', autre: '#9ca3af' }
  const by = (day: string) => data.filter((d) => d.day === day)
  const max = Math.max(1, ...days.map((d) => by(d).reduce((s, x) => s + x.impressions, 0)))
  return (
    <div style={box}>
      <h3 style={{ margin: 0 }}>Impressions par jour et par langue</h3>
      <div style={{ fontSize: 12, opacity: 0.7, margin: '4px 0' }}>
        {Object.entries(color).map(([k, c]) => (
          <span key={k} style={{ marginInlineEnd: 12 }}>
            <span aria-hidden="true" style={{ display: 'inline-block', width: 10, height: 10, background: c, borderRadius: 2, marginInlineEnd: 4 }} />
            {k.toUpperCase()}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 140 }} role="img" aria-label="Impressions par jour">
        {days.map((day) => {
          const list = by(day)
          const tot = list.reduce((s, x) => s + x.impressions, 0)
          return (
            <div key={day} title={`${day} : ${tot} impressions, ${list.reduce((s, x) => s + x.clicks, 0)} clics`} style={{ flex: 1, height: `${(tot / max) * 100}%`, display: 'flex', flexDirection: 'column-reverse' }}>
              {list.map((x) => (
                <div key={x.locale} style={{ height: `${tot ? (x.impressions / tot) * 100 : 0}%`, background: color[x.locale] ?? '#9ca3af' }} />
              ))}
            </div>
          )
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, opacity: 0.6 }}>
        <span>{days[0]}</span>
        <span>{days.at(-1)}</span>
      </div>
    </div>
  )
}

const link = (href: string | null | undefined, text: React.ReactNode) => (href ? <a href={href}>{text}</a> : text)
const delta = (a: number, b: number) => (b ? `${a >= b ? '+' : ''}${Math.round(((a - b) / b) * 100)} % vs période précédente` : 'période précédente sans données')

/** Hooked OS → Search Console : performances réelles FR / EN / AR par page, service, ville, langue et pays. */
export async function SearchConsoleView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const allowed = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')
  const canAct = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')
  const isAdmin = hasRole(req.user as { roles?: Role[] }, 'admin')
  const sp = (searchParams ?? {}) as Record<string, string | undefined>
  const lang = (['all', 'fr', 'en', 'ar'].includes(sp.lang ?? '') ? sp.lang : 'all') as Lang
  const days = PERIODS.includes(Number(sp.days)) ? Number(sp.days) : 28
  const d = allowed ? await searchConsoleDashboard(req.payload, { lang, days }) : null
  const grid = (min: number): React.CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 12, marginBottom: 16 })
  const href = (l: Lang, n: number) => `/admin/search-console?lang=${l}&days=${n}`
  const pill = (active: boolean): React.CSSProperties => ({ padding: '4px 10px', borderRadius: 999, border: '1px solid var(--theme-elevation-250)', textDecoration: 'none', fontWeight: active ? 700 : 400, background: active ? 'var(--theme-elevation-100)' : 'transparent' })
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Search Console</h1>
        {!d ? (
          <p>Accès réservé aux rôles administrateur, SEO et analyste.</p>
        ) : (
          <>
            <p style={{ opacity: 0.75, marginTop: 0, maxWidth: 1000 }}>
              Données réelles de Google Search Console ({d.status.site ?? 'propriété non configurée'}), importées chaque jour par l’API en lecture seule. Clics, impressions, CTR et position
              moyenne pondérée, comme dans Search Console. Les totaux par page incluent les requêtes anonymisées par Google ; les tableaux par requête ne les incluent pas.
            </p>
            <div style={box}>
              <div>
                <strong>Connexion : {d.status.configured ? 'active' : 'non configurée'}</strong>
                {d.status.serviceAccount ? ` · identifiant : ${d.status.serviceAccount}` : ''}
              </div>
              <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>
                Données en base : {d.status.first ? `${d.status.first} → ${d.status.last}` : 'aucune'} · {nf(d.status.rows)} lignes · synchronisation automatique chaque jour à 05:50 UTC
              </div>
              {d.status.runs[0] && (
                <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>
                  Dernière synchronisation : {new Date(d.status.runs[0].createdAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} — {d.status.runs[0].status} — {d.status.runs[0].message}
                </div>
              )}
              <div style={{ fontSize: 12, marginTop: 8 }}>
                Connexion OAuth (lecture seule, webmasters.readonly) :{' '}
                <strong>
                  {d.status.oauth.status === 'connected'
                    ? `connectée${d.status.oauth.permissionLevel ? ` — niveau ${d.status.oauth.permissionLevel}` : ''}`
                    : d.status.oauth.status === 'reauth-required'
                      ? 'reconnexion nécessaire'
                      : d.status.oauth.status === 'error'
                        ? 'erreur'
                        : 'non connectée'}
                </strong>
                {d.status.oauth.connectedAt ? ` depuis le ${new Date(d.status.oauth.connectedAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}` : ''}
                {d.status.oauth.lastError ? ` · ${d.status.oauth.lastError}` : ''}
                {!d.status.oauth.clientReady && ' · client OAuth non déposé sur le serveur'}
              </div>
              {sp.gsc && <div style={{ fontSize: 12, marginTop: 4 }}>Retour de Google : {sp.gsc}</div>}
              {isAdmin && d.status.oauth.clientReady && d.status.oauth.status !== 'connected' && (
                <div style={{ marginTop: 8 }}>
                  <a className="btn btn--style-primary btn--size-small" href="/api/search-performance/gsc-oauth/connect">
                    Connecter Search Console (lecture seule)
                  </a>
                </div>
              )}
              {canAct && <SearchConsoleSync connected={d.status.oauth.status === 'connected'} admin={isAdmin} />}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              {LANGS.map((l) => (
                <a key={l.v} href={href(l.v, days)} style={pill(l.v === lang)} lang={l.v === 'ar' ? 'ar' : undefined}>
                  {l.l}
                </a>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {PERIODS.map((n) => (
                <a key={n} href={href(lang, n)} style={pill(n === days)}>
                  {n === 486 ? 'Tout l’historique (16 mois)' : `${n} jours`}
                </a>
              ))}
            </div>

            {d.empty ? (
              <div style={box}>
                <p style={{ margin: 0 }}>Aucune donnée importée pour l’instant. La première synchronisation importe tout l’historique disponible chez Google (16 mois au maximum).</p>
              </div>
            ) : (
              <>
                <p style={{ fontSize: 12, opacity: 0.7 }}>
                  Période : {d.period.start} → {d.period.end} (dernier jour finalisé par Google). Comparaison : {d.period.prevStart} → {d.period.prevEnd}.
                </p>
                <div style={grid(170)}>
                  <Kpi label="Clics" value={nf(d.total.clicks)} hint={delta(d.total.clicks, d.prev.clicks)} />
                  <Kpi label="Impressions" value={nf(d.total.impressions)} hint={delta(d.total.impressions, d.prev.impressions)} />
                  <Kpi label="CTR moyen" value={pct(d.total.ctr)} hint={`précédent : ${pct(d.prev.ctr)}`} />
                  <Kpi label="Position moyenne" value={pos(d.total.position)} hint={`précédente : ${pos(d.prev.position)}`} />
                </div>
                <Daily data={d.daily} />
                <div style={grid(420)}>
                  <Table title="Par langue (toutes langues)" label="Langue" rows={d.byLocale} first={(r) => <a href={href(r.key as Lang, days)}>{r.key.toUpperCase()}</a>} />
                  <Table title="Par type de page" label="Type" rows={d.byKind} first={(r) => KIND[r.key] ?? r.key} />
                  <Table title="Par pays" label="Pays (ISO 3166)" rows={d.byCountry} limit={15} />
                  <Table title="Par appareil" label="Appareil" rows={d.byDevice} />
                </div>
                <div style={grid(420)}>
                  <Table title="Par service" label="Service" rows={d.byService} first={(r) => <a href={`/admin/collections/services/${r.id}`}>{String(r.key ?? r.id)}</a>} />
                  <Table title="Par ville" label="Ville" rows={d.byCity} first={(r) => <a href={`/admin/collections/cities/${r.id}`}>{String(r.key ?? r.id)}</a>} />
                </div>
                <Table
                  id="pages"
                  title="Pages"
                  label="Page"
                  rows={d.pages}
                  limit={100}
                  first={(r) => (
                    <a href={`https://hookeddigitalagency.com${encodeURI(r.key)}`} target="_blank" rel="noreferrer" dir="auto">
                      {r.key}
                    </a>
                  )}
                  extra={[
                    { h: 'Type', c: (r) => KIND[String(r.kind)] ?? String(r.kind ?? '') },
                    { h: 'Éditeur SEO', c: (r) => link(r.edit as string | null, 'Modifier') },
                  ]}
                />
                <Table id="queries" title="Requêtes et positions" label="Requête" rows={d.queries} limit={100} first={(r) => <span dir="auto">{r.key}</span>} extra={[{ h: 'Langue', c: (r) => String(r.locale ?? '').toUpperCase() }, { h: 'Pages', c: (r) => String(r.pages) }]} />

                <div style={box} id="cannibalisation">
                  <h3 style={{ margin: '0 0 4px' }}>Cannibalisation détectée</h3>
                  <p style={{ fontSize: 12, opacity: 0.7, marginTop: 0 }}>Même requête, au moins deux pages qui reçoivent chacune 20 % ou plus des impressions (10 impressions minimum sur la période).</p>
                  {!d.cannibals.length ? (
                    <p style={{ opacity: 0.6, margin: 0 }}>Aucun cas sur la période.</p>
                  ) : (
                    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
                      <thead>
                        <tr>
                          <th style={th}>Requête</th>
                          <th style={th}>Impressions</th>
                          <th style={th}>Pages en concurrence (part, position)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {d.cannibals.map((c) => (
                          <tr key={c.query}>
                            <td style={td} dir="auto">
                              {c.query}
                            </td>
                            <td style={td}>{nf(c.impressions)}</td>
                            <td style={td}>
                              {c.pages.map((p) => (
                                <div key={p.path} dir="auto">
                                  {p.path} — {pct(p.share)}, pos. {pos(p.position)} {p.edit && <a href={p.edit}>(modifier)</a>}
                                </div>
                              ))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                <div style={box} id="recommandations">
                  <h3 style={{ margin: '0 0 4px' }}>Recommandations fondées sur les données</h3>
                  <p style={{ fontSize: 12, opacity: 0.7, marginTop: 0 }}>Calculées à partir des clics, impressions et positions réels de la période. À valider par une personne avant toute modification.</p>
                  {!d.recos.length ? (
                    <p style={{ opacity: 0.6, margin: 0 }}>Pas assez de données pour une recommandation.</p>
                  ) : (
                    <ol style={{ margin: 0, paddingInlineStart: 20, fontSize: 13 }}>
                      {d.recos.map((r, i) => (
                        <li key={i} style={{ marginBottom: 6 }}>
                          <strong dir="auto">{r.path}</strong> — {r.text} {r.edit && <a href={r.edit}>Ouvrir l’éditeur SEO</a>}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </>
            )}

            <div style={box} id="sitemaps">
              <h3 style={{ margin: '0 0 8px' }}>Sitemaps connus de Google</h3>
              {!d.status.sitemaps ? (
                <p style={{ opacity: 0.6, margin: 0 }}>Pas encore relevé (au prochain passage de synchronisation).</p>
              ) : (
                <>
                  <p style={{ fontSize: 12, opacity: 0.7, marginTop: 0 }}>Relevé le {new Date(d.status.sitemaps.checkedAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}. Soumission : faite dans Search Console (le compte de service n’a pas ce droit).</p>
                  <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
                    <thead>
                      <tr>
                        <th style={th}>Sitemap</th>
                        <th style={th}>Soumis le</th>
                        <th style={th}>Lu par Google le</th>
                        <th style={th}>URL envoyées</th>
                        <th style={th}>Erreurs</th>
                        <th style={th}>Avertissements</th>
                      </tr>
                    </thead>
                    <tbody>
                      {d.status.sitemaps.list.map((s) => (
                        <tr key={s.path}>
                          <td style={td}>{s.path}</td>
                          <td style={td}>{s.lastSubmitted?.slice(0, 10) ?? '—'}</td>
                          <td style={td}>{s.lastDownloaded?.slice(0, 10) ?? '—'}{s.isPending ? ' (en attente)' : ''}</td>
                          <td style={td}>{s.contents?.map((c) => `${c.submitted ?? 0} ${c.type ?? ''}`).join(', ') || '—'}</td>
                          <td style={td}>{s.errors ?? 0}</td>
                          <td style={td}>{s.warnings ?? 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!d.status.sitemaps.list.length && <p style={{ margin: 0 }}>{d.status.sitemaps.message}</p>}
                </>
              )}
            </div>

            <div style={box}>
              <h3 style={{ margin: '0 0 8px' }}>Indexation par langue (URL Inspection)</h3>
              <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr>
                    <th style={th}>Langue</th>
                    <th style={th}>Statut Google</th>
                    <th style={th}>URL</th>
                  </tr>
                </thead>
                <tbody>
                  {d.status.indexation.map((r) => (
                    <tr key={`${r.locale}-${r.status}`}>
                      <td style={td}>{(r.locale ?? '—').toUpperCase()}</td>
                      <td style={td}>{r.status ?? '—'}</td>
                      <td style={td}>{nf(r.n)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>
                Détail et actions par URL : <a href="/admin/indexation">Indexation Manager</a>.
              </p>
            </div>
          </>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}
