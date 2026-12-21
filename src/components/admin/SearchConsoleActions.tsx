'use client'

import { useEffect, useState } from 'react'
import { useDocumentInfo } from '@payloadcms/ui'

const btn: React.CSSProperties = { padding: '4px 10px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-50)', cursor: 'pointer', fontSize: 12 }

/** Bouton « Synchroniser maintenant » (5 derniers jours + historique manquant), lancé en arrière-plan. */
export function SearchConsoleSync({ connected = false, admin = false }: { connected?: boolean; admin?: boolean }) {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const disconnect = async () => {
    setBusy(true)
    const r = await fetch('/api/search-performance/gsc-oauth/disconnect', { method: 'POST', credentials: 'include' })
    const j = (await r.json().catch(() => ({}))) as { message?: string; error?: string }
    setMsg(j.message ?? j.error ?? `Erreur ${r.status}`)
    setBusy(false)
  }
  const run = (mode: 'daily' | 'backfill') => async () => {
    setBusy(true)
    const r = await fetch('/api/search-performance/gsc-sync', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode }) })
    const j = (await r.json().catch(() => ({}))) as { message?: string; error?: string }
    setMsg(j.message ?? j.error ?? `Erreur ${r.status}`)
    setBusy(false)
  }
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 8 }}>
      <button type="button" style={btn} disabled={busy} onClick={run('daily')}>
        Synchroniser maintenant
      </button>
      <button type="button" style={btn} disabled={busy} onClick={run('backfill')} title="Importe tous les jours disponibles chez Google qui manquent dans Hooked OS">
        Importer tout l’historique manquant
      </button>
      {admin && connected && (
        <button type="button" style={btn} disabled={busy} onClick={disconnect} title="Révoque le jeton chez Google ; les données importées sont conservées">
          Déconnecter
        </button>
      )}
      {msg && <span style={{ fontSize: 12, opacity: 0.8 }}>{msg}</span>}
    </div>
  )
}

type M = { key: string; path?: string; locale?: string; clicks: number; impressions: number; ctr: number; position: number | null }

/** Panneau de l'éditeur (barre latérale) : performances Search Console réelles de ce document sur 28 jours. */
export function SearchConsolePanel() {
  const { id, collectionSlug } = useDocumentInfo()
  const [data, setData] = useState<{ last: string | null; from?: string; byLocale: M[]; queries: M[] } | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    if (!id || !collectionSlug) return
    fetch(`/api/search-performance/doc?collection=${encodeURIComponent(collectionSlug)}&id=${encodeURIComponent(String(id))}`, { credentials: 'include' })
      .then(async (r) => (r.ok ? setData(await r.json()) : setErr(r.status === 403 ? '' : `Erreur ${r.status}`)))
      .catch(() => setErr('Données indisponibles'))
  }, [id, collectionSlug])
  if (!id || (!data && !err)) return null
  const f = (n: number | null, d = 0) => (n == null ? '—' : n.toLocaleString('fr-FR', { maximumFractionDigits: d }))
  return (
    <div style={{ border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 12, marginTop: 12, fontSize: 13 }}>
      <strong>Search Console (28 jours)</strong>
      {err && <div style={{ opacity: 0.7 }}>{err}</div>}
      {data && !data.last && <div style={{ opacity: 0.7 }}>Aucune donnée importée pour l’instant.</div>}
      {data?.last && (
        <>
          <div style={{ fontSize: 11, opacity: 0.6 }}>
            {data.from} → {data.last}
          </div>
          {!data.byLocale.length && <div style={{ opacity: 0.7 }}>Aucune impression Google sur la période.</div>}
          {data.byLocale.map((l) => (
            <div key={l.key} style={{ marginTop: 4 }}>
              <strong>{(l.key ?? '').toUpperCase()}</strong> : {f(l.clicks)} clics · {f(l.impressions)} impr. · CTR {f(l.ctr * 100, 1)} % · pos. {f(l.position, 1)}
            </div>
          ))}
          {data.queries.length > 0 && (
            <>
              <div style={{ marginTop: 8, fontWeight: 600 }}>Requêtes réelles</div>
              <ul style={{ margin: '4px 0 0', paddingInlineStart: 16 }}>
                {data.queries.map((q) => (
                  <li key={`${q.locale}-${q.key}`} dir="auto">
                    {q.key} <span style={{ opacity: 0.7 }}>({(q.locale ?? '').toUpperCase()} · {f(q.impressions)} impr. · pos. {f(q.position, 1)})</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div style={{ marginTop: 8 }}>
            <a href="/admin/search-console#pages">Tableau de bord Search Console</a>
          </div>
        </>
      )}
    </div>
  )
}
