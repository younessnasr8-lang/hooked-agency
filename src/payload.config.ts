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
import { CaseStudies, Clients, PostCategories, Posts, Testimonials } from './collections/Proof'
import { Leads } from './collections/Leads'
import { Experts } from './collections/Experts'
import { Redirects } from './collections/Redirects'
import { Keywords } from './collections/Keywords'
import { SeoOpportunities } from './collections/SeoOpportunities'
import { Pages } from './collections/Pages'
import { withPublishGuard } from './lib/publishGuard'
import { PageTemplates } from './collections/PageTemplates'
import { AdSpend, LeadTasks } from './collections/Crm'
import { sendCrmReminders } from './lib/crm/reminders'
import { IntegrationRuns, PerformanceAudits, SearchPerformance } from './collections/Intelligence'
import { InternalLinks } from './collections/InternalLinks'
import { Faqs, PricingOffers, Reviews } from './collections/Business'
import { CompetitorObservations, Competitors } from './collections/Competitors'
import { AiObservations, AiPrompts } from './collections/AiVisibility'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'
import { seoEndpoints, withSeoAutomation } from './lib/seoAutomation'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — Hooked OS' },
    components: {
      beforeDashboard: ['@/components/admin/Readiness#Readiness'],
      beforeNavLinks: ['@/components/admin/IntelligenceNavLink#IntelligenceNavLink', '@/components/admin/IntelligenceNavLink#SeoToolsNavLink'],
      views: {
        intelligence: { Component: '@/components/admin/IntelligenceView#IntelligenceView', path: '/intelligence' },
        seoTools: { Component: '@/components/admin/SeoToolsView#SeoToolsView', path: '/seo-tools' },
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: withSeoAutomation(withPublishGuard([Pages, PageTemplates, Faqs, PricingOffers, Reviews, Services, Cities, Sectors, LocalServices, CaseStudies, Clients, Testimonials, Experts, Posts, PostCategories, Media, Leads, LeadTasks, AdSpend, Keywords, SeoOpportunities, Competitors, CompetitorObservations, InternalLinks, SearchPerformance, PerformanceAudits, IntegrationRuns, AiPrompts, AiObservations, Redirects, Users])),
  endpoints: seoEndpoints,
  globals: [SiteSettings],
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
  jobs: {
    tasks: [
      {
        slug: 'crmReminders',
        label: 'Rappels CRM',
        schedule: [{ cron: '0 * * * *', queue: 'default' }],
        handler: async ({ req }) => ({ output: await sendCrmReminders(req.payload) }),
      },
    ],
    autoRun: [{ cron: '* * * * *', limit: 20, queue: 'default' }],
    shouldAutoRun: () => process.env.NEXT_PHASE !== 'phase-production-build' && process.env.JOBS_AUTORUN !== 'false',
  },
  plugins: [],
})
