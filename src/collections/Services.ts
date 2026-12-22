import type { CollectionConfig } from 'payload'
import { canEditContent, canManageContent, publicPublished, seoFieldAccess } from '../access/roles'
import { faqField, iconField, reviewField, seoGroup, geoGroup, slugField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

export const SERVICE_CATEGORIES = [
  { label: 'Marketing et stratégie', value: 'strategy' },
  { label: 'Référencement et visibilité', value: 'seo' },
  { label: 'Publicité digitale', value: 'ads' },
  { label: 'Réseaux sociaux', value: 'social' },
  { label: 'Développement web', value: 'web' },
  { label: 'Branding et audiovisuel', value: 'brand' },
  { label: 'IA et technologie', value: 'ai' },
] as const

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    useAsTitle: 'title',
    group: 'Pages commerciales',
    defaultColumns: ['title', 'serviceCategory', 'review', 'featured', '_status'],
    description:
      'Une page nationale par service. Fusionner les services dont l’intention de recherche est identique.',
  },
  versions: { drafts: true, maxPerDoc: 30 },
  access: {
    read: publicPublished,
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: 'Nom du service (menu, cartes)',
    },
    slugField(),
    reviewField,
    {
      name: 'serviceCategory',
      type: 'relationship',
      relationTo: 'service-categories',
      label: 'Catégorie',
      required: true,
      admin: { position: 'sidebar', description: 'Catégories gérées dans Contenu → Catégories de services.' },
    },
    {
      // Ancienne catégorie fixe : conservée pour compatibilité, synchronisée avec « Catégorie » si la clé existe.
      name: 'category',
      type: 'select',
      options: [...SERVICE_CATEGORIES],
      admin: { hidden: true },
      hooks: {
        beforeChange: [
          async ({ siblingData, value, req }) => {
            const ref = siblingData?.serviceCategory
            const id = typeof ref === 'object' && ref ? ref.id : ref
            if (!id) return value
            const cat = await req.payload.findByID({ collection: 'service-categories', id, depth: 0, overrideAccess: true, req, select: { key: true } as never }).catch(() => null)
            const key = (cat as { key?: string } | null)?.key
            return SERVICE_CATEGORIES.some((c) => c.value === key) ? key : null
          },
        ],
      },
    },
    iconField,
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Afficher sur la homepage et les pages villes',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'showInMenu',
      type: 'checkbox',
      label: 'Afficher dans le méga-menu',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Décocher pour une spécialisation (la page reste en ligne et dans le sitemap).' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            {
              name: 'cardDescription',
              type: 'textarea',
              required: true,
              localized: true,
              label: 'Description courte (cartes)',
            },
            { name: 'h1', type: 'text', localized: true, label: 'H1 de la page' },
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Illustration du service (hero, cartes, Open Graph par défaut)',
              admin: {
                description:
                  'Image 1600 × 900 minimum. Remplaçable à tout moment par une photo. Le texte ALT (FR/EN/AR) se règle dans le média.',
              },
            },
            {
              name: 'intro',
              type: 'textarea',
              localized: true,
              label: 'Proposition de valeur (sous le H1)',
            },
            {
              name: 'directAnswer',
              type: 'textarea',
              localized: true,
              label: 'Réponse directe (bloc « En bref »)',
              admin: {
                description:
                  'Qui est Hooked, quelle prestation, où, pour qui, quelle valeur. Factuel et citable par les moteurs IA (2 à 4 phrases).',
              },
            },
            {
              name: 'subServices',
              type: 'array',
              localized: true,
              label: 'Sous-services (cartes)',
              fields: [
                {
                  name: 'available',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Proposé actuellement',
                  admin: { description: 'Décocher pour masquer sans supprimer (réactivable).' },
                },
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea' },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Illustration du sous-service',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'keyword',
                      type: 'text',
                      label: 'Mot-clé ciblé',
                      admin: { width: '60%', description: 'Intention distincte du service parent et des autres blocs.' },
                    },
                    {
                      name: 'intent',
                      type: 'select',
                      label: 'Intention',
                      admin: { width: '40%' },
                      options: [
                        { label: 'Commerciale', value: 'commercial' },
                        { label: 'Transactionnelle', value: 'transactional' },
                        { label: 'Informationnelle', value: 'informational' },
                      ],
                    },
                  ],
                },
                {
                  name: 'page',
                  type: 'relationship',
                  relationTo: 'services',
                  label: 'Page dédiée (lien affiché seulement si publiée)',
                },
              ],
            },
            {
              name: 'problems',
              type: 'array',
              localized: true,
              label: 'Problématiques clients',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea' },
              ],
            },
            {
              name: 'deliverables',
              type: 'array',
              localized: true,
              label: 'Livrables',
              fields: [
                {
                  name: 'available',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Proposé actuellement',
                  admin: { description: 'Décocher pour masquer sans supprimer (réactivable).' },
                },
                { name: 'item', type: 'text', required: true },
              ],
            },
            {
              name: 'methodology',
              type: 'array',
              localized: true,
              label: 'Méthodologie (étapes)',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea' },
              ],
            },
            {
              name: 'pricing',
              type: 'group',
              label: 'Tarifs et budgets',
              fields: [
                {
                  name: 'factors',
                  type: 'text',
                  hasMany: true,
                  localized: true,
                  label: 'Facteurs qui influencent le prix',
                },
                {
                  name: 'included',
                  type: 'text',
                  hasMany: true,
                  localized: true,
                  label: 'Prestations incluses / modalités',
                },
                {
                  name: 'ranges',
                  type: 'array',
                  localized: true,
                  label: 'Fourchettes tarifaires',
                  fields: [
                    { name: 'label', type: 'text', required: true, label: 'Formule' },
                    {
                      name: 'price',
                      type: 'text',
                      required: true,
                      label: 'Prix (ex. à partir de 5 000 MAD/mois)',
                    },
                  ],
                },
                {
                  name: 'rangesValidated',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Fourchettes validées par la direction (sinon jamais affichées)',
                },
                {
                  name: 'pageNoindex',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Page tarif : ne pas indexer (temporaire)',
                  admin: { description: 'Ajoute noindex à la page /tarifs/… (3 langues) et la retire du sitemap. À décider page par page (voir AUDIT-CRO.xlsx).' },
                  access: { update: seoFieldAccess },
                },
                {
                  name: 'pageNoindexReason',
                  type: 'text',
                  label: 'Motif du noindex',
                  admin: { condition: (_, s) => Boolean(s?.pageNoindex) },
                },
              ],
            },
            {
              name: 'pricingNote',
              type: 'textarea',
              localized: true,
              label: 'Tarifs indicatifs',
              admin: { description: 'Laisser vide si aucune fourchette validée.' },
            },
            faqField,
          ],
        },
        {
          label: 'Maillage',
          fields: [
            {
              name: 'relatedServices',
              type: 'relationship',
              relationTo: 'services',
              hasMany: true,
              label: 'Services complémentaires',
            },
            {
              name: 'sectors',
              type: 'relationship',
              relationTo: 'sectors',
              hasMany: true,
              label: 'Secteurs concernés',
            },
          ],
        },
        {
          label: 'Sections',
          description: 'Activer ou désactiver chaque section de la page.',
          fields: [
            {
              name: 'sections',
              type: 'group',
              label: false,
              fields: [
                { name: 'problems', type: 'checkbox', defaultValue: true, label: 'Problématiques' },
                { name: 'deliverables', type: 'checkbox', defaultValue: true, label: 'Livrables' },
                {
                  name: 'methodology',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Méthodologie',
                },
                {
                  name: 'cities',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Villes desservies',
                },
                {
                  name: 'related',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Services complémentaires',
                },
                { name: 'faq', type: 'checkbox', defaultValue: true, label: 'FAQ' },
                {
                  name: 'form',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Formulaire de devis',
                },
              ],
            },
          ],
        },
        { label: 'SEO', fields: [seoGroup, geoGroup] },
        {
          label: 'Intelligence',
          description: 'Rend le service exploitable par Hooked OS sans développement : prompts GEO, opportunités SEO, classement des mots-clés.',
          fields: [
            {
              name: 'searchLabel',
              type: 'text',
              localized: true,
              label: 'Nom générique recherché (singulier)',
              admin: { description: 'Forme féminine utilisée dans les prompts GEO et les opportunités : « agence de media buying », « société de production audiovisuelle ».' },
            },
            {
              name: 'searchLabelPlural',
              type: 'text',
              localized: true,
              label: 'Nom générique (pluriel)',
              admin: { description: 'Ex. « agences de media buying ».' },
            },
            {
              name: 'linkAnchors',
              type: 'textarea',
              localized: true,
              label: 'Ancres de maillage contextuel',
              admin: {
                description:
                  'Une expression par ligne. Quand elle apparaît dans un texte du site (introductions, prestations, FAQ, villes, secteurs), elle renvoie vers ce service : une fois par page, jamais vers la page elle-même.',
              },
            },
            {
              name: 'classifierTerms',
              type: 'textarea',
              label: 'Termes de classement des mots-clés',
              admin: {
                description:
                  'Un terme par ligne (FR, EN ou AR, sans accents nécessaires). Un mot-clé importé qui contient l’un de ces termes est rattaché à ce service, avant les règles par défaut.',
              },
            },
          ],
        },
      ],
    },
  ],
}
