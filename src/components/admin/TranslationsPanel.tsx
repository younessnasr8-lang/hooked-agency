'use client'
import { HookedLoader } from '@/components/brand/HookedLoader'
import { useEffect, useState } from 'react'

type Counts = Partial<Record<'missing' | 'up-to-date' | 'stale' | 'stale-manual' | 'manual' | 'untracked', number>>
type Row = { collection: string; id: number; title: string; status?: string; total: number; en: Counts; ar: Counts }
type FieldRow = { path: string; fr: string; target: string; status: keyof Counts }
type Plan = { path: string; fr: string; current: string; action: 'translate' | 'review'; reason: string }
type Result = { collection: string; id: number; locale: string; plan: Plan[]; applied: string[]; errors: { path: string; error: string }[]; slug?: string }
type Info = { configured: boolean; provider: string; glossary: number; tracked: number; collections: string[]; logs: any[] }

const LABEL: Record<string, string> = {
  services: 'Services',
  cities: 'Villes',
  'local-services': 'Pages locales',
  sectors: 'Secteurs',
  pages: 'Pages (Page Builder)',
  posts: 'Articles',
  faqs: 'FAQ',
  'service-categories': 'Catégories de services',
}
const ST: Record<string, [string, string]> = {
  missing: ['Manquante', '#dc2626'],
  stale: ['Obsolète', '#d97706'],
  'stale-manual': ['À revoir (validée)', '#b45309'],
  'up-to-date': ['À jour (auto)', '#16a34a'],
  manual: ['Validée', '#15803d'],
  untracked: ['Non suivie', '#6b7280'],
}
const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginTop: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, fontSize: 12 }
const td: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top', fontSize: 12 }
const btn = (primary = false): string => `btn btn--style-${primary ? 'primary' : 'secondary'} btn--size-small`
const cut = (s: string, n = 90) => (s.length > n ? `${s.slice(0, n)}…` : s)
const Badge = ({ s, n }: { s: string; n?: number }) =>
  n === 0 ? null : (
    <span style={{ color: ST[s]?.[1], marginInlineEnd: 8, whiteSpace: 'nowrap' }}>
      ● {ST[s]?.[0]}
      {n !== undefined ? ` ${n}` : ''}
    </span>
  )
const counts = (c: Counts) => (
  <>
    {(['missing', 'stale', 'stale-manual'] as const).map((k) => (c[k] ? <Badge key={k} s={k} n={c[k]} /> : null))}
    {!c.missing && !c.stale && !c['stale-manual'] ? <span style={{ color: '#16a34a' }}>● À jour</span> : null}
  </>
)

/** Vue « Traductions » : état FR/EN/AR, simulation, traduction ciblée, comparaison, validation, historique. */
export function TranslationsPanel() {
  const [info, setInfo] = useState<Info | null>(null)
  const [collection, setCollection] = useState('services')
  const [rows, setRows] = useState<Row[] | null>(null)
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [locales, setLocales] = useState<Set<'en' | 'ar'>>(new Set(['en', 'ar']))
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const [sim, setSim] = useState<{ apply: boolean; counts: Record<string, number>; results: Result[]; errors: any[] } | null>(null)
  const [confirm, setConfirm] = useState(false)
  const [cmp, setCmp] = useState<{ collection: string; id: number; title: string; fields: Record<'en' | 'ar', FieldRow[]> } | null>(null)

  const call = async (k: string, url: string, init?: RequestInit) => {
    setBusy(k)
    setErr('')
    try {
      const r = await fetch(url, { credentials: 'include', headers: { 'content-type': 'application/json' }, ...init })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error || r.statusText)
      return j
    } catch (e) {
      setErr((e as Error).message)
      return null
    } finally {
      setBusy('')
    }
  }
  const loadInfo = async () => setInfo(await call('info', '/api/translation/info'))
  const loadRows = async (c = collection) => {
    setRows(null)
    setSel(new Set())
    setSim(null)
    setRows(await call('rows', `/api/translation/status?collection=${c}`))
  }
  useEffect(() => {
    loadInfo()
    loadRows()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const items = () => [...sel].map((k) => ({ collection: k.split(':')[0], id: Number(k.split(':')[1]) }))
  const run = async (apply: boolean) => {
    const j = await call(apply ? 'apply' : 'sim', '/api/translation/run', { method: 'POST', body: JSON.stringify({ items: items(), locales: [...locales], apply }) })
    if (j) {
      setSim(j)
      setConfirm(false)
      if (apply) {
        loadRows()
        loadInfo()
      }
    }
  }
  const openCompare = async (c: string, id: number) => setCmp(await call('cmp', `/api/translation/doc?collection=${c}&id=${id}`))
  const validate = async (locale: 'en' | 'ar') => {
    if (!cmp) return
    await call('val', '/api/translation/validate', { method: 'POST', body: JSON.stringify({ collection: cmp.collection, id: cmp.id, locale }) })
    openCompare(cmp.collection, cmp.id)
    loadRows()
  }
  const retranslate = async (path: string, locale: 'en' | 'ar', apply: boolean) => {
    if (!cmp) return
    const j = await call('force', '/api/translation/run', { method: 'POST', body: JSON.stringify({ items: [{ collection: cmp.collection, id: cmp.id }], locales: [locale], paths: [path], force: true, apply }) })
    if (j) setSim(j)
    if (apply) openCompare(cmp.collection, cmp.id)
  }

  const plans = sim?.results.flatMap((r) => r.plan.map((p) => ({ ...p, doc: `${r.collection}/${r.id}`, locale: r.locale, done: r.applied.includes(p.path) }))) ?? []

  return (
    <>
      <div style={{ ...box, display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <div>
          <strong>Moteur :</strong>{' '}
          {info ? (
            info.configured ? (
              <span style={{ color: '#16a34a' }}>● {info.provider} opérationnel</span>
            ) : (
              <span style={{ color: '#d97706' }}>● {info.provider} à installer sur le VPS — simulation, comparaison et validation disponibles</span>
            )
          ) : (
            '…'
          )}
        </div>
        <div>
          <strong>Glossaire :</strong> {info?.glossary ?? '…'} terme(s) + liste intégrée · <a href="/admin/collections/glossary">gérer</a>
        </div>
        <div>
          <strong>Champs suivis :</strong> {info?.tracked ?? '…'}
        </div>
        <button type="button" className={btn()} style={{ margin: 0 }} disabled={!!busy} onClick={async () => { const j = await call('base', '/api/translation/baseline', { method: 'POST' }); if (j) { loadInfo(); loadRows() } }}>
          {busy === 'base' ? 'Initialisation…' : 'Initialiser le suivi des traductions existantes'}
        </button>
      </div>

      <div style={box}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <label>
            Contenus{' '}
            <select value={collection} onChange={(e) => { setCollection(e.target.value); loadRows(e.target.value) }} style={{ padding: 4 }}>
              {(info?.collections ?? Object.keys(LABEL)).map((c) => (
                <option key={c} value={c}>{LABEL[c] ?? c}</option>
              ))}
            </select>
          </label>
          {(['en', 'ar'] as const).map((l) => (
            <label key={l}>
              <input type="checkbox" checked={locales.has(l)} onChange={() => { const n = new Set(locales); n.has(l) ? n.delete(l) : n.add(l); setLocales(n) }} /> {l.toUpperCase()}
            </label>
          ))}
          <button type="button" className={btn()} style={{ margin: 0 }} disabled={!sel.size || !!busy} onClick={() => run(false)}>
            {busy === 'sim' ? 'Simulation…' : `Simuler (${sel.size})`}
          </button>
          <button type="button" className={btn(true)} style={{ margin: 0 }} disabled={!sel.size || !sim || sim.apply || !confirm || !!busy} onClick={() => run(true)}>
            {busy === 'apply' ? 'Traduction…' : 'Traduire la sélection (brouillons)'}
          </button>
          <label style={{ fontSize: 12 }}>
            <input type="checkbox" checked={confirm} disabled={!sim || sim.apply} onChange={(e) => setConfirm(e.target.checked)} /> J’ai vérifié l’aperçu
          </label>
          <span style={{ fontSize: 12, opacity: 0.7 }}>Seuls les champs manquants ou obsolètes sont traduits ; les traductions validées à la main ne sont jamais écrasées ; rien n’est publié.</span>
        </div>
        {err && <p style={{ color: '#dc2626' }}>{err}</p>}
        {!rows && <HookedLoader size={40} />}
        {rows && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
            <thead>
              <tr>
                <th style={th}>
                  <input type="checkbox" checked={!!rows.length && sel.size === rows.length} onChange={(e) => setSel(e.target.checked ? new Set(rows.map((r) => `${r.collection}:${r.id}`)) : new Set())} />
                </th>
                <th style={th}>Contenu</th>
                <th style={th}>Statut</th>
                <th style={th}>Champs</th>
                <th style={th}>EN</th>
                <th style={th}>AR</th>
                <th style={th} />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const k = `${r.collection}:${r.id}`
                return (
                  <tr key={k}>
                    <td style={td}>
                      <input type="checkbox" checked={sel.has(k)} onChange={() => { const n = new Set(sel); n.has(k) ? n.delete(k) : n.add(k); setSel(n) }} />
                    </td>
                    <td style={td}>
                      <a href={`/admin/collections/${r.collection}/${r.id}`}>{r.title}</a>
                    </td>
                    <td style={td}>{r.status === 'published' ? 'Publié' : r.status === 'draft' ? 'Brouillon' : '—'}</td>
                    <td style={td}>{r.total}</td>
                    <td style={td}>{counts(r.en)}</td>
                    <td style={td}>{counts(r.ar)}</td>
                    <td style={td}>
                      <button type="button" className={btn()} style={{ margin: 0 }} onClick={() => openCompare(r.collection, r.id)}>Comparer FR / EN / AR</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {sim && (
        <div style={box}>
          <h3 style={{ marginTop: 0 }}>{sim.apply ? 'Résultat de la traduction' : 'Aperçu (simulation : rien n’a été modifié)'}</h3>
          <p style={{ fontSize: 13 }}>
            {Object.entries(sim.counts).map(([k, v]) => `${k} : ${v}`).join(' · ')}
          </p>
          {sim.errors.length > 0 && (
            <ul style={{ color: '#dc2626', fontSize: 12 }}>{sim.errors.map((e, i) => <li key={i}>{e.item} [{e.locale}] — {e.error}</li>)}</ul>
          )}
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr><th style={th}>Contenu</th><th style={th}>Langue</th><th style={th}>Champ</th><th style={th}>Action</th><th style={th}>FR</th><th style={th}>Actuel</th></tr>
            </thead>
            <tbody>
              {plans.slice(0, 300).map((p, i) => (
                <tr key={i}>
                  <td style={td}>{p.doc}</td>
                  <td style={td}>{p.locale.toUpperCase()}</td>
                  <td style={td}>{p.path}</td>
                  <td style={{ ...td, color: p.action === 'review' ? '#b45309' : p.done ? '#16a34a' : undefined }}>{p.action === 'review' ? 'À revoir (non écrasée)' : sim.apply ? (p.done ? 'Traduite' : 'Échec') : 'Sera traduite'} — {p.reason}</td>
                  <td style={td}>{cut(p.fr)}</td>
                  <td style={td} dir={p.locale === 'ar' ? 'rtl' : 'ltr'}>{cut(p.current) || '—'}</td>
                </tr>
              ))}
              {!plans.length && <tr><td style={td} colSpan={6}>Rien à traduire : tout est à jour ou validé.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {cmp && (
        <div style={box}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h3 style={{ margin: 0 }}>Comparaison — {cmp.title}</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className={btn()} style={{ margin: 0 }} onClick={() => validate('en')}>Marquer EN validé</button>
              <button type="button" className={btn()} style={{ margin: 0 }} onClick={() => validate('ar')}>Marquer AR validé</button>
              <button type="button" className={btn()} style={{ margin: 0 }} onClick={() => setCmp(null)}>Fermer</button>
            </div>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12, tableLayout: 'fixed' }}>
            <thead><tr><th style={{ ...th, width: '16%' }}>Champ</th><th style={th}>FR (source)</th><th style={th}>EN</th><th style={th}>AR</th></tr></thead>
            <tbody>
              {cmp.fields.en.map((r, i) => {
                const a = cmp.fields.ar[i]
                const cell = (x: FieldRow | undefined, l: 'en' | 'ar') => (
                  <td style={td} dir={l === 'ar' ? 'rtl' : 'ltr'}>
                    <div><Badge s={x?.status ?? 'missing'} /></div>
                    <div>{cut(x?.target ?? '', 220) || '—'}</div>
                    {x && ['stale', 'stale-manual', 'missing'].includes(x.status) && (
                      <button type="button" className={btn()} style={{ margin: '4px 0 0', fontSize: 11 }} onClick={() => retranslate(r.path, l, false)}>Aperçu retraduction</button>
                    )}
                  </td>
                )
                return (
                  <tr key={r.path}>
                    <td style={{ ...td, wordBreak: 'break-word' }}>{r.path}</td>
                    <td style={td}>{cut(r.fr, 220)}</td>
                    {cell(r, 'en')}
                    {cell(a, 'ar')}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <div style={box}>
        <h3 style={{ marginTop: 0 }}>Historique et erreurs</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr><th style={th}>Date</th><th style={th}>Action</th><th style={th}>Utilisateur</th><th style={th}>Résultat</th><th style={th}>Erreurs</th></tr></thead>
          <tbody>
            {(info?.logs ?? []).map((l) => (
              <tr key={l.id}>
                <td style={td}>{new Date(l.createdAt).toLocaleString('fr-FR')}</td>
                <td style={td}>{l.action}<div style={{ opacity: 0.6 }}>{cut(l.scope ?? '', 80)}</div></td>
                <td style={td}>{typeof l.user === 'object' ? l.user?.email : '—'}</td>
                <td style={td}>{l.status === 'ok' ? '✔' : l.status === 'partial' ? '◐' : '✘'} {l.counts ? Object.entries(l.counts).map(([k, v]) => `${k} ${v}`).join(' · ') : ''}</td>
                <td style={{ ...td, color: '#dc2626' }}>{Array.isArray(l.errors) && l.errors.length ? cut(l.errors.map((e: any) => `${e.item ?? ''} ${e.error}`).join(' ; '), 160) : ''}</td>
              </tr>
            ))}
            {!info?.logs?.length && <tr><td style={td} colSpan={5}>Aucune opération pour l’instant.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}
