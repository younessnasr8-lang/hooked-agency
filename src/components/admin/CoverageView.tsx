import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { coverageMatrix, type Cell } from '@/lib/coverage'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, overflowX: 'auto' }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, whiteSpace: 'nowrap', position: 'sticky', top: 0, background: 'var(--theme-elevation-0)' }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top', whiteSpace: 'nowrap' }
const COLORS = { published: '#16a34a', draft: '#d97706', missing: 'var(--theme-elevation-400)' }
const LABEL = { published: 'Publiée', draft: 'Brouillon', missing: 'Manquante' }
const DECISION: Record<string, { label: string; mark: string; color: string }> = {
  'in-progress': { label: 'En préparation', mark: 'P', color: '#d97706' },
  consolidated: { label: 'Consolidée', mark: 'C', color: '#2563eb' },
  deferred: { label: 'Différée', mark: 'R', color: '#64748b' },
}
const decisionText = (d?: Cell['decision']) =>
  d ? `${DECISION[d.kind]?.label ?? d.kind} : ${d.reason}${d.into ? ` → ${d.into}` : ''}${d.reviewAt ? ` (réexamen ${d.reviewAt})` : ''}` : ''
/** Décision documentée (P, C, R) ou « ! » rouge : combinaison sans page ni décision. */
function DecisionMark({ d, undocumented }: { d?: Cell['decision']; undocumented: boolean }) {
  if (d) return <span style={{ fontSize: 10, fontWeight: 700, color: DECISION[d.kind]?.color }}>{DECISION[d.kind]?.mark ?? '?'}</span>
  return undocumented ? <span style={{ fontSize: 10, fontWeight: 700, color: '#dc2626' }}>!</span> : null
}
const DEMAND = { confirmed: 'Demande confirmée', unmeasured: 'Demande non mesurée', none: 'Aucune donnée' }

function CellView({ c }: { c: Cell }) {
  const title = [
    LABEL[c.status],
    `FR ${c.langs.fr ? '✓' : '—'} · EN ${c.langs.en ? '✓' : '—'} · AR ${c.langs.ar ? '✓' : '—'}`,
    DEMAND[c.demand] + ` (${c.measured}/${c.keywords} mots-clés mesurés)`,
    c.toTranslate ? 'À traduire' : '',
    c.toOptimize ? 'À optimiser (contrôle qualité ou relecture)' : '',
    c.cannibal ? 'Risque de cannibalisation : plusieurs pages' : '',
    c.note ?? '',
    decisionText(c.decision),
    c.undocumented ? 'Non documentée : décision et motif à saisir' : '',
  ].filter(Boolean).join('\n')
  const body = (
    <span title={title} style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      <span style={{ width: 10, height: 10, borderRadius: 99, background: COLORS[c.status], display: 'inline-block' }} />
      {c.status !== 'missing' && <span style={{ fontSize: 11, opacity: 0.8 }}>{(['fr', 'en', 'ar'] as const).map((l) => (c.langs[l] ? l.toUpperCase() : '··')).join(' ')}</span>}
      {c.demand === 'confirmed' && <span style={{ fontSize: 10, color: '#6236F5', fontWeight: 700 }}>D</span>}
      {c.cannibal && <span style={{ fontSize: 10, color: '#dc2626', fontWeight: 700 }}>×2</span>}
      <DecisionMark d={c.decision} undocumented={c.undocumented} />
    </span>
  )
  return c.ids[0] ? <a href={`/admin/collections/local-services/${c.ids[0]}`} style={{ textDecoration: 'none' }}>{body}</a> : body
}

/** Hooked OS → Couverture : matrice Service × Ville × Langue, secteurs et sous-services (calculée à la volée). */
export async function CoverageView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const c = await coverageMatrix(req.payload)
  const t = c.totals
  const kpi: [string, number | string][] = [
    ['Services (publiés)', `${t.services} (${t.servicesPublished})`],
    ['Villes', t.cities],
    ['Combinaisons locales', `${t.combinations} · ${t.variants} variantes`],
    ['Publiées', t.published],
    ['Brouillons', t.drafts],
    ['Manquantes', t.missing],
    ['À traduire', t.toTranslate],
    ['À optimiser', t.toOptimize],
    ['Demande confirmée', t.confirmed],
    ['Demande non mesurée', t.unmeasured],
    ['Cannibalisation', t.cannibal],
    ['Sous-services', t.subServices],
    ['Combinaisons (national + villes)', `${t.allCombinations} · ${t.potentialUrls} URL`],
    ['En préparation', t.inProgress],
    ['Consolidées', t.consolidated],
    ['Différées', t.deferred],
    ['Non documentées', t.undocumented],
  ]
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Couverture Service × Ville × Langue</h1>
        <p style={{ opacity: 0.7, marginTop: 0, maxWidth: 900 }}>
          Matrice d’analyse calculée à partir des services, villes, pages locales et du registre de mots-clés : un ajout dans le CMS y apparaît immédiatement. Ce n’est pas un objectif de publication : une page locale n’est publiée qu’avec un contenu local réel contrôlé. « D » = demande mesurée dans Keyword Planner.{' '}
          <a href="/api/coverage-csv">Exporter en CSV</a>
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 8, margin: '16px 0' }}>
          {kpi.map(([k, v]) => (
            <div key={k} style={{ ...box, padding: 12 }}>
              <div style={{ fontSize: 12, opacity: 0.7 }}>{k}</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ ...box, maxHeight: '70vh' }}>
          <table style={{ width: '100%', fontSize: 12.5, borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={th}>Service</th>
                <th style={th}>National</th>
                {c.cities.map((city) => <th key={city.id} style={th}>{city.name}</th>)}
                <th style={th}>Sous-services (liés)</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.service.id}>
                  <td style={td}>
                    <a href={`/admin/collections/services/${r.service.id}`}>{r.service.title}</a>
                    {r.service.status !== 'published' && <span style={{ color: COLORS.draft }}> · brouillon</span>}
                  </td>
                  <td style={td} title={[`${DEMAND[r.national.demand]} · ${r.national.keywords} mots-clés`, decisionText(r.national.decision), r.national.undocumented ? 'Non documentée' : ''].filter(Boolean).join('\n')}>
                    <span style={{ width: 10, height: 10, borderRadius: 99, background: COLORS[r.service.status as 'published' | 'draft'], display: 'inline-block', marginInlineEnd: 4 }} />
                    <span style={{ fontSize: 11 }}>{(['fr', 'en', 'ar'] as const).map((l) => (r.service.langs[l] ? l.toUpperCase() : '··')).join(' ')}</span>
                    {r.national.demand === 'confirmed' && <span style={{ fontSize: 10, color: '#6236F5', fontWeight: 700 }}> D</span>}{' '}
                    <DecisionMark d={r.national.decision} undocumented={r.national.undocumented} />
                  </td>
                  {c.cities.map((city) => <td key={city.id} style={td}><CellView c={r.cells[city.id]} /></td>)}
                  <td style={td}>{r.service.subServices} ({r.service.subServicesLinked})</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 style={{ margin: '28px 0 8px' }}>Secteurs × services</h2>
        <div style={box}>
          <table style={{ width: '100%', fontSize: 12.5, borderCollapse: 'collapse' }}>
            <thead><tr><th style={th}>Secteur</th><th style={th}>Page</th><th style={th}>Langues</th><th style={th}>Services recommandés</th><th style={th}>Services qui citent le secteur</th></tr></thead>
            <tbody>
              {c.sectors.map((s) => (
                <tr key={s.id}>
                  <td style={td}><a href={`/admin/collections/sectors/${s.id}`}>{s.name}</a></td>
                  <td style={td}>{s.live ? 'En ligne' : 'Hors ligne'}</td>
                  <td style={td}>{(['fr', 'en', 'ar'] as const).map((l) => (s.langs[l] ? l.toUpperCase() : '··')).join(' ')}</td>
                  <td style={{ ...td, whiteSpace: 'normal' }}>{s.recommended.map((id) => c.services.find((x) => x.id === id)?.title).filter(Boolean).join(', ') || '—'}</td>
                  <td style={td}>{c.services.filter((x) => x.sectors.includes(s.id)).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
