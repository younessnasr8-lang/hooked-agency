'use client'
import { useState } from 'react'

const btn: React.CSSProperties = { padding: '8px 14px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-50)', cursor: 'pointer', fontWeight: 600 }

/** Actions de connexion Google Business Profile (aucun secret ne transite par le navigateur). */
export function GoogleReviewsActions({ canAdmin, canSync, connected, configured }: { canAdmin: boolean; canSync: boolean; connected: boolean; configured: boolean }) {
  const [busy, setBusy] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const call = async (path: string, label: string) => {
    setBusy(label)
    setMsg(null)
    try {
      const r = await fetch(`/api/reviews/google/${path}`, { method: 'POST', credentials: 'include' })
      const j = (await r.json().catch(() => ({}))) as { message?: string; error?: string; deleted?: number; revoked?: boolean }
      setMsg(r.ok ? j.message ?? (path === 'disconnect' ? `Déconnecté (${j.revoked ? 'jeton révoqué' : 'révocation non confirmée'}, ${j.deleted ?? 0} avis supprimés).` : 'Terminé.') : j.error ?? j.message ?? `Erreur ${r.status}`)
      if (r.ok) setTimeout(() => window.location.reload(), 1200)
    } finally {
      setBusy(null)
    }
  }
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14, alignItems: 'center' }}>
      {canAdmin && (
        <a href="/api/reviews/google/connect" style={{ ...btn, textDecoration: 'none', opacity: configured ? 1 : 0.5, pointerEvents: configured ? 'auto' : 'none' }} aria-disabled={!configured}>
          {connected ? 'Reconnecter Google' : 'Connecter Google Business Profile'}
        </a>
      )}
      {canSync && (
        <button type="button" style={btn} disabled={!!busy || !connected} onClick={() => call('sync', 'sync')}>
          {busy === 'sync' ? 'Synchronisation…' : 'Synchroniser maintenant'}
        </button>
      )}
      {canAdmin && connected && (
        <button
          type="button"
          style={{ ...btn, color: '#dc2626' }}
          disabled={!!busy}
          onClick={() => {
            if (window.confirm('Déconnecter Google Business Profile ? Le jeton sera révoqué et tous les avis issus de l’API seront supprimés de Hooked OS et du site.')) void call('disconnect', 'disconnect')
          }}
        >
          {busy === 'disconnect' ? 'Déconnexion…' : 'Déconnecter et révoquer l’accès'}
        </button>
      )}
      {msg && <span role="status" style={{ fontSize: 13 }}>{msg}</span>}
    </div>
  )
}
