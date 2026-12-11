import type { Field } from 'payload'
import { systemPages } from '../i18n/config'

/** Pages système proposées dans les liens (accueil, devis, hubs…). */
export const SYSTEM_LINK_OPTIONS = [
  { label: 'Accueil', value: 'home' },
  { label: 'Demande de devis', value: 'quote' },
  { label: 'Tous les services', value: 'services' },
  { label: 'Toutes les villes', value: 'cities' },
  { label: 'Outils', value: 'tools' },
  { label: 'Académie', value: 'academy' },
  { label: 'Observatoire', value: 'observatory' },
  { label: 'Tarifs', value: 'pricing' },
  { label: 'Blog', value: 'blog' },
] as const satisfies readonly { label: string; value: 'home' | 'blog' | keyof typeof systemPages }[]

export const LINKABLE = ['pages', 'services', 'cities', 'sectors', 'local-services', 'posts'] as const

/**
 * Lien éditable depuis le dashboard : page du site (choisie dans la liste, l'URL suit les changements d'alias et de
 * langue), page système, ou adresse externe. Un lien vers un contenu non publié n'est jamais affiché.
 */
export const navLinkFields = (opts: { required?: boolean } = {}): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'linkType',
        type: 'select',
        label: 'Type de lien',
        defaultValue: 'internal',
        options: [
          { label: 'Contenu du site', value: 'internal' },
          { label: 'Page système', value: 'system' },
          { label: 'Adresse externe', value: 'external' },
        ],
        admin: { width: '30%' },
      },
      {
        name: 'doc',
        type: 'relationship',
        label: 'Contenu',
        relationTo: [...LINKABLE],
        required: opts.required,
        admin: { width: '70%', condition: (_, s) => (s?.linkType ?? 'internal') === 'internal' },
      },
      {
        name: 'system',
        type: 'select',
        label: 'Page système',
        options: [...SYSTEM_LINK_OPTIONS],
        admin: { width: '70%', condition: (_, s) => s?.linkType === 'system' },
      },
      {
        name: 'url',
        type: 'text',
        label: 'Adresse (https://…, mailto:, tel:)',
        admin: { width: '55%', condition: (_, s) => s?.linkType === 'external' },
      },
      {
        name: 'newTab',
        type: 'checkbox',
        label: 'Nouvel onglet',
        admin: { width: '15%', condition: (_, s) => s?.linkType === 'external' },
      },
    ],
  },
]
