'use client'

import { useState } from 'react'
import { useDocumentInfo, useForm, useLocale } from '@payloadcms/ui'

type Check = { level: 'error' | 'warning' | 'ok'; label: string }
type Kw = { keyword: string; volumeRange: string; cpc: number | null; targetUrl: string | null }

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 12, marginTop: 12, fontSize: 13 }
const btn = 'btn btn--style-secondary btn--size-small'
const color = { ok: '#16a34a', warning: '#d97706', error: '#dc2626' }

/**
 * Assistant SEO / GEO de Hooked OS (barre latérale des services, villes, pages locales, secteurs, pages, articles).
 * Toutes les propositions remplissent le formulaire : rien n'est enregistré ni publié sans action de l'utilisateur,
 * sauf la traduction automatique qui écrit un BROUILLON « à relire » dans la langue cible.
 */
export function SeoAssistant() {
  const { id, collectionSlug } = useDocumentInfo()
  const { code: locale } = useLocale()
  const { getData, dispatchFields, setModified } = useForm()
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const [audit, setAudit] = useState<{ score: number; checks: Check[] } | null>(null)
  const [kws, setKws] = useState<Kw[] | null>(null)
  const [faq, setFaq] = useState<{ question: string; source: string }[] | null>(null)
  const data = () => getData() as Record<string, any>
  const set = (path: string, value: unknown) => {
    dispatchFields({ type: 'UPDATE', path, value } as never)
    setModified(true) // déclenche l'enregistrement automatique du brouillon
  }
  /** Page Builder : le H1 et l'introduction sont dans le bloc Hero (le titre est interne / fil d'Ariane). */
  const hero = () => (Array.isArray(data().layout) ? data().layout.find((b: any) => b?.blockType === 'hero') : undefined) as Record<string, any> | undefined
  const mainText = () => {
    const d = data()
    return String(d.h1 || hero()?.title || d.title || d.name || '')
  }
  async function call<T>(key: string, url: string, init?: RequestInit): Promise<T | null> {
    setBusy(key)
    setMsg('')
    try {
      const r = await fetch(url, { credentials: 'include', headers: { 'content-type': 'application/json' }, ...init })
      const j = await r.json()
      if (!r.ok) {
        setMsg(j.error || `Erreur ${r.status}`)
        return null
      }
      return j as T
    } finally {
      setBusy('')
    }
  }
  const slug = async () => {
    const j = await call<{ slug: string }>('slug', '/api/seo/slug', { method: 'POST', body: JSON.stringify({ text: mainText(), locale }) })
    if (j) {
      set('slug', j.slug)
      setMsg(`Alias proposé : ${j.slug} (vérifiez avant d’enregistrer ; une redirection 301 est créée si une page publiée change d’alias).`)
    }
  }
  const meta = async () => {
    const d = data()
    const j = await call<{ title: string; description: string }>('meta', '/api/seo/meta', {
      method: 'POST',
      body: JSON.stringify({ locale, fields: { title: d.title || d.name, h1: d.h1 || hero()?.title, intro: d.intro || hero()?.lead, directAnswer: d.directAnswer, description: d.description || d.excerpt, keyword: d.seo?.primaryKeyword } }),
    })
    if (j) {
      set('seo.title', j.title)
      set('seo.description', j.description)
      setMsg(`Title ${j.title.length} car. · meta ${j.description.length} car. remplis dans l’onglet SEO.`)
    }
  }
  const keywords = async () => {
    const j = await call<Kw[]>('kw', `/api/seo/keywords?q=${encodeURIComponent(mainText())}&locale=${locale}`)
    if (j) setKws(j)
  }
  const faqs = async () => {
    const svc = collectionSlug === 'services' ? id : undefined
    const j = await call<{ fromSearch: any[]; fromAi: any[]; library: any[] }>('faq', `/api/seo/faq?q=${encodeURIComponent(mainText())}&locale=${locale}${svc ? `&service=${svc}` : ''}`)
    if (j) setFaq([...j.fromSearch, ...j.fromAi, ...j.library])
  }
  const translate = async (to: 'en' | 'ar') => {
    const j = await call<{ translated: string[] }>('tr' + to, '/api/seo/translate', { method: 'POST', body: JSON.stringify({ collection: collectionSlug, id, to }) })
    if (j) setMsg(j.translated.length ? `${to.toUpperCase()} : ${j.translated.length} champ(s) traduit(s) en brouillon « à relire ». Rechargez la page dans cette langue.` : `${to.toUpperCase()} : rien à traduire (champs déjà remplis).`)
  }
  const runAudit = async () => {
    const j = await call<{ score: number; checks: Check[] }>('audit', `/api/seo/audit?collection=${collectionSlug}&id=${id}&locale=${locale}`)
    if (j) setAudit(j)
  }
  if (!id) return <div style={box}>Assistant SEO / GEO : enregistrez d’abord le document.</div>
  return (
    <div style={box}>
      <strong>Assistant SEO / GEO</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
        <button type="button" className={btn} style={{ margin: 0 }} onClick={runAudit} disabled={!!busy}>Audit avant publication</button>
        <button type="button" className={btn} style={{ margin: 0 }} onClick={slug} disabled={!!busy}>Proposer l’alias</button>
        <button type="button" className={btn} style={{ margin: 0 }} onClick={meta} disabled={!!busy}>Générer title / meta</button>
        <button type="button" className={btn} style={{ margin: 0 }} onClick={keywords} disabled={!!busy}>Mots-clés</button>
        <button type="button" className={btn} style={{ margin: 0 }} onClick={faqs} disabled={!!busy}>Questions FAQ</button>
        {locale === 'fr' && (
          <>
            <button type="button" className={btn} style={{ margin: 0 }} onClick={() => translate('en')} disabled={!!busy}>Traduire → EN</button>
            <button type="button" className={btn} style={{ margin: 0 }} onClick={() => translate('ar')} disabled={!!busy}>Traduire → AR</button>
          </>
        )}
      </div>
      {busy && <p style={{ margin: '8px 0 0' }}>Traitement…</p>}
      {msg && <p style={{ margin: '8px 0 0' }}>{msg}</p>}
      {audit && (
        <div style={{ marginTop: 10 }}>
          <div>Score : <strong>{audit.score} / 100</strong></div>
          <ul style={{ margin: '6px 0 0', paddingInlineStart: 16 }}>
            {audit.checks.map((c) => (
              <li key={c.label} style={{ color: color[c.level] }}>{c.level === 'ok' ? '✓' : c.level === 'error' ? '✗' : '!'} {c.label}</li>
            ))}
          </ul>
          <p style={{ margin: '6px 0 0', opacity: 0.8 }}>Les erreurs (✗) bloquent la publication.</p>
        </div>
      )}
      {kws && (
        <div style={{ marginTop: 10 }}>
          {kws.length === 0 && <p>Aucun mot-clé Keyword Planner correspondant.</p>}
          <ul style={{ margin: 0, paddingInlineStart: 16 }}>
            {kws.map((k) => (
              <li key={k.keyword}>
                <button type="button" style={{ background: 'none', border: 0, padding: 0, color: 'var(--theme-success-500)', cursor: 'pointer' }} onClick={() => set('seo.primaryKeyword', k.keyword)} title="Définir comme mot-clé principal">
                  {k.keyword}
                </button>{' '}
                <span style={{ opacity: 0.7 }}>({k.volumeRange}{k.cpc ? ` · ${Math.round(k.cpc)} MAD` : ''}{k.targetUrl ? ` · → ${k.targetUrl}` : ''})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {faq && (
        <ul style={{ margin: '10px 0 0', paddingInlineStart: 16 }}>
          {faq.length === 0 && <li>Aucune question trouvée.</li>}
          {faq.map((f) => (
            <li key={f.question}>{f.question} <span style={{ opacity: 0.7 }}>— {f.source}</span></li>
          ))}
        </ul>
      )}
    </div>
  )
}
