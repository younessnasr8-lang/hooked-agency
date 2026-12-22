import { trustedOrigins } from './lib/admin-host'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Cities } from './collections/Cities'
import { Sectors } from './collections/Sectors'
import { LocalServices } from './collections/LocalServices'
import { CaseStudies, Clients, PostCategories, Posts, ProofFiles, Testimonials } from './collections/Proof'
import { DriveAssets, PortfolioProjects, Videos } from './collections/Authority'
import { Leads } from './collections/Leads'
import { Experts } from './collections/Experts'
import { Redirects } from './collections/Redirects'
import { Keywords } from './collections/Keywords'
import { SeoOpportunities } from './collections/SeoOpportunities'
import { CoverageDecisions } from './collections/CoverageDecisions'
import { KeywordResearch } from './collections/KeywordResearch'
import { Pages } from './collections/Pages'
import { withPublishGuard } from './lib/publishGuard'
import { PageTemplates } from './collections/PageTemplates'
import { AdSpend, LeadTasks } from './collections/Crm'
import { sendCrmReminders } from './lib/crm/reminders'
import { IntegrationRuns, PerformanceAudits, SearchPerformance } from './collections/Intelligence'
import { InternalLinks } from './collections/InternalLinks'
import { Faqs, PricingOffers, Reviews } from './collections/Business'
import { GoogleBusiness } from './globals/GoogleBusiness'
import { SearchConsoleConnection } from './globals/SearchConsoleConnection'
import { HomeExpertise } from './globals/HomeExpertise'
import { syncReviews } from './lib/gbp/sync'
import { CompetitorObservations, Competitors } from './collections/Competitors'
import { AiObservations, AiPrompts } from './collections/AiVisibility'
import { AiTraffic } from './collections/AiTraffic'
import { IndexSubmissions, IndexUrls } from './collections/Indexation'
import { TrackingEvents, TrackingIntegrations, TrackingLogs, TrackingScripts } from './collections/Tracking'
import { TrackingControl } from './globals/TrackingControl'
import { withIndexation } from './lib/indexation/hooks'
import { runIndexation } from './lib/indexation/run'
import { syncSearchConsole } from './lib/searchconsole/sync'
import { releaseStaleJobs } from './lib/jobs/recover'
import { SiteSettings } from './globals/SiteSettings'
import { Navigation } from './globals/Navigation'
import { UI_TEXT_GLOBALS } from './globals/UiTexts'
import { ServiceCategories } from './collections/ServiceCategories'
import { AutomationLogs, Glossary, TranslationMemory } from './collections/Automation'
import { fr } from '@payloadcms/translations/languages/fr'
import { en } from '@payloadcms/translations/languages/en'
import { ar } from '@payloadcms/translations/languages/ar'
import { migrations } from './migrations'
import { hasRole, type Role } from './access/roles'
import { seoEndpoints, withSeoAutomation } from './lib/seoAutomation'
import { translationEndpoints } from './lib/automationEndpoints'
import { bulkEndpoints } from './lib/seoBulk'
import { contentEndpoints } from './lib/contentTools'
import { withContentOps, withGlobalDraftProtection } from './lib/contentOps'
import { SecurityEvents, withGlobalLogging } from './lib/security/events'
import { securityEndpoints } from './lib/security/endpoints'
import { osEndpoints } from './lib/os/endpoints'
import { revalidateEndpoint } from './lib/revalidate'
import { mediaEndpoints } from './lib/media/status'
import { MediaSettings } from './globals/MediaSettings'
import { coverageAuditEndpoint, coverageEndpoint, coverageRulesEndpoint, keywordResearchExportEndpoint } from './lib/coverageEndpoint'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  // URL relatives : l'administration fonctionne sur os.hookeddigitalagency.com comme sur le domaine public (l'API est
  // appelée sur l'hôte courant, où se trouve le cookie de session). Les médias publics passent par mediaPath().
  serverURL: '',
  // Authentification par cookie acceptée seulement depuis le site et le sous-domaine Hooked OS (contrôle CSRF).
  csrf: trustedOrigins(process.env.NEXT_PUBLIC_SITE_URL),
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — Hooked OS' },
    components: {
      // Hooked OS : barre latérale, en-tête, connexion et tableau de bord exécutif (voir src/components/admin/os).
      Nav: '@/components/admin/os/OsNav#OsNav',
      actions: ['@/components/admin/os/OsActions#OsActions'],
      graphics: { Logo: '@/components/admin/os/Brand#LoginLogo', Icon: '@/components/admin/os/Brand#BrandIcon' },
      afterLogin: ['@/components/admin/os/PasswordToggle#PasswordToggle'],
      views: {
        intelligence: { Component: '@/components/admin/IntelligenceView#IntelligenceView', path: '/intelligence' },
        seoTools: { Component: '@/components/admin/SeoToolsView#SeoToolsView', path: '/seo-tools' },
        translations: { Component: '@/components/admin/TranslationsView#TranslationsView', path: '/translations' },
        seoBulk: { Component: '@/components/admin/SeoBulkView#SeoBulkView', path: '/seo-bulk' },
        contentTools: { Component: '@/components/admin/ContentToolsView#ContentToolsView', path: '/content-tools' },
        securityCenter: { Component: '@/components/admin/SecurityCenterView#SecurityCenterView', path: '/security' },
        coverage: { Component: '@/components/admin/CoverageView#CoverageView', path: '/coverage' },
        geo: { Component: '@/components/admin/GeoMonitoringView#GeoMonitoringView', path: '/geo' },
        googleReviews: { Component: '@/components/admin/GoogleReviewsView#GoogleReviewsView', path: '/google-reviews' },
        indexation: { Component: '@/components/admin/IndexationView#IndexationView', path: '/indexation' },
        searchConsole: { Component: '@/components/admin/SearchConsoleView#SearchConsoleView', path: '/search-console' },
        tracking: { Component: '@/components/admin/TrackingView#TrackingView', path: '/tracking' },
        dashboard: { Component: '@/components/admin/os/ExecutiveDashboard#ExecutiveDashboard' },
        system: { Component: '@/components/admin/os/views/SystemView#SystemView', path: '/system' },
        actions: { Component: '@/components/admin/os/views/ActionsView#ActionsView', path: '/actions' },
        activity: { Component: '@/components/admin/os/views/ActivityView#ActivityView', path: '/activity' },
        pipeline: { Component: '@/components/admin/os/views/CrmViews#PipelineView', path: '/pipeline' },
        attribution: { Component: '@/components/admin/os/views/CrmViews#AttributionView', path: '/attribution' },
        linking: { Component: '@/components/admin/os/views/LinkingView#LinkingView', path: '/linking' },
        mediaOptimization: { Component: '@/components/admin/os/views/MediaOptimizationView#MediaOptimizationView', path: '/media-optimization' },
        agents: { Component: '@/components/admin/os/views/AgentsView#AgentsView', path: '/agents' },
        portfolioReview: { Component: '@/components/admin/os/views/PortfolioReviewView#PortfolioReviewView', path: '/portfolio-review' },
        pageManager: { Component: '@/components/admin/os/views/PageManagerView#PageManagerView', path: '/pages', exact: true },
        pageEditor: { Component: '@/components/admin/os/views/PageEditorView#PageEditorView', path: '/page' },
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: withIndexation(withContentOps(withSeoAutomation(withPublishGuard([Pages, PageTemplates, Faqs, PricingOffers, Reviews, Services, ServiceCategories, Cities, Sectors, LocalServices, CaseStudies, ProofFiles, Clients, Testimonials, PortfolioProjects, Videos, DriveAssets, Experts, Posts, PostCategories, Media, Leads, LeadTasks, AdSpend, Keywords, KeywordResearch, SeoOpportunities, CoverageDecisions, Competitors, CompetitorObservations, InternalLinks, SearchPerformance, PerformanceAudits, IntegrationRuns, AiPrompts, AiObservations, AiTraffic, IndexUrls, IndexSubmissions, TrackingIntegrations, TrackingScripts, TrackingEvents, TrackingLogs, Redirects, Users, Glossary, TranslationMemory, AutomationLogs, SecurityEvents])))),
  endpoints: [coverageEndpoint, coverageAuditEndpoint, coverageRulesEndpoint, keywordResearchExportEndpoint, ...seoEndpoints, ...translationEndpoints, ...bulkEndpoints, ...contentEndpoints, ...securityEndpoints, ...osEndpoints, ...mediaEndpoints, revalidateEndpoint],
  globals: [...withGlobalLogging(withGlobalDraftProtection([SiteSettings, TrackingControl, Navigation, MediaSettings, ...UI_TEXT_GLOBALS])), GoogleBusiness, SearchConsoleConnection, HomeExpertise],
  // Profondeur maximale des relations chargées (API REST bornée à 3 par withContentOps).
  maxDepth: 5,
  // Taille des téléversements (médias, imports) : 15 Mo.
  upload: { limits: { fileSize: 15 * 1024 * 1024 } },
  // Administration en français par défaut (cookie posé par src/proxy.ts) ; anglais ou arabe au choix dans « Compte ».
  i18n: { supportedLanguages: { fr, en, ar }, fallbackLanguage: 'fr' },
  localization: {
    locales: [
      { label: 'Français', code: 'fr' },
      { label: 'English', code: 'en' },
      { label: 'العربية', code: 'ar', rtl: true },
    ],
    defaultLocale: 'fr',
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // En développement, le schéma est synchronisé automatiquement (push).
    // En production, seules les migrations versionnées sont appliquées au démarrage.
    prodMigrations: migrations,
  }),
  sharp,
  graphQL: { disable: true },
  // File de tâches (publication programmée des pages, futures synchronisations API).
  // Exécutée par le serveur Node toutes les minutes ; désactivée pendant le build.
  // Tâches restées « en cours » après un arrêt brutal : libérées au démarrage (sinon la planification s'arrête)
  onInit: async (payload) => {
    if (process.env.NEXT_PHASE === 'phase-production-build' || process.env.JOBS_AUTORUN === 'false') return
    await releaseStaleJobs(payload).catch((e) => payload.logger.error(`Libération des tâches interrompues impossible : ${(e as Error).message}`))
    // Contrôle périodique : une tâche interrompue sans redémarrage ultérieur est aussi libérée (seuil de 2 h).
    setInterval(() => void releaseStaleJobs(payload).catch(() => undefined), 30 * 60_000).unref()
  },
  jobs: {
    tasks: [
      {
        slug: 'crmReminders',
        label: 'Rappels CRM',
        schedule: [{ cron: '0 * * * *', queue: 'default' }],
        handler: async ({ req }) => ({ output: await sendCrmReminders(req.payload) }),
      },
      {
        // Indexation Manager : passage quotidien sur le serveur (après les sauvegardes de 03:xx). Soumissions réelles
        // uniquement en production (INDEXATION_ENABLED=true) ; simulation sur le staging.
        slug: 'indexationDaily',
        label: 'Indexation (passage quotidien)',
        schedule: [{ cron: '40 4 * * *', queue: 'default' }],
        handler: async ({ req }) => ({ output: (await runIndexation(req.payload, 'daily')) as Record<string, unknown> }),
      },
      {
        // Avis Google (API Business Profile) : synchronisation quotidienne + purge de conservation (≤ 30 jours, politique
        // Google). Sans connexion active, seule la purge s'exécute ; rien n'est inventé.
        slug: 'googleReviewsDaily',
        label: 'Avis Google (synchronisation quotidienne)',
        schedule: [{ cron: '20 5 * * *', queue: 'default' }],
        handler: async ({ req }) => ({ output: (await syncReviews(req.payload, { trigger: 'daily' })) as unknown as Record<string, unknown> }),
      },
      {
        // Search Console (lecture seule) : 5 derniers jours rejoués + historique manquant, sitemaps, positions des mots-clés.
        // Sans clé du compte de service : passage journalisé « skipped », aucune requête.
        slug: 'searchConsoleDaily',
        label: 'Search Console (synchronisation quotidienne)',
        schedule: [{ cron: '50 5 * * *', queue: 'default' }],
        handler: async ({ req }) => ({ output: (await syncSearchConsole(req.payload, 'daily')) as unknown as Record<string, unknown> }),
      },
    ],
    autoRun: [{ cron: '* * * * *', limit: 20, queue: 'default' }],
    // Historique conservé (publications programmées exécutées, rappels CRM) : visible dans « Tâches planifiées »
    deleteJobOnComplete: false,
    // Tâches planifiées visibles dans le dashboard (publications programmées, rappels CRM) : statut, date, erreurs
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      labels: { singular: 'Tâche planifiée', plural: 'Tâches planifiées' },
      // Lecture seule pour l'équipe (création et exécution restent réservées au système)
      access: { ...defaultJobsCollection.access, read: ({ req }) => hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor', 'analyst') },
      admin: {
        ...(defaultJobsCollection.admin ?? {}),
        hidden: false,
        group: 'Hooked OS',
        description: 'Publications et dépublications programmées, rappels CRM : date prévue, exécution, erreurs. Exécution automatique chaque minute.',
      },
    }),
    shouldAutoRun: () => process.env.NEXT_PHASE !== 'phase-production-build' && process.env.JOBS_AUTORUN !== 'false',
  },
  plugins: [],
})
