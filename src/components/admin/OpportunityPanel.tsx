'use client'

import { useEffect, useState } from 'react'

type Opp = {
  id: number
  primaryKeywordText: string
  kind: string
  language: string
  primaryVolumeRange?: string
  demandIndex: number
  recommendedUrl?: string
  priority: string
  status: string
  cannibalisation?: string
  city?: { name?: string } | null
}

const KIND: Record<string, string> = {
  'optimize-existing': 'Optimiser',
  'new-local-page': 'Nouvelle page locale',
  'complete-service-page': 'Compléter page service',
  'sector-section': 'Section secteur',
  'content-guide': 'Guide / article',
}

/** Synthèse de l’Opportunity Engine en tête de la liste. */
export function OpportunityPanel() {
  const [rows, setRows] = useState<Opp[]>([])
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const load = () =>
    fetch('/api/seo-opportunities?limit=500&sort=-score&depth=1', { credentials: 'include' })
      .then((r) => r.json())
      .then((j) => setRows(j.docs ?? []))
  useEffect(() => {
    load()
  }, [])

  async function generate() {
    setBusy(true)
    setMsg('Calcul des opportunités…')
    const r = await fetch('/api/seo-opportunities/generate', {
      method: 'POST',
      credentials: 'include',
    })
    const j = await r.json()
    setMsg(
      r.ok
        ? `${j.total} opportunités : ${j.created} nouvelles, ${j.updated} actualisées, ${j.removed} retirées.`
        : j.error,
    )
    setBusy(false)
    load()
  }
  async function draft(id: number) {
    const r = await fetch(`/api/seo-opportunities/${id}/create-draft`, {
      method: 'POST',
      credentials: 'include',
    })
    const j = await r.json()
    if (j.id) window.location.assign(`/admin/collections/local-services/${j.id}`)
    else setMsg(j.error)
  }

  const count = (f: (o: Opp) => boolean) => rows.filter(f).length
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
    minWidth: 120,
  }
  return (
    <div style={box}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <strong>Opportunity Engine</strong>
        <span style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            disabled={busy}
            onClick={generate}
            className="btn btn--style-primary btn--size-small"
            style={{ margin: 0 }}
          >
            {busy ? 'Calcul…' : 'Recalculer depuis Keyword Intelligence'}
          </button>
          <a
            href="/api/seo-opportunities/export"
            className="btn btn--style-secondary btn--size-small"
            style={{ margin: 0 }}
          >
            Exporter le plan (CSV)
          </a>
        </span>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '12px 0' }}>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{rows.length}</b>
          <br />
          opportunités
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{count((o) => o.priority === '1')}</b>
          <br />
          P1
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{count((o) => o.kind === 'new-local-page')}</b>
          <br />
          pages locales à créer
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{count((o) => o.kind === 'optimize-existing')}</b>
          <br />
          pages à optimiser
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{count((o) => o.kind === 'content-guide')}</b>
          <br />
          guides / articles
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{count((o) => Boolean(o.cannibalisation))}</b>
          <br />
          risques de cannibalisation
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>
            {count((o) => o.status === 'validated' || o.status === 'draft-created')}
          </b>
          <br />
          validées
        </div>
      </div>
      <details open>
        <summary>Plan de publication (P1 et P2, par score)</summary>
        <table style={{ width: '100%', fontSize: 13 }}>
          <tbody>
            {rows
              .filter((o) => o.priority !== '3' && o.status !== 'rejected')
              .slice(0, 40)
              .map((o) => (
                <tr key={o.id}>
                  <td>P{o.priority}</td>
                  <td>
                    <a href={`/admin/collections/seo-opportunities/${o.id}`}>
                      {o.primaryKeywordText}
                    </a>
                    {o.cannibalisation ? ' ⚠️' : ''}
                  </td>
                  <td>{o.language.toUpperCase()}</td>
                  <td>{KIND[o.kind] ?? o.kind}</td>
                  <td>{o.primaryVolumeRange ? `${o.primaryVolumeRange} /mois` : ''}</td>
                  <td>indice {o.demandIndex.toLocaleString('fr-FR')}</td>
                  <td>{o.recommendedUrl ?? '—'}</td>
                  <td>{o.status}</td>
                  <td>
                    {o.kind === 'new-local-page' &&
                      (o.status === 'validated' || o.status === 'draft-created') && (
                        <button
                          type="button"
                          onClick={() => draft(o.id)}
                          className="btn btn--style-secondary btn--size-small"
                          style={{ margin: 0 }}
                        >
                          Brouillon
                        </button>
                      )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </details>
      <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>
        Une ligne = un groupe d’intention (synonymes regroupés), pas une page par mot-clé. Valider
        une opportunité ajoute ses questions GEO au suivi des prompts IA ; la création de page reste
        manuelle (brouillon non publié). {msg}
      </p>
    </div>
  )
}
