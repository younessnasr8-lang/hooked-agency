import type { AdminViewServerProps } from 'payload'
import Link from 'next/link'
import { hasRole, type Role } from '@/access/roles'
import { locales, type Locale } from '@/i18n/config'
import { absolute } from '@/lib/urls'
import { GOOGLE_LABEL, PRIO_LABEL } from '@/lib/os/pageInventory'
import { COLLECTION_LABEL, CONTENT_FIELDS, HAS_FAQ, isEditable, loadEditor, type EditorData } from '@/lib/os/pageEditor'
import { Badge, formatDate, nf, OsPage, Section } from '../ui'
import { PageEditorClient, type EditorInit } from './PageEditorClient'
import { TranslationAssist } from './TranslationAssist'
import { EnrichStatus } from './EnrichStatus'
import { TRANSLATION_COLLECTIONS } from '@/lib/translationMemory'

const AUDIT_LABEL: Record<string, string> = { fixed: 'Corrigée (validation Search Console)', legitimate: 'Exclusion légitime (conservée)', enrich: 'Enrichir le contenu propre', links: 'Renforcer le maillage interne', request: 'Demander l’indexation', watch: 'À surveiller' }

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <>
      <dt>{k}</dt>
      <dd>{v ?? <span className="hk-muted">—</span>}</dd>
    </>
  )
}

function TechPanel({ d }: { d: EditorData }) {
  const i = d.index
  return (
    <div className="hk-editor__split">
      <Section id="tech-google" title="Indexation (inventaire Hooked OS)">
        {!i ? (
          <p className="hk-empty">URL absente de l’inventaire d’indexation (page non publiée, noindex ou nouvelle).</p>
        ) : (
          <dl className="hk-dl">
            <Row k="URL" v={<span dir="ltr">{decodeURI(i.url ?? '')}</span>} />
            <Row k="État Google" v={<Badge tone={i.googleStatus === 'indexed' ? 'success' : i.googleStatus === 'pending' ? undefined : 'warning'}>{GOOGLE_LABEL[i.googleStatus] ?? i.googleStatus}</Badge>} />
            <Row k="Dernière inspection" v={i.inspectedAt ? formatDate(i.inspectedAt) : 'Jamais inspectée (quota URL Inspection)'} />
            <Row k="Dernière exploration Google" v={i.googleLastCrawl ? formatDate(i.googleLastCrawl) : null} />
            <Row k="Canonique Google" v={i.googleCanonical ? <span dir="ltr">{i.googleCanonical}</span> : null} />
            <Row k="HTTP" v={i.httpStatus} />
            <Row k="Canonique déclarée" v={i.canonical ? <span dir="ltr">{i.canonical}</span> : null} />
            <Row k="Liens internes entrants" v={i.internalLinksIn != null ? nf(i.internalLinksIn) : null} />
            <Row k="Mots (page servie)" v={i.words != null ? nf(i.words) : null} />
            <Row k="Dans le sitemap (lastmod)" v={i.sitemapLastmod ? formatDate(i.sitemapLastmod, false) : null} />
            <Row k="Problèmes bloquants" v={i.blockingIssues != null ? nf(i.blockingIssues) : null} />
            <Row k="Diagnostic quotidien" v={i.diagnosis} />
          </dl>
        )}
      </Section>
      <Section id="tech-audit" title="Diagnostic Search Console (83 URL) et plan d’enrichissement">
        {!i?.auditAction && !i?.enrichPriority ? (
          <p className="hk-empty">Aucun diagnostic manuel ni priorité d’enrichissement pour cette URL.</p>
        ) : (
          <dl className="hk-dl">
            <Row k="Motif dans le rapport" v={i.gscReportReason} />
            <Row k="Relevé le" v={i.gscReportSeenAt ? formatDate(i.gscReportSeenAt, false) : null} />
            <Row k="Décision" v={i.auditAction ? AUDIT_LABEL[i.auditAction] : null} />
            <Row k="Diagnostic vérifié" v={i.auditDiagnosis ? <span style={{ whiteSpace: 'pre-wrap' }}>{i.auditDiagnosis}</span> : null} />
            <Row k="Indexation demandée" v={i.manualStatus === 'done' ? `Oui, le ${formatDate(i.manualDoneAt, false)} (demande ≠ indexation confirmée)` : i.manualStatus === 'todo' ? 'À demander' : 'Non'} />
            <Row k="Priorité d’enrichissement" v={i.enrichPriority ? <Badge tone={i.enrichPriority === 'p1' ? 'danger' : i.enrichPriority === 'protect' ? 'success' : 'warning'}>{PRIO_LABEL[i.enrichPriority]}</Badge> : null} />
            <Row k="Motifs" v={i.enrichReasons ? <span style={{ whiteSpace: 'pre-wrap' }}>{i.enrichReasons}</span> : null} />
            <Row k="Avancement" v={i.enrichPriority ? <EnrichStatus id={i.id} value={i.enrichStatus ?? 'todo'} /> : null} />
          </dl>
        )}
        {i?.enrichPriority === 'protect' && <p className="hk-note" data-tone="warning">Page performante protégée : aucune réécriture sans validation explicite. Toute modification doit rester ciblée.</p>}
        {i && (
          <p>
            <Link className="hk-link" href={`/admin/collections/index-urls/${i.id}`} prefetch={false}>
              Ouvrir la fiche d’indexation
            </Link>
          </p>
        )}
      </Section>
      <Section id="tech-checks" title="Audit avant publication">
        <ul className="hk-checks">
          {d.checks.map((c, n) => (
            <li key={n} data-level={c.level}>
              <Badge tone={c.level === 'ok' ? 'success' : c.level === 'error' ? 'danger' : 'warning'}>{c.level === 'ok' ? 'OK' : c.level === 'error' ? 'Bloquant' : 'À voir'}</Badge> {c.label}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

function TranslationsPanel({ d, base }: { d: EditorData; base: string }) {
  return (
    <Section id="translations" title="Versions linguistiques (indépendantes)">
      <p className="hk-muted">Chaque langue s’enregistre et se publie séparément : modifier une version ne touche jamais les autres. Les traductions automatiques passent par la mémoire de traduction et restent à relire.</p>
      <table className="hk-table">
        <thead>
          <tr>
            <th scope="col">Langue</th>
            <th scope="col">Titre / H1</th>
            <th scope="col">Alias</th>
            <th scope="col">État</th>
            <th scope="col">Modifiée</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {locales.map((l) => {
            const v = d.locales[l]
            return (
              <tr key={l}>
                <td>
                  <strong>{l.toUpperCase()}</strong>
                </td>
                <td dir="auto">{v.title || <span className="hk-muted">—</span>}</td>
                <td dir="auto">{v.slug ?? <Badge tone="danger">absente</Badge>}</td>
                <td>{v.slug ? <Badge tone={v.published ? 'success' : 'warning'}>{v.published ? 'Publiée' : 'Brouillon'}</Badge> : <Badge tone="danger">À créer</Badge>}</td>
                <td>{formatDate(v.updatedAt, false)}</td>
                <td>
                  <Link className="hk-link" href={`${base}?locale=${l}&tab=content`} prefetch={false}>
                    {l === d.locale ? 'Version ouverte' : v.slug ? 'Modifier' : 'Créer cette version'}
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p>
        <Link className="hk-link" href="/admin/translations" prefetch={false}>
          Centre de traduction (mémoire, glossaire, versions obsolètes)
        </Link>
      </p>
      <h3 className="hk-h3" style={{ marginTop: 24 }}>Traduction assistée {d.locale === 'fr' ? '' : `FR → ${d.locale.toUpperCase()}`}</h3>
      {d.locale === 'fr' ? (
        <p className="hk-muted">Le français est la langue source. Ouvrez la version EN ou AR (sélecteur de langue) pour voir l’état de chaque champ, simuler, traduire en brouillon et valider la relecture.</p>
      ) : (TRANSLATION_COLLECTIONS as readonly string[]).includes(d.collection) ? (
        <TranslationAssist collection={d.collection} id={d.id} locale={d.locale as 'en' | 'ar'} editHref={`${base}?locale=${d.locale}&tab=content`} />
      ) : (
        <p className="hk-muted">Ce type de contenu n’est pas suivi par la mémoire de traduction : traduire champ par champ dans l’onglet Contenu, avec le texte français affiché en référence.</p>
      )}
    </Section>
  )
}

function PerfPanel({ d }: { d: EditorData }) {
  const cells: [string, string, string][] = [
    ['Clics et impressions Google', 'Source non connectée', 'Search Console : connexion OAuth en pause (aucune donnée de performance importée).'],
    ['Position moyenne', 'Non mesuré', 'Aucune position n’est estimée ni inventée.'],
    ['Trafic et conversions', 'Source non connectée', 'GA4 non configuré dans les intégrations.'],
    ['Leads attribués à la page', 'Non mesuré', 'Attribution par page d’entrée disponible dès que des leads portent l’URL.'],
    ['Core Web Vitals', 'Non mesuré', 'Aucun audit PageSpeed enregistré pour cette URL.'],
    ['Citations IA', d.prompts.observations ? `${nf(d.prompts.observations)} relevé(s)` : 'Non mesuré', 'Relevés manuels datés uniquement (protocole GEO).'],
  ]
  return (
    <Section id="perf" title="Performances">
      <div className="hk-grid">
        {cells.map(([k, v, n]) => (
          <div key={k} className="hk-card">
            <div className="hk-card__label">{k}</div>
            <div className="hk-kpi" data-unavailable="true">
              {v}
            </div>
            <p className="hk-muted" style={{ fontSize: 12 }}>
              {n}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function HistoryPanel({ d }: { d: EditorData }) {
  return (
    <Section id="history" title="Historique des versions (Payload)">
      {!d.versions.length ? (
        <p className="hk-empty">Aucune version enregistrée.</p>
      ) : (
        <table className="hk-table">
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Statut</th>
              <th scope="col">Type</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {d.versions.map((v) => (
              <tr key={v.id}>
                <td>{formatDate(v.updatedAt)}</td>
                <td>
                  <Badge tone={v.version?._status === 'published' ? 'success' : 'warning'}>{v.version?._status === 'published' ? 'Publiée' : 'Brouillon'}</Badge>
                  {v.latest && <> <Badge tone="accent">Dernière</Badge></>}
                </td>
                <td>{v.autosave ? 'Enregistrement automatique' : 'Enregistrement'}</td>
                <td>
                  <Link className="hk-link" href={`/admin/collections/${d.collection}/${d.id}/versions/${v.id}`} prefetch={false}>
                    Comparer / restaurer
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="hk-muted">La restauration crée une nouvelle version : rien n’est supprimé.</p>
    </Section>
  )
}

function SeoSide({ d }: { d: EditorData }) {
  return (
    <Section id="linking" title="Maillage interne">
      <p className="hk-muted">
        {nf(d.links.in.length)} lien(s) entrant(s) et {nf(d.links.out.length)} sortant(s) dans le registre ({d.locale.toUpperCase()}){d.index?.internalLinksIn != null ? ` · ${nf(d.index.internalLinksIn)} liens entrants mesurés sur le site` : ''}.
      </p>
      <ul className="hk-checks">
        {d.links.in.slice(0, 8).map((l) => (
          <li key={l.id}>
            ← <span dir="auto">{l.sourceLabel}</span> <span className="hk-muted">« {l.anchor} »</span>
          </li>
        ))}
      </ul>
      <Link className="hk-link" href={`/admin/collections/internal-links?where[or][0][targetKey][equals]=${d.collection}:${d.id}&where[or][1][sourceKey][equals]=${d.collection}:${d.id}`} prefetch={false}>
        Gérer les liens de cette page
      </Link>
    </Section>
  )
}

function GeoSide({ d }: { d: EditorData }) {
  return (
    <Section id="prompts" title="Prompts liés">
      <dl className="hk-dl">
        <Row k="Prompts candidats (hypothèses)" v={nf(d.prompts.total - d.prompts.observed)} />
        <Row k="Prompts observés (prospects, outils)" v={nf(d.prompts.observed)} />
        <Row k="Résultats mesurés (relevés datés)" v={d.prompts.observations ? nf(d.prompts.observations) : 'Non mesuré'} />
      </dl>
      <ul className="hk-checks">
        {d.prompts.sample.slice(0, 6).map((p) => (
          <li key={p.id} dir="auto">
            {p.prompt} <span className="hk-muted">({p.origin === 'observed' ? 'observé' : 'hypothèse'})</span>
          </li>
        ))}
      </ul>
      <p className="hk-muted">Aucune citation n’est déduite : seuls les relevés datés comptent comme résultats.</p>
    </Section>
  )
}

/** Éditeur plein écran d'une page : /admin/page/<collection>/<id>?locale=fr&tab=seo */
export async function PageEditorView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const user = req.user as { roles?: Role[] } | null
  const segs = ((props.params as { segments?: string[] } | undefined)?.segments ?? []).filter(Boolean)
  const [, collection = '', rawId = ''] = segs
  const sp = (props.searchParams ?? {}) as Record<string, string>
  const locale = ((locales as readonly string[]).includes(sp.locale) ? sp.locale : 'fr') as Locale
  const id = Number(rawId)
  const notFound = (text: string) => (
    <OsPage props={props} itemId="all-pages" eyebrow="02 · Site web · Éditeur" title="Éditeur de page">
      <p className="hk-empty">
        {text}{' '}
        <Link className="hk-link" href="/admin/pages" prefetch={false}>
          Retour à toutes les pages
        </Link>
      </p>
    </OsPage>
  )
  if (!hasRole(user, 'admin', 'seo', 'editor', 'analyst', 'translator')) return notFound('Accès réservé aux rôles administrateur, SEO, rédacteur, traducteur et analyste.')
  if (!isEditable(collection) || !Number.isInteger(id) || id <= 0) return notFound('Page introuvable.')
  const d = await loadEditor(req.payload, collection, id, locale)
  if (!d) return notFound('Page introuvable.')
  const base = `/admin/page/${collection}/${id}`
  const doc = d.doc
  const init: EditorInit = {
    collection,
    id,
    locale,
    path: d.path,
    siteUrl: absolute('/').replace(/\/$/, ''),
    urlLocked: d.urlLocked,
    slug: doc.slug ?? '',
    content: CONTENT_FIELDS[collection].map((c) => ({ ...c, value: typeof doc[c.name] === 'string' ? doc[c.name] : '' })),
    hasFaq: HAS_FAQ.includes(collection),
    faqs: Array.isArray(doc.faqs) ? doc.faqs.map((f: { question?: string; answer?: string; id?: string }) => ({ question: f.question ?? '', answer: f.answer ?? '', id: f.id })) : [],
    seo: doc.seo ?? {},
    geo: doc.geo ?? {},
    facts: {
      title: doc.title ?? doc.name ?? null,
      hasImage: Boolean(doc.heroImage || doc.image || doc.seo?.ogImage || (Array.isArray(doc.layout) && doc.layout.some((b: { blockType?: string; image?: unknown }) => b?.blockType === 'hero' && b.image))),
      localUnits: collection === 'local-services' ? (doc.localProblems?.length ?? 0) + (doc.localSolutions?.length ?? 0) + (doc.localSectors?.length ?? 0) + (doc.faqs?.length ?? 0) : undefined,
      locales: locales.filter((l) => d.locales[l].slug),
    },
    reference:
      locale !== 'fr' && d.fr
        ? {
            ...Object.fromEntries(CONTENT_FIELDS[collection].map((c) => [c.name, typeof d.fr![c.name] === 'string' ? d.fr![c.name] : ''])),
            'seo.title': d.fr.seo?.title ?? '',
            'seo.description': d.fr.seo?.description ?? '',
            'seo.primaryKeyword': d.fr.seo?.primaryKeyword ?? '',
            'geo.summary': d.fr.geo?.summary ?? '',
          }
        : null,
    canSeo: hasRole(user, 'admin', 'seo'),
    canPublish: hasRole(user, 'admin', 'seo', 'editor'),
    fullEditor: `/admin/collections/${collection}/${id}?locale=${locale}`,
  }
  const STATUS = { published: ['Publiée', 'success'], draft: ['Brouillon (non publiée)', 'warning'], changed: ['Publiée — brouillon plus récent', 'warning'] } as const
  const header = (
    <div className="hk-editor__title">
      <div className="hk-page__eyebrow">
        {COLLECTION_LABEL[collection]} · <Link href="/admin/pages" className="hk-link" prefetch={false}>Toutes les pages</Link>
      </div>
      <div className="hk-editor__meta">
        <Badge tone={STATUS[d.status][1]}>{STATUS[d.status][0]}</Badge>
        {d.path && (
          <a className="hk-link" dir="ltr" href={absolute(d.path)} target="_blank" rel="noopener noreferrer">
            {decodeURI(d.path)}
          </a>
        )}
        <nav className="hk-seg" aria-label="Langue">
          {locales.map((l) => (
            <Link key={l} href={`${base}?locale=${l}${sp.tab ? `&tab=${sp.tab}` : ''}`} aria-current={l === locale ? 'true' : undefined} prefetch={false} title={d.locales[l].slug ? `Version ${l.toUpperCase()}` : `Version ${l.toUpperCase()} absente`}>
              {l.toUpperCase()}
              {!d.locales[l].slug && ' ∅'}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
  return (
    <OsPage props={props} itemId="all-pages" eyebrow={`02 · Site web · ${COLLECTION_LABEL[collection]}`} title={d.label}>
      <PageEditorClient
        key={`${collection}-${id}-${locale}`}
        init={init}
        initialTab={sp.tab}
        header={header}
        panels={{
          tech: <TechPanel d={d} />,
          translations: <TranslationsPanel d={d} base={base} />,
          perf: <PerfPanel d={d} />,
          history: <HistoryPanel d={d} />,
          seoSide: <SeoSide d={d} />,
          geoSide: <GeoSide d={d} />,
        }}
      />
    </OsPage>
  )
}
