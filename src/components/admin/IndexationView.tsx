import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { hasRole, type Role } from '@/access/roles'
import { indexationDashboard } from '@/lib/indexation/dashboard'
import { IndexationRowActions, IndexationTools } from './IndexationActions'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginBottom: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, whiteSpace: 'nowrap' }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top' }
const date = (v?: string | null) => (v ? new Date(v).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—')
const STATUS: Record<string, string> = {
  pending: 'En attente',
  indexed: 'Indexée',
  discovered: 'Découverte, non indexée',
  crawled: 'Explorée, non indexée',
  'not-indexed': 'Non indexée',
  error: 'Erreur',
}
const ENGINE: Record<string, string> = { indexnow: 'IndexNow', 'google-sitemap': 'Google · sitemap', 'google-inspection': 'Google · inspection', 'google-manual': 'Google · demande manuelle', bing: 'Bing', run: 'Passage' }

function Kpi({ label, value, hint, tone }: { label: string; value: string | number; hint?: string; tone?: string }) {
  return (
    <div style={{ ...box, padding: 12, marginBottom: 0, borderColor: tone ?? 'var(--theme-elevation-150)' }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
      {hint && <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{hint}</div>}
    </div>
  )
}

function Dot({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginInlineEnd: 16 }}>
      <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 5, background: ok ? '#16a34a' : '#d97706' }} />
      {label} : <strong>{ok ? 'connecté' : 'non configuré'}</strong>
    </span>
  )
}

/** Courbe des pages indexées / total, un point par jour (barres, sans bibliothèque). */
function History({ data }: { data: { day: string; total: number; indexed: number }[] }) {
  if (!data.length) return <p style={{ opacity: 0.6, margin: 0 }}>Aucun passage enregistré.</p>
  const max = Math.max(1, ...data.map((d) => d.total))
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 110, marginTop: 8 }} role="img" aria-label="Pages indexées par jour">
      {data.map((d) => (
        <div key={d.day} title={`${d.day} : ${d.indexed} indexées sur ${d.total}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', height: '100%' }}>
          <div style={{ width: '100%', height: `${(d.total / max) * 100}%`, background: 'var(--theme-elevation-150)', borderRadius: 3, display: 'flex', alignItems: 'flex-end' }}>
            <div style={{ width: '100%', height: `${d.total ? (d.indexed / d.total) * 100 : 0}%`, background: '#6236F5', borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 9, opacity: 0.6, marginTop: 2 }}>{d.day.slice(5)}</div>
        </div>
      ))}
    </div>
  )
}

/** Hooked OS → Indexation : état réel de l'indexation Google, IndexNow, anomalies et demandes manuelles. */
export async function IndexationView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const allowed = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')
  const canAct = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')
  const d = allowed ? await indexationDashboard(req.payload) : null
  const grid = (min: number): React.CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 12, marginBottom: 16 })
  const t = d?.totals
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Indexation Manager</h1>
        {!d || !t ? (
          <p>Accès réservé aux rôles administrateur, SEO et analyste.</p>
        ) : (
          <>
            <p style={{ opacity: 0.75, marginTop: 0, maxWidth: 1000 }}>
              Toutes les URL publiques du sitemap ({d.site}) en FR, EN et AR. Une page n’est comptée « indexée » que si l’API URL Inspection de Google le confirme.
              Méthodes officielles uniquement : Search Console (sitemap, inspection), IndexNow, demandes manuelles faites par une personne. Passage automatique chaque nuit sur le serveur,
              et contrôle rapide quelques minutes après chaque publication.
            </p>
            <div style={{ ...box, background: d.mode === 'live' ? 'transparent' : 'var(--theme-warning-50, #fff7ed)' }}>
              <div style={{ marginBottom: 8 }}>
                <strong>Mode : {d.mode === 'live' ? 'production (soumissions réelles)' : 'simulation'}</strong> — {d.modeReason}
              </div>
              <Dot ok={d.connections.gsc} label={`Search Console${d.connections.gscSite ? ` (${d.connections.gscSite})` : ''}`} />
              <Dot ok={d.connections.indexNow} label="IndexNow" />
              <Dot ok={d.connections.bing} label="Bing Webmaster" />
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>
                Quota d’inspection utilisé : {d.connections.inspectionsPerDay} URL par jour au maximum (limite Google : 2 000). {d.connections.gscAccount ? `Compte de service : ${d.connections.gscAccount}.` : ''}
              </div>
            </div>

            <div style={grid(165)}>
              <Kpi label="URL publiques" value={t.total} hint={d.byLocale.map((l) => `${l.locale.toUpperCase()} ${l.total}`).join(' · ')} />
              <Kpi label="Indexées (observé)" value={t.indexed} hint={d.byLocale.map((l) => `${l.locale.toUpperCase()} ${l.indexed}`).join(' · ')} tone="#16a34a" />
              <Kpi label="Non indexées" value={t.notIndexed} />
              <Kpi label="En attente de vérification" value={t.pending} />
              <Kpi label="Découvertes, non indexées" value={t.discovered} />
              <Kpi label="Explorées, non indexées" value={t.crawled} />
              <Kpi label="Erreurs d’indexation" value={t.googleErrors} hint={`${t.blocking} URL avec anomalie bloquante`} tone={t.googleErrors + t.blocking ? '#dc2626' : undefined} />
              <Kpi label="Dernière exploration Google" value={d.lastCrawl ? date(d.lastCrawl) : '—'} />
              <Kpi label="IndexNow" value={d.lastIndexNow ? (d.lastIndexNow.simulated ? 'simulation' : d.lastIndexNow.ok ? 'OK' : 'échec') : '—'} hint={d.lastIndexNow ? `${date(d.lastIndexNow.at)} · ${d.lastIndexNow.message}` : 'aucune soumission'} />
            </div>

            {canAct && (
              <div style={box}>
                <h3 style={{ margin: '0 0 8px' }}>Actions</h3>
                <IndexationTools urls={d.urls.map((u) => ({ url: u.url, path: u.path }))} />
              </div>
            )}

            <div style={grid(420)}>
              <div style={box}>
                <h3 style={{ margin: 0 }}>Pages indexées par jour</h3>
                <History data={d.history} />
              </div>
              <div style={box}>
                <h3 style={{ margin: '0 0 8px' }}>Anomalies techniques détectées</h3>
                {d.issueCounts.length === 0 ? (
                  <p style={{ opacity: 0.6, margin: 0 }}>Aucune anomalie.</p>
                ) : (
                  <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                    <tbody>
                      {d.issueCounts.map((i) => (
                        <tr key={`${i.severity}${i.label}`}>
                          <td style={td}>{i.severity === 'blocking' ? '⛔' : '⚠'} {i.label}</td>
                          <td style={{ ...td, textAlign: 'end', fontWeight: 600 }}>{i.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            <h2>File des demandes d’indexation manuelles (Search Console)</h2>
            <p style={{ fontSize: 13, opacity: 0.75, marginTop: 0 }}>
              Google n’offre pas d’API pour « Demander une indexation » sur des pages commerciales : une personne le fait dans Search Console (Inspection de l’URL → Demander une indexation),
              environ {d.connections.manualPerDay} par jour au plus (limite non publiée par Google), dans l’ordre ci-dessous, puis clique « Demande faite ». Les pages avec une anomalie bloquante n’y figurent pas : il faut d’abord les corriger.
            </p>
            <div style={box}>
              {d.manualQueue.length === 0 ? (
                <p style={{ opacity: 0.6, margin: 0 }}>Aucune demande à faire.</p>
              ) : (
                <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={th}>#</th>
                      <th style={th}>Page</th>
                      <th style={th}>Statut Google</th>
                      <th style={th}>Diagnostic</th>
                      {canAct && <th style={th}>Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {d.manualQueue.map((u, n) => (
                      <tr key={u.id} style={n < d.connections.manualPerDay ? { fontWeight: 500 } : { opacity: 0.75 }}>
                        <td style={td}>{n + 1}</td>
                        <td style={{ ...td, wordBreak: 'break-all' }}><a href={u.url} target="_blank" rel="noreferrer">{u.path}</a></td>
                        <td style={td}>{STATUS[u.googleStatus ?? ''] ?? '—'}</td>
                        <td style={{ ...td, maxWidth: 420 }}>{u.diagnosis}</td>
                        {canAct && <td style={td}><IndexationRowActions url={u.url} id={u.id} manual /></td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <h2>Pages non indexées et causes</h2>
            <div style={box}>
              {d.notIndexed.length === 0 ? (
                <p style={{ opacity: 0.6, margin: 0 }}>{t.pending === t.total ? 'Aucune inspection Google encore effectuée.' : 'Aucune page non indexée parmi les URL inspectées.'}</p>
              ) : (
                <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={th}>Page</th>
                      <th style={th}>État Google</th>
                      <th style={th}>Dernière exploration</th>
                      <th style={th}>Diagnostic</th>
                      {canAct && <th style={th}>Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {d.notIndexed.map((u) => (
                      <tr key={u.id}>
                        <td style={{ ...td, wordBreak: 'break-all' }}>{u.path}</td>
                        <td style={td}>{u.googleCoverage ?? STATUS[u.googleStatus ?? '']}</td>
                        <td style={td}>{date(u.googleLastCrawl)}</td>
                        <td style={{ ...td, maxWidth: 420 }}>{u.diagnosis}</td>
                        {canAct && <td style={td}><IndexationRowActions url={u.url} id={u.id} /></td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <h2>Anomalies par page</h2>
            <div style={box}>
              {d.withIssues.length === 0 ? (
                <p style={{ opacity: 0.6, margin: 0 }}>Aucune anomalie.</p>
              ) : (
                <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={th}>Page</th>
                      <th style={th}>HTTP</th>
                      <th style={th}>Liens entrants</th>
                      <th style={th}>Anomalies</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.withIssues.map((u) => (
                      <tr key={u.id}>
                        <td style={{ ...td, wordBreak: 'break-all' }}><a href={`/admin/collections/index-urls/${u.id}`}>{u.path}</a></td>
                        <td style={td}>{u.httpStatus ?? '—'}</td>
                        <td style={td}>{u.internalLinksIn ?? '—'}</td>
                        <td style={td}>{(u.techIssues ?? []).map((i) => `${i.severity === 'blocking' ? '⛔' : '⚠'} ${i.label}`).join(' · ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <h2>Historique des soumissions</h2>
            <div style={box}>
              {d.submissions.length === 0 ? (
                <p style={{ opacity: 0.6, margin: 0 }}>Aucune soumission.</p>
              ) : (
                <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={th}>Date</th>
                      <th style={th}>Moteur</th>
                      <th style={th}>URL</th>
                      <th style={th}>Résultat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.submissions.map((s) => (
                      <tr key={s.id}>
                        <td style={td}>{date(s.createdAt)}</td>
                        <td style={td}>{ENGINE[s.engine] ?? s.engine}{s.simulated ? ' (simulation)' : ''}</td>
                        <td style={td}>{s.urlCount}</td>
                        <td style={td}>{s.ok ? '✔' : '✘'} {s.httpStatus ? `HTTP ${s.httpStatus} · ` : ''}{s.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div style={box}>
              <h3 style={{ margin: '0 0 8px' }}>Derniers passages</h3>
              {d.runs.length === 0 ? <p style={{ opacity: 0.6, margin: 0 }}>Aucun passage.</p> : (
                <ul style={{ margin: 0, paddingInlineStart: 18, fontSize: 13 }}>
                  {d.runs.map((r) => (
                    <li key={r.id}>{date(r.createdAt)} — {r.message}</li>
                  ))}
                </ul>
              )}
            </div>
            <p style={{ fontSize: 12, opacity: 0.6 }}>
              Mis à jour le {date(d.generatedAt)}. Registre : <a href="/admin/collections/index-urls">Indexation : URL</a> · journal : <a href="/admin/collections/index-submissions">Indexation : journal</a> · JSON : <a href="/api/index-urls/dashboard">/api/index-urls/dashboard</a>.
            </p>
          </>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}
