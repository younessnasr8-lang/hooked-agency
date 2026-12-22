/**
 * Hooked OS — architecture de navigation (8 modules). Source unique pour la barre latérale, la recherche Ctrl+K,
 * le fil d'Ariane et la table de correspondance des routes (tests : chaque collection, global et vue existants
 * doit y figurer). Aucun lien vers une fonction absente : une entrée sans `href` est « prévue » et non cliquable.
 * Les écrans techniques sont des sous-entrées (`children`) : affichés sous leur rubrique quand elle est active,
 * trouvés par la recherche, jamais supprimés.
 */
import type { Role } from '@/access/roles'

export type NavStatus =
  /** Fonction en place */
  | 'live'
  /** Fonction en place, données vides tant qu'un accès externe n'est pas fourni */
  | 'credentials'
  /** Non implémentée : affichée comme prévue, jamais cliquable */
  | 'planned'

export type NavAccess =
  | { collection: string }
  | { global: string }
  | { roles: Role[] }
  | { superAdmin: true }

export type NavItem = {
  id: string
  label: string
  icon: string
  /** Route Payload (préfixe /admin) ou route de sécurité (/securite/...) ; absent si prévu */
  href?: string
  status?: NavStatus
  /** Précision affichée au survol (source de données, accès manquant…) */
  note?: string
  access?: NavAccess
  /** Ancienne route ou ancien libellé couvert par cette entrée (table de correspondance) */
  legacy?: string
  /** Autres chemins couverts par cette entrée (vues de détail) */
  also?: string[]
  /** Écrans rattachés (sous-menu affiché quand la rubrique ou l'un d'eux est actif) */
  children?: NavItem[]
}

export type NavGroup = { id: string; number: string; label: string; icon: string; items: NavItem[] }

const c = (slug: string, query = '') => `/admin/collections/${slug}${query}`
const g = (slug: string) => `/admin/globals/${slug}`
const where = (field: string, op: string, value: string) => `?where[${field}][${op}]=${encodeURIComponent(value)}`
const SEO: Role[] = ['admin', 'seo', 'analyst']
const SALES: Role[] = ['admin', 'sales', 'analyst']

export const NAV: NavGroup[] = [
  {
    id: 'overview',
    number: '01',
    label: 'Tableau de bord',
    icon: 'LayoutDashboard',
    items: [
      { id: 'dashboard', label: "Vue d'ensemble", icon: 'LayoutDashboard', href: '/admin', legacy: 'Tableau de bord exécutif' },
      { id: 'business', label: 'Performances commerciales', icon: 'ChartLine', href: '/admin#business', note: 'Section du tableau de bord : leads, pipeline, publicité' },
      { id: 'actions', label: 'Actions prioritaires', icon: 'ListChecks', href: '/admin/actions' },
      { id: 'monitoring', label: 'Alertes et recommandations', icon: 'Siren', href: '/admin/system#alertes', legacy: 'Supervision et alertes' },
      { id: 'activity', label: 'Activité récente', icon: 'History', href: '/admin/activity' },
    ],
  },
  {
    id: 'website',
    number: '02',
    label: 'Site web',
    icon: 'LayoutTemplate',
    items: [
      {
        id: 'all-pages',
        label: 'Toutes les pages',
        icon: 'FileStack',
        href: '/admin/pages',
        access: { roles: ['admin', 'seo', 'editor', 'analyst', 'translator'] },
        also: ['/admin/page'],
        note: 'Inventaire unique des pages publiques (hors articles) : URL, langues, SEO, GEO, indexation, priorité',
        legacy: 'Pages, Services, Villes, Secteurs, Services × villes',
        children: [
          { id: 'pages', label: 'Page Builder', icon: 'FileText', href: c('pages'), access: { collection: 'pages' }, legacy: 'Contenu → Pages' },
          { id: 'services', label: 'Services', icon: 'Briefcase', href: c('services'), access: { collection: 'services' } },
          { id: 'service-categories', label: 'Catégories de services', icon: 'FolderTree', href: c('service-categories'), access: { collection: 'service-categories' } },
          { id: 'cities', label: 'Villes', icon: 'MapPin', href: c('cities'), access: { collection: 'cities' } },
          { id: 'sectors', label: 'Secteurs', icon: 'Building2', href: c('sectors'), access: { collection: 'sectors' } },
          { id: 'local-services', label: 'Services × villes', icon: 'MapPin', href: c('local-services'), access: { collection: 'local-services' } },
          { id: 'coverage', label: 'Couverture services × villes', icon: 'Map', href: '/admin/coverage' },
          { id: 'coverage-decisions', label: 'Décisions de couverture', icon: 'ListChecks', href: c('coverage-decisions'), access: { collection: 'coverage-decisions' } },
        ],
      },
      {
        id: 'posts',
        label: 'Articles',
        icon: 'Newspaper',
        href: c('posts'),
        access: { collection: 'posts' },
        children: [
          { id: 'post-categories', label: "Catégories d'articles", icon: 'Tags', href: c('post-categories'), access: { collection: 'post-categories' } },
          { id: 'drafts', label: 'Brouillons et relectures', icon: 'FilePen', href: c('posts', where('_status', 'equals', 'draft')), access: { collection: 'posts' } },
          { id: 'calendar', label: 'Calendrier éditorial', icon: 'CalendarDays', href: c('payload-jobs', `${where('completedAt', 'exists', 'false')}&sort=waitUntil`), access: { collection: 'payload-jobs' }, note: 'Publications et dépublications programmées à venir' },
        ],
      },
      {
        id: 'media',
        label: 'Médiathèque',
        icon: 'Image',
        href: c('media'),
        access: { collection: 'media' },
        children: [
          { id: 'media-optimization', label: 'Optimisation des médias', icon: 'ImageUp', href: '/admin/media-optimization', access: { roles: ['admin', 'seo', 'editor'] } },
          { id: 'media-settings', label: 'Réglages des médias', icon: 'SlidersHorizontal', href: g('media-settings'), access: { global: 'media-settings' } },
        ],
      },
      {
        id: 'navigation',
        label: 'Menus et navigation',
        icon: 'Menu',
        href: g('navigation'),
        access: { global: 'navigation' },
        legacy: 'Navigation et méga-menu + Pied de page',
        children: [{ id: 'footer', label: 'Pied de page', icon: 'PanelBottom', href: `${g('navigation')}#footer`, note: 'Onglet « Pied de page » de Menus et navigation', access: { global: 'navigation' } }],
      },
      {
        id: 'ui-texts',
        label: 'Contenus et sections globales',
        icon: 'Type',
        href: g('ui-texts'),
        access: { global: 'ui-texts' },
        legacy: 'Rubriques « Textes — … »',
        children: [
          { id: 'ui-texts-pages', label: 'Textes — services, villes, secteurs', icon: 'Type', href: g('ui-texts-pages'), access: { global: 'ui-texts-pages' } },
          { id: 'ui-texts-forms', label: 'Textes — formulaires et tarifs', icon: 'Type', href: g('ui-texts-forms'), access: { global: 'ui-texts-forms' } },
          { id: 'ui-texts-resources', label: 'Textes — blog, outils, ressources', icon: 'Type', href: g('ui-texts-resources'), access: { global: 'ui-texts-resources' } },
          { id: 'ui-texts-cases', label: 'Textes — études de cas et divers', icon: 'Type', href: g('ui-texts-cases'), access: { global: 'ui-texts-cases' } },
          { id: 'home-expertise', label: 'Accueil — expertises illustrées', icon: 'LayoutTemplate', href: g('home-expertise'), access: { global: 'home-expertise' } },
          { id: 'faqs', label: 'FAQ partagées', icon: 'CircleHelp', href: c('faqs'), access: { collection: 'faqs' } },
        ],
      },
      {
        id: 'translations',
        label: 'Traductions',
        icon: 'Languages',
        href: '/admin/translations',
        legacy: 'Traductions, Glossaire et Mémoire de traduction',
        children: [
          { id: 'glossary', label: 'Glossaire', icon: 'BookOpen', href: c('glossary'), access: { collection: 'glossary' } },
          { id: 'translation-memory', label: 'Mémoire de traduction', icon: 'Database', href: c('translation-memory'), access: { collection: 'translation-memory' } },
        ],
      },
      { id: 'pricing-offers', label: 'Tarifs et offres', icon: 'BadgeDollarSign', href: c('pricing-offers'), access: { collection: 'pricing-offers' } },
      {
        id: 'page-templates',
        label: 'Modèles de pages',
        icon: 'LayoutTemplate',
        href: c('page-templates'),
        access: { collection: 'page-templates' },
        children: [{ id: 'content-tools', label: 'Import et export', icon: 'ArrowUpDown', href: '/admin/content-tools' }],
      },
    ],
  },
  {
    id: 'seo',
    number: '03',
    label: 'SEO & GEO',
    icon: 'Search',
    items: [
      { id: 'seo-dashboard', label: 'Tableau de bord SEO', icon: 'Gauge', href: '/admin/intelligence', legacy: 'SEO Intelligence' },
      {
        id: 'keywords',
        label: 'Recherche de mots-clés',
        icon: 'KeyRound',
        href: c('keywords'),
        access: { collection: 'keywords' },
        legacy: 'Mots-clés et File de recherche',
        children: [{ id: 'keyword-research', label: 'File de recherche', icon: 'ListChecks', href: c('keyword-research'), access: { collection: 'keyword-research' } }],
      },
      { id: 'seo-opportunities', label: 'Opportunités SEO', icon: 'Lightbulb', href: c('seo-opportunities'), access: { collection: 'seo-opportunities' } },
      {
        id: 'competitors',
        label: 'Concurrence',
        icon: 'Swords',
        href: c('competitors'),
        access: { collection: 'competitors' },
        legacy: 'Concurrents et Relevés concurrents',
        children: [{ id: 'competitor-observations', label: 'Relevés concurrents', icon: 'Eye', href: c('competitor-observations'), access: { collection: 'competitor-observations' } }],
      },
      { id: 'backlinks', label: 'Backlinks', icon: 'Link2', status: 'planned', note: 'Aucune source de backlinks connectée (outil payant non autorisé) : non implémenté' },
      {
        id: 'linking',
        label: 'Maillage interne',
        icon: 'Network',
        href: '/admin/linking',
        access: { roles: SEO },
        legacy: 'Maillage interne et Registre des liens',
        children: [{ id: 'internal-links', label: 'Registre des liens internes', icon: 'Link2', href: c('internal-links'), access: { collection: 'internal-links' } }],
      },
      {
        id: 'indexation-dashboard',
        label: 'Indexation',
        icon: 'FileStack',
        href: '/admin/indexation',
        access: { roles: SEO },
        legacy: 'Indexation Manager',
        children: [
          { id: 'index-urls', label: 'Inventaire des URL', icon: 'FileStack', href: c('index-urls'), access: { collection: 'index-urls' } },
          { id: 'sitemaps', label: 'Surveillance des sitemaps', icon: 'Map', href: c('index-urls', `?sort=-sitemapLastmod`), access: { collection: 'index-urls' } },
          { id: 'google-status', label: "Statut d'indexation Google", icon: 'Globe', href: c('index-urls', where('googleStatus', 'not_equals', 'indexed')), access: { collection: 'index-urls' } },
          { id: 'gsc-audit', label: 'Audit du rapport Search Console', icon: 'ListChecks', href: c('index-urls', where('auditAction', 'exists', 'true')), access: { collection: 'index-urls' }, note: 'Diagnostic des URL non indexées : motif, action, demande d’indexation' },
          { id: 'index-errors', label: "Erreurs d'indexation", icon: 'TriangleAlert', href: c('index-urls', where('blockingIssues', 'greater_than', '0')), access: { collection: 'index-urls' } },
          { id: 'indexnow', label: 'Soumissions IndexNow', icon: 'Send', href: c('index-submissions', where('engine', 'equals', 'indexnow')), access: { collection: 'index-submissions' } },
          { id: 'index-history', label: 'Historique des soumissions', icon: 'Clock', href: c('index-submissions'), access: { collection: 'index-submissions' } },
        ],
      },
      {
        id: 'search-console',
        label: 'Search Console',
        icon: 'Globe',
        href: '/admin/search-console',
        access: { roles: SEO },
        note: 'Performances réelles par page, service, ville, langue et pays (connexion OAuth en attente)',
        children: [
          { id: 'gsc', label: 'Données Search Console (lignes)', icon: 'Globe', href: c('search-performance', where('source', 'equals', 'gsc')), access: { collection: 'search-performance' } },
          { id: 'gsc-connection', label: 'État de la connexion', icon: 'Database', href: g('search-console-connection'), access: { global: 'search-console-connection' } },
          { id: 'bing', label: 'Performances Bing', icon: 'Globe', href: c('search-performance', where('source', 'equals', 'bing')), status: 'credentials', note: 'Clé API Bing Webmaster non configurée ; import CSV possible', access: { collection: 'search-performance' } },
        ],
      },
      {
        id: 'geo-dashboard',
        label: 'Visibilité IA',
        icon: 'Radar',
        href: '/admin/geo',
        legacy: 'GEO Intelligence',
        children: [
          { id: 'ai-observations', label: 'Relevés des moteurs IA (mesures)', icon: 'FileSearch', href: c('ai-observations'), access: { collection: 'ai-observations' }, note: 'Relevé manuel (API payantes non autorisées)' },
          { id: 'ai-citations', label: 'Citations et mentions', icon: 'Quote', href: c('ai-observations', where('hookedMentioned', 'equals', 'true')), access: { collection: 'ai-observations' } },
          { id: 'ai-referrals', label: 'Trafic depuis les IA', icon: 'Send', href: c('ai-traffic', where('kind', 'equals', 'referral')), access: { collection: 'ai-traffic' } },
          { id: 'ai-bots', label: 'Robots IA', icon: 'Bot', href: c('ai-traffic', where('kind', 'equals', 'bot')), access: { collection: 'ai-traffic' } },
          { id: 'geo-opportunities', label: 'Opportunités GEO', icon: 'Lightbulb', href: '/admin/geo#mentions' },
        ],
      },
      { id: 'ai-prompts', label: 'Prompts GEO', icon: 'MessageSquareText', href: c('ai-prompts'), access: { collection: 'ai-prompts' }, note: 'Prompts candidats et prompts suivis' },
      { id: 'technical-seo', label: 'Audits techniques', icon: 'Wrench', href: '/admin/seo-tools', legacy: 'SEO technique et automatisations' },
      { id: 'pagespeed', label: 'PageSpeed', icon: 'Zap', href: c('performance-audits'), status: 'credentials', note: 'Clé API PageSpeed non configurée', access: { collection: 'performance-audits' } },
      { id: 'redirects', label: 'Redirections', icon: 'ArrowRightLeft', href: c('redirects'), access: { collection: 'redirects' } },
      { id: 'seo-bulk', label: 'Éditeur SEO en masse', icon: 'Layers', href: '/admin/seo-bulk' },
    ],
  },
  {
    id: 'authority',
    number: '04',
    label: 'Portfolio & Autorité',
    icon: 'Award',
    items: [
      {
        id: 'portfolio',
        label: 'Réalisations',
        icon: 'GalleryHorizontalEnd',
        href: c('portfolio-projects'),
        access: { collection: 'portfolio-projects' },
        legacy: 'Portfolio, Validation et Droits',
        children: [
          { id: 'portfolio-review', label: 'Validation du portfolio', icon: 'CheckCheck', href: '/admin/portfolio-review', access: { roles: ['admin', 'seo', 'editor'] } },
          { id: 'videos', label: 'Vidéos YouTube', icon: 'Film', href: c('videos'), access: { collection: 'videos' } },
          { id: 'drive-assets', label: 'Inventaire Google Drive', icon: 'FolderOpen', href: c('drive-assets'), access: { collection: 'drive-assets' } },
        ],
      },
      { id: 'case-studies', label: 'Études de cas', icon: 'Award', href: c('case-studies'), access: { collection: 'case-studies' } },
      {
        id: 'clients',
        label: 'Clients et références',
        icon: 'Handshake',
        href: c('clients'),
        access: { collection: 'clients' },
        legacy: 'Références clients et Logos clients',
        children: [{ id: 'client-logos', label: 'Logos clients', icon: 'Image', href: c('clients', where('logo', 'exists', 'true')), access: { collection: 'clients' } }],
      },
      {
        id: 'reviews',
        label: 'Avis et témoignages',
        icon: 'Star',
        href: c('reviews'),
        access: { collection: 'reviews' },
        legacy: 'Avis clients et Avis Google',
        children: [
          { id: 'testimonials', label: 'Témoignages', icon: 'Quote', href: c('testimonials'), access: { collection: 'testimonials' } },
          { id: 'google-reviews', label: 'Avis Google — connexion', icon: 'Star', href: '/admin/google-reviews', access: { collection: 'reviews' } },
          { id: 'google-business-state', label: 'Avis Google — état technique', icon: 'Database', href: g('google-business'), access: { global: 'google-business' } },
        ],
      },
      { id: 'experts', label: 'Équipe et experts', icon: 'UserCheck', href: c('experts'), access: { collection: 'experts' } },
      {
        id: 'portfolio-pending',
        label: 'Droits de publication',
        icon: 'FileBadge',
        href: c('portfolio-projects', where('publication', 'equals', 'pending')),
        access: { collection: 'portfolio-projects' },
        children: [{ id: 'proof-files', label: 'Fichiers de preuve', icon: 'FileBadge', href: c('proof-files'), access: { collection: 'proof-files' } }],
      },
    ],
  },
  {
    id: 'crm',
    number: '05',
    label: 'CRM & Ventes',
    icon: 'Users',
    items: [
      { id: 'leads', label: 'Leads', icon: 'Inbox', href: c('leads'), access: { collection: 'leads' } },
      { id: 'pipeline', label: 'Pipeline commercial', icon: 'SquareKanban', href: '/admin/pipeline', access: { roles: SALES } },
      {
        id: 'lead-tasks',
        label: 'Tâches et relances',
        icon: 'ListTodo',
        href: c('lead-tasks'),
        access: { collection: 'lead-tasks' },
        legacy: 'Tâches commerciales et Relances',
        children: [{ id: 'follow-ups', label: 'Relances à faire', icon: 'BellRing', href: c('lead-tasks', `${where('done', 'equals', 'false')}&sort=dueAt`), access: { collection: 'lead-tasks' } }],
      },
      { id: 'attribution', label: 'Attribution des conversions', icon: 'Route', href: '/admin/attribution', access: { roles: SALES } },
      { id: 'sales-report', label: 'Reporting commercial', icon: 'ChartColumn', href: '/admin/attribution#reporting', access: { roles: SALES } },
    ],
  },
  {
    id: 'marketing',
    number: '06',
    label: 'Marketing & Tracking',
    icon: 'Megaphone',
    items: [
      {
        id: 'tracking-dashboard',
        label: 'Tableau de bord marketing',
        icon: 'Gauge',
        href: '/admin/tracking',
        children: [{ id: 'ad-spend', label: 'Dépenses publicitaires', icon: 'Wallet', href: c('ad-spend'), access: { collection: 'ad-spend' } }],
      },
      {
        id: 'tracking-integrations',
        label: 'Intégrations et plateformes',
        icon: 'PlugZap',
        href: c('tracking-integrations'),
        access: { collection: 'tracking-integrations' },
        note: 'Google Ads, Meta, TikTok, LinkedIn, GA4 : état réel de chaque connexion',
        children: [
          { id: 'gtm', label: 'Google Tag Manager', icon: 'Tags', href: c('tracking-integrations', where('key', 'equals', 'gtm')), access: { collection: 'tracking-integrations' } },
          { id: 'ga4', label: 'Analytics (GA4)', icon: 'ChartColumn', href: c('tracking-integrations', where('key', 'equals', 'ga4')), status: 'credentials', note: 'Identifiant GA4 non configuré', access: { collection: 'tracking-integrations' } },
          { id: 'google-ads', label: 'Google Ads', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'google-ads')), status: 'credentials', note: 'Compte Google Ads non connecté', access: { collection: 'tracking-integrations' } },
          { id: 'meta', label: 'Meta Ads et CAPI', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'meta')), status: 'credentials', note: 'Pixel et jeton CAPI non configurés', access: { collection: 'tracking-integrations' } },
          { id: 'tiktok', label: 'TikTok Ads', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'tiktok')), status: 'credentials', note: 'Pixel TikTok non configuré', access: { collection: 'tracking-integrations' } },
          { id: 'linkedin', label: 'LinkedIn Ads', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'linkedin')), status: 'credentials', note: 'Insight Tag non configuré', access: { collection: 'tracking-integrations' } },
          { id: 'consent', label: 'Consentement et coupure d’urgence', icon: 'ShieldCheck', href: g('tracking-control'), access: { global: 'tracking-control' } },
        ],
      },
      {
        id: 'tracking-events',
        label: 'Événements et conversions',
        icon: 'CircleDot',
        href: c('tracking-events'),
        access: { collection: 'tracking-events' },
        children: [
          { id: 'tracking-scripts', label: 'Scripts de suivi', icon: 'Code', href: c('tracking-scripts'), access: { collection: 'tracking-scripts' } },
          { id: 'tracking-logs', label: 'Journal du tracking', icon: 'ScrollText', href: c('tracking-logs'), access: { collection: 'tracking-logs' } },
        ],
      },
    ],
  },
  {
    id: 'ai',
    number: '07',
    label: 'Agents IA & Automatisations',
    icon: 'Bot',
    items: [
      { id: 'ai-director', label: 'AI Director', icon: 'Bot', href: '/admin/agents' },
      { id: 'agents', label: 'Agents spécialisés', icon: 'Users', href: '/admin/agents#agents' },
      {
        id: 'workflows',
        label: 'Tâches planifiées',
        icon: 'Workflow',
        href: c('payload-jobs'),
        access: { collection: 'payload-jobs' },
        children: [{ id: 'integration-runs', label: "Exécutions d'intégrations", icon: 'PlugZap', href: c('integration-runs'), access: { collection: 'integration-runs' } }],
      },
      { id: 'approvals', label: "Centre d'approbation", icon: 'CheckCheck', href: '/admin/actions#approbations' },
      { id: 'automation-logs', label: 'Historique des exécutions', icon: 'History', href: c('automation-logs'), access: { collection: 'automation-logs' } },
      { id: 'recommendations', label: 'Recommandations', icon: 'Lightbulb', href: '/admin/actions#recommandations' },
    ],
  },
  {
    id: 'settings',
    number: '08',
    label: 'Paramètres & Sécurité',
    icon: 'Settings',
    items: [
      { id: 'site-settings', label: 'Paramètres généraux', icon: 'Settings', href: g('site-settings'), access: { global: 'site-settings' } },
      { id: 'site-config', label: 'Configuration du site', icon: 'SlidersHorizontal', href: '/admin/system#configuration' },
      { id: 'users', label: 'Utilisateurs', icon: 'UserCog', href: c('users'), access: { collection: 'users' } },
      { id: 'roles', label: 'Rôles et permissions', icon: 'KeyRound', href: '/admin/content-tools#roles' },
      { id: 'languages', label: 'Langues', icon: 'Languages', href: '/admin/system#langues' },
      { id: 'integrations-config', label: 'Intégrations', icon: 'PlugZap', href: '/admin/tracking' },
      {
        id: 'security-dashboard',
        label: 'Sécurité',
        icon: 'ShieldCheck',
        href: '/admin/security',
        access: { superAdmin: true },
        legacy: 'Security Center',
        children: [
          { id: '2fa', label: 'Double authentification', icon: 'Fingerprint', href: '/securite/2fa' },
          { id: 'recovery-codes', label: 'Codes de secours', icon: 'LifeBuoy', href: '/securite/2fa?action=codes-secours' },
          { id: 'security-events', label: 'Événements de sécurité', icon: 'ScanEye', href: c('security-events'), access: { superAdmin: true } },
          { id: 'auth-logs', label: "Journal d'authentification", icon: 'LogIn', href: c('security-events', `?where[type][in]=login-success,login-failed,login-locked,login-rate-limited,logout,2fa-success,2fa-failed`), access: { superAdmin: true } },
        ],
      },
      { id: 'backups', label: 'Sauvegardes', icon: 'Archive', href: '/admin/system#sauvegardes', access: { roles: ['admin'] } },
      {
        id: 'system-info',
        label: 'Informations système',
        icon: 'Server',
        href: '/admin/system#systeme',
        children: [{ id: 'system', label: 'Santé du système', icon: 'HeartPulse', href: '/admin/system' }],
      },
      { id: 'tech-logs', label: 'Journaux techniques', icon: 'ScrollText', href: c('automation-logs', '?sort=-createdAt'), access: { collection: 'automation-logs' } },
      { id: 'preferences', label: "Préférences de l'application", icon: 'UserCog', href: '/admin/account' },
    ],
  },
]

/** Collections et globals techniques de Payload, sans écran de gestion propre (utilisés en interne). */
export const INTERNAL_ENTITIES = [
  'payload-kv',
  'payload-locked-documents',
  'payload-preferences',
  'payload-migrations',
  'payload-query-presets',
  'payload-jobs-stats',
]

/** Vues personnalisées de Hooked OS (clé de configuration → chemin), y compris les nouvelles vues de la refonte. */
export const OS_VIEWS: Record<string, string> = {
  intelligence: '/intelligence',
  seoTools: '/seo-tools',
  translations: '/translations',
  seoBulk: '/seo-bulk',
  contentTools: '/content-tools',
  securityCenter: '/security',
  coverage: '/coverage',
  geo: '/geo',
  indexation: '/indexation',
  searchConsole: '/search-console',
  tracking: '/tracking',
  system: '/system',
  actions: '/actions',
  activity: '/activity',
  pipeline: '/pipeline',
  attribution: '/attribution',
  linking: '/linking',
  mediaOptimization: '/media-optimization',
  portfolioReview: '/portfolio-review',
  agents: '/agents',
  googleReviews: '/google-reviews',
  pageManager: '/pages',
  pageEditor: '/page',
}

/** Vues de détail (ouvertes depuis une liste, sans entrée propre dans le menu). */
export const DETAIL_VIEWS = ['/page']

/** Toutes les entrées d'un groupe, sous-entrées comprises (recherche, fil d'Ariane, tests). */
export const flatItems = (grp: NavGroup): NavItem[] => grp.items.flatMap((i) => [i, ...(i.children ?? [])])
/** Rubrique parente d'une sous-entrée (ou l'entrée elle-même). */
export const parentOf = (grp: NavGroup, id: string): NavItem | undefined => grp.items.find((i) => i.id === id || i.children?.some((ch) => ch.id === id))

type NavUser = { roles?: string[] | null } | null | undefined
type Perms = {
  collections?: Record<string, { read?: boolean } | undefined>
  globals?: Record<string, { read?: boolean } | undefined>
}

/** Une entrée est visible si l'utilisateur a le droit de lecture correspondant (mêmes règles que les écrans). */
export function canSee(item: NavItem, user: NavUser, perms: Perms): boolean {
  const roles = user?.roles ?? []
  const a = item.access
  if (!a) return true
  if ('superAdmin' in a) return roles.includes('super-admin')
  if ('roles' in a) return roles.includes('super-admin') || a.roles.some((r) => roles.includes(r))
  if ('collection' in a) return Boolean(perms.collections?.[a.collection]?.read)
  return Boolean(perms.globals?.[a.global]?.read)
}

/** Filtre récursif : une rubrique invisible dont une sous-entrée est visible remonte cette sous-entrée. */
function filterItems(items: NavItem[], keep: (i: NavItem) => boolean): NavItem[] {
  const out: NavItem[] = []
  for (const i of items) {
    const kids = (i.children ?? []).filter(keep)
    if (keep(i)) out.push({ ...i, children: kids.length ? kids : undefined })
    else out.push(...kids)
  }
  return out
}

export function visibleNav(user: NavUser, perms: Perms): NavGroup[] {
  return NAV.map((grp) => ({ ...grp, items: filterItems(grp.items, (i) => canSee(i, user, perms)) })).filter((grp) => grp.items.length)
}

/** Identifiants des entrées visibles : seule donnée transmise au navigateur (le menu est reconstruit côté client). */
export const visibleIds = (user: NavUser, perms: Perms): string[] => visibleNav(user, perms).flatMap(flatItems).map((i) => i.id)

/** Menu filtré à partir des identifiants autorisés (calculés côté serveur avec les permissions réelles). */
export function navFromIds(ids: readonly string[]): NavGroup[] {
  const allowed = new Set(ids)
  return NAV.map((grp) => ({ ...grp, items: filterItems(grp.items, (i) => allowed.has(i.id)) })).filter((grp) => grp.items.length)
}

const safeDecode = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

/** Entrée la plus spécifique correspondant à l'URL courante (barre latérale active, fil d'Ariane). */
export function matchRoute(pathname: string, search = '', hash = ''): { group: NavGroup; item: NavItem; parent: NavItem } | null {
  let best: { group: NavGroup; item: NavItem; parent: NavItem; score: number } | null = null
  const here = pathname.replace(/\/$/, '') || '/admin'
  for (const group of NAV)
    for (const parent of group.items)
      for (const item of [parent, ...(parent.children ?? [])]) {
        if (!item.href) continue
        for (const a of item.also ?? [])
          if (here === a || here.startsWith(`${a}/`)) {
            const score = a.length * 10 + 4
            if (!best || score > best.score) best = { group, item, parent, score }
          }
        const [beforeHash, anchor = ''] = item.href.split('#')
        const [path, query = ''] = beforeHash!.split('?')
        const p = path!.replace(/\/$/, '')
        const exact = here === p
        const prefix = p !== '/admin' && here.startsWith(`${p}/`)
        if (!exact && !prefix) continue
        // un filtre de requête correspond seulement si l'URL le contient ; une ancre seulement si elle est présente
        const wanted = decodeURIComponent(query)
        const q = !wanted ? 0 : safeDecode(search).includes(wanted) ? 3 : -1
        const h = !anchor ? 0 : hash === `#${anchor}` ? 2 : -1
        const score = p.length * 10 + (exact ? 5 : 0) + q + h
        if (!best || score > best.score) best = { group, item, parent, score }
      }
  return best && { group: best.group, item: best.item, parent: best.parent }
}
