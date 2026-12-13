import { APIError, type CollectionBeforeChangeHook, type CollectionConfig, type PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import {
  FREE_CODE_KINDS,
  PROVIDERS,
  VERIFICATION_META,
  eventRuleErrors,
  provider,
  scriptFingerprint,
  validateScript,
  type ScriptKind,
} from '../lib/tracking/catalog'
import { invalidateTrackingCache } from '../lib/tracking/cache'
import { canEditTracking, canReadTracking, strongAdmin, strongSuperAdmin, userOf } from '../lib/tracking/guard'
import { logTracking } from '../lib/tracking/log'
import { trackingEndpoints } from '../lib/tracking/endpoints'
import { logSecurityEvent } from '../lib/security/events'

/**
 * Hooked OS → Marketing, Tracking & Scripts.
 * - tracking-integrations : une fiche par intégration native (identifiants publics uniquement, jamais de secret) ;
 * - tracking-scripts : scripts administrables (modèles validés ; JavaScript / HTML libre = super-admin + 2FA) ;
 * - tracking-events : bibliothèque d'événements et correspondances par plateforme ;
 * - tracking-logs : tests, événements serveur, modifications, coupures d'urgence, session de test.
 * Historique et restauration : versions Payload (50 par fiche). Tableau de bord : /admin/tracking.
 */
const deny = () => false
const isAdminReq = ({ req }: { req: PayloadRequest }) => canEditTracking(req)
const readReq = ({ req }: { req: PayloadRequest }) => canReadTracking(req)
const who = (req: PayloadRequest) => (userOf(req) as { email?: string } | null)?.email ?? 'système'

const PAGE_TYPES = [
  { label: 'Accueil', value: 'home' },
  { label: 'Service', value: 'service' },
  { label: 'Service × ville', value: 'local-service' },
  { label: 'Ville', value: 'city' },
  { label: 'Secteur', value: 'sector' },
  { label: 'Page éditoriale', value: 'page' },
  { label: 'Article', value: 'post' },
  { label: 'Blog (liste)', value: 'blog' },
  { label: 'Étude de cas', value: 'case-study' },
  { label: 'Devis / contact', value: 'quote' },
  { label: 'Outils', value: 'tools' },
  { label: 'Autre page système', value: 'system' },
]
export const TRACKING_PAGE_TYPES = PAGE_TYPES.map((p) => p.value)

const CONSENT = [
  { label: 'Nécessaire (sans consentement)', value: 'necessary' },
  { label: 'Fonctionnel', value: 'functional' },
  { label: 'Mesure d’audience (analytics)', value: 'analytics' },
  { label: 'Publicité (marketing)', value: 'marketing' },
]
const ENVS = [
  { label: 'Staging (test)', value: 'staging' },
  { label: 'Production', value: 'production' },
]

/** Résumé des champs modifiés (noms seulement : les valeurs peuvent contenir du code). */
function changedFields(doc: Record<string, unknown>, prev?: Record<string, unknown> | null): string[] {
  if (!prev) return ['création']
  const skip = new Set(['updatedAt', 'createdAt', 'id', 'lastCheckAt', 'lastCheckMessage', 'status', 'checks', 'fingerprint'])
  return Object.keys(doc).filter((k) => !skip.has(k) && JSON.stringify(doc[k]) !== JSON.stringify(prev[k]))
}

// ---------------------------------------------------------------------------------------------------------------------

export const TrackingIntegrations: CollectionConfig = {
  slug: 'tracking-integrations',
  labels: { singular: 'Intégration', plural: 'Tracking : intégrations' },
  admin: {
    group: 'Marketing & Tracking',
    useAsTitle: 'label',
    defaultColumns: ['label', 'enabled', 'productionId', 'stagingId', 'loadVia', 'status', 'lastCheckAt'],
    description: 'Identifiants publics uniquement. Les secrets (jetons Conversions API, clés API) restent dans les variables d’environnement du serveur. Tableau de bord : Hooked OS → Marketing & Tracking.',
  },
  versions: { maxPerDoc: 50 },
  access: { read: readReq, create: isAdminReq, update: isAdminReq, delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data
        const p = provider(String(data.key ?? ''))
        if (p) data.label = p.label
        for (const f of ['productionId', 'stagingId'] as const) {
          const v = typeof data[f] === 'string' ? data[f].trim() : data[f]
          data[f] = v || null
          if (v && p?.idPattern && !p.idPattern.test(v)) throw new APIError(`${p.label} : ${p.idLabel} invalide (${f === 'stagingId' ? 'test' : 'production'}). Format attendu : ${p.idExample ?? p.idPattern.source}`, 400, null, true)
        }
        for (const v of (data.verifications ?? []) as { name?: string; content?: string }[]) {
          const re = v.name ? VERIFICATION_META[v.name] : undefined
          if (!re || !re.test((v.content ?? '').trim())) throw new APIError(`Balise de vérification ${v.name ?? '?'} : valeur invalide.`, 400, null, true)
        }
        const s = (data.settings ?? {}) as Record<string, string | null>
        if (s.gtmAuth && !/^[A-Za-z0-9_-]{10,40}$/.test(s.gtmAuth)) throw new APIError('gtm_auth invalide.', 400, null, true)
        if (s.gtmPreview && !/^env-\d{1,4}$/.test(s.gtmPreview)) throw new APIError('gtm_preview invalide (env-N).', 400, null, true)
        if (s.adsLeadLabel && !/^[A-Za-z0-9_-]{4,40}$/.test(s.adsLeadLabel)) throw new APIError('Libellé de conversion Google Ads invalide.', 400, null, true)
        return data
      },
    ],
    afterChange: [
      ({ doc, previousDoc, req, operation }) => {
        invalidateTrackingCache()
        const fields = changedFields(doc, operation === 'create' ? null : previousDoc)
        if (fields.length) {
          logTracking(req.payload, { kind: 'config-change', provider: doc.key, ok: true, message: `${doc.label} : ${fields.join(', ')} (par ${who(req)})`, user: userOf(req)?.id ?? null })
          logSecurityEvent(req.payload, { type: 'settings-changed', summary: `Tracking — ${doc.label} : ${fields.join(', ')}`, user: userOf(req)?.id ?? null, email: who(req), req })
        }
        return doc
      },
    ],
    afterDelete: [() => invalidateTrackingCache()],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'key', type: 'select', required: true, unique: true, index: true, options: PROVIDERS.map((p) => ({ label: p.label, value: p.key })), label: 'Intégration' },
        { name: 'label', type: 'text', admin: { readOnly: true } },
      ],
    },
    { name: 'enabled', type: 'checkbox', defaultValue: false, label: 'Activée', admin: { description: 'Désactivée : rien n’est chargé ni envoyé pour cette intégration.' } },
    {
      type: 'row',
      fields: [
        { name: 'productionId', type: 'text', label: 'Identifiant production', admin: { description: 'Chargé seulement sur hookeddigitalagency.com.' } },
        { name: 'stagingId', type: 'text', label: 'Identifiant de test (staging)', admin: { description: 'Propriété ou conteneur de test isolé. Vide : rien n’est chargé sur le staging.' } },
      ],
    },
    {
      name: 'loadVia',
      type: 'select',
      defaultValue: 'gtm',
      options: [
        { label: 'Via Google Tag Manager (recommandé)', value: 'gtm' },
        { label: 'Directement par le site', value: 'direct' },
      ],
      label: 'Chargement',
      admin: { description: 'Via GTM : le site ne pousse que le dataLayer, la balise est configurée dans GTM (pas de double installation).' },
    },
    {
      name: 'settings',
      type: 'group',
      label: 'Configuration',
      fields: [
        { name: 'adsLeadLabel', type: 'text', label: 'Google Ads : libellé de conversion « Lead »', admin: { condition: (d) => d?.key === 'google-ads' } },
        { name: 'gtmAuth', type: 'text', label: 'GTM : gtm_auth de l’environnement de test', admin: { condition: (d) => d?.key === 'gtm', description: 'GTM → Administration → Environnements → Staging → Obtenir l’extrait.' } },
        { name: 'gtmPreview', type: 'text', label: 'GTM : gtm_preview (env-N)', admin: { condition: (d) => d?.key === 'gtm' } },
        { name: 'clarityMask', type: 'checkbox', defaultValue: true, label: 'Clarity : masquer tout le texte saisi', admin: { condition: (d) => d?.key === 'clarity' } },
      ],
    },
    {
      name: 'verifications',
      type: 'array',
      label: 'Balises meta de vérification',
      admin: { condition: (d) => d?.key === 'domain-verification' || d?.key === 'search-console' || d?.key === 'bing-indexnow' },
      fields: [
        { name: 'name', type: 'select', required: true, options: Object.keys(VERIFICATION_META).map((k) => ({ label: k, value: k })) },
        { name: 'content', type: 'text', required: true },
      ],
    },
    { name: 'notes', type: 'textarea', label: 'Notes (compte propriétaire, accès, date de configuration)' },
    {
      type: 'collapsible',
      label: 'État et dernier test',
      fields: [
        {
          name: 'status',
          type: 'select',
          defaultValue: 'unknown',
          options: [
            { label: 'Non testée', value: 'unknown' },
            { label: 'OK', value: 'ok' },
            { label: 'Avertissement', value: 'warning' },
            { label: 'Erreur', value: 'error' },
            { label: 'Non configurée', value: 'not-configured' },
          ],
          admin: { readOnly: true },
        },
        { name: 'lastCheckAt', type: 'date', admin: { readOnly: true }, label: 'Dernière vérification' },
        { name: 'lastCheckMessage', type: 'textarea', admin: { readOnly: true }, label: 'Résultat / erreurs' },
        { name: 'checks', type: 'json', admin: { readOnly: true } },
      ],
    },
  ],
  endpoints: trackingEndpoints.integrations,
}

// ---------------------------------------------------------------------------------------------------------------------

const scriptBeforeChange: CollectionBeforeChangeHook = ({ data, originalDoc, req, operation, context }) => {
  const kind = (data.kind ?? originalDoc?.kind) as ScriptKind
  const wasFree = originalDoc?.kind && FREE_CODE_KINDS.includes(originalDoc.kind)
  if ((FREE_CODE_KINDS.includes(kind) || wasFree) && !context?.trackingInternal && !strongSuperAdmin(req))
    throw new APIError('Code JavaScript / HTML libre : réservé au super-administrateur avec double authentification validée.', 403, null, true)
  const merged = { ...(originalDoc ?? {}), ...data }
  const fp = scriptFingerprint(merged)
  data.fingerprint = fp
  // Création (y compris duplication) : jamais validé d'office
  if (operation === 'create') {
    data.validatedFingerprint = null
    data.validatedBy = null
    data.validatedAt = null
    data.validationReport = null
  }
  const validated = (operation === 'create' ? null : (data.validatedFingerprint ?? originalDoc?.validatedFingerprint)) === fp
  data.reviewStatus = validated ? 'validated' : validateScript(merged).blocking.length ? 'blocked' : 'pending'
  return data
}

export const TrackingScripts: CollectionConfig = {
  slug: 'tracking-scripts',
  labels: { singular: 'Script', plural: 'Tracking : scripts' },
  admin: {
    group: 'Marketing & Tracking',
    useAsTitle: 'name',
    defaultColumns: ['name', 'kind', 'position', 'consentCategory', 'environments', 'active', 'reviewStatus', 'priority'],
    description: 'Préférez une intégration native ou un modèle (balise meta, script externe d’un domaine autorisé, JSON-LD). Toute modification du code impose une nouvelle validation avant chargement. Aucun script n’est jamais chargé dans Hooked OS (/admin) ni sur les pages privées.',
  },
  versions: { maxPerDoc: 50 },
  defaultSort: 'priority',
  access: { read: readReq, create: isAdminReq, update: isAdminReq, delete: ({ req }) => canEditTracking(req) },
  hooks: {
    beforeChange: [scriptBeforeChange],
    afterChange: [
      ({ doc, previousDoc, req, operation }) => {
        invalidateTrackingCache()
        const fields = changedFields(doc, operation === 'create' ? null : previousDoc)
        if (fields.length) logTracking(req.payload, { kind: 'config-change', provider: 'custom-scripts', ok: true, message: `Script « ${doc.name} » : ${fields.join(', ')} (par ${who(req)})`, user: userOf(req)?.id ?? null })
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        invalidateTrackingCache()
        logTracking(req.payload, { kind: 'config-change', provider: 'custom-scripts', ok: true, message: `Script « ${doc.name} » supprimé (par ${who(req)})`, user: userOf(req)?.id ?? null })
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Nom' },
    { name: 'description', type: 'textarea', label: 'Description (rôle, demandeur, fournisseur)' },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'meta-tag',
      label: 'Type',
      options: [
        { label: 'Modèle : balise meta', value: 'meta-tag' },
        { label: 'Modèle : script externe (domaine autorisé)', value: 'external-script' },
        { label: 'Modèle : données structurées JSON-LD', value: 'json-ld' },
        { label: 'JavaScript libre (super-admin + 2FA)', value: 'inline-js' },
        { label: 'HTML libre (super-admin + 2FA)', value: 'html' },
      ],
    },
    { type: 'row', fields: [
      { name: 'metaName', type: 'text', label: 'Nom de la balise meta', admin: { condition: (d) => d?.kind === 'meta-tag' } },
      { name: 'metaContent', type: 'text', label: 'Valeur', admin: { condition: (d) => d?.kind === 'meta-tag' } },
    ] },
    { name: 'src', type: 'text', label: 'Adresse du script (https)', admin: { condition: (d) => d?.kind === 'external-script' } },
    { name: 'code', type: 'code', label: 'Code', admin: { language: 'javascript', condition: (d) => ['json-ld', 'inline-js', 'html'].includes(d?.kind) } },
    {
      type: 'row',
      fields: [
        { name: 'position', type: 'select', defaultValue: 'head', options: [{ label: '<head>', value: 'head' }, { label: 'Début du <body>', value: 'body-start' }, { label: 'Fin du <body>', value: 'body-end' }], label: 'Position' },
        { name: 'consentCategory', type: 'select', defaultValue: 'marketing', options: CONSENT, label: 'Catégorie de consentement' },
        { name: 'priority', type: 'number', defaultValue: 100, label: 'Priorité (plus petit = chargé en premier)' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'environments', type: 'select', hasMany: true, defaultValue: ['staging'], options: ENVS, label: 'Environnements' },
        { name: 'locales', type: 'select', hasMany: true, options: ['fr', 'en', 'ar'], label: 'Langues (vide = toutes)' },
        { name: 'pageTypes', type: 'select', hasMany: true, options: PAGE_TYPES, label: 'Types de pages (vide = tous)' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'pathInclude', type: 'textarea', label: 'Pages ciblées (un chemin par ligne, « * » final = préfixe)', admin: { placeholder: '/fr/devis\n/fr/blog/*' } },
        { name: 'pathExclude', type: 'textarea', label: 'Pages exclues' },
      ],
    },
    { name: 'active', type: 'checkbox', defaultValue: false, label: 'Actif', admin: { description: 'Un script actif n’est chargé qu’une fois validé (et revalidé après chaque modification du code).' } },
    {
      type: 'collapsible',
      label: 'Validation',
      fields: [
        {
          name: 'reviewStatus',
          type: 'select',
          defaultValue: 'pending',
          options: [
            { label: 'En attente de validation', value: 'pending' },
            { label: 'Validé', value: 'validated' },
            { label: 'Bloqué (contrôles en échec)', value: 'blocked' },
          ],
          admin: { readOnly: true },
        },
        { name: 'fingerprint', type: 'text', admin: { readOnly: true, hidden: true } },
        { name: 'validatedFingerprint', type: 'text', admin: { readOnly: true, hidden: true } },
        { name: 'validatedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
        { name: 'validatedAt', type: 'date', admin: { readOnly: true } },
        { name: 'validationReport', type: 'json', admin: { readOnly: true } },
      ],
    },
  ],
  endpoints: trackingEndpoints.scripts,
}

// ---------------------------------------------------------------------------------------------------------------------

export const TrackingEvents: CollectionConfig = {
  slug: 'tracking-events',
  labels: { singular: 'Événement', plural: 'Tracking : événements' },
  admin: {
    group: 'Marketing & Tracking',
    useAsTitle: 'label',
    defaultColumns: ['label', 'key', 'enabled', 'source', 'trigger', 'isConversion', 'countsAsLead'],
    description: 'Bibliothèque d’événements : déclencheurs, paramètres et destinations. Un clic WhatsApp n’est jamais un lead qualifié ; un formulaire en échec ne déclenche aucune conversion.',
  },
  versions: { maxPerDoc: 50 },
  defaultSort: 'key',
  access: { read: readReq, create: isAdminReq, update: isAdminReq, delete: ({ req }) => canEditTracking(req) },
  hooks: {
    beforeValidate: [
      ({ data, originalDoc }) => {
        if (!data) return data
        const errs = eventRuleErrors({ ...(originalDoc ?? {}), ...data } as never)
        if (errs.length) throw new APIError(errs.join(' '), 400, null, true)
        for (const p of (data.params ?? []) as { name?: string }[]) if (!/^[a-z][a-z0-9_]{0,39}$/.test(p.name ?? '')) throw new APIError(`Paramètre « ${p.name} » : nom invalide.`, 400, null, true)
        return data
      },
    ],
    afterChange: [
      ({ doc, previousDoc, req, operation }) => {
        invalidateTrackingCache()
        const fields = changedFields(doc, operation === 'create' ? null : previousDoc)
        if (fields.length) logTracking(req.payload, { kind: 'config-change', eventKey: doc.key, ok: true, message: `Événement ${doc.key} : ${fields.join(', ')} (par ${who(req)})`, user: userOf(req)?.id ?? null })
        return doc
      },
    ],
    afterDelete: [() => invalidateTrackingCache()],
  },
  fields: [
    { type: 'row', fields: [
      { name: 'key', type: 'text', required: true, unique: true, index: true, label: 'Clé (dataLayer : hooked_event)' },
      { name: 'label', type: 'text', required: true, label: 'Nom' },
    ] },
    { name: 'description', type: 'textarea' },
    { type: 'row', fields: [
      { name: 'enabled', type: 'checkbox', defaultValue: true, label: 'Activé' },
      { name: 'isConversion', type: 'checkbox', defaultValue: false, label: 'Conversion' },
      { name: 'countsAsLead', type: 'checkbox', defaultValue: false, label: 'Compte comme lead' },
      { name: 'builtin', type: 'checkbox', defaultValue: false, label: 'Événement standard', admin: { readOnly: true } },
    ] },
    { type: 'row', fields: [
      { name: 'source', type: 'select', defaultValue: 'browser', options: [{ label: 'Navigateur', value: 'browser' }, { label: 'Serveur', value: 'server' }, { label: 'CRM (étape)', value: 'crm' }] },
      {
        name: 'trigger',
        type: 'select',
        defaultValue: 'custom',
        options: [
          { label: 'Chargement de page', value: 'page_load' },
          { label: 'Type de page (liste)', value: 'page_type' },
          { label: 'Clic sur un lien (motif)', value: 'link_click' },
          { label: 'Clic sur un élément (sélecteur CSS)', value: 'css_click' },
          { label: 'Début de formulaire', value: 'form_start' },
          { label: 'Formulaire enregistré par le serveur', value: 'form_success' },
          { label: 'Appel dans le code (trackEvent)', value: 'custom' },
          { label: 'Étape du CRM', value: 'crm_stage' },
        ],
      },
      { name: 'triggerValue', type: 'text', label: 'Valeur du déclencheur', admin: { description: 'Motif de lien, sélecteur CSS, types de pages séparés par des virgules ou étape CRM (qualified, meeting, proposal, won…).' } },
    ] },
    {
      name: 'destinations',
      type: 'group',
      label: 'Destinations',
      fields: [
        { type: 'row', fields: [
          { name: 'ga4', type: 'text', label: 'GA4 (nom d’événement)' },
          { name: 'adsLabel', type: 'text', label: 'Google Ads (libellé de conversion)' },
          { name: 'meta', type: 'text', label: 'Meta (événement standard ou personnalisé)' },
        ] },
        { type: 'row', fields: [
          { name: 'tiktok', type: 'text', label: 'TikTok' },
          { name: 'linkedin', type: 'text', label: 'LinkedIn (ID de conversion)' },
          { name: 'uet', type: 'text', label: 'Microsoft UET (action)' },
        ] },
        { name: 'server', type: 'checkbox', defaultValue: false, label: 'Envoi serveur (Conversions API) en plus du navigateur, dédupliqué par event_id' },
      ],
    },
    {
      name: 'params',
      type: 'array',
      label: 'Paramètres',
      admin: { description: 'Ajoutés au dataLayer. Jamais de nom, e-mail, téléphone ni message (données personnelles).' },
      fields: [
        { type: 'row', fields: [
          { name: 'name', type: 'text', required: true },
          { name: 'source', type: 'select', defaultValue: 'static', options: [{ label: 'Valeur fixe', value: 'static' }, { label: 'Page (type, langue, service, ville)', value: 'page' }, { label: 'Attribut data-* de l’élément cliqué', value: 'element' }] },
          { name: 'value', type: 'text' },
        ] },
      ],
    },
  ],
  endpoints: trackingEndpoints.events,
}

// ---------------------------------------------------------------------------------------------------------------------

export const TrackingLogs: CollectionConfig = {
  slug: 'tracking-logs',
  labels: { singular: 'Journal tracking', plural: 'Tracking : journal' },
  admin: {
    group: 'Marketing & Tracking',
    useAsTitle: 'message',
    defaultColumns: ['createdAt', 'kind', 'provider', 'eventKey', 'ok', 'simulated', 'duplicate', 'message'],
    description: 'Tests de connexion, événements serveur (dédupliqués), session de test du navigateur, modifications de configuration, coupures d’urgence et validations. Aucune donnée personnelle de prospect.',
  },
  access: { read: readReq, create: deny, update: deny, delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
  fields: [
    {
      name: 'kind',
      type: 'select',
      required: true,
      index: true,
      options: [
        { label: 'Test de connexion', value: 'test' },
        { label: 'Événement serveur', value: 'server-event' },
        { label: 'Événement navigateur (session de test)', value: 'browser-debug' },
        { label: 'Modification de configuration', value: 'config-change' },
        { label: 'Validation de script', value: 'validation' },
        { label: 'Coupure d’urgence', value: 'kill-switch' },
      ],
    },
    { name: 'provider', type: 'text', index: true },
    { name: 'eventKey', type: 'text', index: true },
    { name: 'dedupKey', type: 'text', index: true, label: 'Clé de déduplication' },
    { name: 'eventId', type: 'text', label: 'event_id' },
    { name: 'ok', type: 'checkbox', defaultValue: true },
    { name: 'simulated', type: 'checkbox', defaultValue: false, label: 'Simulation (rien envoyé)' },
    { name: 'duplicate', type: 'checkbox', defaultValue: false, index: true, label: 'Doublon détecté' },
    { name: 'env', type: 'text' },
    { name: 'path', type: 'text' },
    { name: 'lead', type: 'number', label: 'Lead (ID)' },
    { name: 'user', type: 'relationship', relationTo: 'users' },
    { name: 'message', type: 'textarea' },
    { name: 'detail', type: 'json' },
  ],
  endpoints: trackingEndpoints.logs,
}
