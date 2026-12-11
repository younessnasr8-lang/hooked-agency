'use client'
import { useState } from 'react'

type Diff = { id: number; locale: string; field: string; before: string; after: string; status: string; note?: string }
const COLLS: [string, string][] = [
  ['services', 'Services'],
  ['local-services', 'Pages locales'],
  ['cities', 'Villes'],
  ['sectors', 'Secteurs'],
  ['pages', 'Pages'],
  ['posts', 'Articles'],
  ['faqs', 'FAQ'],
  ['keywords', 'Mots-clés'],
  ['service-categories', 'Catégories de services'],
  ['redirects', 'Redirections'],
]
const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginTop: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, fontSize: 12 }
const td: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top', fontSize: 12 }
const COLOR: Record<string, string> = { proposé: '#2563eb', appliqué: '#16a34a', ignoré: '#6b7280', erreur: '#dc2626' }
const btn = (p = false) => `btn btn--style-${p ? 'primary' : 'secondary'} btn--size-small`

export function ContentToolsPanel() {
  const [exp, setExp] = useState('services')
  const [imp, setImp] = useState('services')
  const [file, setFile] = useState<{ name: string; data: string } | null>(null)
  const [includePublished, setIncludePublished] = useState(false)
  const [res, setRes] = useState<{ apply: boolean; counts: Record<string, number>; diffs: Diff[] } | null>(null)
  const [simulated, setSimulated] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')

  const pick = async (f: File | undefined) => {
    setRes(null)
    setSimulated('')
    if (!f) return setFile(null)
    const buf = new Uint8Array(await f.arrayBuffer())
    let bin = ''
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000))
    setFile({ name: f.name, data: btoa(bin) })
  }
  const run = async (apply: boolean) => {
    if (!file) return
    setBusy(apply ? 'apply' : 'sim')
    setErr('')
    const r = await fetch('/api/content/import', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ collection: imp, filename: file.name, data: file.data, apply, includePublished }) })
    const j = await r.json()
    setBusy('')
    if (!r.ok) return setErr(j.error)
    setRes(j)
    setConfirm(false)
    setSimulated(apply ? '' : `${imp}:${file.name}:${includePublished}`)
  }
  const canApply = simulated === `${imp}:${file?.name}:${includePublished}` && confirm

  return (
    <>
      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Exporter</h3>
        <p style={{ fontSize: 12, opacity: 0.75, marginTop: 0 }}>Une ligne par contenu, une colonne par champ et par langue (ex. « seo.title (en) »). Brouillons inclus (dernière version).</p>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <select value={exp} onChange={(e) => setExp(e.target.value)} style={{ padding: 4 }}>
            {COLLS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <a className={btn(true)} style={{ margin: 0 }} href={`/api/content/export?collection=${exp}&format=xlsx`}>Télécharger Excel</a>
          <a className={btn()} style={{ margin: 0 }} href={`/api/content/export?collection=${exp}&format=csv`}>Télécharger CSV</a>
        </div>
      </div>

      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Importer (mise à jour en masse)</h3>
        <p style={{ fontSize: 12, opacity: 0.75, marginTop: 0 }}>
          Partir d’un export. Seules les cellules modifiées sont prises en compte ; la colonne « id » identifie le contenu. L’import ne crée ni ne supprime aucun contenu. Simulation obligatoire, puis application en brouillon.
        </p>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <select value={imp} onChange={(e) => { setImp(e.target.value); setRes(null); setSimulated('') }} style={{ padding: 4 }}>
            {COLLS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <input type="file" accept=".xlsx,.csv" onChange={(e) => pick(e.target.files?.[0])} />
          <label style={{ fontSize: 12 }}><input type="checkbox" checked={includePublished} onChange={(e) => setIncludePublished(e.target.checked)} /> Inclure les contenus publiés (nouvelle version brouillon)</label>
          <button type="button" className={btn()} style={{ margin: 0 }} disabled={!file || !!busy} onClick={() => run(false)}>{busy === 'sim' ? 'Analyse…' : 'Simuler'}</button>
          <label style={{ fontSize: 12 }}><input type="checkbox" checked={confirm} disabled={!simulated} onChange={(e) => setConfirm(e.target.checked)} /> J’ai vérifié l’aperçu</label>
          <button type="button" className={btn(true)} style={{ margin: 0 }} disabled={!canApply || !!busy} onClick={() => run(true)}>{busy === 'apply' ? 'Import…' : 'Appliquer (brouillons)'}</button>
        </div>
        {err && <p style={{ color: '#dc2626' }}>{err}</p>}
        {res && (
          <>
            <p style={{ fontSize: 13 }}>{res.apply ? 'Import appliqué' : 'Aperçu (rien n’a été écrit)'} — {Object.entries(res.counts).map(([k, v]) => `${k} : ${v}`).join(' · ')}</p>
            <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
              <thead><tr><th style={{ ...th, width: '6%' }}>id</th><th style={{ ...th, width: '6%' }}>Langue</th><th style={{ ...th, width: '16%' }}>Champ</th><th style={th}>Avant</th><th style={th}>Après</th><th style={{ ...th, width: '16%' }}>Statut</th></tr></thead>
              <tbody>
                {res.diffs.slice(0, 500).map((d, i) => (
                  <tr key={i}>
                    <td style={td}>{d.id}</td>
                    <td style={td}>{d.locale.toUpperCase()}</td>
                    <td style={td}>{d.field}</td>
                    <td style={{ ...td, opacity: 0.75 }}>{d.before || '—'}</td>
                    <td style={td}>{d.after || '— (effacé)'}</td>
                    <td style={{ ...td, color: COLOR[d.status] }}>● {d.status}{d.note && <div style={{ opacity: 0.7 }}>{d.note}</div>}</td>
                  </tr>
                ))}
                {!res.diffs.length && <tr><td style={td} colSpan={6}>Aucune différence avec le contenu actuel.</td></tr>}
              </tbody>
            </table>
          </>
        )}
      </div>
    </>
  )
}
