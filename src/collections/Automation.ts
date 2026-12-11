import type { CollectionConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'

type U = { roles?: Role[] } | null
const staff = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as U, 'admin', 'seo', 'editor', 'translator', 'analyst')
const editors = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as U, 'admin', 'seo', 'editor', 'translator')

/** Glossaire de la marque : termes jamais traduits ou traductions imposées (utilisé par toute traduction automatique). */
export const Glossary: CollectionConfig = {
  slug: 'glossary',
  labels: { singular: 'Terme du glossaire', plural: 'Glossaire de la marque' },
  admin: {
    group: 'Traduction',
    useAsTitle: 'term',
    defaultColumns: ['term', 'mode', 'en', 'ar'],
    description: 'Termes protégés lors des traductions automatiques. S’ajoute à la liste intégrée (Hooked Agency, Google Ads, SEO…).',
  },
  access: { read: staff, create: editors, update: editors, delete: editors },
  fields: [
    { name: 'term', type: 'text', label: 'Terme (FR)', required: true, unique: true },
    {
      name: 'mode',
      type: 'select',
      label: 'Règle',
      required: true,
      defaultValue: 'keep',
      options: [
        { label: 'Ne jamais traduire', value: 'keep' },
        { label: 'Traduction imposée', value: 'fixed' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'en', type: 'text', label: 'Anglais', admin: { width: '50%', condition: (_, s) => s?.mode === 'fixed' } },
        { name: 'ar', type: 'text', label: 'Arabe', admin: { width: '50%', condition: (_, s) => s?.mode === 'fixed' } },
      ],
    },
    { name: 'notes', type: 'textarea', label: 'Notes' },
  ],
}

/**
 * Mémoire de traduction : pour chaque champ traduit, empreinte du texte FR au moment de la traduction et empreinte du
 * texte traduit. Permet de détecter les traductions devenues obsolètes et celles retouchées ou validées à la main.
 */
export const TranslationMemory: CollectionConfig = {
  slug: 'translation-memory',
  labels: { singular: 'Suivi de traduction', plural: 'Mémoire de traduction' },
  admin: {
    group: 'Traduction',
    useAsTitle: 'path',
    defaultColumns: ['docKey', 'locale', 'path', 'origin', 'translatedAt'],
    description: 'Tenue automatiquement. Consulter plutôt la vue « Traductions ».',
  },
  access: { read: staff, create: () => false, update: () => false, delete: ({ req }) => hasRole(req.user as U, 'admin') },
  indexes: [{ fields: ['docKey', 'locale', 'path'], unique: true }],
  fields: [
    { name: 'docKey', type: 'text', required: true, index: true, label: 'Contenu' },
    { name: 'locale', type: 'select', required: true, options: ['en', 'ar'] },
    { name: 'path', type: 'text', required: true, label: 'Champ' },
    { name: 'sourceHash', type: 'text', required: true },
    { name: 'targetHash', type: 'text' },
    {
      name: 'origin',
      type: 'select',
      label: 'Origine',
      required: true,
      options: [
        { label: 'Traduction automatique', value: 'auto' },
        { label: 'Validée / rédigée à la main', value: 'manual' },
      ],
    },
    { name: 'provider', type: 'text', label: 'Moteur' },
    { name: 'sourceText', type: 'textarea', label: 'Texte FR au moment de la traduction' },
    { name: 'translatedAt', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
  ],
}

/** Journal des automatisations (traductions, SEO en masse, imports, publications programmées) : simulations et applications. */
export const AutomationLogs: CollectionConfig = {
  slug: 'automation-logs',
  labels: { singular: 'Entrée du journal', plural: 'Journal des automatisations' },
  admin: {
    group: 'Hooked OS',
    useAsTitle: 'action',
    defaultColumns: ['createdAt', 'type', 'action', 'mode', 'status', 'user'],
    description: 'Historique de chaque automatisation : qui, quand, sur quoi, résultat et erreurs.',
  },
  defaultSort: '-createdAt',
  access: { read: staff, create: () => false, update: () => false, delete: ({ req }) => hasRole(req.user as U, 'admin') },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Traduction', value: 'translation' },
        { label: 'SEO en masse', value: 'seo-bulk' },
        { label: 'Import / export', value: 'import' },
        { label: 'Maillage', value: 'links' },
        { label: 'Publication programmée', value: 'schedule' },
      ],
    },
    { name: 'action', type: 'text', required: true },
    {
      name: 'mode',
      type: 'select',
      options: [
        { label: 'Simulation', value: 'simulation' },
        { label: 'Application', value: 'application' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Réussi', value: 'ok' },
        { label: 'Partiel', value: 'partial' },
        { label: 'Erreur', value: 'error' },
      ],
    },
    { name: 'user', type: 'relationship', relationTo: 'users' },
    { name: 'scope', type: 'textarea', label: 'Périmètre' },
    { name: 'counts', type: 'json' },
    { name: 'details', type: 'json' },
    { name: 'errors', type: 'json' },
  ],
  timestamps: true,
}
