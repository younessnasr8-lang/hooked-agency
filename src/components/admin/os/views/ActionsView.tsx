import type { AdminViewServerProps, CollectionSlug, Where } from 'payload'
import { getAccessResults } from 'payload'
import { CheckCheck, Lightbulb, ListChecks } from 'lucide-react'
import Link from 'next/link'
import { notificationsFor } from '@/lib/os/endpoints'
import { Badge, nf, OsPage, Section } from '../ui'

const KIND: Record<string, string> = { 'optimize-existing': 'Optimiser la page existante', 'new-local-page': 'Créer une page locale (brouillon)', 'complete-service-page': 'Compléter la page service', 'sector-section': 'Ajouter une section secteur', 'content-guide': 'Rédiger un guide', strategic: 'Décision stratégique' }
const PRIO: Record<string, { label: string; tone: 'danger' | 'warning' | 'info' }> = { '1': { label: 'P1', tone: 'danger' }, '2': { label: 'P2', tone: 'warning' }, '3': { label: 'P3', tone: 'info' } }

type Opp = { id: number; primaryKeywordText?: string; kind?: string; priority?: string; score?: number; recommendedUrl?: string; status?: string; keywordCount?: number; measuredCount?: number; demandIndex?: number; cannibalisation?: string }

/**
 * Centre d'actions : recommandations issues des données réelles (alertes, opportunités, maillage, indexation, contenus)
 * et file d'approbation. Chaque élément renvoie vers l'écran où la décision est prise ; rien n'est appliqué d'ici.
 */
export async function ActionsView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const perms = await getAccessResults({ req })
  const can = (slug: string) => Boolean(perms.collections?.[slug]?.read)
  const cnt = (collection: CollectionSlug, where: Where) => req.payload.count({ collection, where, overrideAccess: true }).then((r) => r.totalDocs)
  const alerts = await notificationsFor(req)
  const opps = can('seo-opportunities')
    ? ((
        await req.payload.find({
          collection: 'seo-opportunities',
          where: { status: { equals: 'proposed' } },
          sort: 'priority,-score',
          limit: 25,
          depth: 0,
          overrideAccess: true,
          select: { primaryKeywordText: true, kind: true, priority: true, score: true, recommendedUrl: true, status: true, keywordCount: true, measuredCount: true, demandIndex: true, cannibalisation: true },
        })
      ).docs as unknown as Opp[])
    : []
  const proposedTotal = can('seo-opportunities') ? await cnt('seo-opportunities', { status: { equals: 'proposed' } }) : 0

  const approvals: { id: string; label: string; count: number; href: string; who: string; rule: string }[] = []
  if (can('seo-opportunities')) approvals.push({ id: 'opps', label: 'Opportunités SEO proposées', count: proposedTotal, href: '/admin/collections/seo-opportunities?where[status][equals]=proposed', who: 'SEO ou administrateur', rule: 'Valider ou rejeter ; « créer le brouillon » ne publie rien.' })
  if (can('internal-links')) approvals.push({ id: 'links', label: 'Liens internes suggérés', count: await cnt('internal-links', { status: { equals: 'suggested' } }), href: '/admin/collections/internal-links?where[status][equals]=suggested', who: 'SEO ou administrateur', rule: 'Passer en « auto » pour approuver, « désactivé » pour refuser.' })
  if (can('posts')) approvals.push({ id: 'posts', label: 'Articles en brouillon à relire', count: await cnt('posts', { _status: { equals: 'draft' } }), href: '/admin/collections/posts?where[_status][equals]=draft', who: 'Direction', rule: 'Publication sur décision explicite uniquement.' })
  if (can('local-services')) approvals.push({ id: 'local', label: 'Pages service × ville non contrôlées', count: await cnt('local-services', { qualityChecked: { not_equals: true } }), href: '/admin/collections/local-services?where[qualityChecked][not_equals]=true', who: 'SEO', rule: 'Publication bloquée tant que le contrôle qualité n’est pas coché.' })
  for (const [slug, label] of [
    ['testimonials', 'Témoignages non vérifiés'],
    ['case-studies', 'Études de cas non vérifiées'],
    ['clients', 'Références clients non vérifiées'],
  ] as const)
    if (can(slug)) approvals.push({ id: slug, label, count: await cnt(slug, { verified: { not_equals: true } }), href: `/admin/collections/${slug}?where[verified][not_equals]=true`, who: 'Direction', rule: 'Visible en préproduction seulement tant que non vérifié.' })
  if (can('index-urls')) approvals.push({ id: 'manual-index', label: 'Demandes d’indexation manuelles à faire', count: await cnt('index-urls', { manualStatus: { equals: 'todo' } }), href: '/admin/indexation', who: 'SEO', rule: '10 demandes par jour au maximum dans Search Console.' })

  return (
    <OsPage props={props} itemId="actions" eyebrow="01 · Vue d'ensemble" title="Centre d’actions" lead="Recommandations calculées à partir des données réelles et décisions en attente. Chaque action s’ouvre dans l’écran où elle est validée ; rien n’est appliqué automatiquement en production.">
      <Section id="alertes" title={`Alertes ouvertes (${alerts.length})`} icon={<ListChecks size={18} aria-hidden />}>
        {alerts.length ? (
          <div className="hk-grid hk-grid--2">
            {alerts.map((a, i) => (
              <Link key={a.id} href={a.href} className="hk-card" style={{ '--i': i } as React.CSSProperties} prefetch={false}>
                <Badge tone={a.tone}>{a.tone === 'danger' ? 'Critique' : a.tone === 'warning' ? 'À traiter' : 'Info'}</Badge>
                <p style={{ margin: '8px 0 0', fontWeight: 600 }}>{a.text}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="hk-empty">Aucune alerte ouverte.</p>
        )}
      </Section>

      <Section id="approbations" title="Centre d’approbation" icon={<CheckCheck size={18} aria-hidden />}>
        <div className="hk-scroll-x">
          <table className="hk-table">
            <thead>
              <tr>
                <th scope="col">Décision</th>
                <th scope="col" className="hk-table__num">
                  En attente
                </th>
                <th scope="col">Qui valide</th>
                <th scope="col">Règle</th>
              </tr>
            </thead>
            <tbody>
              {approvals.map((a) => (
                <tr key={a.id}>
                  <td>
                    <Link href={a.href}>{a.label}</Link>
                  </td>
                  <td className="hk-table__num">{a.count ? <Badge tone="warning">{nf(a.count)}</Badge> : '0'}</td>
                  <td>{a.who}</td>
                  <td className="hk-muted">{a.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {can('seo-opportunities') && (
        <Section id="recommandations" title={`Recommandations SEO à valider (${nf(proposedTotal)})`} icon={<Lightbulb size={18} aria-hidden />} aside={<Link className="hk-link" href="/admin/collections/seo-opportunities?where[status][equals]=proposed">Toutes</Link>}>
          {opps.length ? (
            <div className="hk-scroll-x">
              <table className="hk-table">
                <thead>
                  <tr>
                    <th scope="col">Priorité</th>
                    <th scope="col">Mot-clé principal</th>
                    <th scope="col">Action proposée</th>
                    <th scope="col">Preuves</th>
                    <th scope="col">URL</th>
                    <th scope="col" className="hk-table__num">
                      Impact (score)
                    </th>
                    <th scope="col">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {opps.map((o) => (
                    <tr key={o.id}>
                      <td>{PRIO[o.priority ?? ''] ? <Badge tone={PRIO[o.priority!]!.tone}>{PRIO[o.priority!]!.label}</Badge> : '—'}</td>
                      <td>
                        <Link href={`/admin/collections/seo-opportunities/${o.id}`}>{o.primaryKeywordText ?? `#${o.id}`}</Link>
                      </td>
                      <td>{KIND[o.kind ?? ''] ?? '—'}</td>
                      <td className="hk-muted" style={{ fontSize: 'var(--hk-text-xs)' }}>
                        {nf(o.keywordCount ?? 0)} mots-clés, dont {nf(o.measuredCount ?? 0)} mesurés
                        {o.demandIndex != null && ` · demande ${nf(o.demandIndex)}`}
                        {o.cannibalisation && ' · risque de cannibalisation'}
                      </td>
                      <td className="hk-muted">{o.recommendedUrl ?? '—'}</td>
                      <td className="hk-table__num">{o.score ?? '—'}</td>
                      <td>
                        <Badge tone="warning">À valider</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="hk-empty">Aucune recommandation en attente.</p>
          )}
        </Section>
      )}
    </OsPage>
  )
}
