'use client'

import { useEffect, useState } from 'react'

type Lang = { links: number; orphans: string[]; excessive: string[]; broken: string[] }
type Analysis = { nodes: number; links: number; byLanguage: Record<'fr' | 'en' | 'ar', Lang> }

/** Synthèse de l’Internal Linking Engine : graphe, orphelines, liens excessifs ou cassés, par langue. */
export function LinkingPanel() {
  const [a, setA] = useState<Analysis | null>(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const load = () =>
    fetch('/api/internal-links/analysis', { credentials: 'include' })
      .then((r) => r.json())
      .then(setA)
  useEffect(() => {
    load()
  }, [])
  async function rebuild() {
    setBusy(true)
    const r = await fetch('/api/internal-links/rebuild', { method: 'POST', credentials: 'include' })
    const j = await r.json()
    setMsg(
      r.ok
        ? `${j.created} liens créés, ${j.updated} mis à jour, ${j.removed} retirés (liens manuels et désactivés conservés).`
        : j.error,
    )
    setBusy(false)
    load()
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
    minWidth: 120,
  }
  return (
    <div style={box}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <strong>Internal Linking Engine</strong>
        <button
          type="button"
          onClick={rebuild}
          disabled={busy}
          className="btn btn--style-primary btn--size-small"
          style={{ margin: 0 }}
        >
          {busy ? 'Reconstruction…' : 'Reconstruire le maillage'}
        </button>
      </div>
      {a && (
        <>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '12px 0' }}>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{a.nodes}</b>
              <br />
              pages publiées
            </div>
            <div style={kpi}>
              <b style={{ fontSize: 20 }}>{a.links}</b>
              <br />
              liens actifs
            </div>
            {(['fr', 'en', 'ar'] as const).map((l) => (
              <div key={l} style={kpi}>
                <b style={{ fontSize: 20 }}>{a.byLanguage[l].links}</b> liens {l.toUpperCase()}
                <br />
                {a.byLanguage[l].orphans.length} orphelines · {a.byLanguage[l].excessive.length}{' '}
                excessives · {a.byLanguage[l].broken.length} cassés
              </div>
            ))}
          </div>
          {(['fr', 'en', 'ar'] as const).map((l) =>
            a.byLanguage[l].orphans.length ||
            a.byLanguage[l].broken.length ||
            a.byLanguage[l].excessive.length ? (
              <details key={l}>
                <summary>À corriger ({l.toUpperCase()})</summary>
                <ul style={{ fontSize: 13 }}>
                  {a.byLanguage[l].orphans.map((o) => (
                    <li key={o}>Orpheline : {o}</li>
                  ))}
                  {a.byLanguage[l].excessive.map((o) => (
                    <li key={o}>Trop de liens sortants : {o}</li>
                  ))}
                  {a.byLanguage[l].broken.map((o) => (
                    <li key={o}>Lien vers une page non publiée : {o}</li>
                  ))}
                </ul>
              </details>
            ) : null,
          )}
        </>
      )}
      <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>
        Règles approuvées (insertion automatique) : parent, déclinaisons locales, même ville, même
        service, services complémentaires, hub ville. Les pages en brouillon ne sont jamais reliées.{' '}
        {msg}
      </p>
    </div>
  )
}
