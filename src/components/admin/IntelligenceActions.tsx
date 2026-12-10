'use client'

import { useState } from 'react'

/** Actions : import CSV Google / Bing, synchronisation des intégrations (journalisée). */
export function IntelligenceActions() {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    const r = await fetch('/api/search-performance/import', {
      method: 'POST',
      credentials: 'include',
      body: new FormData(e.currentTarget),
    })
    const j = await r.json()
    setMsg(r.ok ? `${j.imported} lignes importées — rechargez la page.` : j.error)
    setBusy(false)
  }
  async function sync(key: string) {
    setBusy(true)
    const r = await fetch(`/api/integration-runs/sync?key=${key}`, {
      method: 'POST',
      credentials: 'include',
    })
    const j = await r.json()
    setMsg(`${key} : ${j.status} — ${j.message ?? j.error}`)
    setBusy(false)
  }
  const box: React.CSSProperties = {
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
  }
  return (
    <div style={box}>
      <strong>Importer un export Google Search Console ou Bing (CSV)</strong>
      <form
        onSubmit={upload}
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8, alignItems: 'center' }}
      >
        <select name="source" aria-label="Source" defaultValue="gsc">
          <option value="gsc">Google Search Console</option>
          <option value="bing">Bing Webmaster</option>
        </select>
        <label style={{ fontSize: 13 }}>
          Fin de période <input type="date" name="periodEnd" />
        </label>
        <input type="file" name="file" accept=".csv,text/csv" required />
        <button
          type="submit"
          disabled={busy}
          className="btn btn--style-primary btn--size-small"
          style={{ margin: 0 }}
        >
          Importer
        </button>
      </form>
      <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['gsc', 'bing', 'pagespeed', 'openai', 'gemini', 'perplexity', 'anthropic'].map((k) => (
          <button
            key={k}
            type="button"
            disabled={busy}
            className="btn btn--style-secondary btn--size-small"
            style={{ margin: 0 }}
            onClick={() => sync(k)}
          >
            Synchroniser {k}
          </button>
        ))}
      </div>
      <p style={{ fontSize: 12, opacity: 0.75, marginBottom: 0 }}>
        Sans identifiants, la synchronisation est journalisée « skipped » avec la marche à suivre.
        Les services payants restent bloqués sans autorisation de dépense. {msg}
      </p>
    </div>
  )
}
