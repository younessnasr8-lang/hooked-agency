import type { CollectionConfig } from 'payload'
import { canReadLeads, canUpdateLeads, isAdmin } from '../access/roles'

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
    defaultColumns: ['name', 'email', 'phone', 'status', 'createdAt'],
  },
  access: { create: () => false, read: canReadLeads, update: canUpdateLeads, delete: isAdmin },
  timestamps: true,
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Nouveau', value: 'new' },
        { label: 'Contacté', value: 'contacted' },
        { label: 'Qualifié', value: 'qualified' },
        { label: 'Proposition envoyée', value: 'proposal' },
        { label: 'Gagné', value: 'won' },
        { label: 'Perdu', value: 'lost' },
        { label: 'Spam', value: 'spam' },
      ],
      admin: { position: 'sidebar' },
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
