'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState, type ReactNode } from 'react'
import { geoScore, LEVEL_LABEL, seoScore, type PageFields, type ScoreResult } from '@/lib/os/pageScore'

type Faq = { question: string; answer: string; id?: string }
type Geo = {
  summary?: string | null
  targetQuestions?: string[] | null
  entities?: string[] | null
  secondaryEntities?: string[] | null
  geoArea?: string | null
  sources?: { title: string; url?: string | null; verified?: boolean | null; id?: string }[] | null
  proofs?: string | null
  trustSignals?: string | null
  notes?: string | null
}
type Seo = { title?: string | null; description?: string | null; primaryKeyword?: string | null; secondaryKeywords?: string[] | null; intent?: string | null; noindex?: boolean | null; ogImage?: unknown }
export type EditorInit = {
  collection: string
  id: number
  locale: 'fr' | 'en' | 'ar'
  path: string | null
  siteUrl: string
  urlLocked: boolean
  slug: string
  content: { name: string; label: string; kind: 'text' | 'textarea'; help?: string; value: string }[]
  hasFaq: boolean
  faqs: Faq[]
  seo: Seo
  geo: Geo
  /** Faits non modifiables ici, nécessaires au score (image, éléments locaux, langues présentes) */
  facts: Pick<PageFields, 'hasImage' | 'localUnits' | 'localChars' | 'locales'> & { title?: string | null }
  /** Textes FR de référence quand on édite EN / AR (aucune copie automatique) */
  reference: Record<string, string> | null
  canSeo: boolean
  canPublish: boolean
  fullEditor: string
}

const TABS = [
  ['content', 'Contenu'],
  ['seo', 'SEO'],
  ['geo', 'GEO & AEO'],
  ['tech', 'Technique & indexation'],
  ['translations', 'Traductions'],
  ['perf', 'Performances'],
  ['history', 'Historique'],
] as const
type Tab = (typeof TABS)[number][0]
const TONE = { green: 'success', orange: 'warning', red: 'danger' } as const
const lines = (v?: string[] | null) => (v ?? []).join('\n')
const unlines = (s: string) =>
  s
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)

function ScoreCard({ name, s }: { name: string; s: ScoreResult }) {
  return (
    <div className="hk-score" data-tone={TONE[s.level]}>
      <span className="hk-score__value">{s.score}</span>
      <span className="hk-score__meta">
        <strong>{name}</strong>
        <span>{LEVEL_LABEL[s.level]}</span>
      </span>
    </div>
  )
}

function Recos({ s }: { s: ScoreResult }) {
  const todo = s.recos.filter((r) => !r.ok).sort((a, b) => ['haute', 'moyenne', 'basse'].indexOf(a.priority) - ['haute', 'moyenne', 'basse'].indexOf(b.priority))
  const ok = s.recos.filter((r) => r.ok)
  return (
    <div className="hk-recos">
      {todo.map((r) => (
        <details key={r.id} className="hk-reco" data-priority={r.priority}>
          <summary>
            <span className="hk-badge" data-tone={r.priority === 'haute' ? 'danger' : r.priority === 'moyenne' ? 'warning' : undefined}>
              {r.priority}
            </span>{' '}
            {r.label}
          </summary>
          <p>
            <strong>Pourquoi :</strong> {r.why}
          </p>
          <p>
            <strong>Correction proposée :</strong> {r.fix}
          </p>
        </details>
      ))}
      {ok.length > 0 && (
        <details className="hk-reco" data-priority="ok">
          <summary>
            <span className="hk-badge" data-tone="success">
              {ok.length}
            </span>{' '}
            points validés
          </summary>
          <ul>
            {ok.map((r) => (
              <li key={r.id}>{r.label}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}

function Ref({ text }: { text?: string }) {
  if (!text) return null
  return (
    <small className="hk-ref" dir="auto" lang="fr">
      <strong>FR :</strong> {text.length > 400 ? `${text.slice(0, 400)}…` : text}
    </small>
  )
}

function Field({ label, help, children, count }: { label: string; help?: string; children: ReactNode; count?: string }) {
  return (
    <label className="hk-field hk-field--block">
      <span>
        {label}
        {count && <em className="hk-field__count">{count}</em>}
      </span>
      {children}
      {help && <small>{help}</small>}
    </label>
  )
}

/** Éditeur de page : un seul formulaire par langue, enregistré en brouillon ou publié pour cette langue uniquement. */
export function PageEditorClient({ init, initialTab, panels, header }: { init: EditorInit; initialTab?: string; panels: Partial<Record<Tab | 'seoSide' | 'geoSide', ReactNode>>; header: ReactNode }) {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>((TABS.find(([k]) => k === initialTab)?.[0] as Tab) ?? 'seo')
  const [content, setContent] = useState<Record<string, string>>(Object.fromEntries(init.content.map((c) => [c.name, c.value])))
  const [slug, setSlug] = useState(init.slug)
  const [seo, setSeo] = useState<Seo>(init.seo)
  const [geo, setGeo] = useState<Geo>(init.geo)
  const [faqs, setFaqs] = useState<Faq[]>(init.faqs)
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState<{ tone: 'success' | 'danger' | 'info'; text: string } | null>(null)
  const [confirmPub, setConfirmPub] = useState(false)
  const [verify, setVerify] = useState<Record<string, unknown> | null>(null)
  const [proposal, setProposal] = useState<{ title: string; description: string } | null>(null)
  const [kw, setKw] = useState<{ keyword: string; volumeRange?: string; cpc?: number | null; targetUrl?: string | null }[] | null>(null)
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [previewKey, setPreviewKey] = useState(0)
  const touch = () => {
    setDirty(true)
    setMsg(null)
  }

  const fields: PageFields = useMemo(
    () => ({
      collection: init.collection,
      title: content.title ?? content.name ?? init.facts.title ?? null,
      h1: content.h1 || null,
      slug,
      seoTitle: seo.title,
      seoDescription: seo.description,
      primaryKeyword: seo.primaryKeyword,
      secondaryKeywords: seo.secondaryKeywords,
      noindex: seo.noindex,
      hasImage: init.facts.hasImage,
      directAnswer: content.directAnswer ?? null,
      faqCount: init.hasFaq ? faqs.length : undefined,
      localUnits: init.facts.localUnits,
      localChars: init.collection === 'local-services' ? (content.localContent ?? '').length + (content.directAnswer ?? '').length : undefined,
      geo,
      locales: init.facts.locales,
    }),
    [content, slug, seo, geo, faqs, init],
  )
  const seoS = seoScore(fields)
  const geoS = geoScore(fields)

  const payload = (publish: boolean) => {
    const data: Record<string, unknown> = { ...content, seo: { ...seo, title: seo.title || null, description: seo.description || null }, geo }
    if (!init.urlLocked && slug !== init.slug) data.slug = slug
    if (init.hasFaq) data.faqs = faqs.filter((f) => f.question.trim() && f.answer.trim())
    if (publish) data._status = 'published'
    return data
  }
  const save = async (publish: boolean) => {
    setBusy(publish ? 'publish' : 'draft')
    setMsg(null)
    setVerify(null)
    const qs = new URLSearchParams({ locale: init.locale, depth: '0', ...(publish ? { publishSpecificLocale: init.locale } : { draft: 'true' }) })
    try {
      const r = await fetch(`/api/${init.collection}/${init.id}?${qs}`, { method: 'PATCH', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload(publish)) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) {
        const errs = (j.errors ?? []).flatMap((e: { message?: string; data?: { errors?: { message: string; path?: string }[] } }) => e.data?.errors?.map((x) => `${x.path ?? ''} : ${x.message}`) ?? [e.message])
        setMsg({ tone: 'danger', text: `Non enregistré — ${errs.filter(Boolean).join(' · ') || r.statusText}` })
        return
      }
      setDirty(false)
      setConfirmPub(false)
      setPreviewKey((k) => k + 1)
      if (publish && init.path) {
        setMsg({ tone: 'success', text: `Publié en ${init.locale.toUpperCase()} (les autres langues ne sont pas modifiées). Cache invalidé ; vérification du HTML public…` })
        const v = await fetch(`/api/os/pages/verify?path=${encodeURIComponent(init.path)}`, { credentials: 'include' }).then((x) => x.json())
        setVerify(v)
      } else setMsg({ tone: 'success', text: publish ? 'Publié.' : `Brouillon enregistré en ${init.locale.toUpperCase()} — la page publique n’a pas changé.` })
      router.refresh()
    } catch {
      setMsg({ tone: 'danger', text: 'Connexion perdue : rien n’a été enregistré.' })
    } finally {
      setBusy('')
    }
  }
  const propose = async () => {
    setBusy('meta')
    const r = await fetch('/api/seo/meta', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ locale: init.locale, fields: { title: content.title ?? content.name, h1: content.h1, intro: content.intro, directAnswer: content.directAnswer, keyword: seo.primaryKeyword } }) })
    setBusy('')
    if (r.ok) setProposal(await r.json())
  }
  const findKw = async () => {
    setBusy('kw')
    const q = seo.primaryKeyword || content.h1 || content.title || content.name || ''
    const r = await fetch(`/api/seo/keywords?locale=${init.locale}&q=${encodeURIComponent(q)}`, { credentials: 'include' })
    setBusy('')
    if (r.ok) setKw(await r.json())
  }

  const t = seo.title || ''
  const d = seo.description || ''
  const serpTitle = t || `${content.h1 || content.title || content.name || ''} | Hooked Agency`
  const previewSrc = init.path ? `/preview?url=${encodeURIComponent(init.path)}` : null
  const width = device === 'desktop' ? '100%' : device === 'tablet' ? 820 : 390

  return (
    <div className="hk-editor">
      <div className="hk-editor__bar">
        {header}
        <div className="hk-editor__scores">
          <ScoreCard name="SEO" s={seoS} />
          <ScoreCard name="GEO" s={geoS} />
        </div>
        <div className="hk-editor__actions">
          {previewSrc && (
            <a className="hk-actions__btn" href={previewSrc} target="_blank" rel="noopener">
              Prévisualiser
            </a>
          )}
          <button type="button" className="hk-actions__btn" disabled={!!busy || !dirty} onClick={() => save(false)}>
            {busy === 'draft' ? 'Enregistrement…' : 'Enregistrer le brouillon'}
          </button>
          {init.canPublish &&
            (confirmPub ? (
              <span className="hk-confirm">
                Publier la version {init.locale.toUpperCase()} ?
                <button type="button" className="hk-actions__btn hk-actions__btn--primary" disabled={!!busy} onClick={() => save(true)}>
                  {busy === 'publish' ? 'Publication…' : 'Confirmer'}
                </button>
                <button type="button" className="hk-actions__btn" onClick={() => setConfirmPub(false)}>
                  Annuler
                </button>
              </span>
            ) : (
              <button type="button" className="hk-actions__btn hk-actions__btn--primary" disabled={!!busy} onClick={() => setConfirmPub(true)}>
                Publier
              </button>
            ))}
        </div>
      </div>
      {dirty && <p className="hk-note" role="status">Modifications non enregistrées (langue {init.locale.toUpperCase()}).</p>}
      {msg && (
        <p className="hk-note" data-tone={msg.tone} role="status">
          {msg.text}
        </p>
      )}
      {verify && (
        <div className="hk-note" data-tone={verify.status === 200 ? 'success' : 'danger'}>
          {verify.error ? (
            <>
              <strong>HTML public (non vérifié) :</strong> {String(verify.error)}{' '}
              <button type="button" className="hk-link" onClick={async () => setVerify(await fetch(`/api/os/pages/verify?path=${encodeURIComponent(init.path ?? '')}`, { credentials: 'include' }).then((x) => x.json()))}>
                Revérifier
              </button>
            </>
          ) : (
            <>
          <strong>HTML public ({String(verify.status ?? 'erreur')}) :</strong> title « {String(verify.title ?? '')} » · meta « {String(verify.description ?? '').slice(0, 90)}… » · H1 : {Array.isArray(verify.h1) ? `${verify.h1.length} (« ${verify.h1[0] ?? ''} »)` : '—'} · robots : {String(verify.robots || '—')}
            </>
          )}
        </div>
      )}

      <div role="tablist" className="hk-tabs" aria-label="Sections de l’éditeur">
        {TABS.map(([k, label]) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} className="hk-tabs__tab" onClick={() => setTab(k)}>
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="hk-editor__panel">
        {tab === 'content' && (
          <div className="hk-editor__split">
            <div>
              {init.content.map((c) => (
                <Field key={c.name} label={c.label} help={c.help} count={`${(content[c.name] ?? '').length} car.`}>
                  {c.kind === 'text' ? (
                    <input dir="auto" value={content[c.name] ?? ''} onChange={(e) => (setContent({ ...content, [c.name]: e.target.value }), touch())} />
                  ) : (
                    <textarea dir="auto" rows={c.name === 'localContent' ? 10 : 4} value={content[c.name] ?? ''} onChange={(e) => (setContent({ ...content, [c.name]: e.target.value }), touch())} />
                  )}
                  <Ref text={init.reference?.[c.name]} />
                </Field>
              ))}
              {init.hasFaq && (
                <fieldset className="hk-fieldset">
                  <legend>FAQ ({faqs.length})</legend>
                  {faqs.map((f, i) => (
                    <div key={f.id ?? i} className="hk-faq-row">
                      <input dir="auto" placeholder="Question" value={f.question} onChange={(e) => (setFaqs(faqs.map((x, j) => (j === i ? { ...x, question: e.target.value } : x))), touch())} />
                      <textarea dir="auto" rows={2} placeholder="Réponse" value={f.answer} onChange={(e) => (setFaqs(faqs.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x))), touch())} />
                      <button type="button" className="hk-link" onClick={() => (setFaqs(faqs.filter((_, j) => j !== i)), touch())}>
                        Retirer
                      </button>
                    </div>
                  ))}
                  <button type="button" className="hk-actions__btn" onClick={() => setFaqs([...faqs, { question: '', answer: '' }])}>
                    + Ajouter une question
                  </button>
                </fieldset>
              )}
              <p className="hk-muted">
                Blocs, images, listes locales et textes riches : <a className="hk-link" href={init.fullEditor}>éditeur complet</a> (même document, même langue).
              </p>
            </div>
            <div className="hk-preview">
              <div className="hk-seg" role="group" aria-label="Appareil">
                {(['desktop', 'tablet', 'mobile'] as const).map((k) => (
                  <button key={k} type="button" aria-pressed={device === k} onClick={() => setDevice(k)}>
                    {k === 'desktop' ? 'Ordinateur' : k === 'tablet' ? 'Tablette' : 'Mobile'}
                  </button>
                ))}
              </div>
              {previewSrc ? (
                <iframe key={previewKey} title="Aperçu du brouillon" src={previewSrc} style={{ width, maxWidth: '100%', height: 720, border: '1px solid var(--hk-border)', borderRadius: 12, background: '#fff' }} />
              ) : (
                <p className="hk-empty">Aperçu indisponible : renseignez l’alias de la page.</p>
              )}
              <small className="hk-muted">Aperçu du dernier brouillon enregistré (noindex, jamais mis en cache).</small>
            </div>
          </div>
        )}

        {tab === 'seo' && (
          <div className="hk-editor__split">
            <div>
              <div className="hk-serp" aria-label="Aperçu Google">
                <div className="hk-serp__url" dir="ltr">
                  {init.siteUrl.replace(/^https?:\/\//, '')} › {decodeURI(init.path ?? '').split('/').filter(Boolean).join(' › ')}
                </div>
                <div className="hk-serp__title" dir="auto">
                  {serpTitle.length > 62 ? `${serpTitle.slice(0, 60)}…` : serpTitle}
                </div>
                <div className="hk-serp__desc" dir="auto">
                  {d ? (d.length > 160 ? `${d.slice(0, 158)}…` : d) : <em>Meta description générée automatiquement à partir du contenu.</em>}
                </div>
              </div>
              <Field label="Balise title" count={`${t.length} / 65`} help="Vide : générée automatiquement. Ce qui compte : clarté, requête principale, ville si locale.">
                <input dir="auto" value={t} maxLength={70} disabled={!init.canSeo} onChange={(e) => (setSeo({ ...seo, title: e.target.value }), touch())} />
                <Ref text={init.reference?.['seo.title']} />
              </Field>
              <Field label="Meta description" count={`${d.length} / 165`}>
                <textarea dir="auto" rows={3} maxLength={170} value={d} disabled={!init.canSeo} onChange={(e) => (setSeo({ ...seo, description: e.target.value }), touch())} />
                <Ref text={init.reference?.['seo.description']} />
              </Field>
              <div className="hk-filters">
                <button type="button" className="hk-actions__btn" disabled={!!busy} onClick={propose}>
                  {busy === 'meta' ? 'Calcul…' : 'Proposer un title et une description'}
                </button>
              </div>
              {proposal && (
                <div className="hk-note" data-tone="info">
                  <p>
                    <strong>Proposition (non enregistrée) :</strong>
                  </p>
                  <p dir="auto">
                    Title : {proposal.title} ({proposal.title.length})
                  </p>
                  <p dir="auto">
                    Description : {proposal.description} ({proposal.description.length})
                  </p>
                  <button type="button" className="hk-actions__btn" disabled={!init.canSeo} onClick={() => (setSeo({ ...seo, title: proposal.title, description: proposal.description }), setProposal(null), touch())}>
                    Reprendre dans le formulaire
                  </button>{' '}
                  <button type="button" className="hk-link" onClick={() => setProposal(null)}>
                    Ignorer
                  </button>
                </div>
              )}
              <Field label="Mot-clé principal" help={init.reference ? 'Adapter à la langue : choisir la requête réellement recherchée en ' + init.locale.toUpperCase() + ' (bouton ci-dessous, volumes Keyword Planner de cette langue), pas une traduction mot à mot.' : undefined}>
                <input dir="auto" value={seo.primaryKeyword ?? ''} onChange={(e) => (setSeo({ ...seo, primaryKeyword: e.target.value }), touch())} />
                <Ref text={init.reference?.['seo.primaryKeyword']} />
              </Field>
              <div className="hk-filters">
                <button type="button" className="hk-actions__btn" disabled={!!busy} onClick={findKw}>
                  {busy === 'kw' ? 'Recherche…' : 'Mots-clés de la base (volumes réels)'}
                </button>
              </div>
              {kw && (
                <ul className="hk-kwlist">
                  {kw.length === 0 && <li className="hk-muted">Aucun mot-clé proche dans la base.</li>}
                  {kw.slice(0, 10).map((k) => (
                    <li key={k.keyword}>
                      <button type="button" className="hk-link" onClick={() => (setSeo({ ...seo, primaryKeyword: k.keyword }), touch())} dir="auto">
                        {k.keyword}
                      </button>{' '}
                      <span className="hk-muted">{k.volumeRange && k.volumeRange !== '—' ? `${k.volumeRange} rech./mois (Keyword Planner)` : 'volume non mesuré'}{k.targetUrl ? ` · déjà ciblé par ${k.targetUrl}` : ''}</span>
                    </li>
                  ))}
                </ul>
              )}
              <Field label="Mots-clés secondaires (un par ligne)">
                <textarea dir="auto" rows={3} value={lines(seo.secondaryKeywords)} onChange={(e) => (setSeo({ ...seo, secondaryKeywords: unlines(e.target.value) }), touch())} />
              </Field>
              <Field label="Alias (URL)" help={init.urlLocked ? 'URL publiée : verrouillée. Un changement exige une vérification d’impact, une redirection 301 et la mise à jour des liens — à faire dans l’éditeur complet (redirection créée automatiquement) après validation.' : 'Minuscules, chiffres et tirets. Après publication, l’URL sera verrouillée.'}>
                <input dir="auto" value={slug} disabled={init.urlLocked} onChange={(e) => (setSlug(e.target.value), touch())} />
              </Field>
              <details className="hk-advanced">
                <summary>Réglages avancés (protégés)</summary>
                <label className="hk-check">
                  <input type="checkbox" checked={Boolean(seo.noindex)} disabled={!init.canSeo} onChange={(e) => (setSeo({ ...seo, noindex: e.target.checked }), touch())} /> Ne pas indexer cette page (la retire aussi du sitemap)
                </label>
                <p className="hk-muted">Ne jamais retirer une exclusion légitime (pages de remerciement, observatoire, doublons). Réservé aux rôles administrateur et SEO.</p>
              </details>
            </div>
            <div>
              <h3 className="hk-h3">Analyse SEO (score interne, pas une note Google)</h3>
              <Recos s={seoS} />
              {panels.seoSide}
            </div>
          </div>
        )}

        {tab === 'geo' && (
          <div className="hk-editor__split">
            <div>
              <p className="hk-muted">Champs de travail propres à la langue {init.locale.toUpperCase()}. La réponse directe et la FAQ (onglet Contenu) sont les éléments publiés repris par les moteurs.</p>
              <Field label="Résumé de la page (factuel)" count={`${(geo.summary ?? '').length} car.`}>
                <textarea dir="auto" rows={3} value={geo.summary ?? ''} onChange={(e) => (setGeo({ ...geo, summary: e.target.value }), touch())} />
                <Ref text={init.reference?.['geo.summary']} />
              </Field>
              <Field label="Questions ciblées (une par ligne)">
                <textarea dir="auto" rows={4} value={lines(geo.targetQuestions)} onChange={(e) => (setGeo({ ...geo, targetQuestions: unlines(e.target.value) }), touch())} />
              </Field>
              <Field label="Entités principales (une par ligne)">
                <textarea dir="auto" rows={3} value={lines(geo.entities)} onChange={(e) => (setGeo({ ...geo, entities: unlines(e.target.value) }), touch())} />
              </Field>
              <Field label="Entités secondaires (une par ligne)">
                <textarea dir="auto" rows={2} value={lines(geo.secondaryEntities)} onChange={(e) => (setGeo({ ...geo, secondaryEntities: unlines(e.target.value) }), touch())} />
              </Field>
              <Field label="Zone géographique réellement servie" help="Hooked est basée à Casablanca et accompagne tout le Maroc : aucune fausse implantation.">
                <input dir="auto" value={geo.geoArea ?? ''} onChange={(e) => (setGeo({ ...geo, geoArea: e.target.value }), touch())} />
              </Field>
              <Field label="Preuves d’expertise (faits vérifiables uniquement)">
                <textarea dir="auto" rows={3} value={geo.proofs ?? ''} onChange={(e) => (setGeo({ ...geo, proofs: e.target.value }), touch())} />
              </Field>
              <Field label="Signaux de confiance">
                <textarea dir="auto" rows={2} value={geo.trustSignals ?? ''} onChange={(e) => (setGeo({ ...geo, trustSignals: e.target.value }), touch())} />
              </Field>
              <fieldset className="hk-fieldset">
                <legend>Sources ({geo.sources?.length ?? 0})</legend>
                {(geo.sources ?? []).map((s, i) => (
                  <div key={s.id ?? i} className="hk-faq-row">
                    <input placeholder="Titre" value={s.title} onChange={(e) => (setGeo({ ...geo, sources: (geo.sources ?? []).map((x, j) => (j === i ? { ...x, title: e.target.value } : x)) }), touch())} />
                    <input placeholder="https://…" dir="ltr" value={s.url ?? ''} onChange={(e) => (setGeo({ ...geo, sources: (geo.sources ?? []).map((x, j) => (j === i ? { ...x, url: e.target.value } : x)) }), touch())} />
                    <label className="hk-check">
                      <input type="checkbox" checked={Boolean(s.verified)} onChange={(e) => (setGeo({ ...geo, sources: (geo.sources ?? []).map((x, j) => (j === i ? { ...x, verified: e.target.checked } : x)) }), touch())} /> Vérifiée
                    </label>
                    <button type="button" className="hk-link" onClick={() => (setGeo({ ...geo, sources: (geo.sources ?? []).filter((_, j) => j !== i) }), touch())}>
                      Retirer
                    </button>
                  </div>
                ))}
                <button type="button" className="hk-actions__btn" onClick={() => setGeo({ ...geo, sources: [...(geo.sources ?? []), { title: '', url: '', verified: false }] })}>
                  + Ajouter une source
                </button>
              </fieldset>
              <Field label="Notes et hypothèses (non mesurées)">
                <textarea rows={2} value={geo.notes ?? ''} onChange={(e) => (setGeo({ ...geo, notes: e.target.value }), touch())} />
              </Field>
            </div>
            <div>
              <h3 className="hk-h3">Analyse GEO (score interne)</h3>
              <Recos s={geoS} />
              {panels.geoSide}
            </div>
          </div>
        )}

        {tab !== 'content' && tab !== 'seo' && tab !== 'geo' && panels[tab]}
      </div>
    </div>
  )
}
