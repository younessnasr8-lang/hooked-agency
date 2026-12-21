/**
 * Hooked OS — architecture de navigation (12 groupes). Source unique pour la barre latérale, la recherche Ctrl+K,
 * le fil d'Ariane et la table de correspondance des routes (tests : chaque collection, global et vue existants
 * doit y figurer). Aucun lien vers une fonction absente : une entrée sans `href` est « prévue » et non cliquable.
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
    label: "Vue d'ensemble",
    icon: 'LayoutDashboard',
    items: [
      { id: 'dashboard', label: 'Tableau de bord exécutif', icon: 'LayoutDashboard', href: '/admin', legacy: 'Dashboard Payload + tableau d’avancement (Readiness)' },
      { id: 'business', label: 'Performance business', icon: 'ChartLine', href: '/admin#business', note: 'Section du tableau de bord : leads, pipeline, publicité' },
      { id: 'system', label: 'Santé du système', icon: 'HeartPulse', href: '/admin/system', legacy: 'Tableau d’avancement (Readiness)' },
      { id: 'actions', label: 'Actions prioritaires', icon: 'ListChecks', href: '/admin/actions' },
      { id: 'activity', label: 'Activité récente', icon: 'History', href: '/admin/activity' },
    ],
  },
  {
    id: 'crm',
    number: '02',
    label: 'CRM & Ventes',
    icon: 'Users',
    items: [
      { id: 'leads', label: 'Leads', icon: 'Inbox', href: c('leads'), access: { collection: 'leads' }, legacy: 'CRM → Leads' },
      { id: 'pipeline', label: 'Pipeline commercial', icon: 'SquareKanban', href: '/admin/pipeline', access: { roles: SALES }, legacy: 'Panneau CRM en tête de la liste des leads' },
      { id: 'lead-tasks', label: 'Tâches commerciales', icon: 'ListTodo', href: c('lead-tasks'), access: { collection: 'lead-tasks' }, legacy: 'CRM → Tâches' },
      { id: 'follow-ups', label: 'Relances à faire', icon: 'BellRing', href: c('lead-tasks', `${where('done', 'equals', 'false')}&sort=dueAt`), access: { collection: 'lead-tasks' } },
      { id: 'attribution', label: 'Attribution des conversions', icon: 'Route', href: '/admin/attribution', access: { roles: SALES } },
      { id: 'sales-report', label: 'Reporting commercial', icon: 'ChartColumn', href: '/admin/attribution#reporting', access: { roles: SALES } },
    ],
  },
  {
    id: 'seo',
    number: '03',
    label: 'SEO Intelligence',
    icon: 'Search',
    items: [
      { id: 'seo-dashboard', label: 'Tableau de bord SEO', icon: 'Gauge', href: '/admin/intelligence', legacy: 'Lien « SEO & GEO Intelligence »' },
      { id: 'keywords', label: 'Mots-clés', icon: 'KeyRound', href: c('keywords'), access: { collection: 'keywords' }, legacy: 'Intelligence SEO / GEO → Mots-clés' },
      { id: 'keyword-research', label: 'File de recherche', icon: 'ListChecks', href: c('keyword-research'), access: { collection: 'keyword-research' }, note: 'Combinaisons à mesurer : requêtes candidates FR/EN/AR, export Keyword Planner' },
      { id: 'seo-opportunities', label: 'Opportunités SEO', icon: 'Lightbulb', href: c('seo-opportunities'), access: { collection: 'seo-opportunities' } },
      { id: 'competitors', label: 'Concurrents', icon: 'Swords', href: c('competitors'), access: { collection: 'competitors' } },
      { id: 'competitor-observations', label: 'Relevés concurrents', icon: 'Eye', href: c('competitor-observations'), access: { collection: 'competitor-observations' } },
      { id: 'search-console', label: 'Search Console (FR · EN · AR)', icon: 'Globe', href: '/admin/search-console', access: { roles: SEO }, note: 'Performances réelles par page, service, ville, langue et pays ; cannibalisation ; recommandations' },
      { id: 'gsc', label: 'Données Search Console (lignes)', icon: 'Globe', href: c('search-performance', where('source', 'equals', 'gsc')), access: { collection: 'search-performance' } },
      { id: 'gsc-connection', label: 'Search Console — état de la connexion', icon: 'Database', href: g('search-console-connection'), access: { global: 'search-console-connection' }, note: 'Lecture seule (aucun secret affiché)' },
      { id: 'bing', label: 'Performances Bing', icon: 'Globe', href: c('search-performance', where('source', 'equals', 'bing')), status: 'credentials', note: 'Clé API Bing Webmaster non configurée ; import CSV possible', access: { collection: 'search-performance' } },
      { id: 'coverage', label: 'Couverture services × villes', icon: 'Map', href: '/admin/coverage', legacy: 'Lien « Couverture »' },
      { id: 'coverage-decisions', label: 'Décisions de couverture', icon: 'ListChecks', href: c('coverage-decisions'), access: { collection: 'coverage-decisions' }, note: 'Motif de chaque combinaison différée ou consolidée' },
      { id: 'linking', label: 'Maillage interne', icon: 'Network', href: '/admin/linking', access: { roles: SEO } },
      { id: 'internal-links', label: 'Registre des liens internes', icon: 'Link2', href: c('internal-links'), access: { collection: 'internal-links' } },
      { id: 'technical-seo', label: 'SEO technique et automatisations', icon: 'Wrench', href: '/admin/seo-tools', legacy: 'Lien « Automatisations SEO / GEO »' },
      { id: 'pagespeed', label: 'Audits PageSpeed', icon: 'Zap', href: c('performance-audits'), status: 'credentials', note: 'Clé API PageSpeed non configurée', access: { collection: 'performance-audits' } },
      { id: 'seo-bulk', label: 'Éditeur SEO en masse', icon: 'Layers', href: '/admin/seo-bulk', legacy: 'Lien « SEO en masse »' },
      { id: 'redirects', label: 'Redirections', icon: 'ArrowRightLeft', href: c('redirects'), access: { collection: 'redirects' }, legacy: 'Administration → Redirections' },
    ],
  },
  {
    id: 'geo',
    number: '04',
    label: 'GEO Intelligence',
    icon: 'Sparkles',
    items: [
      { id: 'geo-dashboard', label: 'Visibilité dans les IA', icon: 'Radar', href: '/admin/geo', legacy: 'Lien « GEO »' },
      { id: 'ai-prompts', label: 'Prompts IA', icon: 'MessageSquareText', href: c('ai-prompts'), access: { collection: 'ai-prompts' } },
      { id: 'ai-observations', label: 'Relevés des moteurs IA', icon: 'FileSearch', href: c('ai-observations'), access: { collection: 'ai-observations' }, note: 'Relevé manuel (API payantes non autorisées)' },
      { id: 'ai-citations', label: 'Citations et mentions', icon: 'Quote', href: c('ai-observations', where('hookedMentioned', 'equals', 'true')), access: { collection: 'ai-observations' } },
      { id: 'ai-referrals', label: 'Trafic depuis les IA', icon: 'Send', href: c('ai-traffic', where('kind', 'equals', 'referral')), access: { collection: 'ai-traffic' } },
      { id: 'ai-bots', label: 'Robots IA', icon: 'Bot', href: c('ai-traffic', where('kind', 'equals', 'bot')), access: { collection: 'ai-traffic' }, legacy: 'Intelligence → Trafic IA' },
      { id: 'geo-opportunities', label: 'Opportunités GEO', icon: 'Lightbulb', href: '/admin/geo#mentions', note: 'Réponses sans mention de Hooked, issues des relevés' },
    ],
  },
  {
    id: 'indexation',
    number: '05',
    label: 'Indexation Manager',
    icon: 'FileStack',
    items: [
      { id: 'indexation-dashboard', label: "Tableau de bord d'indexation", icon: 'Gauge', href: '/admin/indexation', access: { roles: SEO }, legacy: 'Lien « Indexation »' },
      { id: 'index-urls', label: 'Inventaire des URL', icon: 'FileStack', href: c('index-urls'), access: { collection: 'index-urls' } },
      { id: 'sitemaps', label: 'Surveillance des sitemaps', icon: 'Map', href: c('index-urls', `?sort=-sitemapLastmod`), access: { collection: 'index-urls' } },
      { id: 'google-status', label: "Statut d'indexation Google", icon: 'Globe', href: c('index-urls', where('googleStatus', 'not_equals', 'indexed')), access: { collection: 'index-urls' } },
      { id: 'indexnow', label: 'Soumissions IndexNow', icon: 'Send', href: c('index-submissions', where('engine', 'equals', 'indexnow')), access: { collection: 'index-submissions' } },
      { id: 'index-history', label: 'Historique des soumissions', icon: 'Clock', href: c('index-submissions'), access: { collection: 'index-submissions' } },
      { id: 'index-errors', label: "Erreurs d'indexation", icon: 'TriangleAlert', href: c('index-urls', where('blockingIssues', 'greater_than', '0')), access: { collection: 'index-urls' } },
    ],
  },
  {
    id: 'marketing',
    number: '06',
    label: 'Marketing & Tracking',
    icon: 'Megaphone',
    items: [
      { id: 'tracking-dashboard', label: 'Tableau de bord marketing', icon: 'Gauge', href: '/admin/tracking', legacy: 'Lien « Marketing & Tracking »' },
      { id: 'tracking-integrations', label: 'Intégrations', icon: 'PlugZap', href: c('tracking-integrations'), access: { collection: 'tracking-integrations' } },
      { id: 'gtm', label: 'Google Tag Manager', icon: 'Tags', href: c('tracking-integrations', where('key', 'equals', 'gtm')), access: { collection: 'tracking-integrations' } },
      { id: 'ga4', label: 'GA4', icon: 'ChartColumn', href: c('tracking-integrations', where('key', 'equals', 'ga4')), status: 'credentials', note: 'Identifiant GA4 non configuré', access: { collection: 'tracking-integrations' } },
      { id: 'google-ads', label: 'Google Ads', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'google-ads')), status: 'credentials', note: 'Compte Google Ads non connecté', access: { collection: 'tracking-integrations' } },
      { id: 'meta', label: 'Meta Ads et CAPI', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'meta')), status: 'credentials', note: 'Pixel et jeton CAPI non configurés', access: { collection: 'tracking-integrations' } },
      { id: 'tiktok', label: 'TikTok Ads', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'tiktok')), status: 'credentials', note: 'Pixel TikTok non configuré', access: { collection: 'tracking-integrations' } },
      { id: 'linkedin', label: 'LinkedIn Ads', icon: 'Target', href: c('tracking-integrations', where('key', 'equals', 'linkedin')), status: 'credentials', note: 'Insight Tag non configuré', access: { collection: 'tracking-integrations' } },
      { id: 'tracking-scripts', label: 'Scripts de suivi', icon: 'Code', href: c('tracking-scripts'), access: { collection: 'tracking-scripts' } },
      { id: 'tracking-events', label: 'Événements de conversion', icon: 'CircleDot', href: c('tracking-events'), access: { collection: 'tracking-events' } },
      { id: 'ad-spend', label: 'Dépenses publicitaires', icon: 'Wallet', href: c('ad-spend'), access: { collection: 'ad-spend' }, legacy: 'CRM → Dépenses publicitaires' },
      { id: 'consent', label: 'Consentement et coupure d’urgence', icon: 'ShieldCheck', href: g('tracking-control'), access: { global: 'tracking-control' } },
      { id: 'tracking-logs', label: 'Journal du tracking', icon: 'ScrollText', href: c('tracking-logs'), access: { collection: 'tracking-logs' } },
    ],
  },
  {
    id: 'website',
    number: '07',
    label: 'Site & Page Builder',
    icon: 'LayoutTemplate',
    items: [
      { id: 'pages', label: 'Pages', icon: 'FileText', href: c('pages'), access: { collection: 'pages' }, legacy: 'Contenu → Pages' },
      { id: 'page-templates', label: 'Modèles de page', icon: 'LayoutTemplate', href: c('page-templates'), access: { collection: 'page-templates' } },
      { id: 'services', label: 'Services', icon: 'Briefcase', href: c('services'), access: { collection: 'services' }, legacy: 'Pages commerciales → Services' },
      { id: 'service-categories', label: 'Catégories de services', icon: 'FolderTree', href: c('service-categories'), access: { collection: 'service-categories' } },
      { id: 'cities', label: 'Villes', icon: 'MapPin', href: c('cities'), access: { collection: 'cities' } },
      { id: 'sectors', label: 'Secteurs', icon: 'Building2', href: c('sectors'), access: { collection: 'sectors' } },
      { id: 'local-services', label: 'Pages service × ville', icon: 'MapPin', href: c('local-services'), access: { collection: 'local-services' } },
      { id: 'faqs', label: 'FAQ', icon: 'CircleHelp', href: c('faqs'), access: { collection: 'faqs' } },
      { id: 'pricing-offers', label: 'Tarifs et offres', icon: 'BadgeDollarSign', href: c('pricing-offers'), access: { collection: 'pricing-offers' } },
      { id: 'navigation', label: 'Navigation et méga-menu', icon: 'Menu', href: g('navigation'), access: { global: 'navigation' }, legacy: 'Réglages du site → Menus et pied de page' },
      { id: 'footer', label: 'Pied de page', icon: 'PanelBottom', href: g('navigation'), note: 'Onglet « Pied de page » de Navigation et méga-menu', access: { global: 'navigation' } },
      { id: 'ui-texts', label: 'Textes — accueil, menus, CTA', icon: 'Type', href: g('ui-texts'), access: { global: 'ui-texts' } },
      { id: 'ui-texts-pages', label: 'Textes — services, villes, secteurs', icon: 'Type', href: g('ui-texts-pages'), access: { global: 'ui-texts-pages' } },
      { id: 'ui-texts-forms', label: 'Textes — formulaires et tarifs', icon: 'Type', href: g('ui-texts-forms'), access: { global: 'ui-texts-forms' } },
      { id: 'ui-texts-resources', label: 'Textes — blog, outils, ressources', icon: 'Type', href: g('ui-texts-resources'), access: { global: 'ui-texts-resources' } },
      { id: 'ui-texts-cases', label: 'Textes — études de cas et divers', icon: 'Type', href: g('ui-texts-cases'), access: { global: 'ui-texts-cases' } },
    ],
  },
  {
    id: 'content',
    number: '08',
    label: 'Content Studio',
    icon: 'Newspaper',
    items: [
      { id: 'posts', label: 'Articles', icon: 'Newspaper', href: c('posts'), access: { collection: 'posts' }, legacy: 'Contenus → Articles' },
      { id: 'post-categories', label: "Catégories d'articles", icon: 'Tags', href: c('post-categories'), access: { collection: 'post-categories' } },
      { id: 'calendar', label: 'Calendrier éditorial', icon: 'CalendarDays', href: c('payload-jobs', `${where('completedAt', 'exists', 'false')}&sort=waitUntil`), access: { collection: 'payload-jobs' }, note: 'Publications et dépublications programmées à venir' },
      { id: 'drafts', label: 'Brouillons et relectures', icon: 'FilePen', href: c('posts', where('_status', 'equals', 'draft')), access: { collection: 'posts' } },
      { id: 'media', label: 'Médiathèque', icon: 'Image', href: c('media'), access: { collection: 'media' } },
      { id: 'media-optimization', label: 'Optimisation des médias', icon: 'ImageUp', href: '/admin/media-optimization', access: { roles: ['admin', 'seo', 'editor'] }, note: 'Qualité, dimensions, métadonnées FR/EN/AR, doublons, traitement en masse' },
      { id: 'media-settings', label: 'Réglages des médias', icon: 'SlidersHorizontal', href: g('media-settings'), access: { global: 'media-settings' } },
      { id: 'translations', label: 'Traductions', icon: 'Languages', href: '/admin/translations', legacy: 'Lien « Traductions »' },
      { id: 'glossary', label: 'Glossaire', icon: 'BookOpen', href: c('glossary'), access: { collection: 'glossary' } },
      { id: 'translation-memory', label: 'Mémoire de traduction', icon: 'Database', href: c('translation-memory'), access: { collection: 'translation-memory' } },
      { id: 'content-tools', label: 'Import et export', icon: 'ArrowUpDown', href: '/admin/content-tools', legacy: 'Lien « Outils de contenu »' },
    ],
  },
  {
    id: 'authority',
    number: '09',
    label: 'Autorité & Réputation',
    icon: 'Award',
    items: [
      { id: 'case-studies', label: 'Études de cas', icon: 'Award', href: c('case-studies'), access: { collection: 'case-studies' }, legacy: 'Preuves → Études de cas' },
      { id: 'clients', label: 'Références clients', icon: 'Handshake', href: c('clients'), access: { collection: 'clients' } },
      { id: 'client-logos', label: 'Logos clients', icon: 'Image', href: c('clients', where('logo', 'exists', 'true')), access: { collection: 'clients' } },
      { id: 'testimonials', label: 'Témoignages', icon: 'Quote', href: c('testimonials'), access: { collection: 'testimonials' } },
      { id: 'reviews', label: 'Avis clients', icon: 'Star', href: c('reviews'), access: { collection: 'reviews' }, legacy: 'Preuves & réputation → Avis' },
      { id: 'google-reviews', label: 'Avis Google — connexion', icon: 'Star', href: '/admin/google-reviews', access: { collection: 'reviews' }, note: 'API Google Business Profile : état, synchronisation, journal (accès API en attente d’approbation)' },
      { id: 'google-business-state', label: 'Avis Google — état technique', icon: 'Database', href: g('google-business'), access: { global: 'google-business' }, note: 'Lecture seule : note officielle, dernière synchronisation (aucun secret affiché)' },
      { id: 'experts', label: 'Experts', icon: 'UserCheck', href: c('experts'), access: { collection: 'experts' } },
      { id: 'proof-files', label: 'Fichiers de preuve', icon: 'FileBadge', href: c('proof-files'), access: { collection: 'proof-files' } },
      { id: 'portfolio', label: 'Portfolio', icon: 'GalleryHorizontalEnd', href: c('portfolio-projects'), access: { collection: 'portfolio-projects' }, note: 'Projets réalisés : publiés seulement si le travail est confirmé et la publication autorisée' },
      { id: 'portfolio-review', label: 'Validation du portfolio', icon: 'CheckCheck', href: '/admin/portfolio-review', access: { roles: ['admin', 'seo', 'editor'] }, note: 'Tableau de validation : visuels présents et manquants, attribution, droits, contenus sensibles, traductions, pages réellement rendues' },
      { id: 'home-expertise', label: 'Accueil — expertises illustrées', icon: 'LayoutTemplate', href: g('home-expertise'), access: { global: 'home-expertise' }, note: 'Huit blocs d’expertise : ordre, textes, projets, visuels, liens' },
      { id: 'portfolio-pending', label: 'Droits à valider', icon: 'FileBadge', href: c('portfolio-projects', where('publication', 'equals', 'pending')), access: { collection: 'portfolio-projects' }, note: 'Validation des droits à l’unité ou en masse (sélection → Modifier)' },
      { id: 'videos', label: 'Vidéos YouTube', icon: 'Film', href: c('videos'), access: { collection: 'videos' }, note: 'Vidéos, Shorts et playlists hébergés sur YouTube (aucun fichier vidéo sur le serveur)' },
      { id: 'drive-assets', label: 'Inventaire Google Drive', icon: 'FolderOpen', href: c('drive-assets'), access: { collection: 'drive-assets' }, note: 'Lecture seule ; import de versions optimisées, originaux conservés dans le Drive' },
      { id: 'brand-reputation', label: 'Réputation de la marque', icon: 'ShieldAlert', status: 'planned', note: 'Veille des mentions de la marque : non implémentée' },
    ],
  },
  {
    id: 'ai',
    number: '10',
    label: 'Agents IA & Automatisations',
    icon: 'Bot',
    items: [
      { id: 'ai-director', label: 'AI Director', icon: 'Bot', href: '/admin/agents' },
      { id: 'agents', label: 'Agents spécialisés', icon: 'Users', href: '/admin/agents#agents' },
      { id: 'workflows', label: 'Tâches planifiées', icon: 'Workflow', href: c('payload-jobs'), access: { collection: 'payload-jobs' }, legacy: 'Hooked OS → Tâches planifiées' },
      { id: 'automation-logs', label: "Historique d'exécution", icon: 'History', href: c('automation-logs'), access: { collection: 'automation-logs' }, legacy: 'Hooked OS → Journal' },
      { id: 'recommendations', label: 'Recommandations', icon: 'Lightbulb', href: '/admin/actions#recommandations' },
      { id: 'approvals', label: "Centre d'approbation", icon: 'CheckCheck', href: '/admin/actions#approbations' },
      { id: 'integration-runs', label: "Exécutions d'intégrations", icon: 'PlugZap', href: c('integration-runs'), access: { collection: 'integration-runs' } },
      { id: 'monitoring', label: 'Supervision et alertes', icon: 'Siren', href: '/admin/system#alertes' },
    ],
  },
  {
    id: 'security',
    number: '11',
    label: 'Security Center',
    icon: 'Shield',
    items: [
      { id: 'security-dashboard', label: 'Tableau de bord sécurité', icon: 'ShieldCheck', href: '/admin/security', access: { superAdmin: true }, legacy: 'Lien « Security Center »' },
      { id: 'users', label: 'Utilisateurs', icon: 'UserCog', href: c('users'), access: { collection: 'users' }, legacy: 'Administration → Utilisateurs' },
      { id: 'roles', label: 'Rôles et permissions', icon: 'KeyRound', href: '/admin/content-tools#roles' },
      { id: '2fa', label: 'Double authentification', icon: 'Fingerprint', href: '/securite/2fa' },
      { id: 'recovery-codes', label: 'Codes de secours', icon: 'LifeBuoy', href: '/securite/2fa?action=codes-secours' },
      { id: 'security-events', label: 'Événements de sécurité', icon: 'ScanEye', href: c('security-events'), access: { superAdmin: true } },
      { id: 'auth-logs', label: "Journal d'authentification", icon: 'LogIn', href: c('security-events', `?where[type][in]=login-success,login-failed,login-locked,login-rate-limited,logout,2fa-success,2fa-failed`), access: { superAdmin: true } },
      { id: 'backups', label: 'État des sauvegardes', icon: 'Archive', href: '/admin/system#sauvegardes', access: { roles: ['admin'] } },
    ],
  },
  {
    id: 'settings',
    number: '12',
    label: 'Paramètres',
    icon: 'Settings',
    items: [
      { id: 'site-settings', label: 'Paramètres généraux', icon: 'Settings', href: g('site-settings'), access: { global: 'site-settings' }, legacy: 'Administration → Paramètres du site' },
      { id: 'site-config', label: 'Configuration du site', icon: 'SlidersHorizontal', href: '/admin/system#configuration' },
      { id: 'languages', label: 'Langues', icon: 'Languages', href: '/admin/system#langues' },
      { id: 'preferences', label: "Préférences de l'application", icon: 'UserCog', href: '/admin/account' },
      { id: 'integrations-config', label: 'Configuration des intégrations', icon: 'PlugZap', href: '/admin/tracking' },
      { id: 'system-info', label: 'Informations système', icon: 'Server', href: '/admin/system#systeme' },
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
}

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

export function visibleNav(user: NavUser, perms: Perms): NavGroup[] {
  return NAV.map((grp) => ({ ...grp, items: grp.items.filter((i) => canSee(i, user, perms)) })).filter((grp) => grp.items.length)
}

/** Identifiants des entrées visibles : seule donnée transmise au navigateur (le menu est reconstruit côté client). */
export const visibleIds = (user: NavUser, perms: Perms): string[] => visibleNav(user, perms).flatMap((g) => g.items.map((i) => i.id))

/** Menu filtré à partir des identifiants autorisés (calculés côté serveur avec les permissions réelles). */
export function navFromIds(ids: readonly string[]): NavGroup[] {
  const allowed = new Set(ids)
  return NAV.map((grp) => ({ ...grp, items: grp.items.filter((i) => allowed.has(i.id)) })).filter((grp) => grp.items.length)
}

const safeDecode = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

/** Entrée la plus spécifique correspondant à l'URL courante (barre latérale active, fil d'Ariane). */
export function matchRoute(pathname: string, search = ''): { group: NavGroup; item: NavItem } | null {
  let best: { group: NavGroup; item: NavItem; score: number } | null = null
  const here = pathname.replace(/\/$/, '') || '/admin'
  for (const group of NAV)
    for (const item of group.items) {
      if (!item.href) continue
      const [path, query = ''] = item.href.split('#')[0]!.split('?')
      const p = path!.replace(/\/$/, '')
      const exact = here === p
      const prefix = p !== '/admin' && here.startsWith(`${p}/`)
      if (!exact && !prefix) continue
      // un filtre de requête correspond seulement si l'URL le contient ; une entrée sans ancre l'emporte à égalité
      const wanted = decodeURIComponent(query)
      const q = !wanted ? 0 : safeDecode(search).includes(wanted) ? 3 : -1
      const score = p.length * 10 + (exact ? 5 : 0) + q + (item.href.includes('#') ? -1 : 0)
      if (!best || score > best.score) best = { group, item, score }
    }
  return best && { group: best.group, item: best.item }
}
