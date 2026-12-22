import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { coverageMatrix, type Cell } from '@/lib/coverage'
import { coverageAudit, DECISIONS, KW_COVERAGE, type CoverageAuditResult, type DecisionKey, type KwCoverageKey } from '@/lib/coverageAudit'
import { loadRules, RULE_LABELS, type CoverageRules } from '@/lib/coverageRules'
import { hasRole, type Role } from '@/access/roles'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, overflowX: 'auto' }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, whiteSpace: 'nowrap', position: 'sticky', top: 0, background: 'var(--theme-elevation-0)' }
const td: React.CSSProperties = { padding: '5px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top', whiteSpace: 'nowrap' }
const COLORS = { published: '#16a34a', draft: '#d97706', missing: 'var(--theme-elevation-400)' }
const LABEL = { published: 'Publiée', draft: 'Brouillon', missing: 'Manquante' }
const DECISION: Record<string, { label: string; mark: string; color: string }> = {
  'in-progress': { label: 'En préparation', mark: 'P', color: '#d97706' },
  consolidated: { label: 'Consolidée', mark: 'C', color: '#2563eb' },
  deferred: { label: 'Différée', mark: 'R', color: '#64748b' },
}
const decisionText = (d?: Cell['decision']) =>
  d ? `${DECISION[d.kind]?.label ?? d.kind} : ${d.reason}${d.into ? ` → ${d.into}` : ''}${d.reviewAt ? ` (réexamen ${d.reviewAt})` : ''}` : ''
/** Décision documentée (P, C, R) ou « ! » rouge : combinaison sans page ni décision. */
function DecisionMark({ d, undocumented }: { d?: Cell['decision']; undocumented: boolean }) {
  if (d) return <span style={{ fontSize: 10, fontWeight: 700, color: DECISION[d.kind]?.color }}>{DECISION[d.kind]?.mark ?? '?'}</span>
  return undocumented ? <span style={{ fontSize: 10, fontWeight: 700, color: '#dc2626' }}>!</span> : null
}
const DEMAND = { confirmed: 'Demande confirmée', unmeasured: 'Demande non mesurée', none: 'Aucune donnée' }

function CellView({ c }: { c: Cell }) {
  const title = [
    LABEL[c.status],
    `FR ${c.langs.fr ? '✓' : '—'} · EN ${c.langs.en ? '✓' : '—'} · AR ${c.langs.ar ? '✓' : '—'}`,
    DEMAND[c.demand] + ` (${c.measured}/${c.keywords} mots-clés mesurés)`,
    c.toTranslate ? 'À traduire' : '',
    c.toOptimize ? 'À optimiser (contrôle qualité ou relecture)' : '',
    c.cannibal ? 'Risque de cannibalisation : plusieurs pages' : '',
    c.note ?? '',
    decisionText(c.decision),
    c.undocumented ? 'Non documentée : décision et motif à saisir' : '',
  ].filter(Boolean).join('\n')
  const body = (
    <span title={title} style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      <span style={{ width: 10, height: 10, borderRadius: 99, background: COLORS[c.status], display: 'inline-block' }} />
      {c.status !== 'missing' && <span style={{ fontSize: 11, opacity: 0.8 }}>{(['fr', 'en', 'ar'] as const).map((l) => (c.langs[l] ? l.toUpperCase() : '··')).join(' ')}</span>}
      {c.demand === 'confirmed' && <span style={{ fontSize: 10, color: '#6236F5', fontWeight: 700 }}>D</span>}
      {c.cannibal && <span style={{ fontSize: 10, color: '#dc2626', fontWeight: 700 }}>×2</span>}
      <DecisionMark d={c.decision} undocumented={c.undocumented} />
    </span>
  )
  return c.ids[0] ? <a href={`/admin/collections/local-services/${c.ids[0]}`} style={{ textDecoration: 'none' }}>{body}</a> : body
}


const DEC_COLORS: Record<DecisionKey, string> = { optimized: '#16a34a', improve: '#d97706', create: '#6236F5', consolidate: '#2563eb', defer: '#64748b', irrelevant: 'var(--theme-elevation-400)' }
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

/** Règles de score : valeurs en vigueur, modification (admin, SEO) et historique des versions. */
function RulesSection({ current, source, history, canEdit, notice }: { current: CoverageRules; source: string; history: { id: number; createdAt: string; message?: string }[]; canEdit: boolean; notice: string }) {
  return (
    <>
      <h2 style={{ margin: '28px 0 4px' }} id="regles">Règles de score des combinaisons locales</h2>
      <p style={{ opacity: 0.7, marginTop: 0, maxWidth: 950 }}>
        En vigueur : {source}. Une donnée manquante ne donne ni point ni pénalité ; un volume non mesuré est une opportunité, jamais une demande confirmée ;
        la cannibalisation se démontre (Search Console, mots-clés communs, intention déclarée proche), jamais par la catégorie. Chaque modification crée une version
        (journal des intégrations) ; le réexamen doit être relancé avant toute publication. Les décisions saisies à la main ne sont jamais modifiées par les scripts.
      </p>
      {notice && <p style={{ color: notice.startsWith('✔') ? '#16a34a' : '#dc2626' }}>{notice}</p>}
      <form method="post" action="/api/coverage-rules" style={{ ...box, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
        {(Object.keys(RULE_LABELS) as (keyof CoverageRules['weights'])[]).map((k) => (
          <label key={k} style={{ display: 'flex', flexDirection: 'column', fontSize: 12, gap: 2 }}>
            {RULE_LABELS[k]}
            <input type="number" step="1" name={`w.${k}`} defaultValue={current.weights[k]} disabled={!canEdit} style={{ padding: 4 }} />
          </label>
        ))}
        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 12, gap: 2 }}>
          Seuil de justification
          <input type="number" step="1" name="threshold" defaultValue={current.threshold} disabled={!canEdit} style={{ padding: 4 }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 12, gap: 2 }}>
          Demande nationale minimale (mots-clés)
          <input type="number" step="1" name="nationalDemandMin" defaultValue={current.nationalDemandMin} disabled={!canEdit} style={{ padding: 4 }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 12, gap: 2 }}>
          Marge de revue commerciale des services stratégiques (points sous le seuil)
          <input type="number" step="1" name="strategicReviewMargin" defaultValue={current.strategicReviewMargin} disabled={!canEdit} style={{ padding: 4 }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 12, gap: 2 }}>
          Recouvrement de mots-clés pour suspecter une cannibalisation (0 à 1)
          <input type="number" step="0.05" name="overlapMin" defaultValue={current.overlapMin} disabled={!canEdit} style={{ padding: 4 }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 12, gap: 2, gridColumn: '1 / -1' }}>
          Motif de la modification (obligatoire)
          <input type="text" name="reason" required minLength={10} disabled={!canEdit} style={{ padding: 4 }} />
        </label>
        <div>{canEdit ? <button type="submit" style={{ padding: '5px 12px' }}>Enregistrer une nouvelle version</button> : <span style={{ fontSize: 12, opacity: 0.7 }}>Modification réservée aux rôles admin et SEO.</span>}</div>
      </form>
      {history.length > 0 && (
        <ul style={{ fontSize: 12, opacity: 0.8 }}>
          {history.map((h) => {
            let why = ''
            try {
              why = (JSON.parse(h.message ?? '{}') as { reason?: string }).reason ?? ''
            } catch {
              why = ''
            }
            return <li key={h.id}>Version #{h.id} du {String(h.createdAt).slice(0, 16).replace('T', ' ')}{why ? ` : ${why}` : ''}</li>
          })}
        </ul>
      )}
    </>
  )
}

/** File de recherche de mots-clés : combinaisons à mesurer avant décision, par étape et par priorité. */
function ResearchSection({ items }: { items: { status: string; priority: string }[] }) {
  const STEPS: [string, string][] = [['candidates-ready', 'Candidats prêts'], ['measurement-pending', 'Mesure attendue'], ['measured', 'Mesurées'], ['no-demand-found', 'Aucune demande trouvée'], ['reviewed', 'Revue terminée']]
  return (
    <>
      <h2 style={{ margin: '28px 0 4px' }} id="recherche">File de recherche de mots-clés ({items.length} combinaisons)</h2>
      <p style={{ opacity: 0.7, marginTop: 0, maxWidth: 950 }}>
        Combinaisons sans demande mesurée : requêtes candidates FR/EN/AR (principales, commerciales, transactionnelles, variantes de ville) au registre, source
        « générateur », exclues de tout score. Mesure : exporter, lancer Keyword Planner (zone Maroc), importer l’export dans « Mots-clés &amp; prompts », puis
        synchroniser la file. Aucun volume, CPC ou niveau de concurrence n’est saisi sans source et sans date.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '10px 0' }}>
        {STEPS.map(([k, l]) => (
          <a key={k} href={`/admin/collections/keyword-research?where[status][equals]=${k}`} style={{ ...box, padding: '8px 12px', textDecoration: 'none' }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>{l}</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{items.filter((x) => x.status === k).length}</div>
          </a>
        ))}
      </div>
      <p style={{ fontSize: 13 }}>
        {['P1', 'P2', 'P3'].map((p) => (
          <span key={p} style={{ marginInlineEnd: 16 }}>
            <a href={`/admin/collections/keyword-research?where[priority][equals]=${p}`}>{p} : {items.filter((x) => x.priority === p).length}</a> · export{' '}
            {['fr', 'en', 'ar'].map((l) => <a key={l} href={`/api/keyword-research-export?priority=${p}&lang=${l}`} style={{ marginInlineEnd: 4 }}>{l.toUpperCase()}</a>)}
          </span>
        ))}
      </p>
    </>
  )
}

/** Audit des 693 combinaisons : filtres (service, ville, décision, priorité, potentiel SEO) en paramètres d'URL. */
type Lng = 'fr' | 'en' | 'ar'
const KW_COLORS: Record<KwCoverageKey, string> = { targeted: '#16a34a', optimize: '#d97706', dedicated: '#2563eb', measure: '#7c3aed', covered: '#0d9488', gap: '#dc2626' }
function AuditSection({ a, q }: { a: CoverageAuditResult; q: Record<string, string> }) {
  const rows = a.rows.filter(
    (r) =>
      (!q.svc || r.service === q.svc) &&
      (!q.city || r.city === q.city) &&
      (!q.decision || r.decision === q.decision) &&
      (!q.priority || r.priority === q.priority) &&
      (!q.seo || r.seoPotential === q.seo) &&
      (!q.cat || r.category === q.cat) &&
      (!q.menu || (q.menu === 'in') === r.inMenu) &&
      (!q.strat || (q.strat === 'oui') === r.strategic) &&
      (!q.kw || (q.lang ? r.kwCoverageByLang[q.lang as Lng] : r.kwCoverage) === q.kw) &&
      // statut par langue si une langue est choisie (page publiée dans cette langue), sinon statut global
      (!q.status || (q.lang && q.status === 'published' ? !!r.urls[q.lang as Lng] : q.lang && q.status === 'missing' ? !r.urls[q.lang as Lng] && r.status !== 'draft' : r.status === q.status)),
  )
  const services = [...new Map(a.rows.map((r) => [r.service, r.serviceTitle])).entries()]
  const LBL: Record<string, string> = { svc: 'Service', city: 'Ville', decision: 'Décision', priority: 'Priorité commerciale', seo: 'Potentiel SEO', cat: 'Catégorie', menu: 'Méga-menu', status: 'Publication', kw: 'Couverture du mot-clé', lang: 'Langue', strat: 'Service stratégique' }
  const langs: Lng[] = q.lang ? [q.lang as Lng] : ['fr', 'en', 'ar']
  const sel = (name: string, options: [string, string][]) => (
    <label style={{ display: 'inline-flex', flexDirection: 'column', fontSize: 12, gap: 2 }}>
      {LBL[name]}
      <select name={name} defaultValue={q[name] ?? ''} style={{ padding: 4 }}>
        <option value="">Tous</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  )
  return (
    <>
      <h2 style={{ margin: '28px 0 4px' }} id="audit">Audit des {a.totals.combinations} combinaisons</h2>
      <p style={{ opacity: 0.7, marginTop: 0, maxWidth: 950 }}>
        {a.totals.local} locales + {a.totals.national} nationales · règles : {a.rules.source} (seuil {a.rules.threshold}) · vérification du HTML rendu :{' '}
        {a.crawl ? <b style={{ color: a.crawl.fresh ? '#16a34a' : '#dc2626' }}>crawl du {a.crawl.date.slice(0, 16).replace('T', ' ')} ({a.crawl.ageDays} j, {a.crawl.pages} pages){a.crawl.fresh ? '' : ' : périmé, à refaire'}</b> : <b style={{ color: '#dc2626' }}>aucun crawl : pages non vérifiées</b>} ·
        Search Console : {a.gscRows ? `${a.gscRows} lignes` : 'aucune donnée importée (performance réelle et cannibalisation vérifiée non mesurables)'}. « Publiée et optimisée » exige un crawl de moins de 7 jours avec les trois langues vérifiées.{' '}
        <a href="/api/coverage-audit-csv">Exporter l’audit en CSV</a> · <a href="/admin/collections/coverage-decisions">Saisir une décision manuelle</a>
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '10px 0' }}>
        {(Object.keys(DECISIONS) as DecisionKey[]).map((k) => (
          <a key={k} href={`?decision=${k}#audit`} style={{ ...box, padding: '8px 12px', textDecoration: 'none', borderColor: DEC_COLORS[k] }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>{DECISIONS[k]}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: DEC_COLORS[k] }}>{a.totals[k]}</div>
            {k === 'defer' && <div style={{ fontSize: 11, opacity: 0.7 }}>dont {a.totals.toMeasure} à mesurer, {a.totals.strategicReview} en revue commerciale</div>}
          </a>
        ))}
      </div>
      <p style={{ margin: '14px 0 4px', fontWeight: 600 }}>Couverture stratégique des mots-clés (objectif : chaque combinaison ciblée par une page, pas une publication de masse)</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '4px 0 10px' }}>
        {(Object.keys(KW_COVERAGE) as KwCoverageKey[]).map((k) => (
          <a key={k} href={`?kw=${k}#audit`} style={{ ...box, padding: '8px 12px', textDecoration: 'none', borderColor: KW_COLORS[k] }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>{KW_COVERAGE[k]}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: KW_COLORS[k] }}>{a.totals[`kw_${k}`] ?? 0}</div>
          </a>
        ))}
      </div>
      <form method="get" action="#audit" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0 12px' }}>
        {sel('svc', services)}
        {sel('city', [['(national)', 'National'], ...a.cities.map((c) => [c.slug, c.name] as [string, string])])}
        {sel('decision', (Object.keys(DECISIONS) as DecisionKey[]).map((k) => [k, DECISIONS[k]]))}
        {sel('priority', [['P1', 'P1'], ['P2', 'P2'], ['P3', 'P3']])}
        {sel('seo', [['élevé', 'Élevé'], ['moyen', 'Moyen'], ['faible', 'Faible']])}
        {sel('cat', [...new Set(a.rows.map((r) => r.category))].sort().map((c) => [c, c] as [string, string]))}
        {sel('menu', [['in', 'Au menu'], ['out', 'Hors menu']])}
        {sel('strat', [['oui', 'Oui'], ['non', 'Non']])}
        {sel('status', [['published', 'Publiée'], ['draft', 'Brouillon'], ['missing', 'Absente']])}
        {sel('kw', (Object.keys(KW_COVERAGE) as KwCoverageKey[]).map((k) => [k, KW_COVERAGE[k]]))}
        {sel('lang', [['fr', 'FR'], ['en', 'EN'], ['ar', 'AR']])}
        <button type="submit" style={{ padding: '5px 12px' }}>Filtrer</button>
        <a href="?#audit" style={{ fontSize: 12 }}>Réinitialiser</a>
        <span style={{ fontSize: 12, opacity: 0.7 }}>{rows.length} combinaison(s)</span>
      </form>
      <div style={{ ...box, maxHeight: '70vh' }}>
        <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Service', 'Ville', 'Catégorie · menu', 'Statut', 'Couverture du mot-clé (par langue)', 'Page', 'Mots-clés cibles (principal ; secondaires)', 'URL cible · ciblage vérifié dans le HTML rendu', '200 · indexable · Google', 'Liens internes (crawl)', 'Mot-clé principal observé', 'Demande mesurée', 'Potentiel commercial (estimé)', 'Performance SEO réelle', 'Opportunité SEO', 'Signaux Search Console · recouvrement suspecté', 'Liens entrants · sortants', 'Visibilité IA réelle', 'Préparation GEO', 'CTA', 'Vérification', 'Score · confiance', 'Préparation', 'Priorité · SEO', 'Justification'].map((h) => <th key={h} style={th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 400).map((r) => (
              <tr key={`${r.service}|${r.city}`}>
                <td style={td}>{r.serviceTitle}</td>
                <td style={td}>{r.cityName}</td>
                <td style={td}>{r.category} · {r.inMenu ? 'menu' : 'hors menu'}{r.strategic ? ' · stratégique' : ''}</td>
                <td style={{ ...td, color: DEC_COLORS[r.decision], fontWeight: 600 }}>{DECISIONS[r.decision]}{r.manual ? ' (manuelle)' : ''}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 150 }}>{langs.map((l) => <div key={l} style={{ color: KW_COLORS[r.kwCoverageByLang[l]], fontWeight: 600 }}>{l.toUpperCase()} : {KW_COVERAGE[r.kwCoverageByLang[l]]}</div>)}</td>
                <td style={td}>{langs.map((l) => (r.urls[l] ? <a key={l} href={r.urls[l]!} target="_blank" rel="noopener" style={{ marginInlineEnd: 4 }}>{l.toUpperCase()}</a> : <span key={l} style={{ marginInlineEnd: 4, opacity: 0.4 }}>··</span>))}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 200 }}>{langs.map((l) => <div key={l} dir={l === 'ar' ? 'rtl' : undefined}><b>{r.kwTargets[l] ?? '—'}</b>{r.kwSecondary3[l].length ? <span style={{ opacity: 0.65 }}> ; {r.kwSecondary3[l].join(' ; ')}</span> : null}</div>)}<div style={{ fontSize: 11, opacity: 0.6 }}>formulations proposées, non mesurées</div></td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 220 }}><div style={{ fontSize: 11, opacity: 0.7 }}>{r.targetKind}</div>{langs.map((l) => <div key={l}>{r.targetUrl[l] ? <a href={r.targetUrl[l]!} target="_blank" rel="noopener">{r.targetUrl[l]}</a> : <span style={{ opacity: 0.5 }}>{l.toUpperCase()} absente</span>} · {r.targeting[l]}</div>)}</td>
                <td style={td}>{langs.map((l) => <div key={l}>{l.toUpperCase()} {r.live[l] === null ? 'non crawlée' : `${r.live[l] ? '200' : 'erreur'} · ${r.indexable[l] ? 'indexable' : 'noindex'}`} · {r.google[l]}</div>)}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 180 }}>{langs.map((l) => <div key={l}>{l.toUpperCase()} {r.links[l]}</div>)}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 160 }}>{r.kwMain ?? '—'}{r.kwMain && <span style={{ opacity: 0.6 }}> ({r.kwMainVolume}) +{r.kwSecondary}</span>}</td>
                <td style={td}>{r.demand}{r.measured ? ` (${r.measured})` : ''}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 180 }}>{r.commercialPotential}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 160 }}>{r.seoPerformance}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 160 }}>{r.seoOpportunity}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 160 }}>{r.cannibalSignals.join(' ; ') || '—'} · {r.cannibalSuspected.join(' ; ') || '—'}</td>
                <td style={td}>{r.inbound ?? '—'} · {r.outbound ?? '—'}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 150 }}>{r.aiVisibility}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 150 }}>{r.geoReadiness}</td>
                <td style={td}>{r.cta}</td>
                <td style={td}>{r.verification}</td>
                <td style={td}>{r.score === null ? '—' : `${r.score}/${r.max} · ${r.confidence}`}</td>
                <td style={td}>{r.readiness}</td>
                <td style={td}>{r.priority} · {r.seoPotential}</td>
                <td style={{ ...td, whiteSpace: 'normal', minWidth: 360 }}>{r.justification}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length > 400 && <p style={{ fontSize: 12, opacity: 0.7 }}>400 premières lignes affichées : affinez les filtres ou exportez le CSV.</p>}
      </div>
    </>
  )
}

/** Hooked OS → Couverture : matrice Service × Ville × Langue, secteurs et sous-services (calculée à la volée). */
export async function CoverageView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const c = await coverageMatrix(req.payload)
  const audit = await coverageAudit(req.payload, undefined, c)
  const sp = (searchParams ?? {}) as Record<string, string | string[] | undefined>
  const q = Object.fromEntries(['svc', 'city', 'decision', 'priority', 'seo', 'cat', 'menu', 'status', 'kw', 'lang', 'strat'].map((k) => [k, one(sp[k])]))
  const { rules, source } = await loadRules(req.payload)
  const history = (await req.payload.find({ collection: 'integration-runs', where: { integration: { equals: 'coverage-rules' } }, sort: '-createdAt', limit: 5, overrideAccess: true, depth: 0 })).docs as unknown as { id: number; createdAt: string; message?: string }[]
  const research = (await req.payload.find({ collection: 'keyword-research', limit: 100000, pagination: false, depth: 0, overrideAccess: true, select: { status: true, priority: true } as never })).docs as unknown as { status: string; priority: string }[]
  const canEditRules = hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')
  const notice = one(sp.regles) === 'ok' ? '✔ Nouvelle version des règles enregistrée : relancer le réexamen avant toute publication.' : one(sp.regles) ? `✘ ${one(sp.regles)}` : ''
  const t = c.totals
  const kpi: [string, number | string][] = [
    ['Services (publiés)', `${t.services} (${t.servicesPublished})`],
    ['Villes', t.cities],
    ['Combinaisons locales', `${t.combinations} · ${t.variants} variantes`],
    ['Publiées', t.published],
    ['Brouillons', t.drafts],
    ['Sans page, décision documentée', t.missingDecided],
    ['Sans page ni décision', t.missing - t.missingDecided],
    ['À traduire', t.toTranslate],
    ['À optimiser', t.toOptimize],
    ['Demande confirmée', t.confirmed],
    ['Demande non mesurée', t.unmeasured],
    ['Cannibalisation', t.cannibal],
    ['Sous-services', t.subServices],
    ['Combinaisons (national + villes)', `${t.allCombinations} · ${t.potentialUrls} URL`],
    ['En préparation', t.inProgress],
    ['Consolidées', t.consolidated],
    ['Différées', t.deferred],
    ['Non documentées', t.undocumented],
  ]
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Couverture Service × Ville × Langue</h1>
        <p style={{ opacity: 0.7, marginTop: 0, maxWidth: 900 }}>
          Matrice d’analyse calculée à partir des services, villes, pages locales et du registre de mots-clés : un ajout dans le CMS y apparaît immédiatement. Ce n’est pas un objectif de publication : une page locale n’est publiée qu’avec un contenu local réel contrôlé. « D » = demande mesurée dans Keyword Planner.{' '}
          <a href="/api/coverage-csv">Exporter en CSV</a>
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 8, margin: '16px 0' }}>
          {kpi.map(([k, v]) => (
            <div key={k} style={{ ...box, padding: 12 }}>
              <div style={{ fontSize: 12, opacity: 0.7 }}>{k}</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ ...box, maxHeight: '70vh' }}>
          <table style={{ width: '100%', fontSize: 12.5, borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={th}>Service</th>
                <th style={th}>National</th>
                {c.cities.map((city) => <th key={city.id} style={th}>{city.name}</th>)}
                <th style={th}>Sous-services (liés)</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.service.id}>
                  <td style={td}>
                    <a href={`/admin/collections/services/${r.service.id}`}>{r.service.title}</a>
                    {r.service.status !== 'published' && <span style={{ color: COLORS.draft }}> · brouillon</span>}
                  </td>
                  <td style={td} title={[`${DEMAND[r.national.demand]} · ${r.national.keywords} mots-clés`, decisionText(r.national.decision), r.national.undocumented ? 'Non documentée' : ''].filter(Boolean).join('\n')}>
                    <span style={{ width: 10, height: 10, borderRadius: 99, background: COLORS[r.service.status as 'published' | 'draft'], display: 'inline-block', marginInlineEnd: 4 }} />
                    <span style={{ fontSize: 11 }}>{(['fr', 'en', 'ar'] as const).map((l) => (r.service.langs[l] ? l.toUpperCase() : '··')).join(' ')}</span>
                    {r.national.demand === 'confirmed' && <span style={{ fontSize: 10, color: '#6236F5', fontWeight: 700 }}> D</span>}{' '}
                    <DecisionMark d={r.national.decision} undocumented={r.national.undocumented} />
                  </td>
                  {c.cities.map((city) => <td key={city.id} style={td}><CellView c={r.cells[city.id]} /></td>)}
                  <td style={td}>{r.service.subServices} ({r.service.subServicesLinked})</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <AuditSection a={audit} q={q} />
        <ResearchSection items={research} />
        <RulesSection current={rules} source={source} history={history} canEdit={canEditRules} notice={notice} />
        <h2 style={{ margin: '28px 0 8px' }}>Secteurs × services</h2>
        <div style={box}>
          <table style={{ width: '100%', fontSize: 12.5, borderCollapse: 'collapse' }}>
            <thead><tr><th style={th}>Secteur</th><th style={th}>Page</th><th style={th}>Langues</th><th style={th}>Services recommandés</th><th style={th}>Services qui citent le secteur</th></tr></thead>
            <tbody>
              {c.sectors.map((s) => (
                <tr key={s.id}>
                  <td style={td}><a href={`/admin/collections/sectors/${s.id}`}>{s.name}</a></td>
                  <td style={td}>{s.live ? 'En ligne' : 'Hors ligne'}</td>
                  <td style={td}>{(['fr', 'en', 'ar'] as const).map((l) => (s.langs[l] ? l.toUpperCase() : '··')).join(' ')}</td>
                  <td style={{ ...td, whiteSpace: 'normal' }}>{s.recommended.map((id) => c.services.find((x) => x.id === id)?.title).filter(Boolean).join(', ') || '—'}</td>
                  <td style={td}>{c.services.filter((x) => x.sectors.includes(s.id)).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
