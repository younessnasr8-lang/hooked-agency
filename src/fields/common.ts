import type { Field } from 'payload'
import { seoFieldAccess } from '../access/roles'

/** Slug localisé, unique par langue. Pas d’accents, tirets uniquement (l’arabe est autorisé). */
export const slugField = (description?: string): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  localized: true,
  index: true,
  admin: {
    position: 'sidebar',
    description:
      description ??
      'Partie finale de l’URL, propre à chaque langue. Ne pas modifier après indexation sans créer de redirection 301.',
  },
  validate: (value: unknown) => {
    if (typeof value !== 'string' || !value) return 'Slug obligatoire'
    if (!/^[\p{Ll}\p{Lo}0-9]+(?:-[\p{Ll}\p{Lo}0-9]+)*$/u.test(value))
      return 'Minuscules, chiffres et tirets uniquement (ex. agence-seo-casablanca)'
    return true
  },
})

export const seoGroup: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  admin: { description: 'Laisser vide pour utiliser les valeurs générées automatiquement.' },
  fields: [
    { name: 'title', type: 'text', localized: true, label: 'Balise title', maxLength: 70, access: { update: seoFieldAccess } },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: 'Meta description',
      maxLength: 170,
      access: { update: seoFieldAccess },
    },
    { name: 'primaryKeyword', type: 'text', localized: true, label: 'Mot-clé principal' },
    { name: 'secondaryKeywords', type: 'text', localized: true, hasMany: true, label: 'Mots-clés secondaires' },
    {
      name: 'intent',
      type: 'select',
      label: 'Intention de recherche',
      options: [
        { label: 'Commerciale locale', value: 'local-commercial' },
        { label: 'Commerciale', value: 'commercial' },
        { label: 'Transactionnelle', value: 'transactional' },
        { label: 'Informationnelle', value: 'informational' },
      ],
    },
    {
      name: 'noindex',
      type: 'checkbox',
      label: 'Ne pas indexer cette page',
      defaultValue: false,
      access: { update: seoFieldAccess },
      admin: { description: 'Exclut aussi la page du sitemap.' },
    },
    { name: 'ogImage', type: 'upload', relationTo: 'media', label: 'Image de partage' },
  ],
}

/**
 * GEO & AEO : informations de travail pour les moteurs génératifs (résumé, questions ciblées, entités, sources,
 * preuves). Non affichées telles quelles sur le site public : la réponse directe et la FAQ restent les champs publiés.
 * Aucune donnée inventée : chaque source et chaque preuve doit être vérifiable.
 */
export const geoGroup: Field = {
  name: 'geo',
  type: 'group',
  label: 'GEO & AEO',
  admin: { description: 'Préparation aux moteurs génératifs (ChatGPT, Gemini, Perplexity, Claude, Copilot, AI Overviews). Champs de travail, propres à chaque langue.' },
  fields: [
    { name: 'summary', type: 'textarea', localized: true, label: 'Résumé de la page (2 à 3 phrases factuelles)' },
    { name: 'targetQuestions', type: 'text', localized: true, hasMany: true, label: 'Questions ciblées' },
    { name: 'entities', type: 'text', localized: true, hasMany: true, label: 'Entités principales' },
    { name: 'secondaryEntities', type: 'text', localized: true, hasMany: true, label: 'Entités secondaires' },
    { name: 'geoArea', type: 'text', localized: true, label: 'Informations géographiques (zone réellement servie)' },
    {
      name: 'sources',
      type: 'array',
      label: 'Sources',
      labels: { singular: 'Source', plural: 'Sources' },
      fields: [
        { name: 'title', type: 'text', required: true, label: 'Titre' },
        { name: 'url', type: 'text', label: 'URL' },
        { name: 'verified', type: 'checkbox', defaultValue: false, label: 'Vérifiée' },
      ],
    },
    { name: 'proofs', type: 'textarea', localized: true, label: 'Preuves d’expertise (faits vérifiables uniquement)' },
    { name: 'trustSignals', type: 'textarea', localized: true, label: 'Signaux de confiance' },
    { name: 'notes', type: 'textarea', label: 'Notes et hypothèses (non mesurées)' },
  ],
}

export const faqField: Field = {
  name: 'faqs',
  type: 'array',
  label: 'Questions fréquentes',
  localized: true,
  labels: { singular: 'Question', plural: 'Questions' },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
}

export const ICON_OPTIONS = [
  'chart',
  'megaphone',
  'search',
  'layers',
  'laptop',
  'video',
  'bar-chart',
  'cpu',
  'target',
  'sparkles',
  'palette',
  'globe',
  'bed',
  'utensils',
  'building',
  'shopping-bag',
  'flower',
  'briefcase',
  'car',
  'heart-pulse',
  'hard-hat',
  'graduation-cap',
] as const
export type IconName = (typeof ICON_OPTIONS)[number]

export const iconField: Field = {
  name: 'icon',
  type: 'select',
  options: ICON_OPTIONS.map((v) => ({ label: v, value: v })),
  defaultValue: 'sparkles',
  admin: { position: 'sidebar' },
}

/** Contenu affiché en production uniquement s’il est vérifié (règle : aucune fausse référence). */
export const verifiedField = (label = 'Information vérifiée'): Field => ({
  name: 'verified',
  type: 'checkbox',
  label,
  defaultValue: false,
  admin: {
    position: 'sidebar',
    description: 'Non cochée : visible uniquement en staging (mode aperçu), jamais en production.',
  },
})

/** Statut de relecture propre à chaque langue (FR, EN et AR sont validés séparément). */
export const reviewField: Field = {
  name: 'review',
  type: 'select',
  localized: true,
  defaultValue: 'draft',
  label: 'Relecture (cette langue)',
  options: [
    { label: 'À rédiger', value: 'todo' },
    { label: 'Premier jet', value: 'draft' },
    { label: 'À relire', value: 'to-review' },
    { label: 'Validé', value: 'approved' },
  ],
  admin: { position: 'sidebar', description: 'Changer de langue en haut de l’écran pour valider FR, EN et AR indépendamment.' },
}
