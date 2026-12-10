'use client'

import { useCallback, useEffect, useState } from 'react'
import { PIPELINE } from '@/lib/crm/pipeline'

type Lead = {
  id: number
  name: string
  company?: string
  status: string
  score?: number
  grade?: string
  nextActionAt?: string
  serviceWanted?: string
  channel?: string
}
type Report = {
  total: number
  real: number
  qualified: number
  won: number
  lost: number
  revenueWon: number
  pipelineValue: number
  avgFirstResponseHours: number | null
  conversion: {
    leadToQualified: number | null
    closedWonRate: number | null
    leadToWon: number | null
  }
  byChannel: {
    channel: string
    leads: number
    qualified: number
    won: number
    cost: number
    cpl: number | null
    cpql: number | null
  }[]
  cpl: number | null
  cpql: number | null
  overdue: { id: number; name: string; nextActionAt?: string }[]
  untouched: { id: number; name: string }[]
}
const pct = (v: number | null) => (v == null ? '—' : `${Math.round(v * 100)} %`)
const mad = (v: number | null) => (v == null ? '—' : `${Math.round(v).toLocaleString('fr-FR')} MAD`)

/** CRM : tableau du pipeline (changement d'étape en un clic), alertes, indicateurs (conversion, CPL, coût par lead qualifié). */
export function CrmPanel() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [r, setR] = useState<Report | null>(null)
  const [open, setOpen] = useState(true)
  const load = useCallback(() => {
    fetch('/api/leads?limit=300&depth=0&sort=-createdAt&where[status][not_equals]=spam', {
      credentials: 'include',
    })
      .then((x) => x.json())
      .then((j) => setLeads(j.docs ?? []))
    fetch('/api/ad-spend/report?months=6', { credentials: 'include' })
      .then((x) => x.json())
      .then(setR)
  }, [])
  useEffect(load, [load])
  async function move(id: number, status: string) {
    await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    load()
  }
  const box: React.CSSProperties = {
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
  }
  const kpi: React.CSSProperties = {
    padding: '8px 12px',
    borderRadius: 8,
    background: 'var(--theme-elevation-50)',
    minWidth: 130,
  }
  const stages = PIPELINE.filter((p) => p.value !== 'spam')
  return (
    <div style={box}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>CRM — pipeline et indicateurs (6 derniers mois)</strong>
        <button
          type="button"
          className="btn btn--style-secondary btn--size-small"
          style={{ margin: 0 }}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Réduire' : 'Afficher'}
        </button>
      </div>
      {open && r && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '12px 0' }}>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{r.real}</b>
              <br />
              leads (hors spam)
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{pct(r.conversion.leadToQualified)}</b>
              <br />
              lead → qualifié
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{pct(r.conversion.closedWonRate)}</b>
              <br />
              taux de signature
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>
                {r.avgFirstResponseHours == null ? '—' : `${r.avgFirstResponseHours.toFixed(1)} h`}
              </b>
              <br />
              délai 1er contact
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{mad(r.cpl)}</b>
              <br />
              coût par lead
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{mad(r.cpql)}</b>
              <br />
              coût par lead qualifié
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{mad(r.pipelineValue)}</b>
              <br />
              pipeline ouvert
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{mad(r.revenueWon)}</b>
              <br />
              signé
            </div>
          </div>
          {(r.overdue.length > 0 || r.untouched.length > 0) && (
            <div
              style={{
                background: 'rgba(220,38,38,.08)',
                borderRadius: 8,
                padding: 10,
                fontSize: 13,
                marginBottom: 12,
              }}
            >
              {r.untouched.map((l) => (
                <div key={`u${l.id}`}>
                  ⚠ Sans contact depuis plus de 24 h :{' '}
                  <a href={`/admin/collections/leads/${l.id}`}>{l.name}</a>
                </div>
              ))}
              {r.overdue.map((l) => (
                <div key={`o${l.id}`}>
                  ⏰ Action en retard : <a href={`/admin/collections/leads/${l.id}`}>{l.name}</a>
                </div>
              ))}
            </div>
          )}
          <div
            style={{
              display: 'grid',
              gridAutoFlow: 'column',
              gridAutoColumns: 'minmax(170px, 1fr)',
              gap: 8,
              overflowX: 'auto',
              paddingBottom: 6,
            }}
          >
            {stages.map((st) => {
              const col = leads.filter((l) => l.status === st.value)
              return (
                <div
                  key={st.value}
                  style={{
                    background: 'var(--theme-elevation-50)',
                    borderRadius: 8,
                    padding: 8,
                    minHeight: 80,
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>
                    {st.label} ({col.length})
                  </div>
                  {col.slice(0, 20).map((l) => (
                    <div
                      key={l.id}
                      style={{
                        background: 'var(--theme-elevation-0)',
                        border: '1px solid var(--theme-elevation-150)',
                        borderRadius: 6,
                        padding: 6,
                        marginBottom: 6,
                        fontSize: 12,
                      }}
                    >
                      <a href={`/admin/collections/leads/${l.id}`} style={{ fontWeight: 600 }}>
                        {l.name}
                      </a>
                      <div style={{ opacity: 0.7 }}>
                        {[l.company, l.serviceWanted].filter(Boolean).join(' · ')}
                      </div>
                      <div>
                        Score {l.score ?? '—'} {l.grade ? `(${l.grade})` : ''} · {l.channel ?? ''}
                      </div>
                      <select
                        aria-label={`Étape de ${l.name}`}
                        value={l.status}
                        onChange={(e) => move(l.id, e.target.value)}
                        style={{ width: '100%', marginTop: 4, fontSize: 12 }}
                      >
                        {PIPELINE.map((p) => (
                          <option key={p.value} value={p.value}>
                            {p.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
          <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse', marginTop: 10 }}>
            <thead>
              <tr>
                {['Canal', 'Leads', 'Qualifiés', 'Gagnés', 'Dépense', 'CPL', 'Coût / qualifié'].map(
                  (h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: 'start',
                        padding: 4,
                        borderBottom: '1px solid var(--theme-elevation-150)',
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {r.byChannel.map((c) => (
                <tr key={c.channel}>
                  <td style={{ padding: 4 }}>{c.channel}</td>
                  <td style={{ padding: 4 }}>{c.leads}</td>
                  <td style={{ padding: 4 }}>{c.qualified}</td>
                  <td style={{ padding: 4 }}>{c.won}</td>
                  <td style={{ padding: 4 }}>{c.cost ? mad(c.cost) : '—'}</td>
                  <td style={{ padding: 4 }}>{mad(c.cpl)}</td>
                  <td style={{ padding: 4 }}>{mad(c.cpql)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: 11, opacity: 0.65, marginBottom: 0 }}>
            Dépenses publicitaires : CRM → Dépenses publicitaires (saisie mensuelle par canal).
            Score : critères transparents dans chaque lead.
          </p>
        </>
      )}
    </div>
  )
}
