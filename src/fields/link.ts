import type { Field } from 'payload'

/**
 * Lien administrable : interne (vraie page du CMS, l'URL suit le slug et la langue) ou externe.
 * Les liens internes vers une page en brouillon ne sont jamais rendus (pas de lien cassé).
 */
export const linkFields = (
  opts: { label?: boolean; style?: boolean } = { label: true },
): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'type',
        type: 'radio',
        defaultValue: 'internal',
        options: [
          { label: 'Page du site', value: 'internal' },
          { label: 'Lien externe', value: 'external' },
          { label: 'Ancre / formulaire', value: 'anchor' },
        ],
        admin: { layout: 'horizontal', width: '50%' },
      },
      { name: 'newTab', type: 'checkbox', label: 'Nouvel onglet', admin: { width: '20%' } },
      ...(opts.style
        ? [
            {
              name: 'style',
              type: 'select' as const,
              defaultValue: 'primary',
              options: [
                { label: 'Principal', value: 'primary' },
                { label: 'Secondaire', value: 'light' },
                { label: 'Lien texte', value: 'text' },
              ],
              admin: { width: '30%' },
            },
          ]
        : []),
    ],
  },
  {
    name: 'reference',
    type: 'relationship',
    relationTo: ['pages', 'services', 'cities', 'local-services'],
    label: 'Page',
    admin: { condition: (_, s) => s?.type === 'internal' },
  },
  {
    name: 'url',
    type: 'text',
    label: 'URL',
    admin: { condition: (_, s) => s?.type === 'external' },
  },
  {
    name: 'anchor',
    type: 'select',
    defaultValue: 'devis',
    options: [
      { label: 'Formulaire de devis', value: 'devis' },
      { label: 'Contact', value: 'contact' },
      { label: 'FAQ', value: 'faq' },
    ],
    admin: { condition: (_, s) => s?.type === 'anchor' },
  },
  ...(opts.label
    ? [{ name: 'label', type: 'text' as const, localized: true, label: 'Texte du lien (ancre)' }]
    : []),
]

export const linkGroup = (name = 'link', opts?: { label?: boolean; style?: boolean }): Field => ({
  name,
  type: 'group',
  fields: linkFields(opts),
})
