import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { intelligenceData } from '@/lib/intelligence/dashboard'
import { IntelligenceActions } from './IntelligenceActions'

const box: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150)',
  borderRadius: 8,
  padding: 16,
}
const grid: React.CSSProperties = {
  display: 'grid',
  gap: 12,
  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
}
const th: React.CSSProperties = {
  textAlign: 'start',
  padding: '6px 8px',
  borderBottom: '1px solid var(--theme-elevation-150)',
  fontWeight: 600,
}
const td: React.CSSProperties = {
  padding: '6px 8px',
  borderBottom: '1px solid var(--theme-elevation-100)',
  verticalAlign: 'top',
}
const STATUS: Record<string, { label: string; color: string }> = {
  connected: { label: 'Connecté', color: '#16a34a' },
  configured: { label: 'Configuré', color: '#16a34a' },
  manual: { label: 'Import / relevé manuel', color: '#6236f5' },
  'not-configured': { label: 'Non configuré', color: '#94a3b8' },
  'blocked-spend': { label: 'Payant — en attente d’autorisation', color: '#d97706' },
  error: { label: 'Erreur', color: '#dc2626' },
}

function Kpi({ n, label, sub }: { n: number | string; label: string; sub?: string }) {
  return (
    <div style={box}>
      <div style={{ fontSize: 26, fontWeight: 700 }}>{n}</div>
      <div style={{ fontSize: 13 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, opacity: 0.65 }}>{sub}</div>}
    </div>
  )
}
const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)} %` : '—')

/** Hooked OS → SEO & GEO Intelligence : contenus, mots-clés, opportunités, Google / Bing, IA, maillage, intégrations. */
export async function IntelligenceView({
  initPageResult,
  params,
  searchParams,
}: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const d = await intelligenceData(req.payload)
  const c = d.content
  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      viewActions={req.payload.config.admin?.components?.actions}
      permissions={permissions}
      searchParams={searchParams}
      user={req.user ?? undefined}
      visibleEntities={visibleEntities}
    >
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>SEO & GEO Intelligence</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>
          Données réelles de la base uniquement. Les résultats obtenus par API et les relevés
          manuels des interfaces publiques sont toujours séparés.
        </p>

        <h2>Contenus</h2>
        <div style={grid}>
          <Kpi n={c.svcP} label="Services publiés" sub={`${c.svcD} en brouillon`} />
          <Kpi n={c.locP} label="Pages service × ville" sub={`${c.locD} en brouillon`} />
          <Kpi n={c.cityP} label="Pages villes" />
          <Kpi
            n={c.secOn}
            label="Pages secteurs en ligne"
            sub={`${c.secOff} prêtes, non activées`}
          />
          <Kpi n={c.pageP} label="Pages (Page Builder)" sub={`${c.pageD} en brouillon`} />
          <Kpi n={c.postP} label="Articles publiés" sub={`${c.postD} en brouillon`} />
        </div>

        <h2>Mots-clés & opportunités</h2>
        <div style={grid}>
          <Kpi
            n={d.kw.total.toLocaleString('fr-FR')}
            label="Mots-clés (Keyword Planner)"
            sub={`FR ${d.kw.fr} · EN ${d.kw.en} · AR ${d.kw.ar}`}
          />
          <Kpi
            n={d.kw.target.toLocaleString('fr-FR')}
            label="Mots-clés cibles"
            sub="pertinence « cible »"
          />
          {Object.entries(d.oppBy).map(([k, v]) => (
            <Kpi
              key={k}
              n={Object.values(v).reduce((a, b) => a + b, 0)}
              label={`Opportunités : ${k}`}
              sub={Object.entries(v)
                .map(([s, n]) => `${s} ${n}`)
                .join(' · ')}
            />
          ))}
        </div>

        <h2>Google & Bing</h2>
        <div style={{ ...grid, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {d.search.map((s) => (
            <div key={s.source} style={box}>
              <strong>{s.source === 'gsc' ? 'Google Search Console' : 'Bing Webmaster'}</strong>
              {s.rows === 0 ? (
                <p style={{ fontSize: 13, opacity: 0.75 }}>
                  Aucune donnée. Importez un export CSV ci-dessous ou configurez l’API (voir
                  Intégrations).
                </p>
              ) : (
                <>
                  <p style={{ fontSize: 13 }}>
                    Dernier lot : {s.rows} lignes · {s.clicks.toLocaleString('fr-FR')} clics ·{' '}
                    {s.impressions.toLocaleString('fr-FR')} impressions · CTR{' '}
                    {pct(s.clicks, s.impressions)}
                  </p>
                  <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th style={th}>Requête</th>
                        <th style={th}>Impr.</th>
                        <th style={th}>Clics</th>
                        <th style={th}>Pos.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {s.top.map((r) => (
                        <tr key={r.query}>
                          <td style={td}>{r.query}</td>
                          <td style={td}>{r.impressions}</td>
                          <td style={td}>{r.clicks}</td>
                          <td style={td}>{r.position.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
            </div>
          ))}
        </div>

        <h2>Visibilité dans les moteurs IA (GEO)</h2>
        <p style={{ fontSize: 13, opacity: 0.75 }}>
          {d.prompts.active} prompts suivis sur {d.prompts.total} (suggestions : fréquence réelle
          inconnue).
        </p>
        {Object.keys(d.geo).length === 0 ? (
          <p style={{ fontSize: 13 }}>
            Aucune observation. Relevés manuels : Observations IA → Créer. Suivi automatique :
            intégrations OpenAI / Gemini / Perplexity / Claude (autorisation de dépense requise).
          </p>
        ) : (
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={th}>Moteur</th>
                <th style={th}>API : réponses</th>
                <th style={th}>API : Hooked mentionnée</th>
                <th style={th}>API : site cité</th>
                <th style={th}>Manuel : relevés</th>
                <th style={th}>Manuel : mentionnée</th>
                <th style={th}>Manuel : cité</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(d.geo).map(([e, g]) => (
                <tr key={e}>
                  <td style={td}>{e}</td>
                  <td style={td}>{g.api.n}</td>
                  <td style={td}>{pct(g.api.mentioned, g.api.n)}</td>
                  <td style={td}>{pct(g.api.cited, g.api.n)}</td>
                  <td style={td}>{g.manual.n}</td>
                  <td style={td}>{pct(g.manual.mentioned, g.manual.n)}</td>
                  <td style={td}>{pct(g.manual.cited, g.manual.n)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h2>Performance (Core Web Vitals)</h2>
        {d.perf.length === 0 ? (
          <p style={{ fontSize: 13 }}>
            Aucune mesure : PageSpeed Insights sera lancé dès que le staging est en ligne (bouton «
            Synchroniser pagespeed »). Objectifs : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1.
          </p>
        ) : (
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={th}>URL</th>
                <th style={th}>Appareil</th>
                <th style={th}>Score</th>
                <th style={th}>LCP</th>
                <th style={th}>CLS</th>
                <th style={th}>INP (terrain)</th>
                <th style={th}>Objectifs</th>
              </tr>
            </thead>
            <tbody>
              {d.perf.map((p) => (
                <tr key={p.url + p.strategy + p.createdAt}>
                  <td style={td}>{p.url}</td>
                  <td style={td}>{p.strategy}</td>
                  <td style={td}>{p.score ?? '—'}</td>
                  <td style={td}>{p.lcpMs ? `${(p.lcpMs / 1000).toFixed(2)} s` : '—'}</td>
                  <td style={td}>{p.cls?.toFixed(3) ?? '—'}</td>
                  <td style={td}>{p.inpMs ? `${p.inpMs} ms` : '—'}</td>
                  <td style={td}>{p.passes ? '✔' : '✘'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h2>Maillage interne</h2>
        <div style={grid}>
          <Kpi n={d.links.total} label="Liens actifs" />
          {(['fr', 'en', 'ar'] as const).map((l) => (
            <Kpi
              key={l}
              n={d.links.byLanguage[l].links}
              label={`Liens ${l.toUpperCase()}`}
              sub={`${d.links.byLanguage[l].orphans.length} orphelines · ${d.links.byLanguage[l].broken.length} cassés`}
            />
          ))}
        </div>

        <h2>Annuaires d’agences (concurrence)</h2>
        <p style={{ fontSize: 13, opacity: 0.75 }}>
          {d.competitors.total} concurrents suivis · {d.competitors.observations} observations.
          Catégories publiques des annuaires rapprochées de nos pages : la création du profil Hooked
          Agency sur chaque annuaire est une action manuelle de la direction.
        </p>
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={th}>Annuaire</th>
              <th style={th}>Catégorie</th>
              <th style={th}>Format d’URL</th>
              <th style={th}>Notre page</th>
              <th style={th}>Statut</th>
            </tr>
          </thead>
          <tbody>
            {d.directories.map((x) => (
              <tr key={x.directory + x.category}>
                <td style={td}>{x.directory}</td>
                <td style={td}>{x.category}</td>
                <td style={td}>
                  <code>{x.urlPattern}</code>
                </td>
                <td style={td}>{x.serviceSlugFr ? `/fr/${x.serviceSlugFr}` : '—'}</td>
                <td style={td}>{x.pageStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Intégrations</h2>
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={th}>Source</th>
              <th style={th}>Statut</th>
              <th style={th}>Tarif / quota</th>
              <th style={th}>Dernière synchro</th>
              <th style={th}>Importé</th>
              <th style={th}>Coût</th>
              <th style={th}>Dernière erreur</th>
            </tr>
          </thead>
          <tbody>
            {d.integrations.map((i) => (
              <tr key={i.key}>
                <td style={td}>
                  <strong>{i.name}</strong>
                  <div style={{ fontSize: 11, opacity: 0.65 }}>{i.note}</div>
                </td>
                <td style={td}>
                  <span style={{ color: STATUS[i.status]?.color }}>
                    ● {STATUS[i.status]?.label ?? i.status}
                  </span>
                </td>
                <td style={td}>
                  {i.pricing === 'free'
                    ? 'Gratuit'
                    : i.pricing === 'free-quota'
                      ? 'Quota gratuit'
                      : 'Payant'}{' '}
                  · {i.quota}
                </td>
                <td style={td}>
                  {i.lastSync ? new Date(i.lastSync).toLocaleString('fr-FR') : '—'}
                  <div style={{ fontSize: 11, opacity: 0.65 }}>{i.lastMessage}</div>
                </td>
                <td style={td}>{i.imported}</td>
                <td style={td}>{i.costUsd ? `${i.costUsd.toFixed(2)} $` : '0'}</td>
                <td style={td}>{i.lastError ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <IntelligenceActions />
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
