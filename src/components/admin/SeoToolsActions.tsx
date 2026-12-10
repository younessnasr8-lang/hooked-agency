'use client'
import { useState } from 'react'

type Audit = { total: number; withErrors: number; average: number; rows: { path: string; score: number; errors: string[]; warnings: string[] }[] }
type Cannib = { locale: string; a: string; b: string; reason: string; level: string }[]
const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginTop: 16 }

export function SeoToolsActions() {
  const [busy, setBusy] = useState('')
  const [audit, setAudit] = useState<Audit | null>(null)
  const [cannib, setCannib] = useState<Cannib | null>(null)
  const [err, setErr] = useState('')
  const get = async (k: string, url: string) => {
    setBusy(k)
    setErr('')
    const r = await fetch(url, { credentials: 'include' })
    const j = await r.json()
    setBusy('')
    if (!r.ok) setErr(j.error)
    return r.ok ? j : null
  }
  return (
    <div style={box}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn--style-primary btn--size-small" style={{ margin: 0 }} disabled={!!busy} onClick={async () => setAudit(await get('a', '/api/seo/audit-all'))}>
          {busy === 'a' ? 'Audit en cours…' : 'Auditer toutes les pages (FR/EN/AR)'}
        </button>
        <button type="button" className="btn btn--style-secondary btn--size-small" style={{ margin: 0 }} disabled={!!busy} onClick={async () => setCannib(await get('c', '/api/seo/cannibalisation'))}>
          {busy === 'c' ? 'Analyse…' : 'Détecter la cannibalisation'}
        </button>
      </div>
      {err && <p style={{ color: '#dc2626' }}>{err}</p>}
      {audit && (
        <>
          <p><strong>{audit.total}</strong> versions auditées · score moyen <strong>{audit.average}/100</strong> · <strong>{audit.withErrors}</strong> avec erreur bloquante</p>
          <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
            <tbody>
              {audit.rows.slice(0, 60).map((r) => (
                <tr key={r.path}><td style={{ padding: 4 }}>{r.path}</td><td style={{ padding: 4 }}>{r.score}</td><td style={{ padding: 4, color: '#dc2626' }}>{r.errors.join(' ; ')}</td><td style={{ padding: 4, opacity: 0.75 }}>{r.warnings.join(' ; ')}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {cannib && (
        <>
          <p><strong>{cannib.length}</strong> paire(s) à examiner</p>
          <ul style={{ fontSize: 12 }}>{cannib.slice(0, 80).map((c) => <li key={c.a + c.b}>[{c.locale}] {c.a} ↔ {c.b} — {c.reason} ({c.level})</li>)}</ul>
        </>
      )}
    </div>
  )
}
