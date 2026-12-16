'use client'
import { useState } from 'react'
import { HookedLoader } from '@/components/brand/HookedLoader'

/** Lance l'optimisation en masse par lots (séquentiel côté serveur) et affiche le résultat de chaque lot. */
export function MediaBulkButton() {
  const [busy, setBusy] = useState(false)
  const [log, setLog] = useState<string[]>([])
  async function run() {
    setBusy(true)
    try {
      for (let i = 0; i < 20; i++) {
        const r = await fetch('/api/os/media/optimize?limit=25', { method: 'POST', credentials: 'include' })
        const d = (await r.json()) as { processed?: number; failures?: number; missing?: number[]; alts?: number; remaining?: number; error?: string }
        if (!r.ok) {
          setLog((l) => [...l, `Arrêt : ${d.error ?? r.status}`])
          break
        }
        setLog((l) => [...l, `Lot ${i + 1} : ${d.processed} traité(s), ${d.alts} texte(s) alternatif(s) complété(s), ${d.failures} échec(s)${d.missing?.length ? `, fichier absent du stockage pour les médias n° ${d.missing.join(", ")}` : ""}, ${d.remaining} restant(s)`])
        if (!d.remaining || !d.processed) break
      }
    } finally {
      setBusy(false)
    }
  }
  return (
    <div>
      <button type="button" className="hk-actions__btn" onClick={run} disabled={busy}>
        {busy ? <HookedLoader size={18} /> : null} Lancer l’optimisation en masse
      </button>
      {log.length > 0 && (
        <ul className="hk-list" aria-live="polite">
          {log.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
