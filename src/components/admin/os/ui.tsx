import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { SetStepNav } from '@payloadcms/ui'
import { ArrowDownRight, ArrowUpRight, Database, PlugZap, Minus } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'
import type { Metric } from '@/lib/os/overview'
import { NAV, flatItems } from './navigation'

const nf = (n: number) => n.toLocaleString('fr-FR')

/** Fil d'Ariane Payload (« Groupe › Page ») à partir de l'architecture de navigation. */
export function Crumbs({ itemId, extra }: { itemId: string; extra?: string }) {
  const group = NAV.find((g) => flatItems(g).some((i) => i.id === itemId))
  const item = group && flatItems(group).find((i) => i.id === itemId)
  const nav = [
    ...(group ? [{ label: `${group.number} · ${group.label}`, url: group.items.find((i) => i.href)?.href?.split('#')[0] }] : []),
    ...(item ? [{ label: item.label, url: extra ? item.href : undefined }] : []),
    ...(extra ? [{ label: extra }] : []),
  ]
  return <SetStepNav nav={nav} />
}

/** Gabarit des vues Hooked OS : modèle Payload (barre latérale, en-tête), titre unique (H1), contrôle de session. */
export function OsPage({
  props,
  itemId,
  eyebrow,
  title,
  lead,
  actions,
  children,
}: {
  props: AdminViewServerProps
  itemId: string
  eyebrow: string
  title: string
  lead?: ReactNode
  actions?: ReactNode
  children: ReactNode
}) {
  const { initPageResult, params, searchParams } = props
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Crumbs itemId={itemId} />
      <div className="hk-page">
        <PageHead eyebrow={eyebrow} title={title} lead={lead} actions={actions} />
        {children}
      </div>
    </DefaultTemplate>
  )
}

export function PageHead({ eyebrow, title, lead, actions }: { eyebrow: string; title: string; lead?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="hk-page__head">
      <div>
        <div className="hk-page__eyebrow">{eyebrow}</div>
        <h1 className="hk-page__title">{title}</h1>
        {lead && <p className="hk-page__lead">{lead}</p>}
      </div>
      {actions && <div className="hk-filters">{actions}</div>}
    </header>
  )
}

export function Section({ id, title, icon, children, aside }: { id?: string; title: string; icon?: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="hk-section" id={id} aria-labelledby={id ? `${id}-t` : undefined}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <h2 className="hk-section__title" id={id ? `${id}-t` : undefined}>
          {icon}
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

export const STATE_LABEL: Record<Metric['state'], string> = { measured: 'Mesuré', unavailable: 'Pas encore de données', 'not-connected': 'Source non connectée' }

/** Variation par rapport à la période précédente (affichée seulement si les deux valeurs sont mesurées). */
function Delta({ value, previous }: { value: number | null; previous?: number | null }) {
  if (value == null || previous == null) return null
  const diff = value - previous
  const Icon = diff > 0 ? ArrowUpRight : diff < 0 ? ArrowDownRight : Minus
  const tone = diff > 0 ? 'success' : diff < 0 ? 'danger' : undefined
  return (
    <span className="hk-badge" data-tone={tone} title={`Période précédente : ${nf(previous)}`}>
      <Icon size={12} aria-hidden />
      {diff > 0 ? '+' : ''}
      {nf(diff)} vs période préc.
    </span>
  )
}

/** Carte d'indicateur : distingue la valeur mesurée (y compris zéro), l'absence de données et la source non connectée. */
export function MetricCard({ metric, index = 0 }: { metric: Metric; index?: number }) {
  const { label, value, unit, state, source, href, previous, note } = metric
  const measured = state === 'measured' && value != null
  const content = (
    <>
      <div className="hk-card__label">{label}</div>
      <div className="hk-kpi" data-unavailable={!measured}>
        {measured ? (
          <>
            {nf(value)}
            {unit && <span style={{ fontSize: '0.5em', marginInlineStart: 6, color: 'var(--hk-text-muted)' }}>{unit}</span>}
          </>
        ) : (
          STATE_LABEL[state]
        )}
      </div>
      {note && <p style={{ margin: '6px 0 0', fontSize: 'var(--hk-text-xs)', color: 'var(--hk-text-muted)', lineHeight: 1.45 }}>{note}</p>}
      <div className="hk-card__foot">
        <span className="hk-source" title="Source de la donnée">
          {state === 'not-connected' ? <PlugZap size={12} aria-hidden /> : <Database size={12} aria-hidden />}
          {source}
        </span>
        {measured ? <Delta value={value} previous={previous} /> : <span className="hk-badge" data-tone={state === 'not-connected' ? 'warning' : undefined}>{state === 'not-connected' ? 'Accès requis' : 'Aucune mesure'}</span>}
      </div>
    </>
  )
  const style = { '--i': index } as React.CSSProperties
  return href ? (
    <Link href={href} className="hk-card" style={style} prefetch={false}>
      {content}
    </Link>
  ) : (
    <div className="hk-card" style={style}>
      {content}
    </div>
  )
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return <p className="hk-empty">Aucun indicateur accessible avec votre rôle.</p>
  return (
    <div className="hk-grid">
      {metrics.map((m, i) => (
        <MetricCard key={m.id} metric={m} index={i} />
      ))}
    </div>
  )
}

export function Badge({ tone, children }: { tone?: 'success' | 'warning' | 'danger' | 'info' | 'accent'; children: ReactNode }) {
  return (
    <span className="hk-badge" data-tone={tone}>
      {children}
    </span>
  )
}

export function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  return (
    <div className="hk-bar" role="img" aria-label={`${label} : ${nf(value)} sur ${nf(max)}`}>
      <span style={{ width: `${pct}%` }} />
    </div>
  )
}

export const formatDate = (v?: string | null, time = true) =>
  v ? new Date(v).toLocaleString('fr-FR', time ? { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Casablanca' } : { dateStyle: 'medium', timeZone: 'Africa/Casablanca' }) : '—'

export { nf }
