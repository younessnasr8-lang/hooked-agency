import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { hasRole, type Role } from '@/access/roles'
import { INTEGRATION, RETENTION_DAYS, missingEnv, syncEnabled } from '@/lib/gbp/config'
import { GoogleReviewsActions } from './GoogleReviewsActions'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginBottom: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600 }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top' }
const fmt = (d?: string | null) => (d ? new Date(d).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }) : '—')
const STATUS: Record<string, [string, string]> = {
  connected: ['Connecté', '#16a34a'],
  disconnected: ['Non connecté', '#6b7280'],
  'reauth-required': ['Reconnexion nécessaire', '#d97706'],
  error: ['Erreur', '#dc2626'],
}
const MSG: Record<string, string> = {
  connecte: 'Connexion établie et première synchronisation lancée.',
  'en-attente-approbation-google': 'Connexion non activée : en attente de l’approbation de l’accès API par Google (GBP_SYNC_ENABLED).',
  'autorise-mais-api-indisponible': 'Autorisation Google enregistrée (jeton chiffré), mais l’API n’est pas encore utilisable : accès en attente d’approbation par Google, ou fiche non autorisée. Aucune donnée n’a été lue.',
}

/** Hooked OS → Autorité & Réputation → Avis Google : état de la connexion, journal, actions. Aucun secret affiché. */
export async function GoogleReviewsView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const roles = req.user as { roles?: Role[] }
  const staff = hasRole(roles, 'admin', 'seo', 'editor', 'analyst')
  const admin = hasRole(roles, 'admin')
  const g = staff
    ? ((await req.payload.findGlobal({ slug: 'google-business' as never, overrideAccess: true, depth: 0 })) as unknown as Record<string, string | number | null | undefined>)
    : null
  const runs = staff
    ? (await req.payload.find({ collection: 'integration-runs' as never, where: { integration: { equals: INTEGRATION } } as never, sort: '-createdAt', limit: 15, depth: 0, overrideAccess: true })).docs as unknown as { id: number; createdAt: string; status: string; imported: number; message?: string }[]
    : []
  const counts = staff
    ? {
        api: (await req.payload.count({ collection: 'reviews', where: { source: { equals: 'google-api' } } as never, overrideAccess: true })).totalDocs,
        shown: (await req.payload.count({ collection: 'reviews', where: { and: [{ source: { equals: 'google-api' } }, { published: { equals: true } }] } as never, overrideAccess: true })).totalDocs,
      }
    : { api: 0, shown: 0 }
  const miss = missingEnv()
  const st = STATUS[String(g?.status ?? 'disconnected')] ?? STATUS.disconnected
  const flash = String((searchParams as Record<string, string> | undefined)?.gbp ?? '')
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Avis Google — connexion Google Business Profile</h1>
        {!g ? (
          <p>Accès réservé aux rôles administrateur, SEO, rédacteur et analyste.</p>
        ) : (
          <>
            <p style={{ opacity: 0.75, marginTop: 0, maxWidth: 980 }}>
              Avis officiels de la fiche <strong>Hooked Digital (Technopark Casablanca)</strong> via l’API Google Business Profile (projet hooked-business-profile).
              Seule la fiche définie par <code>GBP_LOCATION_ID</code> est lue ; les autres fiches gérées par le compte ne sont jamais consultées.
              Conservation : chaque avis issu de l’API est supprimé s’il n’a pas été rafraîchi depuis {RETENTION_DAYS} jours (politique Google : 30 jours maximum).
              Intégration en lecture seule : aucune réponse ni modification n’est envoyée à Google.
            </p>
            {flash && (
              <div style={{ ...box, borderColor: flash === 'connecte' ? '#16a34a' : '#d97706' }} role="status">
                {MSG[flash] ?? `Résultat : ${flash}`}
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12, marginBottom: 16 }}>
              <div style={box}>
                <div style={{ fontSize: 12, opacity: 0.7 }}>État</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: st[1] }}>{st[0]}</div>
                <div style={{ fontSize: 11, opacity: 0.7 }}>Connecté le {fmt(g.connectedAt as string)}</div>
              </div>
              <div style={box}>
                <div style={{ fontSize: 12, opacity: 0.7 }}>Note officielle Google</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{g.averageRating ?? '—'}{g.totalReviewCount != null ? ` · ${g.totalReviewCount} avis` : ''}</div>
                <div style={{ fontSize: 11, opacity: 0.7 }}>Relevée par l’API le {fmt(g.ratingFetchedAt as string)}</div>
              </div>
              <div style={box}>
                <div style={{ fontSize: 12, opacity: 0.7 }}>Avis synchronisés</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{counts.api}</div>
                <div style={{ fontSize: 11, opacity: 0.7 }}>{counts.shown} affichés sur le site</div>
              </div>
              <div style={box}>
                <div style={{ fontSize: 12, opacity: 0.7 }}>Dernière synchronisation</div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{fmt(g.lastSyncAt as string)}</div>
                <div style={{ fontSize: 11, opacity: 0.7 }}>Statut : {g.lastSyncStatus ?? '—'} · tâche quotidienne 05:20</div>
              </div>
            </div>
            <div style={box}>
              <h2 style={{ marginTop: 0, fontSize: 16 }}>Configuration</h2>
              <ul style={{ margin: 0, paddingInlineStart: 18, lineHeight: 1.7 }}>
                <li>Variables du serveur : {miss.length ? <span style={{ color: '#dc2626' }}>manquantes — {miss.join(', ')}</span> : <span style={{ color: '#16a34a' }}>présentes</span>} (valeurs jamais affichées)</li>
                <li>Fiche autorisée : {g.locationId ? `locations/${g.locationId}` : 'non encore vérifiée'}{g.locationTitle ? ` — ${g.locationTitle}` : ''}</li>
                <li>Compte de l’API des avis : {g.accountId ? `accounts/${g.accountId}` : '—'}</li>
                <li>Autorisation accordée : {g.grantedScopes ?? '—'} · jeton chiffré mis à jour le {fmt(g.tokenUpdatedAt as string)}</li>
                <li>Accès API Google : demande n° 5-4454000042340 — tant qu’elle n’est pas approuvée (quota 0), aucune lecture n’est possible.</li>
                <li>Synchronisation : {syncEnabled() ? <span style={{ color: '#16a34a' }}>activée</span> : <span style={{ color: '#d97706' }}>non activée — à activer (GBP_SYNC_ENABLED=true) après l’approbation de Google</span>}</li>
              </ul>
              {g.lastSyncMessage && <p style={{ marginBottom: 0, opacity: 0.8 }}>Dernier message : {String(g.lastSyncMessage)}</p>}
              <GoogleReviewsActions canAdmin={admin} canSync={hasRole(roles, 'admin', 'seo', 'editor')} connected={g.status === 'connected' || g.status === 'error' || g.status === 'reauth-required'} configured={!miss.length && syncEnabled()} />
            </div>
            <div style={box}>
              <h2 style={{ marginTop: 0, fontSize: 16 }}>Journal des synchronisations</h2>
              {runs.length ? (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr>
                      <th style={th}>Date</th>
                      <th style={th}>Statut</th>
                      <th style={th}>Avis traités</th>
                      <th style={th}>Détail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {runs.map((r) => (
                      <tr key={r.id}>
                        <td style={td}>{fmt(r.createdAt)}</td>
                        <td style={td}>{r.status}</td>
                        <td style={td}>{r.imported}</td>
                        <td style={td}>{r.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ margin: 0, opacity: 0.7 }}>Aucune synchronisation enregistrée.</p>
              )}
            </div>
            <p style={{ opacity: 0.7 }}>
              Choisir les avis affichés : <a href="/admin/collections/reviews?where[source][equals]=google-api">Avis Google synchronisés</a> (cases « Afficher sur le site », « Ordre d’affichage » et services liés).
            </p>
          </>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}
