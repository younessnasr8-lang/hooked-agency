'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

type Row = { path: string; fr: string; target: string; status: string }
type Plan = { path: string; action: string; reason: string }
const STATUS: Record<string, [string, 'success' | 'warning' | 'danger' | undefined]> = {
  missing: ['Manquante', 'danger'],
  stale: ['Obsolète (FR modifié)', 'warning'],
  'stale-manual': ['Validée, FR modifié depuis : à revoir', 'warning'],
  manual: ['Validée à la main', 'success'],
  'up-to-date': ['Traduction automatique à jour', undefined],
  untracked: ['Existante, non suivie', undefined],
}

/**
 * Traduction assistée d'une page (FR → EN ou AR), sur le moteur existant (mémoire de traduction, glossaire) :
 * état champ par champ, simulation, traduction en brouillon quand un moteur est configuré, validation humaine.
 * Rien n'est publié ici ; une traduction validée à la main n'est jamais écrasée automatiquement.
 */
export function TranslationAssist({ collection, id, locale, editHref }: { collection: string; id: number; locale: 'en' | 'ar'; editHref: string }) {
  const router = useRouter()
  const [rows, setRows] = useState<Row[] | null>(null)
  const [plan, setPlan] = useState<Plan[] | null>(null)
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [msg, setMsg] = useState<{ tone: 'success' | 'danger' | 'info'; text: string } | null>(null)
  const [busy, setBusy] = useState('')
  const load = async () => {
    const r = await fetch(`/api/translation/doc?collection=${collection}&id=${id}`, { credentials: 'include' })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) return setMsg({ tone: 'danger', text: j.error ?? 'Suivi des traductions indisponible pour ce contenu.' })
    setRows(j.fields?.[locale] ?? [])
  }
  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collection, id, locale])
  const run = async (apply: boolean) => {
    setBusy(apply ? 'apply' : 'sim')
    setMsg(null)
    const r = await fetch('/api/translation/run', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: [{ collection, id }], locales: [locale], apply, ...(sel.size ? { paths: [...sel] } : {}) }) })
    const j = await r.json().catch(() => ({}))
    setBusy('')
    if (!r.ok) return setMsg({ tone: 'danger', text: j.error ?? r.statusText })
    const res = j.results?.[0]
    setPlan(res?.plan ?? [])
    const err = j.errors?.[0]?.error ?? res?.errors?.[0]?.error
    if (err) return setMsg({ tone: 'info', text: err })
    if (apply) {
      setMsg({ tone: 'success', text: `${res?.applied?.length ?? 0} champ(s) traduit(s) en brouillon ${locale.toUpperCase()}. À relire dans l’onglet Contenu avant publication.` })
      router.refresh()
      load()
    } else setMsg({ tone: 'info', text: `Simulation : ${(res?.plan ?? []).filter((p: Plan) => p.action === 'translate').length} champ(s) à traduire, ${(res?.plan ?? []).filter((p: Plan) => p.action === 'review').length} à revoir. Rien n’a été écrit.` })
  }
  const validate = async () => {
    setBusy('val')
    const r = await fetch('/api/translation/validate', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ collection, id, locale, ...(sel.size ? { paths: [...sel] } : {}) }) })
    const j = await r.json().catch(() => ({}))
    setBusy('')
    if (!r.ok) return setMsg({ tone: 'danger', text: j.error ?? r.statusText })
    setMsg({ tone: 'success', text: `${j.validated} champ(s) marqué(s) « validé à la main » : ils ne seront plus jamais écrasés automatiquement.` })
    load()
  }
  const todo = (rows ?? []).filter((r) => r.status !== 'manual' && r.status !== 'up-to-date')
  const shown = rows ? [...todo, ...rows.filter((r) => !todo.includes(r))] : []
  return (
    <div>
      <div className="hk-filters" style={{ margin: '8px 0 12px' }}>
        <button type="button" className="hk-actions__btn" disabled={!!busy} onClick={() => run(false)}>
          {busy === 'sim' ? 'Simulation…' : 'Simuler la traduction'}
        </button>
        <button type="button" className="hk-actions__btn" disabled={!!busy} onClick={() => run(true)}>
          {busy === 'apply' ? 'Traduction…' : 'Traduire en brouillon'}
        </button>
        <button type="button" className="hk-actions__btn hk-actions__btn--primary" disabled={!!busy || !rows?.length} onClick={validate}>
          {busy === 'val' ? 'Validation…' : sel.size ? `Valider ${sel.size} champ(s) relu(s)` : 'Valider les champs relus (tous)'}
        </button>
        <a className="hk-link" href={editHref}>
          Relire et corriger dans l’onglet Contenu
        </a>
      </div>
      {msg && (
        <p className="hk-note" data-tone={msg.tone} role="status">
          {msg.text}
        </p>
      )}
      {plan && plan.length > 0 && (
        <ul className="hk-checks">
          {plan.map((p) => (
            <li key={p.path}>
              <span className="hk-badge" data-tone={p.action === 'review' ? 'warning' : 'info'}>
                {p.action === 'review' ? 'à revoir' : 'à traduire'}
              </span>{' '}
              <code>{p.path}</code> — {p.reason}
            </li>
          ))}
        </ul>
      )}
      {!rows ? (
        <p className="hk-muted">Chargement de l’état des traductions…</p>
      ) : !rows.length ? (
        <p className="hk-empty">Aucun champ traduisible suivi.</p>
      ) : (
        <div className="hk-scroll-x">
          <table className="hk-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="hk-sr">Sélection</span>
                </th>
                <th scope="col">Champ</th>
                <th scope="col">État</th>
                <th scope="col">Français (référence)</th>
                <th scope="col">{locale.toUpperCase()}</th>
              </tr>
            </thead>
            <tbody>
              {shown.slice(0, 80).map((r) => (
                <tr key={r.path}>
                  <td>
                    <input type="checkbox" aria-label={`Sélectionner ${r.path}`} checked={sel.has(r.path)} onChange={(e) => setSel((s) => { const n = new Set(s); if (e.target.checked) n.add(r.path); else n.delete(r.path); return n })} />
                  </td>
                  <td>
                    <code style={{ fontSize: 11 }}>{r.path}</code>
                  </td>
                  <td>
                    <span className="hk-badge" data-tone={STATUS[r.status]?.[1]}>
                      {STATUS[r.status]?.[0] ?? r.status}
                    </span>
                  </td>
                  <td dir="auto" style={{ fontSize: 12, maxWidth: 320 }}>
                    {r.fr.slice(0, 220)}
                    {r.fr.length > 220 ? '…' : ''}
                  </td>
                  <td dir="auto" style={{ fontSize: 12, maxWidth: 320 }}>
                    {r.target ? `${r.target.slice(0, 220)}${r.target.length > 220 ? '…' : ''}` : <span className="hk-muted">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shown.length > 80 && <p className="hk-muted">{shown.length - 80} autre(s) champ(s) : voir le centre de traduction.</p>}
        </div>
      )}
    </div>
  )
}
