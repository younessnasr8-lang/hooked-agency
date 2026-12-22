'use client'
import { HookedLoader } from '@/components/brand/HookedLoader'
import { useEffect, useMemo, useState } from 'react'

type Doc = { id: number; title: string; status?: string; slug: Record<string, string | null>; primaryKeyword: Record<string, string | null>; metaTitle: Record<string, string | null> }
type Change = { doc: string; locale: string; field: string; before: string; after: string; status: string; note?: string }
const COLLS: [string, string][] = [
  ['services', 'Services'],
  ['local-services', 'Pages locales'],
  ['cities', 'Villes'],
  ['sectors', 'Secteurs'],
  ['pages', 'Pages (Page Builder)'],
  ['posts', 'Articles'],
]
const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginTop: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, fontSize: 12 }
const td: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top', fontSize: 12 }
const COLOR: Record<string, string> = { proposé: '#2563eb', appliqué: '#16a34a', ignoré: '#6b7280', info: '#374151', alerte: '#d97706', erreur: '#dc2626' }
const btn = (p = false) => `btn btn--style-${p ? 'primary' : 'secondary'} btn--size-small`

/** SEO en masse : sélection, simulation (aperçu avant / après), validation, application en brouillon, journal. */
export function SeoBulkPanel() {
  const [collection, setCollection] = useState('services')
  const [docs, setDocs] = useState<Doc[] | null>(null)
  const [actions, setActions] = useState<Record<string, { label: string; writes: boolean }>>({})
  const [action, setAction] = useState('meta')
  const [sel, setSel] = useState<Set<number>>(new Set())
  const [langs, setLangs] = useState<Set<string>>(new Set(['fr', 'en', 'ar']))
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [missing, setMissing] = useState('')
  const [overwrite, setOverwrite] = useState(false)
  const [includePublished, setIncludePublished] = useState(false)
  const [res, setRes] = useState<{ apply: boolean; counts: Record<string, number>; changes: Change[] } | null>(null)
  const [simKey, setSimKey] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')

  const load = async (c: string, preselect: number[] = []) => {
    setDocs(null)
    setSel(new Set(preselect))
    setRes(null)
    const r = await fetch(`/api/seo-bulk/list?collection=${c}`, { credentials: 'include' })
    const j = await r.json()
    if (!r.ok) return setErr(j.error)
    setActions(j.actions)
    setDocs(j.docs)
  }
  useEffect(() => {
    // Présélection envoyée par le Page Manager : /admin/seo-bulk?collection=local-services&ids=1,2,3
    const sp = new URLSearchParams(window.location.search)
    const c = sp.get('collection')
    const ids = (sp.get('ids') ?? '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0)
    if (c && /^[a-z-]+$/.test(c)) setCollection(c)
    load(c && /^[a-z-]+$/.test(c) ? c : collection, ids)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const shown = useMemo(
    () =>
      (docs ?? []).filter((d) => {
        if (q && !`${d.title} ${Object.values(d.slug ?? {}).join(' ')}`.toLowerCase().includes(q.toLowerCase())) return false
        if (status && !(status === 'published' ? d.status?.startsWith('published') : d.status === status)) return false
        if (missing === 'meta' && [...langs].every((l) => d.metaTitle?.[l])) return false
        if (missing === 'keyword' && [...langs].every((l) => d.primaryKeyword?.[l])) return false
        if (missing === 'slug' && [...langs].every((l) => d.slug?.[l])) return false
        return true
      }),
    [docs, q, status, missing, langs],
  )
  const key = () => JSON.stringify({ collection, action, ids: [...sel].sort(), langs: [...langs].sort(), overwrite, includePublished })
  const run = async (apply: boolean) => {
    setBusy(apply ? 'apply' : 'sim')
    setErr('')
    const r = await fetch('/api/seo-bulk/run', {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ collection, action, ids: [...sel], locales: [...langs], apply, overwrite, includePublished }),
    })
    const j = await r.json()
    setBusy('')
    if (!r.ok) return setErr(j.error)
    setRes(j)
    setConfirm(false)
    if (!apply) setSimKey(key())
    else {
      setSimKey('')
      load(collection)
    }
  }
  const writes = actions[action]?.writes
  const simulated = simKey === key()

  return (
    <>
      <div style={box}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <label>
            Contenus{' '}
            <select value={collection} onChange={(e) => { setCollection(e.target.value); load(e.target.value) }} style={{ padding: 4 }}>
              {COLLS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label>
            Action{' '}
            <select value={action} onChange={(e) => { setAction(e.target.value); setRes(null) }} style={{ padding: 4 }}>
              {Object.entries(actions).map(([v, a]) => <option key={v} value={v}>{a.label}{a.writes ? '' : ' (rapport)'}</option>)}
            </select>
          </label>
          {['fr', 'en', 'ar'].map((l) => (
            <label key={l}>
              <input type="checkbox" checked={langs.has(l)} onChange={() => { const n = new Set(langs); n.has(l) ? n.delete(l) : n.add(l); setLangs(n) }} /> {l.toUpperCase()}
            </label>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginTop: 10 }}>
          <input placeholder="Rechercher (titre, alias)…" value={q} onChange={(e) => setQ(e.target.value)} style={{ padding: 4, minWidth: 220 }} />
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: 4 }}>
            <option value="">Tous les statuts</option>
            <option value="published">Publiés</option>
            <option value="draft">Brouillons</option>
          </select>
          <select value={missing} onChange={(e) => setMissing(e.target.value)} style={{ padding: 4 }}>
            <option value="">Sans filtre</option>
            <option value="meta">Title manquant (langues cochées)</option>
            <option value="keyword">Mot-clé principal manquant</option>
            <option value="slug">Alias manquant</option>
          </select>
          {writes && (
            <>
              <label style={{ fontSize: 12 }}><input type="checkbox" checked={overwrite} onChange={(e) => setOverwrite(e.target.checked)} /> Remplacer les valeurs existantes</label>
              <label style={{ fontSize: 12 }}><input type="checkbox" checked={includePublished} onChange={(e) => setIncludePublished(e.target.checked)} /> Inclure les contenus publiés (nouvelle version brouillon, page en ligne inchangée)</label>
            </>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, flexWrap: 'wrap' }}>
          <button type="button" className={btn()} style={{ margin: 0 }} disabled={(!sel.size && action !== 'links') || !!busy} onClick={() => run(false)}>
            {busy === 'sim' ? 'Analyse…' : writes ? `Simuler (${sel.size})` : `Lancer le rapport (${sel.size})`}
          </button>
          {writes && (
            <>
              <label style={{ fontSize: 12 }}><input type="checkbox" checked={confirm} disabled={!simulated} onChange={(e) => setConfirm(e.target.checked)} /> J’ai vérifié l’aperçu</label>
              <button type="button" className={btn(true)} style={{ margin: 0 }} disabled={!simulated || !confirm || !!busy} onClick={() => run(true)}>
                {busy === 'apply' ? 'Application…' : 'Appliquer (brouillons)'}
              </button>
            </>
          )}
          <span style={{ fontSize: 12, opacity: 0.7 }}>{writes ? 'L’application exige une simulation identique au préalable. Rien n’est publié.' : 'Rapport en lecture seule.'}</span>
        </div>
        {err && <p style={{ color: '#dc2626' }}>{err}</p>}
        {!docs && <HookedLoader size={40} />}
        {docs && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
            <thead>
              <tr>
                <th style={th}><input type="checkbox" checked={!!shown.length && shown.every((d) => sel.has(d.id))} onChange={(e) => setSel(e.target.checked ? new Set(shown.map((d) => d.id)) : new Set())} /></th>
                <th style={th}>Titre ({shown.length})</th>
                <th style={th}>Statut</th>
                <th style={th}>Alias FR / EN / AR</th>
                <th style={th}>Mot-clé FR</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d.id}>
                  <td style={td}><input type="checkbox" checked={sel.has(d.id)} onChange={() => { const n = new Set(sel); n.has(d.id) ? n.delete(d.id) : n.add(d.id); setSel(n) }} /></td>
                  <td style={td}><a href={`/admin/collections/${collection}/${d.id}`}>{d.title}</a></td>
                  <td style={td}>{d.status === 'published' ? 'Publié' : d.status === 'published-draft' ? 'Publié + brouillon en cours' : 'Brouillon'}</td>
                  <td style={td}>{['fr', 'en', 'ar'].map((l) => <div key={l} dir={l === 'ar' ? 'rtl' : 'ltr'}>{d.slug?.[l] || <span style={{ color: '#dc2626' }}>— ({l})</span>}</div>)}</td>
                  <td style={td}>{d.primaryKeyword?.fr || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {res && (
        <div style={box}>
          <h3 style={{ marginTop: 0 }}>{res.apply ? 'Modifications appliquées (brouillons)' : writes ? 'Aperçu des modifications (rien n’a été écrit)' : 'Rapport'}</h3>
          <p style={{ fontSize: 13 }}>{Object.entries(res.counts).map(([k, v]) => `${k} : ${v}`).join(' · ') || 'Aucun résultat'}</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
            <thead><tr><th style={{ ...th, width: '14%' }}>Contenu</th><th style={{ ...th, width: '5%' }}>Langue</th><th style={{ ...th, width: '12%' }}>Champ</th><th style={th}>Avant</th><th style={th}>Après / résultat</th><th style={{ ...th, width: '9%' }}>Statut</th></tr></thead>
            <tbody>
              {res.changes.slice(0, 500).map((c, i) => (
                <tr key={i}>
                  <td style={{ ...td, wordBreak: 'break-word' }}>{c.doc}</td>
                  <td style={td}>{c.locale.toUpperCase()}</td>
                  <td style={td}>{c.field}</td>
                  <td style={{ ...td, opacity: 0.75 }} dir={c.locale === 'ar' ? 'rtl' : 'ltr'}>{c.before || '—'}</td>
                  <td style={td} dir={c.locale === 'ar' ? 'rtl' : 'ltr'}>{c.after || '—'}{c.note && <div style={{ opacity: 0.6, marginTop: 2 }} dir="ltr">{c.note}</div>}</td>
                  <td style={{ ...td, color: COLOR[c.status] }}>● {c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p style={{ marginTop: 16, fontSize: 12 }}>
        Historique complet : <a href="/admin/collections/automation-logs">Journal des automatisations</a>
      </p>
    </>
  )
}
