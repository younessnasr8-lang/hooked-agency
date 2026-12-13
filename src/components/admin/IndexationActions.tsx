'use client'

import { useState } from 'react'

async function post(path: string, body?: unknown) {
  const r = await fetch(`/api/index-urls/${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const j = (await r.json().catch(() => ({}))) as { ok?: boolean; message?: string; error?: string }
  return j.message ?? j.error ?? (r.ok ? 'OK' : `Erreur ${r.status}`)
}

const btn: React.CSSProperties = { padding: '4px 10px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-50)', cursor: 'pointer', fontSize: 12 }

/** Boutons d'une URL : inspection Google, soumission IndexNow, demande manuelle faite. */
export function IndexationRowActions({ url, id, manual }: { url: string; id: number; manual?: boolean }) {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const run = (fn: () => Promise<string>) => async () => {
    setBusy(true)
    setMsg(await fn())
    setBusy(false)
  }
  return (
    <span style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <button type="button" style={btn} disabled={busy} onClick={run(() => post('inspect', { url }))} title="URL Inspection API (Search Console)">
        Inspecter
      </button>
      <button type="button" style={btn} disabled={busy} onClick={run(() => post('submit', { url }))} title="IndexNow : Bing et moteurs compatibles">
        Soumettre
      </button>
      {manual && (
        <button type="button" style={btn} disabled={busy} onClick={run(() => post('manual-done', { id }))} title="À cliquer après « Demander une indexation » dans Search Console">
          Demande faite
        </button>
      )}
      {msg && <span style={{ fontSize: 12, opacity: 0.8 }}>{msg}</span>}
    </span>
  )
}

/** Inspection ou soumission d'une URL quelconque du registre, et passage complet immédiat. */
export function IndexationTools({ urls }: { urls: { url: string; path: string }[] }) {
  const [url, setUrl] = useState(urls[0]?.url ?? '')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const run = (fn: () => Promise<string>) => async () => {
    setBusy(true)
    setMsg(await fn())
    setBusy(false)
  }
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <label htmlFor="idx-url" style={{ fontSize: 13 }}>URL :</label>
      <input id="idx-url" list="idx-urls" value={url} onChange={(e) => setUrl(e.target.value)} style={{ minWidth: 380, padding: '5px 8px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-input-bg)' }} />
      <datalist id="idx-urls">
        {urls.map((u) => (
          <option key={u.url} value={u.url}>{u.path}</option>
        ))}
      </datalist>
      <button type="button" style={btn} disabled={busy || !url} onClick={run(() => post('inspect', { url }))}>Inspecter l’URL (Google)</button>
      <button type="button" style={btn} disabled={busy || !url} onClick={run(() => post('submit', { url }))}>Soumettre (IndexNow)</button>
      <button type="button" style={{ ...btn, fontWeight: 600 }} disabled={busy} onClick={run(() => post('run'))}>Lancer un passage complet</button>
      {msg && <span style={{ fontSize: 13 }}>{msg}</span>}
    </div>
  )
}
