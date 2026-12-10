'use client'

import { useDocumentInfo } from '@payloadcms/ui'
import { useState } from 'react'

/** Barre latérale d'une page : enregistrer sa structure comme modèle réutilisable. */
export function SaveAsTemplate() {
  const { id } = useDocumentInfo()
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  if (!id) return null
  async function save() {
    const r = await fetch(`/api/pages/${id}/save-as-template`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    const j = await r.json()
    setMsg(r.ok ? 'Modèle enregistré ✔' : j.error)
  }
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>
        Enregistrer comme modèle
      </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nom du modèle"
        style={{
          width: '100%',
          padding: '6px 8px',
          border: '1px solid var(--theme-elevation-200)',
          borderRadius: 4,
          background: 'var(--theme-input-bg)',
          color: 'inherit',
        }}
      />
      <button
        type="button"
        className="btn btn--style-secondary btn--size-small"
        style={{ marginTop: 6 }}
        disabled={!name}
        onClick={save}
      >
        Enregistrer
      </button>
      {msg && <p style={{ fontSize: 12, margin: '4px 0 0' }}>{msg}</p>}
    </div>
  )
}
