import { gscServiceAccount } from '../google/serviceAccount'
/**
 * Registre des intégrations SEO / GEO. Fonctionne sans abonnement payant : chaque source peut être alimentée
 * par import CSV / Excel. Les connecteurs API ne s'activent que si leurs identifiants sont présents dans les
 * variables d'environnement (jamais dans le CMS ni dans Git). Aucun appel payant sans autorisation explicite.
 */
export type IntegrationKey =
  | 'gsc'
  | 'bing'
  | 'ga4'
  | 'pagespeed'
  | 'keyword-planner'
  | 'ahrefs'
  | 'semrush'
  | 'dataforseo'
  | 'openai'
  | 'gemini'
  | 'perplexity'
  | 'anthropic'
  | 'copilot'
  | 'google-ai'

export type IntegrationDef = {
  key: IntegrationKey
  name: string
  category: 'search' | 'analytics' | 'performance' | 'keywords' | 'backlinks' | 'geo'
  env: string[]
  pricing: 'free' | 'free-quota' | 'paid'
  quota: string
  importCsv: boolean
  /** Appels payants : bloqués tant que la variable d'autorisation n'est pas à true */
  spendGuard?: string
  /** Identifiant lu ailleurs que dans une variable (gsc : fichier de clé monté en lecture seule) */
  credentialCheck?: 'gsc'
  note: string
}

export const INTEGRATIONS: IntegrationDef[] = [
  {
    key: 'gsc',
    name: 'Google Search Console',
    category: 'search',
    env: [],
    credentialCheck: 'gsc',
    pricing: 'free',
    quota: 'API gratuite (quotas Google)',
    importCsv: true,
    note: 'Clics, impressions, CTR et positions par requête et par page. Import CSV des exports « Performances » possible.',
  },
  {
    key: 'bing',
    name: 'Bing Webmaster Tools',
    category: 'search',
    env: ['BING_WEBMASTER_API_KEY', 'BING_SITE_URL'],
    pricing: 'free',
    quota: 'API gratuite',
    importCsv: true,
    note: 'Requêtes et pages Bing (alimente aussi Copilot). Import CSV possible.',
  },
  {
    key: 'ga4',
    name: 'Google Analytics 4',
    category: 'analytics',
    env: ['GA4_PROPERTY_ID', 'GSC_SERVICE_ACCOUNT_JSON'],
    pricing: 'free',
    quota: 'API Data gratuite',
    importCsv: false,
    note: 'Mesure côté site via GTM/GA4 après consentement ; reporting API à brancher.',
  },
  {
    key: 'pagespeed',
    name: 'PageSpeed Insights',
    category: 'performance',
    env: [],
    pricing: 'free',
    quota: 'Gratuit (clé PAGESPEED_API_KEY facultative)',
    importCsv: false,
    note: 'Core Web Vitals (LCP, INP, CLS) des URL publiques — utilisable dès que le staging est en ligne.',
  },
  {
    key: 'keyword-planner',
    name: 'Google Keyword Planner',
    category: 'keywords',
    env: [],
    pricing: 'free',
    quota: 'Exports manuels',
    importCsv: true,
    note: 'Exports CSV importés (22 255 mots-clés à ce jour) ; volumes en fourchettes Google.',
  },
  {
    key: 'ahrefs',
    name: 'Ahrefs',
    category: 'backlinks',
    env: ['AHREFS_API_KEY'],
    pricing: 'paid',
    quota: 'Plan gratuit : DR public uniquement',
    importCsv: true,
    spendGuard: 'AHREFS_PAID_ENABLED',
    note: 'Pas d’abonnement : imports CSV (mots-clés, backlinks) acceptés. Aucun achat sans autorisation.',
  },
  {
    key: 'semrush',
    name: 'Semrush',
    category: 'keywords',
    env: ['SEMRUSH_API_KEY'],
    pricing: 'paid',
    quota: 'Payant',
    importCsv: true,
    spendGuard: 'SEMRUSH_PAID_ENABLED',
    note: 'Imports CSV acceptés ; API désactivée sans autorisation.',
  },
  {
    key: 'dataforseo',
    name: 'DataForSEO',
    category: 'keywords',
    env: ['DATAFORSEO_LOGIN', 'DATAFORSEO_PASSWORD'],
    pricing: 'paid',
    quota: 'Paiement à l’usage',
    importCsv: false,
    spendGuard: 'DATAFORSEO_PAID_ENABLED',
    note: 'SERP et volumes à l’usage ; désactivé sans autorisation de dépense.',
  },
  {
    key: 'openai',
    name: 'OpenAI (ChatGPT)',
    category: 'geo',
    env: ['OPENAI_API_KEY'],
    pricing: 'paid',
    quota: 'Paiement à l’usage',
    importCsv: false,
    spendGuard: 'GEO_API_ENABLED',
    note: 'Suivi GEO via API officielle (résultats distincts des relevés manuels de l’interface publique).',
  },
  {
    key: 'gemini',
    name: 'Google Gemini',
    category: 'geo',
    env: ['GEMINI_API_KEY'],
    pricing: 'free-quota',
    quota: 'Quota gratuit puis payant',
    importCsv: false,
    spendGuard: 'GEO_API_ENABLED',
    note: 'Suivi GEO via API officielle.',
  },
  {
    key: 'perplexity',
    name: 'Perplexity',
    category: 'geo',
    env: ['PERPLEXITY_API_KEY'],
    pricing: 'paid',
    quota: 'Paiement à l’usage',
    importCsv: false,
    spendGuard: 'GEO_API_ENABLED',
    note: 'API Sonar avec sources citées.',
  },
  {
    key: 'anthropic',
    name: 'Anthropic (Claude)',
    category: 'geo',
    env: ['ANTHROPIC_API_KEY'],
    pricing: 'paid',
    quota: 'Paiement à l’usage',
    importCsv: false,
    spendGuard: 'GEO_API_ENABLED',
    note: 'Suivi GEO via API officielle.',
  },
  {
    key: 'copilot',
    name: 'Microsoft Copilot',
    category: 'geo',
    env: [],
    pricing: 'free',
    quota: 'Pas d’API de suivi autorisée',
    importCsv: false,
    note: 'Relevés manuels de l’interface publique uniquement (méthode « interface publique »).',
  },
  {
    key: 'google-ai',
    name: 'Google AI Overviews / AI Mode',
    category: 'geo',
    env: [],
    pricing: 'free',
    quota: 'Pas d’API officielle',
    importCsv: false,
    note: 'Relevés manuels uniquement ; aucune automatisation de scraping.',
  },
]

export type IntegrationStatus =
  'connected' | 'configured' | 'manual' | 'not-configured' | 'blocked-spend' | 'error'

export function staticStatus(
  d: IntegrationDef,
  env: NodeJS.ProcessEnv = process.env,
): IntegrationStatus {
  if (!d.env.length && !d.credentialCheck) return 'manual'
  if (d.credentialCheck === 'gsc') return gscServiceAccount() ? 'configured' : 'not-configured'
  const has = d.env.every((v) => Boolean(env[v]))
  if (!has) return 'not-configured'
  if (d.spendGuard && env[d.spendGuard] !== 'true') return 'blocked-spend'
  return 'configured'
}
