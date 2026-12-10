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
import { CaseStudies, Clients, Posts, Testimonials } from './collections/Proof'
import { Leads } from './collections/Leads'
import { Experts } from './collections/Experts'
import { Redirects } from './collections/Redirects'
import { Keywords } from './collections/Keywords'
import { SeoOpportunities } from './collections/SeoOpportunities'
import { CompetitorObservations, Competitors } from './collections/Competitors'
import { AiObservations, AiPrompts } from './collections/AiVisibility'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — Hooked OS' },
    components: { beforeDashboard: ['@/components/admin/Readiness#Readiness'] },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Services, Cities, Sectors, LocalServices, CaseStudies, Clients, Testimonials, Experts, Posts, Media, Leads, Keywords, SeoOpportunities, Competitors, CompetitorObservations, AiPrompts, AiObservations, Redirects, Users],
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
  plugins: [],
})
