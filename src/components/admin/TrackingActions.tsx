'use client'

import { useState } from 'react'

async function call(path: string, body?: unknown) {
  const r = await fetch(`/api/${path}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const j = (await r.json().catch(() => ({}))) as { ok?: boolean; message?: string; error?: string; created?: number; result?: { status: string; message: string }; results?: { key: string; status: string }[]; report?: { blocking: string[]; warnings: string[] } }
  if (j.result) return `${j.result.status} — ${j.result.message.split('\n')[0]}`
  if (j.results) return `${j.results.length} intégration(s) testée(s) : ${j.results.filter((x) => x.status === 'ok').length} OK, ${j.results.filter((x) => x.status === 'error').length} en erreur. Rechargez la page.`
  if (j.report && !j.ok) return `${j.message ?? 'Refusé'} ${j.report.blocking.join(' ')}`
  if (typeof j.created === 'number') return `${j.created} fiche(s) créée(s). Rechargez la page.`
  return j.message ?? j.error ?? (r.ok ? 'OK' : `Erreur ${r.status}`)
}

export const btn: React.CSSProperties = { padding: '5px 12px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-elevation-50)', cursor: 'pointer', fontSize: 13 }

function useRunner() {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const run = (fn: () => Promise<string>) => async () => {
    setBusy(true)
    setMsg('…')
    setMsg(await fn())
    setBusy(false)
  }
  return { msg, busy, run }
}

/** Initialisation, tests, session de test du navigateur, export Google Ads. */
export function TrackingTools({ canEdit, seeded, eventsSeeded }: { canEdit: boolean; seeded: boolean; eventsSeeded: boolean }) {
  const { msg, busy, run } = useRunner()
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {canEdit && !seeded && (
        <button type="button" style={{ ...btn, fontWeight: 600 }} disabled={busy} onClick={run(() => call('tracking-integrations/seed'))} title="Crée les fiches d’intégration manquantes et reprend les identifiants des Paramètres du site, sans rien activer de nouveau">
          Initialiser les intégrations
        </button>
      )}
      {canEdit && !eventsSeeded && (
        <button type="button" style={{ ...btn, fontWeight: 600 }} disabled={busy} onClick={run(() => call('tracking-events/seed'))}>
          Initialiser la bibliothèque d’événements
        </button>
      )}
      <button type="button" style={btn} disabled={busy} onClick={run(() => call('tracking-integrations/test-all'))}>
        Tester toutes les intégrations
      </button>
      <button type="button" style={btn} disabled={busy} onClick={run(async () => { await call('tracking-logs/debug-session', { on: true }); return 'Session de test active 2 h dans ce navigateur : ouvrez le site dans un autre onglet, acceptez les cookies et naviguez ; les événements apparaissent ci-dessous.' })}>
        Démarrer une session de test
      </button>
      <button type="button" style={btn} disabled={busy} onClick={run(async () => { await call('tracking-logs/debug-session', { on: false }); return 'Session de test arrêtée.' })}>
        Arrêter la session de test
      </button>
      {canEdit && (
        <a href="/api/tracking-logs/ads-offline.csv" style={{ ...btn, textDecoration: 'none', color: 'inherit' }}>
          Export Google Ads (conversions hors ligne, CSV)
        </a>
      )}
      {msg && <span style={{ fontSize: 13, opacity: 0.85 }}>{msg}</span>}
    </div>
  )
}

export function TestButton({ k }: { k: string }) {
  const { msg, busy, run } = useRunner()
  return (
    <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
      <button type="button" style={{ ...btn, fontSize: 12, padding: '3px 8px' }} disabled={busy} onClick={run(() => call(`tracking-integrations/test/${k}`))}>
        Tester
      </button>
      {msg && <span style={{ fontSize: 12, opacity: 0.8 }}>{msg}</span>}
    </span>
  )
}

/** Coupure d'urgence : raison obligatoire, confirmation, administrateur avec 2FA. */
export function KillSwitch({ on, canAct }: { on: boolean; canAct: boolean }) {
  const { msg, busy, run } = useRunner()
  const [reason, setReason] = useState('')
  if (!canAct) return null
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {on ? (
        <button type="button" style={{ ...btn, fontWeight: 600 }} disabled={busy} onClick={run(async () => (window.confirm('Lever la coupure d’urgence ? Les balises actives seront de nouveau chargées.') ? call('tracking-logs/kill-switch', { on: false }) : 'Annulé'))}>
          Lever la coupure d’urgence
        </button>
      ) : (
        <>
          <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Raison (obligatoire)" aria-label="Raison de la coupure" style={{ minWidth: 260, padding: '5px 8px', borderRadius: 6, border: '1px solid var(--theme-elevation-250)', background: 'var(--theme-input-bg)' }} />
          <button
            type="button"
            style={{ ...btn, fontWeight: 700, borderColor: '#dc2626', color: '#dc2626' }}
            disabled={busy || !reason.trim()}
            onClick={run(async () => (window.confirm('Couper immédiatement toutes les balises marketing et tous les scripts sur le site public ?') ? call('tracking-logs/kill-switch', { on: true, reason }) : 'Annulé'))}
          >
            Coupure d’urgence
          </button>
        </>
      )}
      {msg && <span style={{ fontSize: 13 }}>{msg}{msg.startsWith('OK') || msg === 'OK' ? ' — rechargez la page.' : ''}</span>}
    </div>
  )
}

/** Validation d'un script : le nom est recopié en confirmation. */
export function ValidateScript({ id, name }: { id: number; name: string }) {
  const { msg, busy, run } = useRunner()
  return (
    <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
      <button
        type="button"
        style={{ ...btn, fontSize: 12, padding: '3px 8px' }}
        disabled={busy}
        onClick={run(async () => {
          const confirm = window.prompt(`Valider le script « ${name} » ? Il sera chargé sur le site public (environnements choisis). Recopiez son nom pour confirmer :`)
          if (confirm == null) return 'Annulé'
          return call(`tracking-scripts/${id}/validate`, { confirm })
        })}
      >
        Valider
      </button>
      {msg && <span style={{ fontSize: 12, opacity: 0.85 }}>{msg}</span>}
    </span>
  )
}
