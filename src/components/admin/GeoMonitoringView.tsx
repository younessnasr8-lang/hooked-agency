import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { hasRole, type Role } from '@/access/roles'
import { geoDashboard, type GeoDashboard } from '@/lib/geo/traffic'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginBottom: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, whiteSpace: 'nowrap' }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top' }
const pct = (v: number | null) => (v == null ? '—' : `${Math.round(v * 100)} %`)
const CAT: Record<string, string> = { search: 'Recherche', user: 'À la demande', training: 'Entraînement', 'search-engine': 'Moteur de recherche', autre: 'Autre' }

function Kpi({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div style={{ ...box, padding: 12, marginBottom: 0 }} title={hint}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
      {hint && <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{hint}</div>}
    </div>
  )
}

/** Histogramme hebdomadaire sans bibliothèque (barres proportionnelles, valeur au survol). */
function Weekly({ data, color = '#6236F5' }: { data: { week: string; value: number }[]; color?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 90, marginTop: 8 }} role="img" aria-label="Évolution hebdomadaire">
      {data.map((d) => (
        <div key={d.week} title={`Semaine du ${d.week} : ${d.value}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', height: '100%' }}>
          <div style={{ width: '100%', height: `${(d.value / max) * 100}%`, minHeight: d.value ? 2 : 0, background: color, borderRadius: 3 }} />
          <div style={{ fontSize: 9, opacity: 0.6, marginTop: 2 }}>{d.week.slice(5)}</div>
        </div>
      ))}
    </div>
  )
}

function List({ title, rows, empty, extra }: { title: string; rows: { name: string; value: number }[]; empty: string; extra?: (r: { name: string; value: number }) => string }) {
  return (
    <div style={box}>
      <h3 style={{ margin: '0 0 8px' }}>{title}</h3>
      {rows.length === 0 ? (
        <p style={{ opacity: 0.6, margin: 0 }}>{empty}</p>
      ) : (
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td style={{ ...td, wordBreak: 'break-all' }}>{r.name}{extra ? <span style={{ opacity: 0.6 }}> · {extra(r)}</span> : null}</td>
                <td style={{ ...td, textAlign: 'end', fontWeight: 600 }}>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

function Share({ title, rows }: { title: string; rows: GeoDashboard['answers']['byEngine'] }) {
  return (
    <div style={box}>
      <h3 style={{ margin: '0 0 8px' }}>{title}</h3>
      {rows.length === 0 ? (
        <p style={{ opacity: 0.6, margin: 0 }}>Aucun relevé sur la période.</p>
      ) : (
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={th}>—</th>
              <th style={th}>Relevés</th>
              <th style={th}>Mentions</th>
              <th style={th}>Citations</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td style={td}>{r.name}</td>
                <td style={td}>{r.total}</td>
                <td style={td}>{r.mentions} ({pct(r.mentionRate)})</td>
                <td style={td}>{r.citations} ({pct(r.citationRate)})</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

/** Hooked OS → Visibilité IA (GEO) : robots IA, visites depuis les IA, leads, mentions et citations. Données observées uniquement. */
export async function GeoMonitoringView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const allowed = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')
  const d = allowed ? await geoDashboard(req.payload) : null
  const grid = (min: number): React.CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: 12, marginBottom: 16 })
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Visibilité IA (GEO)</h1>
        {!d ? (
          <p>Accès réservé aux rôles administrateur, SEO et analyste.</p>
        ) : (
          <>
            <p style={{ opacity: 0.75, marginTop: 0, maxWidth: 980 }}>
              Données réellement observées, jamais estimées, sur les 12 dernières semaines (totaux : 30 derniers jours). Quatre mesures distinctes :
              <strong> robots IA</strong> (user-agent déclaré, puis vérifié par IP quand l’éditeur publie sa liste : ✓ vérifié, ✗ usurpé, ? non vérifiable), <strong>visites</strong> de personnes venant d’une plateforme IA,
              <strong> leads</strong> attribués à une IA, et réponses des moteurs : <strong>mention</strong> (Hooked nommée) ≠ <strong>citation</strong> (page Hooked donnée en source).
              Relevés : <a href="/admin/collections/ai-observations">Observations IA</a> · prompts : <a href="/admin/collections/ai-prompts">Prompts IA</a> · données brutes : <a href="/admin/collections/ai-traffic">Trafic IA</a>.
            </p>

            <div style={grid(170)}>
              <Kpi label="Requêtes de robots IA (30 j)" value={d.bots.total30} hint={`${d.bots.verified30} vérifiées par IP · ${d.bots.spoofed30} usurpées`} />
              <Kpi label="Visites depuis une IA (30 j)" value={d.referrals.total30} />
              <Kpi label="Leads venus d’une IA (12 sem.)" value={d.leads.total} hint={`sur ${d.leads.allLeads} leads`} />
              <Kpi label="Relevés de réponses IA" value={d.answers.observations} hint={`${d.answers.manual} manuels · ${d.answers.api} API`} />
              <Kpi label="Taux de mention" value={pct(d.answers.mentionRate)} hint={`${d.answers.mentions} réponses`} />
              <Kpi label="Taux de citation" value={pct(d.answers.citationRate)} hint={`${d.answers.citations} réponses`} />
            </div>

            <h2>Robots IA</h2>
            <div style={grid(320)}>
              <div style={box}>
                <h3 style={{ margin: 0 }}>Requêtes par semaine</h3>
                <Weekly data={d.bots.weekly} />
              </div>
              <List
                title="Par robot (30 j)"
                rows={d.bots.byAgent}
                empty="Aucune visite de robot IA enregistrée pour l’instant."
                extra={(r) => {
                  const x = r as { category?: string; verified?: number; spoofed?: number; unverifiable?: number }
                  return `${CAT[x.category ?? ''] ?? ''} · ✓ ${x.verified ?? 0} · ✗ ${x.spoofed ?? 0} · ? ${x.unverifiable ?? 0}`
                }}
              />
              <List title="Pages les plus lues par les robots (30 j)" rows={d.bots.topPages} empty="—" />
            </div>
            {d.bots.neverSeen.length > 0 && (
              <p style={{ fontSize: 12, opacity: 0.7, marginTop: -8 }}>Jamais vus sur la période : {d.bots.neverSeen.join(', ')}.</p>
            )}

            <h2>Visites et conversions depuis les plateformes IA</h2>
            <div style={grid(320)}>
              <div style={box}>
                <h3 style={{ margin: 0 }}>Visites par semaine</h3>
                <Weekly data={d.referrals.weekly} color="#333498" />
              </div>
              <List title="Visites par plateforme (30 j)" rows={d.referrals.byPlatform} empty="Aucune visite venue d’une IA enregistrée pour l’instant." />
              <List title="Pages d’arrivée (30 j)" rows={d.referrals.topPages} empty="—" />
              <div style={box}>
                <h3 style={{ margin: 0 }}>Leads par semaine</h3>
                <Weekly data={d.leads.weekly} color="#16a34a" />
              </div>
              <List title="Leads par plateforme (12 sem.)" rows={d.leads.byPlatform} empty="Aucun lead attribué à une IA." />
            </div>

            <h2 id="mentions">Réponses des moteurs IA : mentions et citations</h2>
            <div style={grid(420)}>
              <Share title="Par moteur" rows={d.answers.byEngine} />
              <Share title="Par langue" rows={d.answers.byLanguage} />
              <Share title="Par service" rows={d.answers.byService} />
              <Share title="Par ville" rows={d.answers.byCity} />
            </div>
            <div style={grid(320)}>
              <List title="Concurrents recommandés" rows={d.answers.competitors} empty="Aucun concurrent relevé." />
              <List title="Domaines cités en source" rows={d.answers.sourceDomains} empty="Aucune source relevée." />
              <List title="Pages Hooked citées en source" rows={d.answers.hookedUrlsCited} empty="Aucune page Hooked citée pour l’instant." />
            </div>
            <p style={{ fontSize: 12, opacity: 0.6 }}>Mis à jour le {new Date(d.generatedAt).toLocaleString('fr-FR')}. Données JSON : <a href="/api/ai-traffic/dashboard">/api/ai-traffic/dashboard</a>.</p>
          </>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}
