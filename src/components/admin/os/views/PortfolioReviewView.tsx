import type { AdminViewServerProps } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { isApproved } from '@/fields/publication'
import { PORTFOLIO_CATEGORIES } from '@/collections/Authority'
import { Badge, MetricGrid, nf, OsPage, Section } from '../ui'

type Doc = Record<string, any>
const CAT = Object.fromEntries(PORTFOLIO_CATEGORIES.map((c) => [c.value, c.label]))
const PUB: Record<string, string> = { pending: 'En attente', authorized: 'Autorisée', restricted: 'Restreinte', refused: 'Refusée' }
const arr = (v: unknown): Doc[] => (Array.isArray(v) ? v : v ? [v] : []).filter((x) => x && typeof x === 'object') as Doc[]

/** Ce qui manque pour qu'un projet soit publiable et réellement utile (rien n'est déduit ni inventé). */
function review(p: Doc, locales: Record<string, Doc>) {
  const media = [...arr(p.cover), ...arr(p.screenshots), ...arr(p.gallery), ...arr(p.evidence)]
  const okMedia = media.filter((m) => m.publication === 'authorized' || m.publication == null)
  const isWeb = p.presentation === 'website' || (p.presentation !== 'visual' && Boolean(p.websiteUrl))
  const missing: string[] = []
  if (!p.ownershipConfirmed) missing.push('travail Hooked à confirmer')
  if (p.publication !== 'authorized') missing.push('autorisation du client')
  if (p.sensitive && !p.consentConfirmed) missing.push('consentements (contenu sensible)')
  if (!p.client) missing.push('client à rattacher')
  if (!media.length) missing.push(isWeb ? 'captures du site' : 'visuels')
  else if (!okMedia.length) missing.push('visuels à autoriser à l’unité')
  if (!p.cover) missing.push('image principale')
  if (!locales.fr?.slug) missing.push('slug FR')
  if (!locales.fr?.summary) missing.push('présentation FR')
  if (!(p.services ?? []).length) missing.push('services')
  const tr = ['en', 'ar'].filter((l) => locales[l]?.title && locales[l]?.title !== locales.fr?.title && locales[l]?.slug)
  return { media: media.length, okMedia: okMedia.length, missing, translations: tr, isWeb }
}

/** Preuves → Validation du portfolio : un tableau pour vérifier les projets un par un (ou en masse, sans contourner les droits des médias). */
export async function PortfolioReviewView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'))
    return (
      <OsPage props={props} itemId="portfolio-review" eyebrow="Preuves" title="Validation du portfolio">
        <p className="hk-empty">Réservé aux rôles administrateur, SEO et éditeur.</p>
      </OsPage>
    )
  const payload = req.payload
  const r = await payload.find({ collection: 'portfolio-projects', depth: 1, limit: 500, sort: ['-featured', 'order', 'id'] as never, locale: 'fr', overrideAccess: true })
  const all = await payload.find({ collection: 'portfolio-projects', depth: 0, limit: 500, locale: 'all' as never, overrideAccess: true, select: { title: true, slug: true, summary: true } as never })
  const byId = new Map<number, Record<string, Doc>>()
  for (const d of all.docs as Doc[]) {
    const loc: Record<string, Doc> = {}
    for (const l of ['fr', 'en', 'ar']) loc[l] = { title: d.title?.[l], slug: d.slug?.[l], summary: d.summary?.[l] }
    byId.set(d.id, loc)
  }
  const rows = (r.docs as Doc[]).map((p) => ({ p, ...review(p, byId.get(p.id) ?? {}), live: isApproved(p) }))
  const live = rows.filter((x) => x.live)
  const ready = rows.filter((x) => !x.live && x.missing.length <= 2 && x.p.ownershipConfirmed)
  const sensitive = rows.filter((x) => x.p.sensitive)
  const withoutVisual = rows.filter((x) => !x.media)
  const list = (where: string) => `/admin/collections/portfolio-projects?${where}`
  return (
    <OsPage
      props={props}
      itemId="portfolio-review"
      eyebrow="Preuves"
      title="Validation du portfolio"
      lead="Chaque projet reste privé tant que le travail n’est pas confirmé comme celui de Hooked Digital, que le client n’a pas autorisé la publication et, pour un contenu sensible, que les consentements ne sont pas confirmés. Les médias s’autorisent à l’unité : approuver un projet n’autorise pas ses images."
      actions={
        <>
          <a className="hk-actions__btn" href="/admin/collections/portfolio-projects/create">Nouveau projet</a>
          <a className="hk-actions__btn" href={list('where[publication][equals]=pending')}>Validation en masse</a>
        </>
      }
    >
      <MetricGrid
        metrics={[
          { id: 'total', label: 'Projets', value: rows.length, state: 'measured', source: 'Portfolio', href: '/admin/collections/portfolio-projects' },
          { id: 'live', label: 'Publiés (visibles)', value: live.length, state: 'measured', source: 'Règle de publication', note: 'Travail confirmé + autorisation + consentements' },
          { id: 'ready', label: 'Presque prêts', value: ready.length, state: 'measured', source: 'Contrôles', note: 'Travail confirmé, 2 points au plus à compléter' },
          { id: 'novisual', label: 'Sans aucun visuel', value: withoutVisual.length, state: 'measured', source: 'Médiathèque', note: `${sensitive.length} projet(s) sensible(s)` },
        ]}
      />
      <Section title="Projets">
        <div className="hk-scroll-x">
          <table className="hk-table">
            <thead>
              <tr>
                <th scope="col">Projet</th>
                <th scope="col">Catégories</th>
                <th scope="col">Source</th>
                <th scope="col" className="hk-table__num">Visuels (autorisés)</th>
                <th scope="col">Attribution</th>
                <th scope="col">Publication</th>
                <th scope="col">Langues</th>
                <th scope="col">À compléter</th>
                <th scope="col">Page publique</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ p, media, okMedia, missing, translations, live: on }) => (
                <tr key={p.id}>
                  <td>
                    <a href={`/admin/collections/portfolio-projects/${p.id}`}><strong>{p.title}</strong></a>
                    {p.client?.name ? <div className="hk-muted">{p.client.name}</div> : null}
                    {p.sensitive ? <Badge tone="danger">sensible</Badge> : null} {p.featured ? <Badge tone="accent">mis en avant</Badge> : null}
                  </td>
                  <td>{(p.categories ?? []).map((c: string) => CAT[c] ?? c).join(', ')}</td>
                  <td className="hk-muted">{p.websiteUrl ? <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer">{p.websiteUrl.replace(/^https?:\/\//, '')}</a> : p.driveFolder ?? '—'}</td>
                  <td className="hk-table__num">
                    {nf(media)} ({nf(okMedia)}){' '}
                    {media ? <a href={`/admin/collections/media?where[id][in]=${[...arr(p.cover), ...arr(p.screenshots), ...arr(p.gallery), ...arr(p.evidence)].map((m) => m.id).join(',')}`}>voir</a> : null}
                  </td>
                  <td>{p.ownershipConfirmed ? <Badge tone="success">confirmée</Badge> : <Badge tone="warning">à confirmer</Badge>}</td>
                  <td>{<Badge tone={p.publication === 'authorized' ? 'success' : p.publication === 'refused' ? 'danger' : 'warning'}>{PUB[p.publication] ?? p.publication}</Badge>}</td>
                  <td>FR{translations.map((l) => ` · ${l.toUpperCase()}`).join('')}</td>
                  <td className="hk-muted">{missing.length ? missing.join(' · ') : <Badge tone="success">complet</Badge>}</td>
                  <td>
                    {on && p.slug ? <a href={`/fr/realisations/${p.slug}`} target="_blank" rel="noopener noreferrer">en ligne</a> : null}
                    {p.slug ? <> {on ? '·' : ''} <a href={`/preview?url=${encodeURIComponent(`/fr/realisations/${p.slug}`)}`} target="_blank" rel="noopener noreferrer">aperçu</a></> : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Règles appliquées">
        <ul className="hk-list">
          <li>Validation en masse : sélectionnez des projets dans la liste puis « Modifier ». Les droits des médias restent individuels et les contenus sensibles exigent les consentements.</li>
          <li>Retrait d’une autorisation : le projet et ses médias importés redeviennent privés immédiatement, et les pages concernées sont recalculées.</li>
          <li>Aperçu : visible seulement par l’équipe connectée, jamais indexé, avec un bandeau « aperçu ».</li>
        </ul>
      </Section>
    </OsPage>
  )
}
