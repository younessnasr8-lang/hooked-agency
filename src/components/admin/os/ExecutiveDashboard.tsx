import type { AdminViewServerProps } from 'payload'
import { Activity, Bot, BriefcaseBusiness, Gauge, HeartPulse, ListChecks, Network, Radar, ShieldCheck, Tags, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { executiveOverview, parsePeriod, PERIODS } from '@/lib/os/overview'
import { Readiness } from '../Readiness'
import { Badge, formatDate, MetricGrid, PageHead, Section, nf } from './ui'

type Props = AdminViewServerProps & { permissions?: { collections?: Record<string, { read?: boolean }> } }

const KIND: Record<string, string> = { 'optimize-existing': 'Optimiser une page', 'new-local-page': 'Nouvelle page locale', 'complete-service-page': 'Compléter un service', 'sector-section': 'Section secteur', 'content-guide': 'Guide', strategic: 'Stratégique' }

/** Tableau de bord exécutif de Hooked OS (remplace le tableau de bord Payload). Données réelles uniquement. */
export async function ExecutiveDashboard(props: Props) {
  const { initPageResult, searchParams } = props
  const { req, permissions } = initPageResult
  const can = (slug: string) => Boolean((permissions as Props['permissions'])?.collections?.[slug]?.read)
  const period = parsePeriod(searchParams?.period)
  const o = await executiveOverview(req, can, period)
  const name = (req.user as { name?: string } | null)?.name?.split(' ')[0]
  const s = o.system

  return (
    <div className="hk-page">
      <PageHead
        eyebrow="01 · Vue d'ensemble"
        title={name ? `Bonjour ${name}` : 'Tableau de bord exécutif'}
        lead={
          <>
            Données réelles de Hooked OS au {formatDate(o.generatedAt)}. Une valeur absente est signalée comme telle : rien n’est estimé ni simulé.
          </>
        }
        actions={
          <nav className="hk-seg" aria-label="Période">
            {PERIODS.map((p) => (
              <Link key={p} href={`/admin?period=${p}`} aria-current={p === period ? 'true' : undefined} prefetch={false}>
                {p} j
              </Link>
            ))}
          </nav>
        }
      />

      {o.alerts.length > 0 && (
        <Section id="actions" title="Actions prioritaires" icon={<ListChecks size={18} aria-hidden />} aside={<Link className="hk-link" href="/admin/actions">Centre d’actions</Link>}>
          <div className="hk-grid hk-grid--2">
            {o.alerts.map((a, i) => (
              <Link key={a.id} href={a.href} className="hk-card" style={{ '--i': i, padding: 16 } as React.CSSProperties} prefetch={false}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Badge tone={a.tone}>{a.tone === 'danger' ? 'Critique' : a.tone === 'warning' ? 'À traiter' : 'Info'}</Badge>
                  <span style={{ fontSize: 'var(--hk-text-md)', fontWeight: 600 }}>{a.text}</span>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {o.business.length > 0 && (
        <Section id="business" title={`Performance business · ${period} derniers jours`} icon={<BriefcaseBusiness size={18} aria-hidden />}>
          <MetricGrid metrics={o.business} />
        </Section>
      )}

      <Section id="acquisition" title="Acquisition et visibilité" icon={<TrendingUp size={18} aria-hidden />}>
        <MetricGrid metrics={o.acquisition} />
      </Section>

      <Section id="seo" title="SEO, GEO et indexation" icon={<Radar size={18} aria-hidden />}>
        <MetricGrid metrics={o.seo} />
      </Section>

      <div className="hk-grid hk-grid--2" style={{ alignItems: 'start' }}>
        <Section id="couverture" title="Couverture commerciale" icon={<Gauge size={18} aria-hidden />}>
          <MetricGrid metrics={o.coverage} />
        </Section>
        <Section id="maillage" title="Santé du maillage interne" icon={<Network size={18} aria-hidden />}>
          <MetricGrid metrics={o.linking} />
        </Section>
      </div>

      {o.topOpportunities.length > 0 && (
        <Section id="opportunites" title="Opportunités SEO prioritaires" icon={<ListChecks size={18} aria-hidden />} aside={<Link className="hk-link" href="/admin/collections/seo-opportunities?where[priority][equals]=1&sort=-score">Toutes les P1</Link>}>
          <div className="hk-scroll-x">
            <table className="hk-table">
              <thead>
                <tr>
                  <th scope="col">Mot-clé principal</th>
                  <th scope="col">Type</th>
                  <th scope="col">URL recommandée</th>
                  <th scope="col" className="hk-table__num">Score</th>
                </tr>
              </thead>
              <tbody>
                {o.topOpportunities.map((op) => (
                  <tr key={op.id}>
                    <td>
                      <Link href={`/admin/collections/seo-opportunities/${op.id}`}>{op.primaryKeywordText ?? `#${op.id}`}</Link>
                    </td>
                    <td>{KIND[op.kind ?? ''] ?? op.kind ?? '—'}</td>
                    <td className="hk-muted">{op.recommendedUrl ?? '—'}</td>
                    <td className="hk-table__num">{op.score ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      <div className="hk-grid hk-grid--2" style={{ alignItems: 'start' }}>
        {o.tracking && (
          <Section id="tracking" title="Suivi des conversions" icon={<Tags size={18} aria-hidden />}>
            <Link href="/admin/tracking" className="hk-card" prefetch={false}>
              <div className="hk-card__label">Intégrations actives</div>
              <div className="hk-kpi">
                {nf(o.tracking.enabled)} <span style={{ fontSize: '0.45em', color: 'var(--hk-text-muted)' }}>sur {nf(o.tracking.total)}</span>
              </div>
              <div className="hk-card__foot">
                {o.tracking.killSwitch ? <Badge tone="danger">Coupure d’urgence active</Badge> : <Badge tone="success">Diffusion autorisée</Badge>}
                {o.tracking.errors > 0 ? <Badge tone="danger">{o.tracking.errors} en erreur</Badge> : <Badge>Aucune erreur signalée</Badge>}
              </div>
            </Link>
          </Section>
        )}
        <Section id="agents" title="Agents IA" icon={<Bot size={18} aria-hidden />}>
          <Link href="/admin/agents" className="hk-card" prefetch={false}>
            <div className="hk-card__label">Agents déclarés</div>
            <div className="hk-kpi">{nf(Math.max(0, o.agents.total - 1))}</div>
            <p className="hk-muted" style={{ margin: '4px 0 0', fontSize: 'var(--hk-text-xs)' }}>agents spécialisés + Hooked AI Director ({nf(o.agents.total)} au registre)</p>
            <p className="hk-muted" style={{ margin: '6px 0 0', fontSize: 'var(--hk-text-xs)' }}>
              Exécutés dans Claude Code, sur validation humaine ; aucun agent ne tourne sur le serveur. Registre mis à jour le {o.agents.updated ?? '—'}.
            </p>
            <div className="hk-card__foot">{o.agents.blocked > 0 ? <Badge tone="warning">{o.agents.blocked} en attente d’un accès</Badge> : <Badge tone="success">Aucun blocage</Badge>}</div>
          </Link>
        </Section>
      </div>

      <div className="hk-grid hk-grid--2" style={{ alignItems: 'start' }}>
        <Section id="systeme" title="Santé du système" icon={<HeartPulse size={18} aria-hidden />} aside={<Link className="hk-link" href="/admin/system">Détails</Link>}>
          <div className="hk-card">
            <dl className="hk-dl">
              {s.jobsPending != null && (
                <>
                  <dt>Tâches planifiées en attente</dt>
                  <dd>{nf(s.jobsPending)}</dd>
                </>
              )}
              {s.jobsFailed != null && (
                <>
                  <dt>Tâches en échec ({period} j)</dt>
                  <dd>{s.jobsFailed ? <Badge tone="warning">{nf(s.jobsFailed)}</Badge> : '0'}</dd>
                </>
              )}
              {s.jobsStuck != null && (
                <>
                  <dt>Tâches bloquées</dt>
                  <dd>{s.jobsStuck ? <Badge tone="danger">{nf(s.jobsStuck)}</Badge> : '0'}</dd>
                </>
              )}
              {s.automationErrors != null && (
                <>
                  <dt>Automatisations en erreur ({period} j)</dt>
                  <dd>{nf(s.automationErrors)}</dd>
                </>
              )}
              <dt>Mémoire de l’application</dt>
              <dd>{nf(s.memoryMb)} Mo</dd>
              <dt>Démarrée depuis</dt>
              <dd>{s.uptimeHours} h</dd>
              {s.backup && (
                <>
                  <dt>Dernière sauvegarde</dt>
                  <dd>
                    <Badge tone={s.backup.status === 'ok' ? 'success' : 'danger'}>{s.backup.status}</Badge> {formatDate(s.backup.last)}
                  </dd>
                </>
              )}
            </dl>
          </div>
        </Section>
        {o.security && (
          <Section id="securite" title={`Sécurité · ${period} derniers jours`} icon={<ShieldCheck size={18} aria-hidden />} aside={<Link className="hk-link" href="/admin/security">Security Center</Link>}>
            <div className="hk-card">
              <dl className="hk-dl">
                <dt>Échecs d’authentification</dt>
                <dd>
                  {nf(o.security.failedLogins)} <span className="hk-muted">(préc. {nf(o.security.previousFailed)})</span>
                </dd>
                <dt>Événements critiques</dt>
                <dd>{o.security.critical ? <Badge tone="danger">{nf(o.security.critical)}</Badge> : '0'}</dd>
                <dt>Avertissements</dt>
                <dd>{nf(o.security.warnings)}</dd>
              </dl>
            </div>
          </Section>
        )}
      </div>

      <Section id="avancement" title="Avancement avant mise en ligne des preuves" icon={<Activity size={18} aria-hidden />}>
        <div className="hk-card">
          <Readiness payload={req.payload} />
        </div>
      </Section>
    </div>
  )
}
