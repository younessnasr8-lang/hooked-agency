import { APIError, type CollectionConfig, type Field } from 'payload'
import { createPageFromTemplate, savePageAsTemplate } from '../lib/pageTemplates'
import { canEditContent, canManageContent, publicPublished } from '../access/roles'
import { PAGE_BLOCKS } from '../blocks'
import { reviewField, seoGroup, geoGroup, slugField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'
import { knownOrigin } from '../lib/admin-host'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const previewPath = (doc: { slug?: string }, locale?: string) =>
  `/preview?url=${encodeURIComponent(`/${locale || 'fr'}/${String(doc?.slug ?? '')}`)}`

/**
 * Page Builder : pages institutionnelles, légales, landing pages, comparatifs, pages secteurs, outils…
 * - Sections (blocs) ajoutées, supprimées, dupliquées et réordonnées par glisser-déposer, par langue.
 * - Brouillons, historique des versions et restauration, publication programmée, aperçu desktop / tablette / mobile.
 * - Workflow : statut de relecture par langue (À faire → Brouillon → À relire → Validé).
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages (Page Builder)' },
  admin: {
    useAsTitle: 'title',
    group: 'Contenu',
    defaultColumns: ['title', 'slug', 'pageType', 'review', '_status', 'updatedAt'],
    livePreview: {
      // Aperçu servi par l'hôte où se trouve l'administration (os.… ou domaine public) : le cookie de session y est.
      url: ({ data, locale, req }) =>
        `${knownOrigin(req?.headers?.get('host'), SITE) ?? SITE}${previewPath(data as { slug?: string }, locale?.code)}`,
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablette', name: 'tablet', width: 820, height: 1180 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
    preview: (doc, { locale }) => previewPath(doc as { slug?: string }, locale),
    components: { beforeListTable: ['@/components/admin/PageTemplatesPanel#PageTemplatesPanel'] },
  },
  endpoints: [
    {
      path: '/from-template',
      method: 'post',
      handler: async (req) => {
        if (!req.user) return Response.json({ error: 'Connexion requise' }, { status: 401 })
        const body = (await req.json?.()) as { templateId?: number; title?: string; slug?: string }
        try {
          const page = await createPageFromTemplate(
            req,
            Number(body.templateId),
            body.title ?? '',
            body.slug ?? '',
          )
          return Response.json({ id: page.id })
        } catch (e) {
          return Response.json({ error: (e as Error).message }, { status: 400 })
        }
      },
    },
    {
      path: '/:id/save-as-template',
      method: 'post',
      handler: async (req) => {
        if (!req.user) return Response.json({ error: 'Connexion requise' }, { status: 401 })
        const body = (await req.json?.()) as { name?: string }
        try {
          const tpl = await savePageAsTemplate(req, Number(req.routeParams?.id), body.name ?? '')
          return Response.json({ id: tpl.id })
        } catch (e) {
          return Response.json({ error: (e as Error).message }, { status: 400 })
        }
      },
    },
  ],
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, maxPerDoc: 50 },
  access: {
    read: publicPublished,
    create: canManageContent,
    update: canEditContent,
    delete: canManageContent,
  },
  hooks: {
    // Pages légales : publication autorisée en staging (CONTENT_PREVIEW=true) pour relecture, mais
    // bloquée en production tant que la case « Validé par un juriste » n'est pas cochée.
    beforeChange: [
      ({ data }) => {
        if (
          data?.pageType === 'legal' &&
          data?._status === 'published' &&
          !data?.legalReview &&
          process.env.CONTENT_PREVIEW !== 'true'
        )
          throw new APIError(
            'Page légale : validation juridique requise avant publication en production (case « Validé par un juriste »).',
            400,
            undefined,
            true,
          )
        return data
      },
    ],
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
      label: 'Titre interne / fil d’Ariane',
      hooks: { beforeDuplicate: [({ value }) => (value ? `${value} (copie)` : value)] },
    },
    {
      // Duplication (bouton « Dupliquer » de l'admin) : slug suffixé, rôle retiré, copie en brouillon
      ...slugField('Ex. a-propos, mentions-legales'),
      hooks: {
        beforeDuplicate: [
          ({ value }) => (value ? `${value}-copie-${Date.now().toString(36)}` : value),
        ],
      },
    } as Field,
    {
      name: 'systemKey',
      hooks: { beforeDuplicate: [() => null] },
      type: 'select',
      label: 'Rôle de la page (liens automatiques)',
      unique: true,
      admin: {
        position: 'sidebar',
        description:
          'Utilisé par l’en-tête, le pied de page et les formulaires pour trouver la page, quel que soit son slug.',
      },
      options: [
        { label: 'À propos', value: 'about' },
        { label: 'Notre agence', value: 'agency' },
        { label: 'Équipe', value: 'team' },
        { label: 'Expertises', value: 'expertise' },
        { label: 'Références', value: 'references' },
        { label: 'Réalisations', value: 'work' },
        { label: 'Études de cas', value: 'case-studies' },
        { label: 'Tarifs', value: 'pricing' },
        { label: 'Contact', value: 'contact' },
        { label: 'Mentions légales', value: 'legal-notice' },
        { label: 'Confidentialité', value: 'privacy' },
        { label: 'Cookies', value: 'cookies' },
        { label: 'Gestion du consentement', value: 'consent' },
      ],
    },
    reviewField,
    {
      name: 'templateTools',
      type: 'ui',
      admin: {
        position: 'sidebar',
        components: { Field: '@/components/admin/SaveAsTemplate#SaveAsTemplate' },
      },
    },
    {
      name: 'pageType',
      type: 'select',
      required: true,
      defaultValue: 'institutional',
      label: 'Modèle',
      options: [
        { label: 'Institutionnelle (agence, équipe…)', value: 'institutional' },
        { label: 'Légale', value: 'legal' },
        { label: 'Contact', value: 'contact' },
        { label: 'Landing page', value: 'landing' },
        { label: 'Page secteur', value: 'sector' },
        { label: 'Service × secteur', value: 'service-sector' },
        { label: 'Tarifs', value: 'pricing' },
        { label: 'Comparatif', value: 'comparison' },
        { label: 'Références / réalisations', value: 'references' },
        { label: 'Outil', value: 'tool' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'legalReview',
      type: 'checkbox',
      label: 'Validation juridique effectuée',
      admin: {
        position: 'sidebar',
        condition: (d) => d?.pageType === 'legal',
        description:
          'À cocher par la direction après relecture par un juriste, avant la mise en production.',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      localized: true,
      label: 'Sections de la page',
      labels: { singular: 'Section', plural: 'Sections' },
      blocks: PAGE_BLOCKS,
      // Règle « un seul H1 par page » : le bloc Hero porte le H1, il n'est autorisé qu'en première position.
      validate: (value: unknown) => {
        const blocks = (value ?? []) as { blockType: string }[]
        const heroes = blocks.map((b, i) => (b.blockType === 'hero' ? i : -1)).filter((i) => i >= 0)
        if (heroes.length > 1) return 'Une seule section Hero par page (elle porte le H1).'
        if (heroes.length === 1 && heroes[0] !== 0)
          return 'La section Hero doit être la première section.'
        return true
      },
    },
    {
      name: 'relatedServices',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      label: 'Services liés (maillage automatique)',
      admin: {
        position: 'sidebar',
        description:
          'La page reçoit un lien depuis chacun de ces services et pointe vers eux. Les liens sont recalculés à chaque publication.',
      },
    },
    {
      type: 'collapsible',
      label: 'SEO technique',
      admin: { initCollapsed: true },
      fields: [
        seoGroup,
        geoGroup,
        {
          name: 'canonical',
          type: 'text',
          label: 'Canonical personnalisée (vide = URL de la page)',
          admin: {
            description: 'URL absolue. À n’utiliser que pour un contenu dupliqué volontaire.',
          },
        },
        {
          name: 'schemaType',
          type: 'select',
          defaultValue: 'WebPage',
          label: 'Type de données structurées',
          options: [
            'WebPage',
            'AboutPage',
            'ContactPage',
            'CollectionPage',
            'FAQPage',
            'ItemPage',
          ].map((v) => ({ label: v, value: v })),
        },
        {
          name: 'breadcrumbParent',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Page parente (fil d’Ariane)',
        },
      ],
    },
  ],
}
