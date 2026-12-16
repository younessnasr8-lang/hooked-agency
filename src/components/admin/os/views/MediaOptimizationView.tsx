import type { AdminViewServerProps } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { mediaStatus } from '@/lib/media/status'
import { Badge, MetricGrid, nf, OsPage, Section } from '../ui'
import { MediaBulkButton } from './MediaBulkButton'

const ko = (b: number) => `${nf(Math.round(b / 1024))} Ko`
const STATUS: Record<string, string> = { done: 'Optimisées', skipped: 'Conservées telles quelles', failed: 'Échecs (original conservé)', none: 'Non encore traitées' }

/** Contenus → Optimisation des médias : réglages, état des traitements, métadonnées, doublons, traitement en masse. */
export async function MediaOptimizationView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const user = req.user as { roles?: Role[] }
  if (!hasRole(user, 'admin', 'seo', 'editor'))
    return (
      <OsPage props={props} itemId="media-optimization" eyebrow="Contenus" title="Optimisation des médias">
        <p className="hk-empty">Réservé aux rôles administrateur, SEO et éditeur.</p>
      </OsPage>
    )
  const d = await mediaStatus(req.payload)
  const saved = Math.max(0, d.bytes.original - d.bytes.stored)
  return (
    <OsPage
      props={props}
      itemId="media-optimization"
      eyebrow="Contenus"
      title="Optimisation des médias"
      lead="Chaque image téléversée est contrôlée (doublons, SVG assainis), convertie en WebP et réduite selon les réglages ; le texte alternatif manquant est généré en FR, EN et AR à partir des associations. Les textes saisis à la main, les URL existantes et les relations ne sont jamais modifiés."
      actions={<a className="hk-actions__btn" href="/admin/globals/media-settings">Modifier les réglages</a>}
    >
      <MetricGrid
        metrics={[
          { id: 'total', label: 'Médias', value: d.total, state: 'measured', source: 'Médiathèque', href: '/admin/collections/media', note: Object.entries(d.byMime).map(([m, v]) => `${m.replace('image/', '')} ${v.count}`).join(' · ') },
          { id: 'stored', label: 'Poids stocké (originaux)', value: Math.round(d.bytes.stored / 1024), unit: 'Ko', state: 'measured', source: 'Médiathèque', note: saved ? `${ko(saved)} économisés à l’envoi` : 'Économies mesurées sur les nouveaux envois' },
          { id: 'failed', label: 'Échecs d’optimisation', value: d.byStatus.failed, state: 'measured', source: 'Médiathèque', note: 'Original conservé ; relancé par le traitement en masse' },
          { id: 'dups', label: 'Doublons détectés', value: d.duplicates.length, state: 'measured', source: 'Empreinte SHA-256', note: `${d.withoutHash} média(s) sans empreinte (traitement en masse)` },
        ]}
      />
      <Section title="Réglages actifs">
        <p>
          Qualité WebP <strong>{d.settings.quality}</strong> · largeur maximale <strong>{d.settings.maxWidth} px</strong> · métadonnées automatiques{' '}
          {d.settings.autoMetadata ? <Badge tone="success">activées</Badge> : <Badge tone="warning">désactivées</Badge>}
        </p>
      </Section>
      <Section title="Traitements">
        <ul className="hk-list">
          {Object.entries(d.byStatus).map(([k, v]) => (
            <li key={k}>
              {STATUS[k] ?? k} : <strong>{nf(v)}</strong>
            </li>
          ))}
        </ul>
        {d.failed.length > 0 && (
          <ul className="hk-list">
            {d.failed.slice(0, 20).map((f) => (
              <li key={f.id}>
                <a href={`/admin/collections/media/${f.id}`}>{f.filename}</a> — {f.note}
              </li>
            ))}
          </ul>
        )}
        {hasRole(user, 'admin') ? <MediaBulkButton /> : <p className="hk-empty">Traitement en masse réservé aux administrateurs.</p>}
      </Section>
      <Section title="Textes alternatifs par langue">
        <table className="hk-table">
          <thead>
            <tr>
              <th>Langue</th>
              <th>Saisis à la main</th>
              <th>Générés</th>
              <th>Manquants</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(d.alt).map(([l, a]) => (
              <tr key={l}>
                <td>{l.toUpperCase()}</td>
                <td>{nf(a.manual)}</td>
                <td>{nf(a.auto)}</td>
                <td>{a.missing ? <Badge tone="warning">{nf(a.missing)}</Badge> : 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      {d.duplicates.length > 0 && (
        <Section title="Doublons (même fichier stocké plusieurs fois)">
          <ul className="hk-list">
            {d.duplicates.map((g) => (
              <li key={g.join('-')}>
                {g.map((id) => (
                  <a key={id} href={`/admin/collections/media/${id}`} style={{ marginInlineEnd: 8 }}>
                    n° {id}
                  </a>
                ))}
                — à fusionner à la main (aucune suppression automatique)
              </li>
            ))}
          </ul>
        </Section>
      )}
    </OsPage>
  )
}
