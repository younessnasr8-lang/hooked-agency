'use client'

import { useEffect, useState } from 'react'

type Comp = {
  id: number
  name: string
  domain?: string
  kind?: string
  domainRating?: number
  observationCount?: number
}
type Obs = {
  id: number
  query: string
  channel: string
  method: string
  position?: number
  competitor?: { id: number; name: string } | number | null
}
type Opp = {
  id: number
  primaryKeywordText: string
  language: string
  kind: string
  status: string
  priority: string
}
type AiObs = { id: number; competitors?: string[]; hookedMentioned?: boolean }

const CHANNEL: Record<string, string> = {
  'google-organic': 'Google',
  'google-maps': 'Maps',
  'google-ads': 'Annonces',
  llm: 'IA',
  web: 'Web',
  backlinks: 'Liens',
}
const METHOD: Record<string, string> = {
  'manual-ui': 'manuel',
  api: 'API',
  'web-search': 'recherche web',
  'client-provided': 'direction',
}

/** Competitor Intelligence : couverture des relevés par requête prioritaire, concurrents les plus vus, recommandations IA. */
export function CompetitorPanel() {
  const [comps, setComps] = useState<Comp[]>([])
  const [obs, setObs] = useState<Obs[]>([])
  const [opps, setOpps] = useState<Opp[]>([])
  const [ai, setAi] = useState<AiObs[]>([])
  useEffect(() => {
    const get = (u: string) => fetch(u, { credentials: 'include' }).then((r) => r.json())
    Promise.all([
      get('/api/competitors?limit=500&depth=0&sort=-observationCount'),
      get('/api/competitor-observations?limit=2000&depth=1'),
      get(
        '/api/seo-opportunities?limit=500&depth=0&where[priority][equals]=1&where[kind][not_equals]=content-guide&sort=-score',
      ),
      get('/api/ai-observations?limit=2000&depth=0'),
    ]).then(([c, o, p, a]) => {
      setComps(c.docs ?? [])
      setObs(o.docs ?? [])
      setOpps(p.docs ?? [])
      setAi(a.docs ?? [])
    })
  }, [])

  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
  const obsFor = (q: string) => obs.filter((o) => norm(o.query) === norm(q))
  const aiNames = new Map<string, number>()
  for (const a of ai) for (const n of a.competitors ?? []) aiNames.set(n, (aiNames.get(n) ?? 0) + 1)
  const covered = opps.filter((o) => obsFor(o.primaryKeywordText).length > 0).length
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
    minWidth: 130,
  }

  return (
    <div style={box}>
      <strong>Competitor Intelligence</strong>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '12px 0' }}>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{comps.length}</b>
          <br />
          concurrents
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{obs.length}</b>
          <br />
          observations sourcées
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>
            {covered}/{opps.length}
          </b>
          <br />
          requêtes P1 relevées
        </div>
        <div style={kpi}>
          <b style={{ fontSize: 20 }}>{ai.length}</b>
          <br />
          réponses IA relevées
        </div>
      </div>
      <details open>
        <summary>Requêtes prioritaires à relever (P1)</summary>
        <p style={{ fontSize: 12, opacity: 0.7 }}>
          Pour chaque requête : relever le top 10 Google, le pack Maps et la réponse de 2 assistants
          IA, avec la méthode utilisée. Rien n’est rempli tant qu’aucune observation ne le prouve.
        </p>
        <table style={{ width: '100%', fontSize: 13 }}>
          <tbody>
            {opps.slice(0, 40).map((o) => {
              const list = obsFor(o.primaryKeywordText)
              const channels = [...new Set(list.map((x) => CHANNEL[x.channel] ?? x.channel))]
              return (
                <tr key={o.id}>
                  <td>{o.primaryKeywordText}</td>
                  <td>{o.language.toUpperCase()}</td>
                  <td>
                    {list.length
                      ? `${list.length} relevé(s) : ${channels.join(', ')}`
                      : 'à relever'}
                  </td>
                  <td>{[...new Set(list.map((x) => METHOD[x.method] ?? x.method))].join(', ')}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </details>
      <details>
        <summary>Agences citées par les assistants IA ({aiNames.size})</summary>
        <ul style={{ fontSize: 13 }}>
          {[...aiNames.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([n, c]) => (
              <li key={n}>
                {n} — {c} réponse(s)
              </li>
            ))}
          {!aiNames.size && (
            <li>Aucune réponse IA relevée pour l’instant (Prompts IA → Observations).</li>
          )}
        </ul>
      </details>
      <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>
        Méthodes distinguées : relevé manuel d’interface, API, recherche web (autre moteur que
        Google), information de la direction. Le Domain Rating vient de l’API Ahrefs (gratuite) ;
        les positions Google par API demandent un abonnement payant, non engagé.
      </p>
    </div>
  )
}
