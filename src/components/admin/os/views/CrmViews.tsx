import type { AdminViewServerProps } from 'payload'
import { ChartColumn, Route } from 'lucide-react'
import Link from 'next/link'
import { hasRole, type Role } from '@/access/roles'
import { QUALIFIED_STAGES } from '@/lib/crm/pipeline'
import { crmReport } from '@/lib/crm/report'
import { nowMs, parsePeriod, PERIODS } from '@/lib/os/overview'
import { CrmPanel } from '../../CrmPanel'
import { Bar, MetricGrid, nf, OsPage, Section } from '../ui'

const allowedRoles: Role[] = ['admin', 'sales', 'analyst']
const denied = (props: AdminViewServerProps, itemId: string, title: string) => (
  <OsPage props={props} itemId={itemId} eyebrow="02 · CRM & Ventes" title={title}>
    <p className="hk-empty">Réservé aux rôles administrateur, commercial et analyste (données personnelles).</p>
  </OsPage>
)

/** CRM & Ventes → Pipeline : tableau des étapes (changement d'étape en un clic), alertes et indicateurs existants. */
export function PipelineView(props: AdminViewServerProps) {
  if (!hasRole(props.initPageResult.req.user as { roles?: Role[] }, ...allowedRoles)) return denied(props, 'pipeline', 'Pipeline commercial')
  return (
    <OsPage props={props} itemId="pipeline" eyebrow="02 · CRM & Ventes" title="Pipeline commercial" lead="Leads par étape, relances en retard et leads non traités. Le changement d’étape est enregistré dans l’historique du lead.">
      <CrmPanel />
    </OsPage>
  )
}

type Lead = { status: string; channel?: string; serviceWanted?: string; city?: string; attribution?: { pageType?: string; utmSource?: string; utmCampaign?: string; trafficSource?: string; locale?: string } }

/** Regroupe les leads d'une période par dimension, avec qualifiés et gagnés (spam exclu). */
function groupBy(leads: Lead[], key: (l: Lead) => string | undefined) {
  const m = new Map<string, { leads: number; qualified: number; won: number }>()
  for (const l of leads) {
    const k = key(l)?.trim() || 'non renseigné'
    const g = m.get(k) ?? { leads: 0, qualified: 0, won: 0 }
    g.leads++
    if (QUALIFIED_STAGES.includes(l.status as never)) g.qualified++
    if (l.status === 'won') g.won++
    m.set(k, g)
  }
  return [...m.entries()].sort((a, b) => b[1].leads - a[1].leads)
}

const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)} %` : '—')

/** CRM & Ventes → Attribution des conversions et reporting commercial (données réelles du CRM). */
export async function AttributionView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  if (!hasRole(req.user as { roles?: Role[] }, ...allowedRoles)) return denied(props, 'attribution', 'Attribution des conversions')
  const period = parsePeriod(props.searchParams?.period)
  const since = new Date(nowMs() - period * 86400_000).toISOString()
  const leads = (
    await req.payload.find({
      collection: 'leads',
      where: { and: [{ createdAt: { greater_than: since } }, { status: { not_equals: 'spam' } }] },
      limit: 0,
      pagination: false,
      depth: 0,
      overrideAccess: true,
      select: { status: true, channel: true, serviceWanted: true, city: true, attribution: { pageType: true, utmSource: true, utmCampaign: true, trafficSource: true, locale: true } },
    })
  ).docs as unknown as Lead[]
  const r = await crmReport(req.payload, Math.max(1, Math.round(period / 30)))
  const dims: [string, string, (l: Lead) => string | undefined][] = [
    ['canal', 'Canal d’acquisition', (l) => l.channel],
    ['source', 'Source (dernier contact)', (l) => l.attribution?.trafficSource ?? l.attribution?.utmSource],
    ['campagne', 'Campagne (utm_campaign)', (l) => l.attribution?.utmCampaign],
    ['page', 'Type de page de conversion', (l) => l.attribution?.pageType],
    ['service', 'Service demandé', (l) => l.serviceWanted],
    ['ville', 'Ville', (l) => l.city],
    ['langue', 'Langue', (l) => l.attribution?.locale?.toUpperCase()],
  ]
  return (
    <OsPage
      props={props}
      itemId="attribution"
      eyebrow="02 · CRM & Ventes"
      title="Attribution et reporting commercial"
      lead={`Leads des ${period} derniers jours (spam exclu), par origine. Les coûts proviennent des dépenses saisies ; aucune plateforme publicitaire n’est connectée en lecture.`}
      actions={
        <nav className="hk-seg" aria-label="Période">
          {PERIODS.map((p) => (
            <Link key={p} href={`/admin/attribution?period=${p}`} aria-current={p === period ? 'true' : undefined} prefetch={false}>
              {p} j
            </Link>
          ))}
        </nav>
      }
    >
      <Section id="reporting" title="Reporting commercial" icon={<ChartColumn size={18} aria-hidden />}>
        <MetricGrid
          metrics={[
            { id: 'real', label: 'Leads (hors spam)', value: r.real, state: 'measured', source: `CRM, ${Math.max(1, Math.round(period / 30))} mois` },
            { id: 'q', label: 'Qualifiés', value: r.qualified, state: 'measured', source: 'CRM', note: r.conversion.leadToQualified == null ? undefined : `Taux ${Math.round(r.conversion.leadToQualified * 100)} %` },
            { id: 'won', label: 'Gagnés', value: r.won, state: 'measured', source: 'CRM', note: r.conversion.closedWonRate == null ? 'Aucune affaire close' : `Taux de signature ${Math.round(r.conversion.closedWonRate * 100)} %` },
            { id: 'rev', label: 'Chiffre d’affaires gagné', value: r.won ? r.revenueWon : null, unit: 'MAD HT', state: r.won ? 'measured' : 'unavailable', source: 'CRM (montants saisis)' },
            { id: 'resp', label: 'Délai moyen de premier contact', value: r.avgFirstResponseHours == null ? null : Math.round(r.avgFirstResponseHours * 10) / 10, unit: 'h', state: r.avgFirstResponseHours == null ? 'unavailable' : 'measured', source: 'CRM' },
            { id: 'cpl', label: 'Coût par lead', value: r.cpl == null ? null : Math.round(r.cpl), unit: 'MAD', state: r.cpl == null ? 'unavailable' : 'measured', source: 'Dépenses saisies', note: r.cpl == null ? 'Aucune dépense publicitaire saisie' : undefined },
          ]}
        />
      </Section>

      <Section id="attribution" title={`Origine des ${nf(leads.length)} leads`} icon={<Route size={18} aria-hidden />}>
        {leads.length ? (
          <div className="hk-grid hk-grid--2">
            {dims.map(([id, label, fn]) => {
              const rows = groupBy(leads, fn).slice(0, 8)
              const max = rows[0]?.[1].leads ?? 1
              return (
                <div key={id} className="hk-scroll-x">
                  <table className="hk-table">
                    <caption style={{ textAlign: 'start', padding: '12px 12px 4px', fontWeight: 700 }}>{label}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Valeur</th>
                        <th scope="col" style={{ width: '30%' }}>
                          <span className="sr-only">Répartition</span>
                        </th>
                        <th scope="col" className="hk-table__num">
                          Leads
                        </th>
                        <th scope="col" className="hk-table__num">
                          Qualifiés
                        </th>
                        <th scope="col" className="hk-table__num">
                          Gagnés
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map(([k, g]) => (
                        <tr key={k}>
                          <td>{k}</td>
                          <td>
                            <Bar value={g.leads} max={max} label={k} />
                          </td>
                          <td className="hk-table__num">{nf(g.leads)}</td>
                          <td className="hk-table__num" title={pct(g.qualified, g.leads)}>
                            {nf(g.qualified)}
                          </td>
                          <td className="hk-table__num">{nf(g.won)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="hk-empty">Aucun lead sur la période : zéro mesuré dans le CRM.</p>
        )}
      </Section>
    </OsPage>
  )
}
