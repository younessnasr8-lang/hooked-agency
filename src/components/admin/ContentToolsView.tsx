import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { ContentToolsPanel } from './ContentToolsPanel'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16, marginTop: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600, fontSize: 12 }
const td: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top', fontSize: 12 }

/** Rôles et droits (src/access/roles.ts, endpoints Hooked OS) — référence affichée dans le dashboard. */
const MATRIX: [string, string, string, string, string, string, string][] = [
  ['Contenus (services, villes, secteurs, pages, articles)', 'Tout', 'Créer, modifier, publier', 'Créer, modifier, publier', 'Modifier en brouillon (publication refusée)', '—', '—'],
  ['Menus, pied de page, catégories', 'Tout', 'Modifier, publier', 'Modifier, publier (suppression : admin)', '—', '—', '—'],
  ['Textes du site (4 formulaires)', 'Tout', 'Modifier, publier', 'Modifier, publier', 'Modifier (brouillon)', '—', '—'],
  ['Paramètres du site, SEO global, tracking', 'Modifier', '—', '—', '—', '—', '—'],
  ['SEO en masse', 'Appliquer', 'Appliquer', 'Simuler, rapports', '—', '—', 'Simuler, rapports'],
  ['Traductions', 'Tout', 'Tout', 'Tout', 'Tout (sauf initialisation)', '—', 'Lecture'],
  ['Import / export', 'Tout', 'Tout', 'Tout', 'Export, simulation', '—', 'Export'],
  ['Leads et CRM', 'Tout', '—', '—', '—', 'Lire, modifier', 'Lecture'],
  ['Utilisateurs et rôles', 'Tout', '—', '—', '—', '—', '—'],
  ['Journal des automatisations', 'Lire, supprimer', 'Lecture', 'Lecture', 'Lecture', '—', 'Lecture'],
]

/** Hooked OS → Import / export et gestion des contenus. */
export async function ContentToolsView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Import / export et gestion des contenus</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>Excel et CSV en FR / EN / AR, modification en masse, filtres, historique, restauration, publication programmée et rôles.</p>
        <ContentToolsPanel />
        <div style={box}>
          <h3 style={{ marginTop: 0 }}>Dans chaque liste de contenus</h3>
          <ul style={{ fontSize: 13, lineHeight: 1.7, margin: 0 }}>
            <li><strong>Modification en masse</strong> : cocher plusieurs lignes → « Éditer » (en haut à droite) → choisir les champs à changer (catégorie, mise en avant, statut de relecture…). « Publier » / « Annuler la publication » agissent aussi sur la sélection, selon votre rôle.</li>
            <li><strong>Filtres avancés</strong> : « Filtres » → conditions combinées (champ, opérateur, valeur, ET / OU) ; colonnes choisies via « Colonnes ».</li>
            <li><strong>Filtres enregistrés</strong> : sélecteur « Sélectionnez… » au-dessus de la liste → enregistrer la vue filtrée (préréglage) et la partager avec l’équipe.</li>
            <li><strong>Historique et restauration</strong> : onglet « Versions » d’un contenu → comparer deux versions → « Restaurer » (auteur de chaque modification indiqué dans « Modifié par »).</li>
            <li><strong>Publication programmée</strong> : flèche à côté de « Publier » → « Programmer la publication » (date et heure) ; exécution automatique par la file de tâches.</li>
            <li><strong>Journal</strong> : <a href="/admin/collections/automation-logs">Journal des automatisations</a> (traductions, SEO en masse, imports, maillage, publications programmées).</li>
          </ul>
        </div>
        <div style={box}>
          <h3 id="roles" style={{ marginTop: 0 }}>Rôles et permissions</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>{['Domaine', 'Administrateur', 'Responsable SEO', 'Rédacteur', 'Traducteur', 'Commercial', 'Analyste'].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>{MATRIX.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ ...td, fontWeight: i === 0 ? 600 : 400 }}>{c}</td>)}</tr>)}</tbody>
          </table>
          <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 0 }}>Attribution des rôles : Utilisateurs → fiche → « Rôles » (administrateur uniquement). Le super administrateur a tous les droits.</p>
        </div>
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
