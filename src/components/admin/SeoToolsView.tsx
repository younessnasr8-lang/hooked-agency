import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import { seoStatus } from '@/lib/seoAssistant'
import { analyseLinks } from '@/lib/linking'
import { SITEMAP_SEGMENTS, buildSegment } from '@/lib/sitemap'
import { SeoToolsActions } from './SeoToolsActions'

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 16 }
const th: React.CSSProperties = { textAlign: 'start', padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-150)', fontWeight: 600 }
const td: React.CSSProperties = { padding: '6px 8px', borderBottom: '1px solid var(--theme-elevation-100)', verticalAlign: 'top' }
const ok = (b: boolean, yes = 'Opérationnel', no = 'À configurer') => <span style={{ color: b ? '#16a34a' : '#d97706' }}>● {b ? yes : no}</span>

/** Hooked OS → Automatisations SEO / GEO : état des 12 automatisations et actions globales. */
export async function SeoToolsView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, locale, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const [s, links] = await Promise.all([seoStatus(req.payload), analyseLinks(req.payload)])
  let urls = 0
  for (const seg of SITEMAP_SEGMENTS) urls += ((await buildSegment(seg)).match(/<loc>/g) ?? []).length
  const missingHreflang = Object.values(s.hreflang).reduce((a, x) => a + x.missing, 0)
  const rows: [string, React.ReactNode, string, string][] = [
    ['Traduction automatique FR → EN / AR', ok(s.translation.configured, 'Opérationnel', 'Prêt — moteur à installer'), 'Assistant (fiche) → « Traduire → EN / AR » : champs vides traduits en brouillon « à relire »', `${s.translation.engine}. Variable LIBRETRANSLATE_URL. Aucune API payante.`],
    ['Proposition des alias (slugs)', ok(true), 'Assistant → « Proposer l’alias »', 'FR / EN sans accents, arabe conservé, mots vides retirés'],
    ['Génération des title et meta', ok(true), 'Assistant → « Générer title / meta »', 'Title ≤ 65, meta 110–165 avec appel à l’action ; repli automatique si vide'],
    ['Suggestions de mots-clés', ok(true), 'Assistant → « Mots-clés »', 'Base Keyword Planner importée (fourchettes, CPC, URL cible)'],
    ['Maillage interne entrant et sortant', ok(true), 'Liens internes → Reconstruire ; insertion automatique dans les gabarits', `${links.links} liens actifs ; orphelines FR/EN/AR : ${links.byLanguage.fr.orphans.length}/${links.byLanguage.en.orphans.length}/${links.byLanguage.ar.orphans.length}`],
    ['Génération des FAQ', ok(true), 'Assistant → « Questions FAQ »', 'Questions issues de Keyword Planner, des prompts IA suivis et de la bibliothèque ; réponses rédigées et validées par l’équipe'],
    ['Canonical et hreflang', ok(missingHreflang === 0, 'Opérationnel', 'Opérationnel — versions manquantes'), 'Automatiques sur toutes les pages', `Contenus sans les 3 langues : ${missingHreflang}`],
    ['Redirections 301', ok(true), 'Automatique au changement d’alias d’une page publiée ; collection Redirections', `${s.redirects} redirection(s) ; chaînes corrigées automatiquement`],
    ['Sitemap automatique', ok(true), '/sitemap.xml (index) et segments', `${urls} URL publiées dans ${SITEMAP_SEGMENTS.length} segments`],
    ['Optimisation des images', ok(s.images.media === 0 || s.images.avif === s.images.media), 'Médiathèque (automatique à l’import)', `${s.images.media} médias · ${s.images.avif} avec AVIF · ${s.images.og} avec Open Graph JPEG · ${s.images.sansAlt} sans ALT`],
    ['Détection de la cannibalisation', ok(true), 'Bouton ci-dessous', 'Même mot-clé principal ou titles très proches, par langue'],
    ['Audit SEO / GEO avant publication', ok(s.blocking, 'Opérationnel (bloquant)', 'Opérationnel (non bloquant)'), 'Assistant → « Audit avant publication » ; contrôle automatique à la publication', 'Bloque : titre ou alias manquant, collision d’URL. Signale : longueurs, mot-clé, réponse directe, FAQ, image, langues'],
  ]
  return (
    <DefaultTemplate i18n={req.i18n} locale={locale} params={params} payload={req.payload} viewActions={req.payload.config.admin?.components?.actions} permissions={permissions} searchParams={searchParams} user={req.user ?? undefined} visibleEntities={visibleEntities}>
      <Gutter>
        <h1 style={{ margin: '24px 0 4px' }}>Automatisations SEO / GEO</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>Fonctionnalités natives de Hooked OS, sans API payante. Les propositions ne publient jamais rien.</p>
        <div style={box}>
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
            <thead><tr><th style={th}>Fonctionnalité</th><th style={th}>État</th><th style={th}>Où</th><th style={th}>Détail</th></tr></thead>
            <tbody>{rows.map(([a, b, c, d]) => <tr key={a}><td style={td}><strong>{a}</strong></td><td style={td}>{b}</td><td style={td}>{c}</td><td style={td}>{d}</td></tr>)}</tbody>
          </table>
        </div>
        <SeoToolsActions />
        <div style={{ height: 40 }} />
      </Gutter>
    </DefaultTemplate>
  )
}
