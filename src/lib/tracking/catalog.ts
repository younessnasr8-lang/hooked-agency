/**
 * Marketing, Tracking & Scripts — catalogue commun (serveur et navigateur, sans secret).
 *
 * - PROVIDERS : intégrations natives par identifiant (format vérifié, catégorie de consentement, domaines CSP,
 *   variables d'environnement serveur attendues — seulement leur présence est lue, jamais leur valeur).
 * - DEFAULT_EVENTS : bibliothèque d'événements et correspondances GA4 / Google Ads / Meta / TikTok / LinkedIn.
 * - validateScript : contrôles avant activation d'un script (modèles validés, JavaScript libre réservé).
 *
 * Fichier pur (aucun import serveur) : testé par tests/unit/tracking.test.ts.
 */

export type ConsentCategory = 'necessary' | 'functional' | 'analytics' | 'marketing'
export type TrackingEnv = 'production' | 'staging' | 'local'
export const PRODUCTION_HOST = 'hookeddigitalagency.com'

/** Environnement déduit du domaine public : seul hookeddigitalagency.com est « production ». */
export function trackingEnv(siteUrl = process.env.NEXT_PUBLIC_SITE_URL || ''): TrackingEnv {
  try {
    const host = new URL(siteUrl).host
    if (host === PRODUCTION_HOST) return 'production'
    if (host.startsWith('staging.')) return 'staging'
    return 'local'
  } catch {
    return 'local'
  }
}

export type ProviderKey =
  | 'gtm'
  | 'ga4'
  | 'google-ads'
  | 'search-console'
  | 'meta'
  | 'tiktok'
  | 'linkedin'
  | 'microsoft-uet'
  | 'bing-indexnow'
  | 'clarity'
  | 'custom-scripts'
  | 'domain-verification'
  | 'consent-mode'

export type Provider = {
  key: ProviderKey
  label: string
  group: 'Google' | 'Publicité' | 'Microsoft' | 'Mesure' | 'Système'
  /** Libellé et format de l'identifiant public (null : pas d'identifiant). */
  idLabel: string | null
  idPattern: RegExp | null
  idExample?: string
  consent: ConsentCategory
  /** Peut être chargé par GTM (recommandé) ou directement par le site. */
  gtmCapable: boolean
  /** Domaines de scripts et de collecte (ajoutés à la CSP). */
  domains: string[]
  /** Variables d'environnement serveur (secrets ou réglages) : présence seulement. */
  serverEnv: string[]
  help: string
  docs?: string
}

export const PROVIDERS: Provider[] = [
  {
    key: 'gtm',
    label: 'Google Tag Manager',
    group: 'Google',
    idLabel: 'ID du conteneur',
    idPattern: /^GTM-[A-Z0-9]{4,10}$/,
    idExample: 'GTM-XXXXXXX',
    consent: 'analytics',
    gtmCapable: false,
    domains: ['www.googletagmanager.com'],
    serverEnv: [],
    help: 'Point central du tracking navigateur : GA4, Google Ads et les pixels publicitaires se configurent de préférence dans GTM. Sur le staging, utilisez un environnement GTM de test (gtm_auth / gtm_preview) ou un conteneur de test.',
    docs: 'https://tagassistant.google.com',
  },
  {
    key: 'ga4',
    label: 'Google Analytics 4',
    group: 'Google',
    idLabel: 'ID de mesure',
    idPattern: /^G-[A-Z0-9]{6,12}$/,
    idExample: 'G-XXXXXXXXXX',
    consent: 'analytics',
    gtmCapable: true,
    domains: ['www.google-analytics.com', '*.google-analytics.com', '*.analytics.google.com'],
    serverEnv: ['GA4_API_SECRET'],
    help: 'Recommandé : balise Google dans GTM. Événements serveur (Measurement Protocol) seulement avec GA4_API_SECRET, en production. Tests : GA4 → Administration → DebugView.',
  },
  {
    key: 'google-ads',
    label: 'Google Ads',
    group: 'Google',
    idLabel: 'ID de conversion',
    idPattern: /^AW-\d{6,12}$/,
    idExample: 'AW-123456789',
    consent: 'marketing',
    gtmCapable: true,
    domains: ['googleads.g.doubleclick.net', 'www.googleadservices.com', 'td.doubleclick.net', 'www.google.com'],
    serverEnv: [],
    help: 'Libellé de conversion « Lead » dans la configuration. GCLID / GBRAID / WBRAID conservés sur le lead pour l’import hors ligne des conversions qualifiées.',
  },
  {
    key: 'search-console',
    label: 'Google Search Console',
    group: 'Google',
    idLabel: 'Code de validation (google-site-verification)',
    idPattern: /^[A-Za-z0-9_-]{20,100}$/,
    consent: 'necessary',
    gtmCapable: false,
    domains: [],
    serverEnv: ['GSC_SERVICE_ACCOUNT_JSON', 'GSC_SITE_URL'],
    help: 'Balise meta de validation (facultative si la propriété est validée par DNS). API : compte de service (Indexation Manager).',
  },
  {
    key: 'meta',
    label: 'Meta Pixel et Conversions API',
    group: 'Publicité',
    idLabel: 'ID du Pixel',
    idPattern: /^\d{10,20}$/,
    consent: 'marketing',
    gtmCapable: true,
    domains: ['connect.facebook.net', 'www.facebook.com'],
    serverEnv: ['META_CAPI_TOKEN', 'META_CAPI_TEST_CODE'],
    help: 'Conversions API côté serveur avec le même event_id que le Pixel (déduplication). Tests : Gestionnaire d’événements → Tester les événements (META_CAPI_TEST_CODE).',
  },
  {
    key: 'tiktok',
    label: 'TikTok Pixel et Events API',
    group: 'Publicité',
    idLabel: 'ID du Pixel',
    idPattern: /^[A-Z0-9]{15,25}$/,
    consent: 'marketing',
    gtmCapable: true,
    domains: ['analytics.tiktok.com'],
    serverEnv: ['TIKTOK_EVENTS_TOKEN', 'TIKTOK_TEST_EVENT_CODE'],
    help: 'Events API côté serveur (préparée, simulation hors production). Tests : Gestionnaire d’événements TikTok → Tester les événements.',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn Insight Tag et Conversions API',
    group: 'Publicité',
    idLabel: 'Partner ID',
    idPattern: /^\d{4,10}$/,
    consent: 'marketing',
    gtmCapable: true,
    domains: ['snap.licdn.com', 'px.ads.linkedin.com'],
    serverEnv: ['LINKEDIN_CAPI_TOKEN'],
    help: 'Identifiants de conversion par événement dans la bibliothèque d’événements. Conversions API préparée (simulation hors production).',
  },
  {
    key: 'microsoft-uet',
    label: 'Microsoft Advertising (UET)',
    group: 'Microsoft',
    idLabel: 'ID de la balise UET',
    idPattern: /^\d{5,12}$/,
    consent: 'marketing',
    gtmCapable: true,
    domains: ['bat.bing.com'],
    serverEnv: [],
    help: 'Consent Mode Microsoft (ad_storage) appliqué automatiquement.',
  },
  {
    key: 'bing-indexnow',
    label: 'Bing Webmaster Tools et IndexNow',
    group: 'Microsoft',
    idLabel: 'Code de validation (msvalidate.01)',
    idPattern: /^[A-Fa-f0-9]{32}$/,
    consent: 'necessary',
    gtmCapable: false,
    domains: [],
    serverEnv: ['BING_WEBMASTER_API_KEY', 'INDEXNOW_KEY'],
    help: 'Balise meta de validation (inutile si le site est importé depuis Search Console). Soumissions : Indexation Manager.',
  },
  {
    key: 'clarity',
    label: 'Microsoft Clarity',
    group: 'Mesure',
    idLabel: 'ID du projet',
    idPattern: /^[a-z0-9]{8,12}$/,
    consent: 'analytics',
    gtmCapable: true,
    domains: ['www.clarity.ms', '*.clarity.ms', 'c.bing.com'],
    serverEnv: [],
    help: 'Enregistrements de sessions : masquage des champs de formulaire activé par défaut dans Clarity. Chargé seulement après accord « mesure ».',
  },
  {
    key: 'custom-scripts',
    label: 'Scripts personnalisés',
    group: 'Système',
    idLabel: null,
    idPattern: null,
    consent: 'necessary',
    gtmCapable: false,
    domains: [],
    serverEnv: [],
    help: 'Interrupteur général des scripts du gestionnaire de scripts (désactivé : aucun script personnalisé chargé).',
  },
  {
    key: 'domain-verification',
    label: 'Vérification des domaines',
    group: 'Système',
    idLabel: null,
    idPattern: null,
    consent: 'necessary',
    gtmCapable: false,
    domains: [],
    serverEnv: [],
    help: 'Balises meta de vérification (Meta, Pinterest, Yandex, Ahrefs…) : nom choisi dans une liste, valeur vérifiée.',
  },
  {
    key: 'consent-mode',
    label: 'Consent Mode V2',
    group: 'Système',
    idLabel: null,
    idPattern: null,
    consent: 'necessary',
    gtmCapable: false,
    domains: [],
    serverEnv: [],
    help: 'État par défaut « refusé » posé avant toute balise ; mise à jour selon le bandeau (mesure, publicité). Loi 09-08 : aucun cookie de mesure ou de publicité sans accord.',
  },
]

export const provider = (k: string) => PROVIDERS.find((p) => p.key === k)

/** Identifiant public valide pour ce fournisseur (null si vide ou invalide). */
export function validId(k: string, v?: string | null): string | null {
  const p = provider(k)
  const s = (v ?? '').trim()
  return p?.idPattern && s && p.idPattern.test(s) ? s : null
}

/** Paramètres d'environnement GTM (staging) : gtm_auth et gtm_preview. */
export const GTM_AUTH_RE = /^[A-Za-z0-9_-]{10,40}$/
export const GTM_PREVIEW_RE = /^env-\d{1,4}$/

/** Balises meta de vérification autorisées (nom → format de la valeur). */
export const VERIFICATION_META: Record<string, RegExp> = {
  'google-site-verification': /^[A-Za-z0-9_-]{20,100}$/,
  'msvalidate.01': /^[A-Fa-f0-9]{32}$/,
  'facebook-domain-verification': /^[a-z0-9]{20,40}$/,
  'p:domain_verify': /^[a-f0-9]{32}$/,
  'yandex-verification': /^[a-f0-9]{16}$/,
  'ahrefs-site-verification': /^[a-f0-9]{64}$/,
  'tiktok-developers-site-verification': /^[A-Za-z0-9]{20,64}$/,
}

// ---------------------------------------------------------------------------------------------------------------------
// Événements
// ---------------------------------------------------------------------------------------------------------------------

export type TriggerType = 'page_load' | 'page_type' | 'link_click' | 'css_click' | 'form_start' | 'form_success' | 'custom' | 'crm_stage'
export type EventDef = {
  key: string
  label: string
  description: string
  source: 'browser' | 'server' | 'crm'
  trigger: TriggerType
  triggerValue?: string
  ga4?: string
  meta?: string
  tiktok?: string
  isConversion: boolean
  countsAsLead: boolean
  enabled: boolean
}

/** Clics de contact : jamais comptés comme lead ni comme lead qualifié (règle de la direction). */
export const CONTACT_CLICKS = ['whatsapp_click', 'phone_click', 'email_click']

/**
 * Bibliothèque par défaut. Noms GA4 : événements recommandés « génération de leads » quand ils existent
 * (generate_lead, qualify_lead, close_convert_lead). Meta / TikTok : événements standard, sinon vide (pas d'envoi).
 */
export const DEFAULT_EVENTS: EventDef[] = [
  { key: 'page_view', label: 'PageView', description: 'Affichage d’une page (envoyé par la balise Google / les pixels eux-mêmes).', source: 'browser', trigger: 'page_load', ga4: 'page_view', meta: 'PageView', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'view_content', label: 'ViewContent', description: 'Consultation d’un contenu éditorial (article, étude de cas, ressource).', source: 'browser', trigger: 'page_type', triggerValue: 'post,case-study,page', ga4: 'view_content', meta: 'ViewContent', tiktok: 'ViewContent', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'service_view', label: 'Consultation d’un service', description: 'Page service ou service × ville.', source: 'browser', trigger: 'page_type', triggerValue: 'service,local-service', ga4: 'view_service', meta: 'ViewContent', tiktok: 'ViewContent', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'whatsapp_click', label: 'Clic WhatsApp', description: 'Intention de contact, jamais un lead qualifié.', source: 'browser', trigger: 'link_click', triggerValue: 'wa.me|whatsapp.com', ga4: 'whatsapp_click', meta: 'Contact', tiktok: 'Contact', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'phone_click', label: 'Clic téléphone', description: 'Lien tel: cliqué.', source: 'browser', trigger: 'link_click', triggerValue: '^tel:', ga4: 'phone_click', meta: 'Contact', tiktok: 'Contact', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'email_click', label: 'Clic e-mail', description: 'Lien mailto: cliqué.', source: 'browser', trigger: 'link_click', triggerValue: '^mailto:', ga4: 'email_click', meta: 'Contact', tiktok: 'Contact', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'form_start', label: 'FormStart', description: 'Première interaction avec un formulaire (une fois par formulaire).', source: 'browser', trigger: 'form_start', ga4: 'form_start', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'lead', label: 'Lead', description: 'Formulaire enregistré par le serveur (jamais sur un échec de validation, d’anti-robot ou de réseau).', source: 'browser', trigger: 'form_success', ga4: 'generate_lead', meta: 'Lead', tiktok: 'SubmitForm', isConversion: true, countsAsLead: true, enabled: true },
  { key: 'pricing_view', label: 'Consultation des tarifs', description: 'Page tarifs (index ou tarif d’un service). Intérêt commercial, jamais un lead.', source: 'browser', trigger: 'page_type', triggerValue: 'pricing', ga4: 'view_pricing', meta: 'ViewContent', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'audit_request', label: 'Demande d’audit', description: 'Formulaire enregistré depuis une page service d’audit (sous-ensemble de Lead, non compté deux fois).', source: 'browser', trigger: 'form_success', triggerValue: 'audit', ga4: 'request_audit', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'request_quote', label: 'RequestQuote', description: 'Demande de devis enregistrée depuis la page devis (sous-ensemble de Lead, non compté deux fois).', source: 'browser', trigger: 'form_success', triggerValue: 'quote', ga4: 'request_quote', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'schedule', label: 'Schedule', description: 'Rendez-vous fixé (étape CRM « Rendez-vous »).', source: 'crm', trigger: 'crm_stage', triggerValue: 'meeting', ga4: 'schedule', meta: 'Schedule', tiktok: '', isConversion: true, countsAsLead: false, enabled: true },
  { key: 'audit_start', label: 'AuditStart', description: 'Début d’un audit ou d’un outil de diagnostic.', source: 'browser', trigger: 'custom', triggerValue: 'audit_start', ga4: 'audit_start', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'audit_complete', label: 'AuditComplete', description: 'Audit terminé (résultat affiché).', source: 'browser', trigger: 'custom', triggerValue: 'audit_complete', ga4: 'audit_complete', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'tool_used', label: 'ToolUsed', description: 'Utilisation d’un outil gratuit (calculateur, générateur).', source: 'browser', trigger: 'custom', triggerValue: 'tool_used', ga4: 'tool_used', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'qualified_lead', label: 'QualifiedLead', description: 'Prospect qualifié par l’équipe (étape CRM « Qualifié »).', source: 'crm', trigger: 'crm_stage', triggerValue: 'qualified', ga4: 'qualify_lead', meta: 'QualifiedLead', tiktok: '', isConversion: true, countsAsLead: false, enabled: true },
  { key: 'opportunity', label: 'Opportunité', description: 'Proposition envoyée (étape CRM « Proposition »).', source: 'crm', trigger: 'crm_stage', triggerValue: 'proposal', ga4: 'working_lead', meta: '', tiktok: '', isConversion: false, countsAsLead: false, enabled: true },
  { key: 'converted_lead', label: 'ConvertedLead', description: 'Contrat signé (étape CRM « Gagné »).', source: 'crm', trigger: 'crm_stage', triggerValue: 'won', ga4: 'close_convert_lead', meta: 'Purchase', tiktok: '', isConversion: true, countsAsLead: false, enabled: true },
]

/** Anciens noms envoyés par le site (compatibilité) → clé de la bibliothèque. */
export const LEGACY_EVENT_ALIASES: Record<string, string> = {
  generate_lead: 'lead',
  appointment_booked: 'schedule',
}

export const EVENT_KEY_RE = /^[a-z][a-z0-9_]{1,39}$/
export const PARAM_NAME_RE = /^[a-z][a-z0-9_]{0,39}$/

/** Règles métier d'un événement (bloquantes). */
export function eventRuleErrors(e: { key: string; countsAsLead?: boolean | null; isConversion?: boolean | null; trigger?: string | null; triggerValue?: string | null }): string[] {
  const out: string[] = []
  if (!EVENT_KEY_RE.test(e.key)) out.push('Clé invalide (minuscules, chiffres, « _ », 2 à 40 caractères).')
  if (CONTACT_CLICKS.includes(e.key) && e.countsAsLead) out.push('Un clic de contact (WhatsApp, téléphone, e-mail) ne peut pas compter comme lead.')
  if (CONTACT_CLICKS.includes(e.key) && e.isConversion) out.push('Un clic de contact ne peut pas être une conversion principale : utilisez Lead ou QualifiedLead.')
  if (e.key === 'qualified_lead' && e.trigger !== 'crm_stage') out.push('QualifiedLead ne peut venir que d’une étape réelle du CRM.')
  if (e.key === 'converted_lead' && e.trigger !== 'crm_stage') out.push('ConvertedLead ne peut venir que d’une étape réelle du CRM.')
  if (e.trigger === 'link_click' && e.triggerValue) {
    try {
      new RegExp(e.triggerValue)
    } catch {
      out.push('Motif de lien invalide (expression régulière).')
    }
  }
  if (e.trigger === 'css_click' && e.triggerValue && !/^[A-Za-z0-9_\-#.\[\]="':\s>,*]{1,200}$/.test(e.triggerValue)) out.push('Sélecteur CSS refusé (caractères non autorisés).')
  return out
}

// ---------------------------------------------------------------------------------------------------------------------
// Scripts
// ---------------------------------------------------------------------------------------------------------------------

export type ScriptKind = 'meta-tag' | 'external-script' | 'json-ld' | 'inline-js' | 'html'
/** Types réservés au super-administrateur avec double authentification. */
export const FREE_CODE_KINDS: ScriptKind[] = ['inline-js', 'html']

/** Domaines autorisés pour les scripts externes (identiques à la CSP). */
export function allowedScriptDomains(): string[] {
  return [...new Set(PROVIDERS.flatMap((p) => p.domains).concat(['challenges.cloudflare.com', 'cdn.jsdelivr.net']))]
}
export function domainAllowed(host: string, list = allowedScriptDomains()): boolean {
  return list.some((d) => (d.startsWith('*.') ? host.endsWith(d.slice(1)) && host.length > d.length - 1 : host === d))
}

export type ScriptInput = {
  kind: ScriptKind
  code?: string | null
  src?: string | null
  metaName?: string | null
  metaContent?: string | null
  consentCategory?: ConsentCategory | null
}
export type ScriptReport = { blocking: string[]; warnings: string[] }

const MAX_CODE = 20_000

/** Contrôles avant activation. Bloquant = refus de la validation ; avertissement = affiché au validateur. */
export function validateScript(s: ScriptInput): ScriptReport {
  const blocking: string[] = []
  const warnings: string[] = []
  const code = (s.code ?? '').trim()
  switch (s.kind) {
    case 'meta-tag': {
      const name = (s.metaName ?? '').trim()
      const content = (s.metaContent ?? '').trim()
      if (!/^[a-zA-Z][a-zA-Z0-9:._-]{1,60}$/.test(name)) blocking.push('Nom de balise meta invalide.')
      if (!content || content.length > 300 || /[<>"`]/.test(content)) blocking.push('Valeur de balise meta invalide (300 caractères, sans < > " `).')
      const fmt = VERIFICATION_META[name]
      if (fmt && !fmt.test(content)) blocking.push(`Format inattendu pour ${name}.`)
      if (/^(refresh|set-cookie)$/i.test(name) || /^http-equiv/i.test(name)) blocking.push('Balise meta interdite.')
      break
    }
    case 'external-script': {
      let url: URL | null = null
      try {
        url = new URL((s.src ?? '').trim())
      } catch {
        blocking.push('Adresse du script invalide.')
      }
      if (url) {
        if (url.protocol !== 'https:') blocking.push('Le script doit être servi en HTTPS.')
        if (!domainAllowed(url.host)) blocking.push(`Domaine ${url.host} non autorisé (liste blanche = CSP). Ajoutez une intégration native ou demandez l’ajout du domaine au développeur.`)
      }
      break
    }
    case 'json-ld': {
      try {
        const j = JSON.parse(code)
        if (!j || typeof j !== 'object' || !('@context' in j || Array.isArray(j))) warnings.push('JSON-LD sans @context.')
      } catch {
        blocking.push('JSON-LD invalide.')
      }
      if (/<\/script/i.test(code)) blocking.push('« </script » interdit dans le JSON-LD.')
      break
    }
    case 'inline-js':
    case 'html': {
      if (!code) blocking.push('Code vide.')
      if (s.kind === 'inline-js' && /<\/?script/i.test(code)) blocking.push('Code JavaScript seul, sans balise <script>.')
      const rules: [RegExp, string, boolean][] = [
        [/\beval\s*\(/, 'eval() interdit.', true],
        [/\bnew\s+Function\s*\(/, 'new Function() interdit.', true],
        [/document\.write\s*\(/, 'document.write() interdit (bloque l’affichage).', true],
        [/javascript:/i, 'URL javascript: interdite.', true],
        [/<iframe/i, 'iframe interdite dans un script personnalisé.', true],
        [/\son[a-z]+\s*=/i, 'Gestionnaire d’événement en attribut (onclick=…) interdit.', true],
        [/localStorage|sessionStorage|document\.cookie/, 'Lecture ou écriture de stockage / cookies : vérifier le consentement.', false],
        [/\b(email|e-mail|phone|telephone|password|mot de passe)\b/i, 'Données personnelles possibles : aucun envoi aux plateformes sans accord.', false],
        [/fetch\s*\(|XMLHttpRequest|sendBeacon/, 'Requête réseau : le domaine doit être autorisé par la CSP.', false],
      ]
      for (const [re, msg, block] of rules) if (re.test(code)) (block ? blocking : warnings).push(msg)
      for (const m of code.matchAll(/src\s*=\s*["']?(https?:\/\/[^"'\s>]+)/gi)) {
        try {
          const h = new URL(m[1]).host
          if (!domainAllowed(h)) blocking.push(`Domaine ${h} non autorisé (CSP).`)
        } catch {
          blocking.push('Adresse de ressource invalide.')
        }
      }
      if (s.consentCategory === 'necessary') warnings.push('Code libre classé « nécessaire » : chargé sans consentement. À réserver aux scripts strictement techniques.')
      break
    }
  }
  if (code.length > MAX_CODE) blocking.push(`Code trop long (${MAX_CODE} caractères au maximum).`)
  return { blocking, warnings }
}

/** Empreinte du contenu exécutable d'un script : toute modification impose une nouvelle validation. */
export function scriptFingerprint(s: ScriptInput & { position?: string | null }): string {
  const raw = JSON.stringify([s.kind, s.code ?? '', s.src ?? '', s.metaName ?? '', s.metaContent ?? '', s.consentCategory ?? '', s.position ?? ''])
  let h = 2166136261
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(16).padStart(8, '0') + raw.length.toString(16)
}

/** Ciblage d'un script : chemins (préfixes, « * » en fin), langues, types de pages. Vide = tout. */
export function scriptMatches(
  s: { locales?: string[] | null; pageTypes?: string[] | null; pathInclude?: string | null; pathExclude?: string | null },
  ctx: { locale: string; pageType: string; path: string },
): boolean {
  if (s.locales?.length && !s.locales.includes(ctx.locale)) return false
  if (s.pageTypes?.length && !s.pageTypes.includes(ctx.pageType)) return false
  const lines = (v?: string | null) => (v ?? '').split('\n').map((x) => x.trim()).filter(Boolean)
  const hit = (pat: string) => (pat.endsWith('*') ? ctx.path.startsWith(pat.slice(0, -1)) : ctx.path === pat)
  const inc = lines(s.pathInclude)
  if (inc.length && !inc.some(hit)) return false
  if (lines(s.pathExclude).some(hit)) return false
  return true
}

/** Chemins privés : aucun script marketing, quelle que soit la configuration. */
export const PRIVATE_PATH_RE = /^\/(admin|api|securite|preview|_next)(\/|$)/

/** Fiches « événement » standard (créées par Hooked OS → Marketing & Tracking → Initialiser). */
export const DEFAULT_EVENT_DOCS = DEFAULT_EVENTS.map((e) => ({
  key: e.key,
  label: e.label,
  description: e.description,
  enabled: e.enabled,
  isConversion: e.isConversion,
  countsAsLead: e.countsAsLead,
  builtin: true,
  source: e.source,
  trigger: e.trigger,
  triggerValue: e.triggerValue ?? null,
  destinations: { ga4: e.ga4 || null, meta: e.meta || null, tiktok: e.tiktok || null, server: e.source === 'crm' && Boolean(e.meta) },
}))
