import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { analyseLinks, rebuildLinks, RULE_LABELS } from '../lib/linking'
import { revalidateAfterChange, revalidateAfterDelete } from '../lib/revalidate'

const canSeo = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor', 'analyst')
const canEdit = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')

/**
 * Internal Linking Engine — un document = un lien (source → cible, par langue).
 * Statuts : auto (règle approuvée, inséré sur le site) · suggéré (à valider) · manuel (modifié à la main,
 * jamais écrasé) · désactivé (jamais affiché, jamais recréé). Historique des modifications : versions.
 */
export const InternalLinks: CollectionConfig = {
  slug: 'internal-links',
  labels: { singular: 'Lien interne', plural: 'Maillage interne' },
  admin: {
    useAsTitle: 'anchor',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['sourceLabel', 'anchor', 'targetLabel', 'language', 'rule', 'status', 'score'],
    components: { beforeListTable: ['@/components/admin/LinkingPanel#LinkingPanel'] },
    description:
      'Passez un lien en « manuel » pour modifier son ancre, ou en « désactivé » pour le retirer définitivement du site.',
  },
  versions: { maxPerDoc: 20 },
  // Une ancre modifiée ou un lien désactivé doit apparaître tout de suite sur le site (pages en ISR 300 s).
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  access: { read: canSeo, create: canEdit, update: canEdit, delete: canEdit },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'sourceLabel',
          type: 'text',
          label: 'Page source',
          admin: { width: '40%', readOnly: true },
        },
        {
          name: 'targetLabel',
          type: 'text',
          label: 'Page cible',
          admin: { width: '40%', readOnly: true },
        },
        {
          name: 'language',
          type: 'select',
          required: true,
          options: ['fr', 'en', 'ar'].map((v) => ({ label: v.toUpperCase(), value: v })),
          admin: { width: '20%' },
        },
      ],
    },
    { name: 'anchor', type: 'text', required: true, label: 'Ancre (texte du lien)' },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'suggested',
          options: [
            { label: 'Auto (règle approuvée)', value: 'auto' },
            { label: 'Suggéré', value: 'suggested' },
            { label: 'Manuel', value: 'manual' },
            { label: 'Désactivé', value: 'disabled' },
          ],
          admin: { width: '34%' },
        },
        {
          name: 'rule',
          type: 'select',
          options: Object.entries(RULE_LABELS).map(([value, label]) => ({ label, value })),
          admin: { width: '33%' },
        },
        { name: 'score', type: 'number', admin: { width: '33%' } },
      ],
    },
    { name: 'sourceKey', type: 'text', required: true, index: true, admin: { readOnly: true } },
    { name: 'targetKey', type: 'text', required: true, index: true, admin: { readOnly: true } },
  ],
  endpoints: [
    {
      path: '/rebuild',
      method: 'post',
      handler: async (req) => {
        if (!canEdit({ req })) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        return Response.json(await rebuildLinks(req.payload))
      },
    },
    {
      path: '/analysis',
      method: 'get',
      handler: async (req) => {
        if (!canSeo({ req })) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        return Response.json(await analyseLinks(req.payload))
      },
    },
  ],
}
