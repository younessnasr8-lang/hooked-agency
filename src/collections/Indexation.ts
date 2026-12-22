import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { indexationDashboard } from '../lib/indexation/dashboard'
import { inspectOne, runIndexation, submitOne } from '../lib/indexation/run'

/**
 * Indexation Manager : registre des URL publiques (une ligne par URL du sitemap) et journal des soumissions.
 * Alimentés uniquement par le système (src/lib/indexation) ; l'équipe ne peut que marquer une demande manuelle faite.
 * Tableau de bord : Hooked OS → Indexation.
 */
const READ: Role[] = ['admin', 'seo', 'analyst']
const ACT: Role[] = ['admin', 'seo']
const can = (req: PayloadRequest, roles: Role[]) => hasRole(req.user as { roles?: Role[] }, ...roles)
const deny = () => Response.json({ error: 'Accès refusé' }, { status: 403 })
const body = async (req: PayloadRequest) => ((await req.json?.().catch(() => null)) ?? {}) as Record<string, unknown>

const STATUS = [
  { label: 'En attente de vérification', value: 'pending' },
  { label: 'Indexée (observé)', value: 'indexed' },
  { label: 'Découverte, non indexée', value: 'discovered' },
  { label: 'Explorée, non indexée', value: 'crawled' },
  { label: 'Non indexée (autre)', value: 'not-indexed' },
  { label: 'Erreur', value: 'error' },
]

export const IndexUrls: CollectionConfig = {
  slug: 'index-urls',
  labels: { singular: 'URL suivie (indexation)', plural: 'Indexation : URL' },
  admin: {
    group: 'Intelligence',
    useAsTitle: 'path',
    defaultColumns: ['path', 'googleStatus', 'gscReportReason', 'auditAction', 'blockingIssues', 'manualStatus'],
    description: 'Une ligne par URL publique du sitemap, mise à jour automatiquement. Tableau de bord : Hooked OS → Indexation.',
  },
  access: {
    read: ({ req }) => can(req, READ),
    create: () => false,
    // Seul le suivi des demandes manuelles est modifiable à la main
    update: ({ req }) => can(req, ACT),
    delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
  },
  fields: [
    { name: 'url', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true } },
    { name: 'path', type: 'text', admin: { readOnly: true }, label: 'Chemin' },
    { name: 'locale', type: 'select', index: true, options: ['fr', 'en', 'ar'], admin: { readOnly: true }, label: 'Langue' },
    { name: 'section', type: 'text', index: true, admin: { readOnly: true }, label: 'Rubrique (sitemap)' },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true, admin: { readOnly: true }, label: 'Présente dans le sitemap' },
    { name: 'sitemapLastmod', type: 'text', admin: { readOnly: true } },
    { name: 'contentHash', type: 'text', admin: { readOnly: true, hidden: true } },
    { name: 'firstSeenAt', type: 'date', admin: { readOnly: true }, label: 'Première détection' },
    { name: 'lastChangedAt', type: 'date', admin: { readOnly: true }, label: 'Dernière modification significative' },
    { name: 'removedAt', type: 'date', admin: { readOnly: true }, label: 'Retirée du sitemap le' },
    {
      type: 'collapsible',
      label: 'Contrôles techniques',
      fields: [
        { name: 'httpStatus', type: 'number', admin: { readOnly: true } },
        { name: 'checkedAt', type: 'date', admin: { readOnly: true } },
        { name: 'title', type: 'text', admin: { readOnly: true } },
        { name: 'titleLength', type: 'number', admin: { readOnly: true } },
        { name: 'descriptionLength', type: 'number', admin: { readOnly: true } },
        { name: 'h1Count', type: 'number', admin: { readOnly: true } },
        { name: 'words', type: 'number', admin: { readOnly: true } },
        { name: 'canonical', type: 'text', admin: { readOnly: true } },
        { name: 'internalLinksIn', type: 'number', admin: { readOnly: true }, label: 'Liens internes entrants' },
        { name: 'inLlms', type: 'checkbox', admin: { readOnly: true }, label: 'Présente dans llms-full.txt' },
        { name: 'techIssues', type: 'json', admin: { readOnly: true }, label: 'Anomalies' },
        { name: 'blockingIssues', type: 'number', defaultValue: 0, index: true, admin: { readOnly: true }, label: 'Anomalies bloquantes' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Google Search Console',
      fields: [
        { name: 'googleStatus', type: 'select', defaultValue: 'pending', index: true, options: STATUS, admin: { readOnly: true }, label: 'Statut Google' },
        { name: 'googleVerdict', type: 'text', admin: { readOnly: true } },
        { name: 'googleCoverage', type: 'text', admin: { readOnly: true }, label: 'État de couverture (Google)' },
        { name: 'googleIndexingState', type: 'text', admin: { readOnly: true } },
        { name: 'googlePageFetchState', type: 'text', admin: { readOnly: true } },
        { name: 'googleRobotsTxtState', type: 'text', admin: { readOnly: true } },
        { name: 'googleCanonical', type: 'text', admin: { readOnly: true }, label: 'Canonique choisie par Google' },
        { name: 'googleLastCrawl', type: 'date', admin: { readOnly: true }, label: 'Dernière exploration Google' },
        { name: 'inspectedAt', type: 'date', admin: { readOnly: true }, label: 'Dernière inspection' },
        { name: 'nextInspectionAt', type: 'date', index: true, admin: { readOnly: true } },
        { name: 'inspectionError', type: 'text', admin: { readOnly: true } },
        { name: 'indexedConfirmedAt', type: 'date', admin: { readOnly: true }, label: 'Indexation confirmée le' },
        { name: 'diagnosis', type: 'textarea', admin: { readOnly: true }, label: 'Diagnostic et action recommandée' },
      ],
    },
    {
      type: 'collapsible',
      label: 'IndexNow (Bing et moteurs compatibles)',
      fields: [
        { name: 'indexNowAt', type: 'date', admin: { readOnly: true }, label: 'Dernière soumission' },
        { name: 'indexNowStatus', type: 'text', admin: { readOnly: true } },
        { name: 'indexNowHash', type: 'text', admin: { readOnly: true, hidden: true } },
      ],
    },
    {
      type: 'collapsible',
      label: 'Demande d’indexation manuelle (Search Console)',
      fields: [
        {
          name: 'manualStatus',
          type: 'select',
          defaultValue: 'none',
          index: true,
          options: [
            { label: 'Aucune', value: 'none' },
            { label: 'À demander', value: 'todo' },
            { label: 'Demandée', value: 'done' },
          ],
        },
        { name: 'manualPriority', type: 'number', defaultValue: 0, index: true, admin: { readOnly: true } },
        { name: 'manualDoneAt', type: 'date' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Audit « Indexation des pages » (rapport Search Console)',
      admin: { description: 'Relevé manuel du rapport Search Console et diagnostic vérifié sur le site. Jamais écrasé par la tâche quotidienne.' },
      fields: [
        { name: 'gscReportReason', type: 'text', index: true, admin: { readOnly: true }, label: 'Motif dans le rapport' },
        { name: 'gscReportSeenAt', type: 'date', admin: { readOnly: true }, label: 'Relevé le' },
        {
          name: 'auditAction',
          type: 'select',
          index: true,
          label: 'Décision',
          options: [
            { label: 'Corrigée (à valider dans Search Console)', value: 'fixed' },
            { label: 'Exclusion légitime (conservée)', value: 'legitimate' },
            { label: 'Enrichir le contenu propre', value: 'enrich' },
            { label: 'Renforcer le maillage interne', value: 'links' },
            { label: 'Demander l’indexation', value: 'request' },
            { label: 'À surveiller', value: 'watch' },
          ],
        },
        { name: 'auditDiagnosis', type: 'textarea', label: 'Diagnostic vérifié et action' },
        { name: 'auditAt', type: 'date', admin: { readOnly: true }, label: 'Audit du' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Plan d’enrichissement (pages service × ville)',
      admin: { description: 'Priorité calculée à partir de l’état Google, de la demande Keyword Planner, du CPC et du contenu local (reports/PLAN-ENRICHISSEMENT-LOCAL-2026-12-21.md). Jamais écrasée par la tâche quotidienne.' },
      fields: [
        {
          name: 'enrichPriority',
          type: 'select',
          index: true,
          label: 'Priorité',
          options: [
            { label: 'P1 — priorité forte', value: 'p1' },
            { label: 'P2 — priorité moyenne', value: 'p2' },
            { label: 'P3 — priorité secondaire', value: 'p3' },
            { label: 'Protégée (page performante)', value: 'protect' },
          ],
        },
        { name: 'enrichScore', type: 'number', label: 'Score de priorité', admin: { readOnly: true } },
        { name: 'enrichReasons', type: 'textarea', label: 'Motifs et recommandations', admin: { readOnly: true } },
        { name: 'enrichFacts', type: 'json', label: 'Données du calcul (source, demande, CPC, contenu local)', admin: { readOnly: true } },
        {
          name: 'enrichStatus',
          type: 'select',
          label: 'Avancement',
          defaultValue: 'todo',
          options: [
            { label: 'À faire', value: 'todo' },
            { label: 'En cours (brouillon)', value: 'draft' },
            { label: 'Enrichie et publiée', value: 'done' },
          ],
        },
      ],
    },
  ],
  endpoints: [
    {
      // GET /api/index-urls/dashboard
      path: '/dashboard',
      method: 'get',
      handler: async (req) => (can(req, READ) ? Response.json(await indexationDashboard(req.payload)) : deny()),
    },
    {
      // POST /api/index-urls/inspect { url } — URL Inspection API (production uniquement, quota respecté)
      path: '/inspect',
      method: 'post',
      handler: async (req) => {
        if (!can(req, ACT)) return deny()
        const { url } = await body(req)
        if (typeof url !== 'string') return Response.json({ ok: false, message: 'url requise' }, { status: 400 })
        return Response.json(await inspectOne(req.payload, url))
      },
    },
    {
      // POST /api/index-urls/submit { url } — IndexNow (production uniquement, pas de soumission répétée)
      path: '/submit',
      method: 'post',
      handler: async (req) => {
        if (!can(req, ACT)) return deny()
        const { url } = await body(req)
        if (typeof url !== 'string') return Response.json({ ok: false, message: 'url requise' }, { status: 400 })
        return Response.json(await submitOne(req.payload, url))
      },
    },
    {
      // POST /api/index-urls/manual-done { id } — demande faite dans Search Console par une personne
      path: '/manual-done',
      method: 'post',
      handler: async (req) => {
        if (!can(req, ACT)) return deny()
        const { id } = await body(req)
        if (id == null) return Response.json({ ok: false, message: 'id requis' }, { status: 400 })
        await req.payload.update({ collection: 'index-urls', id: id as number, overrideAccess: true, data: { manualStatus: 'done', manualDoneAt: new Date().toISOString() } as never })
        await req.payload.create({
          collection: 'index-submissions',
          overrideAccess: true,
          data: { engine: 'google-manual', action: 'request-indexing', urlCount: 1, sample: String(id), ok: true, simulated: false, message: `Demande d’indexation faite dans Search Console par ${(req.user as { email?: string } | null)?.email ?? 'un utilisateur'}` } as never,
        })
        return Response.json({ ok: true })
      },
    },
    {
      // POST /api/index-urls/run — passage complet immédiat (en arrière-plan)
      path: '/run',
      method: 'post',
      handler: async (req) => {
        if (!can(req, ACT)) return deny()
        void runIndexation(req.payload, 'manual').catch((e) => req.payload.logger.error(`Indexation : ${(e as Error).message}`))
        return Response.json({ ok: true, message: 'Passage lancé : résultats dans quelques minutes (rechargez la page).' })
      },
    },
  ],
}

export const IndexSubmissions: CollectionConfig = {
  slug: 'index-submissions',
  labels: { singular: 'Soumission (indexation)', plural: 'Indexation : journal' },
  admin: {
    group: 'Intelligence',
    useAsTitle: 'message',
    defaultColumns: ['createdAt', 'engine', 'action', 'urlCount', 'ok', 'simulated', 'message'],
    description: 'Historique des soumissions IndexNow, des sitemaps et des inspections Google, et bilan de chaque passage.',
  },
  access: { read: ({ req }) => can(req, READ), create: () => false, update: () => false, delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
  fields: [
    {
      name: 'engine',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'IndexNow', value: 'indexnow' },
        { label: 'Google : sitemap', value: 'google-sitemap' },
        { label: 'Google : inspection', value: 'google-inspection' },
        { label: 'Google : demande manuelle', value: 'google-manual' },
        { label: 'Bing Webmaster', value: 'bing' },
        { label: 'Passage complet', value: 'run' },
      ],
    },
    { name: 'action', type: 'text' },
    { name: 'urlCount', type: 'number', defaultValue: 0 },
    { name: 'sample', type: 'textarea', label: 'URL concernées (extrait)' },
    { name: 'httpStatus', type: 'number' },
    { name: 'ok', type: 'checkbox', defaultValue: true },
    { name: 'simulated', type: 'checkbox', defaultValue: false, index: true, label: 'Simulation (rien envoyé)' },
    { name: 'message', type: 'textarea' },
    { name: 'summary', type: 'json' },
  ],
}
