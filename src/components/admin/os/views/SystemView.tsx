import type { AdminViewServerProps } from 'payload'
import { getAccessResults } from 'payload'
import { Languages, ListChecks, Server, SlidersHorizontal, Workflow } from 'lucide-react'
import Link from 'next/link'
import { hasRole, type Role } from '@/access/roles'
import { bingConfigured, gscConfigured, indexNowKey, indexationMode } from '@/lib/indexation/config'
import { notificationsFor, readBackupStatus } from '@/lib/os/endpoints'
import { STALE_JOB_MS } from '@/lib/jobs/recover'
import { nowMs } from '@/lib/os/overview'
import { ENV_LABEL, osEnvironment, publicSiteUrl } from '../env'
import { Badge, formatDate, nf, OsPage, Section } from '../ui'

type Job = { id: number; taskSlug?: string; queue?: string; processing?: boolean; hasError?: boolean; completedAt?: string; waitUntil?: string; totalTried?: number; updatedAt: string; createdAt: string }

const flag = (v: boolean, on = 'Activé', off = 'Désactivé') => <Badge tone={v ? 'success' : undefined}>{v ? on : off}</Badge>
const set = (name: string) => Boolean(process.env[name])

/**
 * Santé du système, configuration et informations techniques. Seuls des états sont affichés (activé, configuré) :
 * aucune valeur de clé, de jeton ou de mot de passe n'est lue pour l'écran.
 */
export async function SystemView(props: AdminViewServerProps) {
  const { req } = props.initPageResult
  const isAdmin = hasRole(req.user as { roles?: Role[] }, 'admin')
  const perms = await getAccessResults({ req })
  const canJobs = Boolean(perms.collections?.['payload-jobs']?.read)
  const p = req.payload
  const alerts = await notificationsFor(req)
  const jobs = canJobs ? ((await p.find({ collection: 'payload-jobs', sort: '-updatedAt', limit: 25, depth: 0, overrideAccess: true })).docs as unknown as Job[]) : []
  const mem = process.memoryUsage()
  const backup = isAdmin ? await readBackupStatus() : null
  const locales = (p.config.localization && p.config.localization.locales) || []
  const tm = isAdmin ? await p.count({ collection: 'translation-memory', overrideAccess: true }) : null
  const glossary = isAdmin ? await p.count({ collection: 'glossary', overrideAccess: true }) : null
  const env = osEnvironment()
  const now = nowMs()
  const jobState = (j: Job) =>
    j.hasError ? <Badge tone="danger">Échec</Badge> : j.processing ? now - Date.parse(j.updatedAt) > STALE_JOB_MS ? <Badge tone="danger">Bloquée</Badge> : <Badge tone="info">En cours</Badge> : j.completedAt ? <Badge tone="success">Terminée</Badge> : <Badge>Planifiée</Badge>

  return (
    <OsPage props={props} itemId="system" eyebrow="01 · Vue d'ensemble" title="Santé du système" lead="État de l’application, des tâches planifiées, des sauvegardes et de la configuration de cet environnement.">
      <Section id="alertes" title={`Supervision et alertes (${alerts.length})`} icon={<ListChecks size={18} aria-hidden />}>
        {alerts.length ? (
          <ul className="hk-timeline">
            {alerts.map((a) => (
              <li key={a.id}>
                <Badge tone={a.tone}>{a.tone === 'danger' ? 'Critique' : 'À traiter'}</Badge>
                <div>
                  <Link href={a.href}>{a.text}</Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="hk-empty">Aucune alerte ouverte pour les modules accessibles à votre rôle.</p>
        )}
      </Section>

      <div className="hk-grid hk-grid--2" style={{ alignItems: 'start' }}>
        <Section id="systeme" title="Informations système" icon={<Server size={18} aria-hidden />}>
          <div className="hk-card">
            <dl className="hk-dl">
              <dt>Environnement</dt>
              <dd>
                <span className="hk-env" data-env={env}>
                  {ENV_LABEL[env]}
                </span>
              </dd>
              <dt>Version de l’application</dt>
              <dd>{process.env.APP_VERSION || 'non renseignée'}</dd>
              <dt>Node.js</dt>
              <dd>{process.versions.node}</dd>
              <dt>Mémoire (RSS / tas)</dt>
              <dd>
                {nf(Math.round(mem.rss / 1048576))} Mo / {nf(Math.round(mem.heapUsed / 1048576))} Mo
              </dd>
              <dt>Démarrée depuis</dt>
              <dd>{Math.round(process.uptime() / 360) / 10} h</dd>
              {backup && (
                <>
                  <dt id="sauvegardes">Dernière sauvegarde</dt>
                  <dd>
                    <Badge tone={backup.status === 'ok' ? 'success' : 'danger'}>{backup.status}</Badge> {formatDate(backup.last)}
                    {backup.size && <span className="hk-muted"> · {backup.size}</span>}
                    {backup.offsite && <span className="hk-muted"> · hors site {backup.offsite}</span>}
                  </dd>
                </>
              )}
            </dl>
          </div>
        </Section>

        {isAdmin && (
          <Section id="configuration" title="Configuration du site" icon={<SlidersHorizontal size={18} aria-hidden />}>
            <div className="hk-card">
              <dl className="hk-dl">
                <dt>Site public</dt>
                <dd>{publicSiteUrl()}</dd>
                <dt>Indexation par les moteurs</dt>
                <dd>{flag(process.env.SITE_INDEXABLE === 'true', 'Autorisée', 'Bloquée (noindex)')}</dd>
                <dt>Contenus non vérifiés visibles</dt>
                <dd>{flag(process.env.CONTENT_PREVIEW === 'true', 'Oui (préproduction)', 'Non')}</dd>
                <dt>Observatoire public</dt>
                <dd>{flag(process.env.OBSERVATORY_PUBLIC === 'true')}</dd>
                <dt>Tâches planifiées</dt>
                <dd>{flag(process.env.JOBS_AUTORUN !== 'false')}</dd>
                <dt>Recalcul automatique du maillage</dt>
                <dd>{flag(process.env.LINKS_AUTO_REBUILD !== 'off')}</dd>
                <dt>Double authentification obligatoire</dt>
                <dd>{flag(process.env.ADMIN_2FA_REQUIRED !== 'false', 'Oui (admins)', 'Non')}</dd>
                <dt>Mode d’indexation</dt>
                <dd>{indexationMode()}</dd>
              </dl>
            </div>
          </Section>
        )}
      </div>

      {isAdmin && (
        <Section id="integrations" title="Accès aux services externes" icon={<SlidersHorizontal size={18} aria-hidden />}>
          <div className="hk-scroll-x">
            <table className="hk-table">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">État</th>
                  <th scope="col">Usage</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Google Search Console', gscConfigured(), 'Performances, inspection d’URL, sitemaps'],
                  ['Bing Webmaster Tools', bingConfigured(), 'Performances et soumission'],
                  ['IndexNow', Boolean(indexNowKey()), 'Notification des pages modifiées'],
                  ['PageSpeed Insights', set('PAGESPEED_API_KEY'), 'Audits de performance'],
                  ['Meta Conversions API', set('META_CAPI_TOKEN'), 'Conversions serveur (avec consentement)'],
                  ['Webhook des leads', set('LEADS_WEBHOOK_URL'), 'Notification des nouveaux leads'],
                  ['Alertes de sécurité', set('SECURITY_WEBHOOK_URL'), 'Envoi des alertes critiques'],
                  ['Protection anti-robots (Turnstile)', set('TURNSTILE_SECRET_KEY'), 'Formulaires publics'],
                  ['Traduction automatique (DeepL)', set('DEEPL_API_KEY'), 'Payant : non autorisé sans accord'],
                  ['API IA (Anthropic, OpenAI, Gemini, Perplexity)', set('ANTHROPIC_API_KEY') || set('OPENAI_API_KEY') || set('GEMINI_API_KEY') || set('PERPLEXITY_API_KEY'), 'Payant : non autorisé sans accord'],
                ].map(([name, ok, use]) => (
                  <tr key={String(name)}>
                    <td>{name}</td>
                    <td>{ok ? <Badge tone="success">Configuré</Badge> : <Badge tone="warning">Non configuré</Badge>}</td>
                    <td className="hk-muted">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {canJobs && (
        <Section id="taches" title="Tâches planifiées" icon={<Workflow size={18} aria-hidden />} aside={<Link className="hk-link" href="/admin/collections/payload-jobs">Toutes les tâches</Link>}>
          <div className="hk-scroll-x">
            <table className="hk-table">
              <thead>
                <tr>
                  <th scope="col">Tâche</th>
                  <th scope="col">État</th>
                  <th scope="col">Prévue le</th>
                  <th scope="col">Dernière mise à jour</th>
                  <th scope="col" className="hk-table__num">
                    Essais
                  </th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td>
                      <Link href={`/admin/collections/payload-jobs/${j.id}`}>{j.taskSlug ?? `#${j.id}`}</Link>
                    </td>
                    <td>{jobState(j)}</td>
                    <td>{formatDate(j.waitUntil)}</td>
                    <td>{formatDate(j.updatedAt)}</td>
                    <td className="hk-table__num">{j.totalTried ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {isAdmin && (
        <Section id="langues" title="Langues" icon={<Languages size={18} aria-hidden />}>
          <div className="hk-grid">
            {locales.map((l) => {
              const loc = typeof l === 'string' ? { code: l, label: l, rtl: false } : (l as { code: string; label: string | Record<string, string>; rtl?: boolean })
              return (
                <div key={loc.code} className="hk-card">
                  <div className="hk-card__label">{loc.code.toUpperCase()}</div>
                  <div className="hk-kpi" style={{ fontSize: 'var(--hk-text-xl)' }}>
                    {typeof loc.label === 'string' ? loc.label : loc.code}
                  </div>
                  <div className="hk-card__foot">
                    {loc.code === 'fr' && <Badge tone="accent">Langue par défaut</Badge>}
                    {loc.rtl && <Badge>Écriture de droite à gauche</Badge>}
                  </div>
                </div>
              )
            })}
            <Link href="/admin/translations" className="hk-card">
              <div className="hk-card__label">Mémoire de traduction</div>
              <div className="hk-kpi">{nf(tm?.totalDocs ?? 0)}</div>
              <div className="hk-card__foot">Glossaire : {nf(glossary?.totalDocs ?? 0)} terme(s)</div>
            </Link>
          </div>
        </Section>
      )}
    </OsPage>
  )
}
