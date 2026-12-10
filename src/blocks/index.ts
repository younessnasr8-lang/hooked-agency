import type { Block } from 'payload'
import { linkFields } from '../fields/link'
import { ICON_OPTIONS } from '../fields/common'

/**
 * Blocs du Page Builder. Chaque bloc est réordonnable par glisser-déposer, duplicable et supprimable
 * dans l'admin. Les blocs « dynamiques » (équipe, références, avis, tarifs) n'affichent que des données
 * vérifiées et publiées : rien n'est inventé si la base est vide.
 */
const heading = (required = false) =>
  [
    { name: 'heading', type: 'text', localized: true, required, label: 'Titre de section (H2)' },
    {
      name: 'headingLevel',
      type: 'select',
      defaultValue: 'h2',
      options: [
        { label: 'H2', value: 'h2' },
        { label: 'H3', value: 'h3' },
      ],
      admin: { width: '20%' },
    },
  ] as Block['fields']

const buttons: Block['fields'][number] = {
  name: 'buttons',
  type: 'array',
  maxRows: 3,
  labels: { singular: 'Bouton', plural: 'Boutons' },
  fields: linkFields({ label: true, style: true }),
}

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero (H1)', plural: 'Heros' },
  fields: [
    { name: 'eyebrow', type: 'text', localized: true, label: 'Sur-titre' },
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
      label: 'Titre principal (H1 — un seul par page)',
    },
    { name: 'lead', type: 'textarea', localized: true, label: 'Texte d’introduction' },
    buttons,
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Sombre (signature Hooked)', value: 'dark' },
        { label: 'Clair', value: 'light' },
      ],
    },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Texte riche', plural: 'Textes riches' },
  fields: [
    ...heading(),
    { name: 'content', type: 'richText', localized: true, required: true },
    { name: 'narrow', type: 'checkbox', defaultValue: true, label: 'Largeur de lecture' },
  ],
}

export const CardsBlock: Block = {
  slug: 'cards',
  labels: { singular: 'Cartes / avantages', plural: 'Cartes' },
  fields: [
    ...heading(),
    { name: 'intro', type: 'textarea', localized: true },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      options: ['2', '3', '4'].map((v) => ({ label: `${v} colonnes`, value: v })),
    },
    {
      name: 'items',
      type: 'array',
      localized: true,
      minRows: 1,
      fields: [
        { name: 'icon', type: 'select', options: ICON_OPTIONS as never },
        { name: 'title', type: 'text', required: true, label: 'Titre (H3)' },
        { name: 'text', type: 'textarea' },
        { name: 'link', type: 'group', fields: linkFields({ label: true }) },
      ],
    },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQ' },
  fields: [
    ...heading(),
    {
      name: 'source',
      type: 'radio',
      defaultValue: 'library',
      options: [
        { label: 'Bibliothèque FAQ (FAQ Intelligence)', value: 'library' },
        { label: 'Questions saisies ici', value: 'inline' },
      ],
    },
    {
      name: 'faqs',
      type: 'relationship',
      relationTo: 'faqs',
      hasMany: true,
      admin: { condition: (_, s) => s?.source === 'library' },
    },
    {
      name: 'items',
      type: 'array',
      localized: true,
      admin: { condition: (_, s) => s?.source === 'inline' },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Appel à l’action', plural: 'Appels à l’action' },
  fields: [...heading(true), { name: 'text', type: 'textarea', localized: true }, buttons],
}

export const FormBlock: Block = {
  slug: 'form',
  labels: { singular: 'Formulaire', plural: 'Formulaires' },
  fields: [
    {
      name: 'formType',
      type: 'select',
      defaultValue: 'quote',
      options: [
        { label: 'Demande de devis (complet)', value: 'quote' },
        { label: 'Contact (court)', value: 'contact' },
      ],
    },
    ...heading(),
    { name: 'intro', type: 'textarea', localized: true },
  ],
}

export const TeamBlock: Block = {
  slug: 'team',
  labels: { singular: 'Équipe', plural: 'Équipe' },
  fields: [
    ...heading(),
    { name: 'intro', type: 'textarea', localized: true },
    { name: 'showBio', type: 'checkbox', defaultValue: true },
  ],
}

export const ReferencesBlock: Block = {
  slug: 'references',
  labels: { singular: 'Références clients', plural: 'Références' },
  fields: [
    ...heading(),
    { name: 'intro', type: 'textarea', localized: true },
    {
      name: 'emptyText',
      type: 'textarea',
      localized: true,
      label: 'Texte si aucune référence publiée',
    },
  ],
}

export const CaseStudiesBlock: Block = {
  slug: 'caseStudies',
  labels: { singular: 'Études de cas', plural: 'Études de cas' },
  fields: [
    ...heading(),
    {
      name: 'emptyText',
      type: 'textarea',
      localized: true,
      label: 'Texte si aucune étude publiée',
    },
  ],
}

export const ReviewsBlock: Block = {
  slug: 'reviews',
  labels: { singular: 'Avis clients', plural: 'Avis clients' },
  fields: [
    ...heading(),
    { name: 'emptyText', type: 'textarea', localized: true, label: 'Texte si aucun avis publié' },
  ],
}

export const PricingBlock: Block = {
  slug: 'pricing',
  labels: { singular: 'Tarifs', plural: 'Tarifs' },
  fields: [
    ...heading(),
    { name: 'intro', type: 'textarea', localized: true },
    {
      name: 'offers',
      type: 'relationship',
      relationTo: 'pricing-offers',
      hasMany: true,
      label: 'Offres (vide = toutes les offres publiées)',
    },
  ],
}

export const TableBlock: Block = {
  slug: 'table',
  labels: { singular: 'Tableau', plural: 'Tableaux' },
  fields: [
    ...heading(),
    { name: 'caption', type: 'text', localized: true },
    {
      name: 'columns',
      type: 'text',
      hasMany: true,
      localized: true,
      label: 'En-têtes de colonnes',
    },
    {
      name: 'rows',
      type: 'array',
      localized: true,
      fields: [
        {
          name: 'cells',
          type: 'text',
          hasMany: true,
          label: 'Cellules (dans l’ordre des colonnes)',
        },
      ],
    },
  ],
}

export const MediaBlock: Block = {
  slug: 'media',
  labels: { singular: 'Image / vidéo', plural: 'Images / vidéos' },
  fields: [
    { name: 'media', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text', localized: true },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'wide',
      options: [
        { label: 'Largeur de lecture', value: 'narrow' },
        { label: 'Large', value: 'wide' },
      ],
    },
  ],
}

export const ContactInfoBlock: Block = {
  slug: 'contactInfo',
  labels: { singular: 'Coordonnées', plural: 'Coordonnées' },
  fields: [
    ...heading(),
    {
      name: 'showLegal',
      type: 'checkbox',
      defaultValue: false,
      label: 'Afficher les mentions juridiques (RC, ICE, IF…)',
    },
  ],
}

export const LinksBlock: Block = {
  slug: 'links',
  labels: { singular: 'Liens (maillage)', plural: 'Liens' },
  fields: [
    ...heading(),
    {
      name: 'mode',
      type: 'radio',
      defaultValue: 'manual',
      options: [
        { label: 'Liens choisis', value: 'manual' },
        { label: 'Automatique (Internal Linking Engine)', value: 'auto' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      admin: { condition: (_, s) => s?.mode === 'manual' },
      fields: linkFields({ label: true }),
    },
  ],
}

export const ServicesBlock: Block = {
  slug: 'services',
  labels: { singular: 'Grille de services', plural: 'Grilles de services' },
  fields: [
    ...heading(),
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      label: 'Services (vide = tous les services publiés)',
    },
  ],
}

export const CitiesBlock: Block = {
  slug: 'cities',
  labels: { singular: 'Villes desservies', plural: 'Villes' },
  fields: [...heading()],
}

export const PAGE_BLOCKS: Block[] = [
  HeroBlock,
  RichTextBlock,
  CardsBlock,
  ServicesBlock,
  CitiesBlock,
  FaqBlock,
  CtaBlock,
  FormBlock,
  TeamBlock,
  ReferencesBlock,
  CaseStudiesBlock,
  ReviewsBlock,
  PricingBlock,
  TableBlock,
  MediaBlock,
  ContactInfoBlock,
  LinksBlock,
]
