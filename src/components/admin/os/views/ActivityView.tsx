import type { AdminViewServerProps, CollectionSlug } from 'payload'
import { getAccessResults } from 'payload'
import { History } from 'lucide-react'
import Link from 'next/link'
import { Badge, formatDate, OsPage, Section } from '../ui'

type Entry = { at: string; kind: string; text: string; href?: string; tone?: 'success' | 'warning' | 'danger' | 'info' | 'accent'; tag?: string }
const KINDS: [string, string][] = [
  ['', 'Tout'],
  ['contenus', 'Contenus'],
  ['crm', 'CRM'],
  ['automatisations', 'Automatisations'],
  ['indexation', 'Indexation'],
  ['securite', 'Sécurité'],
]
const EDITABLE: CollectionSlug[] = ['pages', 'services', 'local-services', 'cities', 'sectors', 'posts', 'case-studies', 'faqs', 'testimonials']

/** Vue d'ensemble → Activité récente : journal fusionné (contenus modifiés, CRM, automatisations, indexation, sécurité). */
export async function ActivityView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const perms = await getAccessResults({ req })
  const can = (slug: string) => Boolean(perms.collections?.[slug]?.read)
  const only = String(props.searchParams?.type ?? '')
  const want = (k: string) => !only || only === k
  const superAdmin = ((req.user as { roles?: string[] }).roles ?? []).includes('super-admin')
  const p = req.payload
  const entries: Entry[] = []

  if (want('contenus'))
    await Promise.all(
      EDITABLE.filter(can).map(async (slug) => {
        const cfg = p.collections[slug]?.config
        const field = cfg?.admin?.useAsTitle ?? 'id'
        const r = await p.find({ collection: slug, sort: '-updatedAt', limit: 6, depth: 0, overrideAccess: true, draft: true, locale: 'fr', select: { [field]: true, updatedAt: true, _status: true } as never })
        const label = typeof cfg?.labels?.singular === 'string' ? cfg.labels.singular : slug
        for (const d of r.docs as Record<string, unknown>[])
          entries.push({ at: String(d.updatedAt), kind: 'contenus', text: `${label} « ${String(d[field] ?? `#${d.id}`)} » modifié(e)`, href: `/admin/collections/${slug}/${d.id}`, tag: d._status === 'draft' ? 'Brouillon' : d._status === 'published' ? 'Publié' : undefined, tone: d._status === 'draft' ? 'warning' : 'success' })
      }),
    )
  if (want('crm') && can('leads')) {
    const r = await p.find({ collection: 'leads', sort: '-createdAt', limit: 10, depth: 0, overrideAccess: true, select: { status: true, serviceWanted: true, createdAt: true } })
    for (const d of r.docs as { id: number; status?: string; serviceWanted?: string; createdAt: string }[]) entries.push({ at: d.createdAt, kind: 'crm', text: `Nouveau lead #${d.id}${d.serviceWanted ? ` — ${d.serviceWanted}` : ''}`, href: `/admin/collections/leads/${d.id}`, tag: d.status, tone: 'accent' })
  }
  if (want('automatisations') && can('automation-logs')) {
    const r = await p.find({ collection: 'automation-logs', sort: '-createdAt', limit: 15, depth: 0, overrideAccess: true, select: { type: true, action: true, mode: true, status: true, createdAt: true } })
    for (const d of r.docs as { id: number; type?: string; action?: string; mode?: string; status?: string; createdAt: string }[])
      entries.push({ at: d.createdAt, kind: 'automatisations', text: `${d.type ?? 'Automatisation'} : ${d.action ?? ''}${d.mode === 'simulation' ? ' (simulation)' : ''}`, href: `/admin/collections/automation-logs/${d.id}`, tag: d.status, tone: d.status === 'error' ? 'danger' : d.status === 'partial' ? 'warning' : 'success' })
  }
  if (want('indexation') && can('index-submissions')) {
    const r = await p.find({ collection: 'index-submissions', sort: '-createdAt', limit: 10, depth: 0, overrideAccess: true, select: { engine: true, action: true, urlCount: true, ok: true, simulated: true, createdAt: true } })
    for (const d of r.docs as { id: number; engine?: string; action?: string; urlCount?: number; ok?: boolean; simulated?: boolean; createdAt: string }[])
      entries.push({ at: d.createdAt, kind: 'indexation', text: `${d.engine === 'run' ? 'Passage d’indexation' : `Soumission ${d.engine}`} — ${d.action ?? ''} (${d.urlCount ?? 0} URL)`, href: `/admin/collections/index-submissions/${d.id}`, tag: d.simulated ? 'Simulation' : d.ok ? 'OK' : 'Échec', tone: d.simulated ? 'info' : d.ok ? 'success' : 'danger' })
  }
  if (want('securite') && superAdmin) {
    const r = await p.find({ collection: 'security-events', sort: '-createdAt', limit: 15, depth: 0, overrideAccess: true, select: { type: true, summary: true, severity: true, createdAt: true } })
    for (const d of r.docs as { id: number; type?: string; summary?: string; severity?: string; createdAt: string }[])
      entries.push({ at: d.createdAt, kind: 'securite', text: d.summary ?? d.type ?? 'Événement', href: `/admin/collections/security-events/${d.id}`, tag: d.type, tone: d.severity === 'critical' ? 'danger' : d.severity === 'warning' ? 'warning' : 'info' })
  }
  entries.sort((a, b) => b.at.localeCompare(a.at))

  return (
    <OsPage
      props={props}
      itemId="activity"
      eyebrow="01 · Vue d'ensemble"
      title="Activité récente"
      lead="Dernières modifications et exécutions, limitées à ce que votre rôle permet de consulter."
      actions={
        <nav className="hk-seg" aria-label="Type d’activité">
          {KINDS.filter(([k]) => k !== 'securite' || superAdmin).map(([k, l]) => (
            <Link key={k || 'all'} href={k ? `/admin/activity?type=${k}` : '/admin/activity'} aria-current={k === only ? 'true' : undefined} prefetch={false}>
              {l}
            </Link>
          ))}
        </nav>
      }
    >
      <Section title={`${entries.length} événements`} icon={<History size={18} aria-hidden />}>
        {entries.length ? (
          <ol className="hk-timeline">
            {entries.slice(0, 80).map((e, i) => (
              <li key={i}>
                <time dateTime={e.at}>{formatDate(e.at)}</time>
                <div>
                  {e.href ? <Link href={e.href}>{e.text}</Link> : e.text} {e.tag && <Badge tone={e.tone}>{e.tag}</Badge>}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="hk-empty">Aucune activité pour ce filtre.</p>
        )}
      </Section>
    </OsPage>
  )
}
