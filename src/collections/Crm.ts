import type { CollectionConfig } from 'payload'
import { canReadLeads, canUpdateLeads, isAdmin } from '../access/roles'
import { crmReport } from '../lib/crm/report'

/** Tâches commerciales liées aux leads (rappels : tâche planifiée horaire + panneau CRM). */
export const LeadTasks: CollectionConfig = {
  slug: 'lead-tasks',
  labels: { singular: 'Tâche', plural: 'Tâches commerciales' },
  admin: {
    useAsTitle: 'title',
    group: 'CRM',
    defaultColumns: ['title', 'lead', 'owner', 'dueAt', 'done'],
  },
  access: {
    read: canReadLeads,
    create: canUpdateLeads,
    update: canUpdateLeads,
    delete: canUpdateLeads,
  },
  defaultSort: 'dueAt',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'lead', type: 'relationship', relationTo: 'leads', required: true },
    { name: 'owner', type: 'relationship', relationTo: 'users' },
    {
      name: 'dueAt',
      type: 'date',
      required: true,
      admin: { date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'type',
      type: 'select',
      defaultValue: 'call',
      options: [
        { label: 'Appel', value: 'call' },
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'E-mail', value: 'email' },
        { label: 'Rendez-vous', value: 'meeting' },
        { label: 'Proposition à envoyer', value: 'proposal' },
        { label: 'Relance', value: 'follow-up' },
      ],
    },
    { name: 'done', type: 'checkbox', defaultValue: false },
    { name: 'reminded', type: 'checkbox', defaultValue: false, admin: { readOnly: true } },
    { name: 'notes', type: 'textarea' },
  ],
}

/** Dépenses publicitaires saisies par mois et canal : calcul du coût par lead et par lead qualifié. */
export const AdSpend: CollectionConfig = {
  slug: 'ad-spend',
  labels: { singular: 'Dépense publicitaire', plural: 'Dépenses publicitaires' },
  admin: { useAsTitle: 'month', group: 'CRM', defaultColumns: ['month', 'channel', 'amount'] },
  access: { read: canReadLeads, create: canUpdateLeads, update: canUpdateLeads, delete: isAdmin },
  fields: [
    {
      name: 'month',
      type: 'text',
      required: true,
      label: 'Mois (AAAA-MM)',
      validate: (v: unknown) => (/^\d{4}-\d{2}$/.test(String(v ?? '')) ? true : 'Format AAAA-MM'),
    },
    {
      name: 'channel',
      type: 'select',
      required: true,
      options: [
        { label: 'Google Ads (search)', value: 'paid-search' },
        { label: 'Meta / TikTok / LinkedIn', value: 'paid-social' },
      ],
    },
    { name: 'amount', type: 'number', required: true, label: 'Montant (MAD HT)' },
    { name: 'note', type: 'text' },
  ],
  endpoints: [
    {
      path: '/report',
      method: 'get',
      handler: async (req) => {
        if (!canReadLeads({ req } as never))
          return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const months = Number(new URL(req.url ?? 'http://x').searchParams.get('months') ?? 6)
        return Response.json(await crmReport(req.payload, months))
      },
    },
  ],
}
