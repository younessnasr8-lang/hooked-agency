import type { CollectionConfig } from 'payload'
import { canReadLeads, canUpdateLeads, isAdmin } from '../access/roles'
import { leadAfterCreate, leadBeforeChange } from '../lib/crm/hooks'
import { PIPELINE } from '../lib/crm/pipeline'

/**
 * Prospects. Création uniquement côté serveur (Server Action validée + anti-spam),
 * jamais via l’API publique.
 */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Lead', plural: 'Leads' },
  admin: {
    useAsTitle: 'name',
    group: 'CRM',
    defaultColumns: [
      'name',
      'company',
      'status',
      'score',
      'assignedTo',
      'nextActionAt',
      'createdAt',
    ],
    components: { beforeListTable: ['@/components/admin/CrmPanel#CrmPanel'] },
  },
  hooks: { beforeChange: [leadBeforeChange], afterChange: [leadAfterCreate] },
  access: { create: () => false, read: canReadLeads, update: canUpdateLeads, delete: isAdmin },
  timestamps: true,
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      label: 'Étape du pipeline',
      options: PIPELINE.map((p) => ({ label: p.label, value: p.value })),
      admin: { position: 'sidebar' },
    },
    {
      name: 'lostReason',
      type: 'select',
      label: 'Motif de perte',
      options: [
        { label: 'Budget', value: 'budget' },
        { label: 'Concurrent choisi', value: 'competitor' },
        { label: 'Projet reporté', value: 'postponed' },
        { label: 'Pas de réponse', value: 'no-answer' },
        { label: 'Hors cible', value: 'off-target' },
        { label: 'Autre', value: 'other' },
      ],
      admin: { position: 'sidebar', condition: (d) => d?.status === 'lost' },
    },
    {
      type: 'row',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'score', type: 'number', label: 'Score', admin: { readOnly: true, width: '50%' } },
        { name: 'grade', type: 'text', label: 'Note', admin: { readOnly: true, width: '50%' } },
      ],
    },
    {
      name: 'channel',
      type: 'text',
      label: 'Canal d’acquisition',
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'scoreDetails',
      type: 'json',
      label: 'Détail du score',
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      type: 'collapsible',
      label: 'Suivi commercial',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'nextAction', type: 'text', label: 'Prochaine action' },
        {
          name: 'nextActionAt',
          type: 'date',
          label: 'Échéance',
          admin: { date: { pickerAppearance: 'dayAndTime' } },
        },
        { name: 'dealValue', type: 'number', label: 'Montant estimé (MAD HT)' },
        { name: 'expectedCloseDate', type: 'date', label: 'Signature prévue' },
        {
          name: 'firstResponseAt',
          type: 'date',
          label: 'Premier contact',
          admin: { readOnly: true },
        },
        { name: 'qualifiedAt', type: 'date', admin: { readOnly: true } },
        { name: 'closedAt', type: 'date', admin: { readOnly: true } },
      ],
    },
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
    },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'company', type: 'text', label: 'Entreprise' },
    { name: 'city', type: 'text', label: 'Ville' },
    { name: 'serviceWanted', type: 'text', label: 'Service recherché' },
    { name: 'budget', type: 'text', label: 'Budget indicatif' },
    { name: 'sector', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
    { name: 'consent', type: 'checkbox', required: true },
    {
      name: 'attribution',
      type: 'group',
      label: 'Attribution',
      admin: { description: 'Renseigné automatiquement.' },
      fields: [
        { name: 'locale', type: 'text' },
        { name: 'sourcePage', type: 'text' },
        { name: 'pageType', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'service', type: 'text' },
        { name: 'referrer', type: 'text' },
        { name: 'utmSource', type: 'text' },
        { name: 'utmMedium', type: 'text' },
        { name: 'utmCampaign', type: 'text' },
        { name: 'utmTerm', type: 'text' },
        { name: 'gclid', type: 'text' },
        { name: 'utmContent', type: 'text' },
        { name: 'fbclid', type: 'text' },
        { name: 'eventId', type: 'text', label: 'ID d’événement (déduplication Pixel / CAPI)' },
        { name: 'capiStatus', type: 'text', label: 'Meta Conversions API' },
      ],
    },
    {
      name: 'activity',
      type: 'array',
      label: 'Historique automatique',
      admin: { readOnly: true, initCollapsed: true },
      fields: [
        { name: 'at', type: 'date' },
        { name: 'type', type: 'text' },
        { name: 'text', type: 'text' },
        { name: 'by', type: 'text' },
      ],
    },
    {
      name: 'notes',
      type: 'array',
      label: 'Historique des échanges',
      fields: [
        { name: 'date', type: 'date', defaultValue: () => new Date().toISOString() },
        { name: 'note', type: 'textarea', required: true },
      ],
    },
  ],
}
