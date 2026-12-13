'use client'

import { useEffect, useState } from 'react'

type Analysis = {
  total: number
  measured: number
  ranged: number
  toAnalyze: number
  relevance: Record<string, number>
  demandByService: Demand[]
  demandByCity: Demand[]
  unmapped: number
  byLang: Record<string, number>
  missingPages: {
    serviceId: number
    cityId: number
    service: string
    city: string
    keywords: number
    volume: number
    measured: number
  }[]
  cannibalisation: { language: string; cluster: string; urls: string[] }[]
  competitors: { domain: string; keywords: number }[]
  opportunities: {
    id: number
    keyword: string
    language: string
    volume: number
    volumeRange?: string | null
    cpc?: number | null
    position: number | null
    targetUrl: string | null
    mapping?: string | null
  }[]
}
type Demand = {
  key: string
  keywords: number
  target: number
  index: number
  top: string
  topVol: number
}

/** Synthèse Keyword Intelligence en tête de la liste des mots-clés. */
export function KeywordInsights() {
  const [a, setA] = useState<Analysis | null>(null)
  const [msg, setMsg] = useState('')
  useEffect(() => {
    fetch('/api/keywords/analysis', { credentials: 'include' })
      .then((r) => r.json())
      .then(setA)
      .catch(() => setMsg('Analyse indisponible'))
  }, [])

  async function createDraft(serviceId: number, cityId: number) {
    const r = await fetch('/api/keywords/create-draft', {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ serviceId, cityId }),
    })
    const j = await r.json()
    if (j.id) window.location.assign(`/admin/collections/local-services/${j.id}`)
    else setMsg(j.error || 'Erreur')
  }

  const box: React.CSSProperties = {
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  }
  const kpi: React.CSSProperties = {
    padding: '8px 12px',
    borderRadius: 8,
    background: 'var(--theme-elevation-50)',
    minWidth: 130,
  }
  if (!a) return <div style={box}>{msg || 'Analyse des mots-clés…'}</div>
  return (
    <div style={box}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <strong>Keyword Intelligence</strong>
        <a
          href="/api/keywords/export"
          className="btn btn--style-secondary btn--size-small"
          style={{ margin: 0 }}
        >
          Exporter en CSV
        </a>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '12px 0' }}>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.total}</div>mots-clés
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.measured}</div>avec volume Google
          {a.ranged ? ` (${a.ranged} en tranches)` : ''}
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.relevance?.target ?? 0}</div>cibles
          (demande de service)
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.relevance?.secondary ?? 0}</div>
          secondaires (blog / FAQ)
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.relevance?.['off-target'] ?? 0}</div>
          hors cible
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.toAnalyze}</div>à analyser
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{a.unmapped}</div>non mappés
        </div>
        <div style={kpi}>
          FR {a.byLang.fr ?? 0} · EN {a.byLang.en ?? 0} · AR {a.byLang.ar ?? 0}
        </div>
      </div>
      <details open>
        <summary>Demande par service ({a.demandByService.length})</summary>
        <p style={{ opacity: 0.7, fontSize: 13 }}>
          Indice = somme des volumes Google des mots-clés cibles et secondaires (ordre de grandeur,
          pas un trafic). Les mots-clés hors cible sont exclus.
        </p>
        <DemandTable rows={a.demandByService} />
      </details>
      <details>
        <summary>Demande par ville ({a.demandByCity.length})</summary>
        <DemandTable rows={a.demandByCity} />
      </details>
      <details open>
        <summary>Pages locales manquantes ({a.missingPages.length})</summary>
        <p style={{ opacity: 0.7, fontSize: 13 }}>
          Mots-clés service × ville sans page dédiée publiée. Créer un brouillon ne publie rien : la
          page doit être rédigée puis validée.
        </p>
        <table style={{ width: '100%', fontSize: 13 }}>
          <tbody>
            {a.missingPages.slice(0, 40).map((m) => (
              <tr key={`${m.serviceId}-${m.cityId}`}>
                <td>{m.service}</td>
                <td>{m.city}</td>
                <td>{m.keywords} mots-clés</td>
                <td>
                  {m.measured ? `indice ${m.volume.toLocaleString('fr-FR')}` : 'volumes à analyser'}
                </td>
                <td>
                  <button
                    type="button"
                    onClick={() => createDraft(m.serviceId, m.cityId)}
                    className="btn btn--style-secondary btn--size-small"
                    style={{ margin: 0 }}
                  >
                    Créer un brouillon
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <details>
        <summary>Cannibalisation ({a.cannibalisation.length})</summary>
        <ul style={{ fontSize: 13 }}>
          {a.cannibalisation.map((c) => (
            <li key={`${c.language}-${c.cluster}`}>
              [{c.language}] {c.cluster} → {c.urls.join(' · ')}
            </li>
          ))}
        </ul>
      </details>
      <details>
        <summary>
          Opportunités (mots-clés cibles avec volume, hors top 10) ({a.opportunities.length})
        </summary>
        <table style={{ width: '100%', fontSize: 13 }}>
          <tbody>
            {a.opportunities.map((o) => (
              <tr key={o.id}>
                <td>
                  <a href={`/admin/collections/keywords/${o.id}`}>{o.keyword}</a>
                </td>
                <td>{o.volumeRange ? `${o.volumeRange} /mois` : `${o.volume}/mois`}</td>
                <td>{o.cpc != null ? `enchère haute ${o.cpc} MAD` : ''}</td>
                <td>position {o.position ?? 'non suivie'}</td>
                <td>
                  {o.targetUrl ?? 'non mappé'}
                  {o.mapping === 'missing-page' ? ' (page locale manquante)' : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!a.opportunities.length && (
          <p>Importez des volumes réels (Keyword Planner) pour voir les opportunités.</p>
        )}
      </details>
      <details>
        <summary>Concurrents ({a.competitors.length})</summary>
        <ul style={{ fontSize: 13 }}>
          {a.competitors.map((c) => (
            <li key={c.domain}>
              {c.domain} — positionné sur {c.keywords} de nos mots-clés
            </li>
          ))}
          {!a.competitors.length && (
            <li>
              Renseignez les « pages concurrentes positionnées » ou importez-les depuis Ahrefs /
              Semrush.
            </li>
          )}
        </ul>
      </details>
      <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>
        Brief SEO d’un cluster : /api/keywords/brief?language=fr&amp;cluster=seo — {msg}
      </p>
    </div>
  )
}

function DemandTable({ rows }: { rows: Demand[] }) {
  const max = rows[0]?.index || 1
  return (
    <table style={{ width: '100%', fontSize: 13 }}>
      <tbody>
        {rows.slice(0, 30).map((d) => (
          <tr key={d.key}>
            <td style={{ width: '28%' }}>{d.key}</td>
            <td style={{ width: '30%' }}>
              <div
                style={{
                  height: 8,
                  borderRadius: 4,
                  background: '#6236F5',
                  width: `${Math.max(2, (d.index / max) * 100)}%`,
                }}
              />
            </td>
            <td>indice {d.index.toLocaleString('fr-FR')}</td>
            <td>
              {d.keywords} mots-clés ({d.target} cibles)
            </td>
            <td style={{ opacity: 0.75 }}>top : {d.top}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
