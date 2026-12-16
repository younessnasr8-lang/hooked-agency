'use client'
import { useAuth, useDocumentInfo, useFormFields } from '@payloadcms/ui'
import { useState } from 'react'

const btn: React.CSSProperties = { padding: '7px 12px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-50)', cursor: 'pointer', fontWeight: 600 }

/**
 * Validation humaine des réponses aux avis Google : le brouillon doit d'abord être enregistré, puis un administrateur
 * l'approuve explicitement (confirmation) ; la réponse n'est jamais envoyée automatiquement.
 */
export function GoogleReviewReplyActions() {
  const { id } = useDocumentInfo()
  const { user } = useAuth()
  const draft = useFormFields(([fields]) => fields?.replyDraft?.value as string | undefined)
  const reply = useFormFields(([fields]) => fields?.reply?.value as string | undefined)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const roles = ((user as { roles?: string[] } | null)?.roles ?? []) as string[]
  const isAdmin = roles.includes('admin') || roles.includes('super-admin')
  if (!id) return null
  const send = async (action: 'publish' | 'delete') => {
    setBusy(true)
    setMsg(null)
    try {
      const r = await fetch('/api/reviews/google/reply', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, action }) })
      const j = (await r.json().catch(() => ({}))) as { error?: string }
      setMsg(r.ok ? (action === 'publish' ? 'Réponse publiée sur Google.' : 'Réponse supprimée sur Google.') : j.error ?? `Erreur ${r.status}`)
      if (r.ok) setTimeout(() => window.location.reload(), 1200)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div style={{ margin: '4px 0 18px' }}>
      {!isAdmin ? (
        <p style={{ fontSize: 13, opacity: 0.75 }}>Enregistrez le brouillon : un administrateur l’approuvera avant toute publication sur Google.</p>
      ) : (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            style={btn}
            disabled={busy || !draft?.trim()}
            onClick={() => {
              if (window.confirm('Approuver et publier cette réponse sur Google ? Elle sera visible publiquement sur la fiche Hooked Digital. Enregistrez d’abord le brouillon.')) void send('publish')
            }}
          >
            Approuver et publier sur Google
          </button>
          {reply && (
            <button type="button" style={{ ...btn, color: '#dc2626' }} disabled={busy} onClick={() => window.confirm('Supprimer la réponse publiée sur Google ?') && void send('delete')}>
              Supprimer la réponse publiée
            </button>
          )}
          {msg && <span role="status" style={{ fontSize: 13 }}>{msg}</span>}
        </div>
      )}
    </div>
  )
}
