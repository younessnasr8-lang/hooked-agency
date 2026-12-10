'use client'

import { useEffect, useState } from 'react'

type Tpl = { id: number; name: string; description?: string; pageType: string }

/** Pages (Page Builder) : créer une page depuis un modèle. Duplication : bouton « Dupliquer » de chaque page. */
export function PageTemplatesPanel() {
  const [tpls, setTpls] = useState<Tpl[]>([])
  const [tpl, setTpl] = useState('')
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [msg, setMsg] = useState('')
  useEffect(() => {
    fetch('/api/page-templates?limit=100&sort=name&depth=0', { credentials: 'include' })
      .then((r) => r.json())
      .then((j) => setTpls(j.docs ?? []))
  }, [])
  async function create() {
    setMsg('Création…')
    const r = await fetch('/api/pages/from-template', {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ templateId: Number(tpl), title, slug }),
    })
    const j = await r.json()
    if (r.ok) window.location.href = `/admin/collections/pages/${j.id}`
    else setMsg(j.error)
  }
  const box: React.CSSProperties = {
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  }
  const input: React.CSSProperties = {
    padding: '6px 10px',
    border: '1px solid var(--theme-elevation-200)',
    borderRadius: 4,
    background: 'var(--theme-input-bg)',
    color: 'inherit',
  }
  const current = tpls.find((t) => String(t.id) === tpl)
  return (
    <div style={box}>
      <strong>Créer une page depuis un modèle</strong>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        <select
          aria-label="Modèle"
          value={tpl}
          onChange={(e) => setTpl(e.target.value)}
          style={input}
        >
          <option value="">— Modèle —</option>
          {tpls.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <input
          aria-label="Titre"
          placeholder="Titre de la page"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={input}
        />
        <input
          aria-label="Slug"
          placeholder="slug-fr"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          style={input}
        />
        <button
          type="button"
          className="btn btn--style-primary btn--size-small"
          style={{ margin: 0 }}
          disabled={!tpl || !title || !slug}
          onClick={create}
        >
          Créer le brouillon
        </button>
      </div>
      {current?.description && (
        <p style={{ fontSize: 12, opacity: 0.75, margin: '8px 0 0' }}>{current.description}</p>
      )}
      <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>
        La page est créée en brouillon dans les trois langues du modèle (slugs EN/AR à ajuster).
        Pour copier une page existante : menu « … » → Dupliquer. Pour enregistrer une page comme
        modèle : barre latérale de la page → « Enregistrer comme modèle ». {msg}
      </p>
    </div>
  )
}
