import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { hasRole, type Role } from '@/access/roles'
import { trackingDashboard } from '@/lib/tracking/dashboard'
import { KillSwitch, TestButton, TrackingTools, ValidateScript } from './TrackingActions'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginBottom: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, whiteSpace: 'nowrap' }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top' }
const date = (v?: string | null) => (v ? new Date(v).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—')
const TONE: Record<string, string> = { ok: '#16a34a', warning: '#d97706', error: '#dc2626', 'not-configured': '#9ca3af', unknown: '#9ca3af' }
const STATUS: Record<string, string> = { ok: 'OK', warning: 'Avertissement', error: 'Erreur', 'not-configured': 'Non configurée', unknown: 'Non testée' }
const KIND: Record<string, string> = { test: 'Test', 'server-event': 'Serveur', 'browser-debug': 'Navigateur (test)', 'config-change': 'Configuration', validation: 'Validation', 'kill-switch': 'Coupure' }
const SCRIPT_KIND: Record<string, string> = { 'meta-tag': 'Balise meta', 'external-script': 'Script externe', 'json-ld': 'JSON-LD', 'inline-js': 'JavaScript libre', html: 'HTML libre' }
const REVIEW: Record<string, string> = { validated: '✔ validé', pending: '⏳ à valider', blocked: '⛔ bloqué' }

function Kpi({ label, value, hint, tone }: { label: string; value: string | number; hint?: string; tone?: string }) {
  return (
    <div style={{ ...box, padding: 12, marginBottom: 0, borderColor: tone ?? 'var(--theme-elevation-150)' }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
      {hint && <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{hint}</div>}
    </div>
  )
}

/** Hooked OS → Marketing & Tracking : intégrations, scripts, événements, diagnostic et coupure d'urgence. */
export async function TrackingView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const user = req.user as { roles?: Role[] }
  const allowed = hasRole(user, 'admin', 'analyst', 'seo')
  const canEdit = hasRole(user, 'admin')
  const d = allowed ? await trackingDashboard(req.payload) : null
  const grid = (min: number): React.CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 12, marginBottom: 16 })
  const t = d?.totals
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Marketing, Tracking &amp; Scripts</h1>
        {!d || !t ? (
          <p>Accès réservé aux rôles administrateur, analyste et SEO.</p>
        ) : (
          <>
            <p style={{ opacity: 0.75, marginTop: 0, maxWidth: 1000 }}>
              Environnement : <strong>{d.env}</strong>. Google Tag Manager est le point central du tracking navigateur : une balise « via GTM » n’est jamais chargée une seconde fois par le site.
              Rien n’est chargé avant le consentement (Consent Mode v2, loi 09-08), ni dans Hooked OS, ni sur les pages privées. Aucun secret n’est stocké ici : les jetons d’API restent dans les variables du serveur.
            </p>

            <div style={{ ...box, borderColor: d.killed ? '#dc2626' : 'var(--theme-elevation-150)', background: d.killed ? 'var(--theme-error-50, #fef2f2)' : 'transparent' }}>
              <div style={{ marginBottom: 8 }}>
                <strong>{d.killed ? '⛔ Coupure d’urgence ACTIVE : aucune balise marketing ni script personnalisé chargé.' : 'Coupure d’urgence : inactive.'}</strong>
                {d.killedBy === 'env' && ' (variable serveur TRACKING_KILL_SWITCH=true : à retirer sur le serveur)'}
              </div>
              {d.killedBy !== 'env' && <KillSwitch on={d.killed} canAct={canEdit} />}
              {d.legacy && (
                <p style={{ fontSize: 13, margin: '8px 0 0' }}>
                  ⚠ Intégrations non initialisées : les identifiants des « Paramètres du site » s’appliquent comme avant. « Initialiser les intégrations » les reprend à l’identique dans le module.
                </p>
              )}
            </div>

            <div style={grid(165)}>
              <Kpi label="Balises chargées ici" value={t.tagsLoaded} hint={`${t.viaGtm} via GTM · ${t.tagsLoaded - t.viaGtm} par le site`} />
              <Kpi label="Événements actifs" value={t.eventsEnabled} hint={d.eventsSeeded ? 'bibliothèque en base' : 'valeurs par défaut'} />
              <Kpi label="Scripts actifs validés" value={t.scriptsActive} hint={t.scriptsPending ? `${t.scriptsPending} en attente de validation (non chargés)` : undefined} tone={t.scriptsPending ? '#d97706' : undefined} />
              <Kpi label="Événements serveur (7 j)" value={t.weekServer} />
              <Kpi label="Événements reçus en test (7 j)" value={t.weekBrowser} />
              <Kpi label="Doublons détectés (7 j)" value={t.weekDuplicates} tone={t.weekDuplicates ? '#d97706' : undefined} />
              <Kpi label="Erreurs (7 j)" value={t.weekErrors} tone={t.weekErrors ? '#dc2626' : undefined} />
            </div>

            <div style={box}>
              <h3 style={{ margin: '0 0 8px' }}>Actions</h3>
              <TrackingTools canEdit={canEdit} seeded={!d.legacy && d.integrations.every((i) => i.exists)} eventsSeeded={d.eventsSeeded} />
              <p style={{ fontSize: 12, opacity: 0.7, margin: '8px 0 0' }}>
                Outils de diagnostic des plateformes (gratuits) : <a href="https://tagassistant.google.com" target="_blank" rel="noreferrer">Google Tag Assistant</a> ·{' '}
                <a href="https://analytics.google.com/analytics/web/#/debugview" target="_blank" rel="noreferrer">GA4 DebugView</a> ·{' '}
                <a href="https://business.facebook.com/events_manager2" target="_blank" rel="noreferrer">Meta : Tester les événements</a> ·{' '}
                <a href="https://ads.tiktok.com/i18n/events_manager" target="_blank" rel="noreferrer">TikTok Events Manager</a> ·{' '}
                <a href="https://www.linkedin.com/campaignmanager" target="_blank" rel="noreferrer">LinkedIn Campaign Manager</a> ·{' '}
                <a href="https://ads.microsoft.com" target="_blank" rel="noreferrer">Microsoft Advertising (UET Tag Helper)</a> ·{' '}
                <a href="https://clarity.microsoft.com" target="_blank" rel="noreferrer">Clarity</a>.
              </p>
            </div>

            <h2>Intégrations</h2>
            <div style={box}>
              <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={th}>Intégration</th>
                    <th style={th}>Activée</th>
                    <th style={th}>Production</th>
                    <th style={th}>Test (staging)</th>
                    <th style={th}>Chargée ici</th>
                    <th style={th}>Serveur</th>
                    <th style={th}>État</th>
                    <th style={th}>Dernier test</th>
                    <th style={th}></th>
                  </tr>
                </thead>
                <tbody>
                  {d.integrations.map((i) => (
                    <tr key={i.key}>
                      <td style={td}>{i.id ? <a href={`/admin/collections/tracking-integrations/${i.id}`}>{i.label}</a> : i.label}<div style={{ fontSize: 11, opacity: 0.6, maxWidth: 360 }}>{i.help}</div></td>
                      <td style={td}>{i.exists ? (i.enabled ? 'oui' : 'non') : '—'}</td>
                      <td style={td}><code>{i.productionId ?? '—'}</code></td>
                      <td style={td}><code>{i.stagingId ?? '—'}</code></td>
                      <td style={td}>{i.loadedHere === 'gtm' ? 'via GTM' : i.loadedHere === 'site' ? 'par le site' : '—'}</td>
                      <td style={{ ...td, fontSize: 11 }}>{i.serverEnv.length ? i.serverEnv.map((e) => `${e.present ? '✔' : '·'} ${e.key}`).join(' ') : '—'}</td>
                      <td style={td}><span style={{ color: TONE[i.status] ?? undefined, fontWeight: 600 }}>{STATUS[i.status] ?? i.status}</span>{i.lastCheckMessage && i.status !== 'ok' && <div style={{ fontSize: 11, opacity: 0.75, whiteSpace: 'pre-line', maxWidth: 320 }}>{i.lastCheckMessage}</div>}</td>
                      <td style={td}>{date(i.lastCheckAt)}</td>
                      <td style={td}>{i.exists && <TestButton k={i.key} />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 12, opacity: 0.7, margin: '8px 0 0' }}>
                Modifier : <a href="/admin/collections/tracking-integrations">fiches d’intégration</a> (historique et restauration : onglet « Versions » de chaque fiche) · <a href="/admin/globals/tracking-control">réglages généraux</a>.
              </p>
            </div>

            <h2>Scripts</h2>
            <div style={box}>
              {d.scripts.length === 0 ? (
                <p style={{ opacity: 0.6, margin: 0 }}>Aucun script. <a href="/admin/collections/tracking-scripts/create">Ajouter un script</a> (préférez une intégration native).</p>
              ) : (
                <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={th}>Script</th>
                      <th style={th}>Type</th>
                      <th style={th}>Position</th>
                      <th style={th}>Consentement</th>
                      <th style={th}>Environnements</th>
                      <th style={th}>Actif</th>
                      <th style={th}>Validation</th>
                      <th style={th}>Modifié</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.scripts.map((s) => (
                      <tr key={s.id}>
                        <td style={td}><a href={`/admin/collections/tracking-scripts/${s.id}`}>{s.name}</a></td>
                        <td style={td}>{SCRIPT_KIND[s.kind] ?? s.kind}</td>
                        <td style={td}>{s.position}</td>
                        <td style={td}>{s.consent}</td>
                        <td style={td}>{s.environments.join(', ') || '—'}</td>
                        <td style={td}>{s.active ? 'oui' : 'non'}</td>
                        <td style={td}>{REVIEW[s.reviewStatus] ?? s.reviewStatus} {canEdit && s.reviewStatus === 'pending' && <ValidateScript id={s.id} name={s.name} />}</td>
                        <td style={td}>{date(s.updatedAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <h2>Bibliothèque d’événements</h2>
            <div style={box}>
              <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={th}>Clé</th>
                    <th style={th}>GA4</th>
                    <th style={th}>Meta</th>
                    <th style={th}>TikTok</th>
                    <th style={th}>LinkedIn</th>
                    <th style={th}>Déclencheur</th>
                    <th style={th}>Conversion</th>
                    <th style={th}>Actif</th>
                    <th style={th}>7 j (serveur / test / doublons)</th>
                  </tr>
                </thead>
                <tbody>
                  {d.events.map((e) => (
                    <tr key={e.key} style={e.enabled ? undefined : { opacity: 0.5 }}>
                      <td style={td}><code>{e.key}</code></td>
                      <td style={td}>{e.name}</td>
                      <td style={td}>{e.meta ?? '—'}</td>
                      <td style={td}>{e.tiktok ?? '—'}</td>
                      <td style={td}>{e.linkedin ?? '—'}</td>
                      <td style={td}>{e.trigger}{e.value ? ` : ${e.value}` : ''}</td>
                      <td style={td}>{e.conversion ? 'oui' : 'non'}</td>
                      <td style={td}>{e.enabled ? 'oui' : 'non'}</td>
                      <td style={td}>{e.week.server} / {e.week.browser} / <span style={e.week.dup ? { color: '#d97706', fontWeight: 600 } : undefined}>{e.week.dup}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 12, opacity: 0.7, margin: '8px 0 0' }}>
                Règles : un clic WhatsApp, téléphone ou e-mail n’est jamais un lead ni un lead qualifié ; « Lead » n’est envoyé qu’après l’enregistrement du formulaire par le serveur ; QualifiedLead, Schedule et ConvertedLead
                viennent uniquement des étapes réelles du CRM, une seule fois par lead. Modifier : <a href="/admin/collections/tracking-events">événements</a>.
              </p>
            </div>

            <h2>Activité récente</h2>
            <div style={box}>
              {d.logs.length === 0 ? (
                <p style={{ opacity: 0.6, margin: 0 }}>Aucune activité.</p>
              ) : (
                <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={th}>Date</th>
                      <th style={th}>Type</th>
                      <th style={th}>Intégration / événement</th>
                      <th style={th}>Résultat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.logs.map((l) => (
                      <tr key={l.id}>
                        <td style={td}>{date(l.createdAt)}</td>
                        <td style={td}>{KIND[l.kind] ?? l.kind}</td>
                        <td style={td}>{l.provider ?? l.eventKey ?? '—'}</td>
                        <td style={td}>{l.ok === false ? '✘' : '✔'}{l.duplicate ? ' doublon' : ''}{l.simulated ? ' (simulation)' : ''} {l.message}{l.path ? ` · ${l.path}` : ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <p style={{ fontSize: 12, opacity: 0.6 }}>
              Mis à jour le {date(d.generatedAt)}. Journal complet : <a href="/admin/collections/tracking-logs">Tracking : journal</a> · JSON : <a href="/api/tracking-logs/dashboard">/api/tracking-logs/dashboard</a>.
            </p>
          </>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}
