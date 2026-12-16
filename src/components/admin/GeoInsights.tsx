'use client'
import { HookedLoader } from '@/components/brand/HookedLoader'

import { useEffect, useState } from 'react'

type Stats = {
  total: number
  api: number
  manual: number
  mentionRate: number | null
  citationRate: number | null
  shareOfVoice: number | null
  byEngine: Record<string, { total: number; mentions: number }>
  competitors: { name: string; n: number }[]
  sourceDomains: { name: string; n: number }[]
}

const pct = (v: number | null) => (v == null ? '—' : `${Math.round(v * 100)} %`)

/** GEO Intelligence : synthèse des observations des moteurs IA. */
export function GeoInsights() {
  const [s, setS] = useState<Stats | null>(null)
  useEffect(() => {
    fetch('/api/ai-prompts/stats', { credentials: 'include' })
      .then((r) => r.json())
      .then(setS)
      .catch(() => undefined)
  }, [])
  const box: React.CSSProperties = {
    border: '1px solid var(--theme-elevation-150)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  }
  const kpi: React.CSSProperties = {
    padding: '8px 12px',
    borderRadius: 8,
    background: 'var(--theme-elevation-50)',
    minWidth: 140,
  }
  if (!s) return <div style={box}><HookedLoader label="Chargement de la visibilité IA…" size={40} /></div>
  return (
    <div style={box}>
      <strong>GEO Intelligence</strong>
      <p style={{ margin: '6px 0 12px', opacity: 0.75, fontSize: 13 }}>
        Calculé sur {s.total} observations enregistrées ({s.manual} relevés manuels dans les
        interfaces publiques, {s.api} via API). Les prompts « suggérés » sont des hypothèses : leur
        fréquence réelle n’est pas connue. Indicateurs internes, pas un classement officiel.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{pct(s.mentionRate)}</div>réponses
          mentionnant Hooked
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{pct(s.citationRate)}</div>réponses citant
          le site
        </div>
        <div style={kpi}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{pct(s.shareOfVoice)}</div>part de voix IA
        </div>
        {Object.entries(s.byEngine).map(([e, v]) => (
          <div key={e} style={kpi}>
            {e} : {v.mentions}/{v.total}
          </div>
        ))}
      </div>
      {s.total === 0 && (
        <p style={{ fontSize: 13, marginTop: 12 }}>
          Aucune observation pour l’instant : ajoutez-en dans « Observations IA » (prompt testé,
          moteur, date, mention, concurrents, sources).
        </p>
      )}
      {s.competitors.length > 0 && (
        <p style={{ fontSize: 13, marginTop: 12 }}>
          Concurrents les plus recommandés :{' '}
          {s.competitors.map((c) => `${c.name} (${c.n})`).join(', ')}
        </p>
      )}
      {s.sourceDomains.length > 0 && (
        <p style={{ fontSize: 13 }}>
          Sources les plus citées : {s.sourceDomains.map((c) => `${c.name} (${c.n})`).join(', ')}
        </p>
      )}
    </div>
  )
}
