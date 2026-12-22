'use client'

import { useState } from 'react'

const OPTIONS = [
  ['todo', 'À faire'],
  ['draft', 'En cours (brouillon)'],
  ['done', 'Enrichie et publiée'],
] as const

/** Avancement de l'enrichissement d'une page du plan P1/P2/P3 : choisi par une personne, jamais déduit. */
export function EnrichStatus({ id, value }: { id: number; value: string }) {
  const [v, setV] = useState(value)
  const [state, setState] = useState<'' | 'saving' | 'ok' | 'error'>('')
  const set = async (next: string) => {
    setState('saving')
    const r = await fetch('/api/os/pages/enrich-status', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, status: next }) })
    if (r.ok) {
      setV(next)
      setState('ok')
    } else setState('error')
  }
  return (
    <span className="hk-seg" role="group" aria-label="Avancement de l’enrichissement">
      {OPTIONS.map(([k, label]) => (
        <button key={k} type="button" aria-pressed={v === k} disabled={state === 'saving'} onClick={() => set(k)}>
          {label}
        </button>
      ))}
      {state === 'error' && <span className="hk-badge" data-tone="danger">Non enregistré</span>}
    </span>
  )
}
