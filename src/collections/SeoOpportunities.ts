import { neutralizeFormula } from '../lib/security/core'
import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { syncOpportunities } from '../lib/keywords/opportunities'
import { createDraftFromOpportunity } from '../lib/keywords/drafts'

const canSeo = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst', 'editor')
const canEdit = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')

/**
 * Opportunités SEO / GEO : un groupe d'intention (service × ville × langue × secteur) = une recommandation.
 * Calculées depuis Keyword Intelligence. Statut « Proposée » tant qu'un humain n'a pas validé :
 * aucune page n'est créée ni publiée automatiquement.
 */
export const SeoOpportunities: CollectionConfig = {
  slug: 'seo-opportunities',
  labels: { singular: 'Opportunité SEO', plural: 'Opportunités SEO / GEO' },
  admin: {
    useAsTitle: 'primaryKeywordText',
    group: 'Intelligence SEO / GEO',
    defaultColumns: [
      'primaryKeywordText',
      'kind',
      'language',
      'city',
      'primaryVolumeRange',
      'demandIndex',
      'recommendedUrl',
      'priority',
      'status',
    ],
    listSearchableFields: ['primaryKeywordText', 'secondaryText', 'recommendedUrl'],
    components: { beforeListTable: ['@/components/admin/OpportunityPanel#OpportunityPanel'] },
    description:
      'Indice de demande = somme des volumes Keyword Planner du groupe (tranches Google). Les titles, metas et plans sont des propositions à relire avant toute création de page.',
  },
  access: { read: canSeo, create: canEdit, update: canEdit, delete: canEdit },
  hooks: {
    afterChange: [
      // Validation : les questions GEO du groupe entrent dans le suivi des prompts IA (origine « suggérée »)
      async ({ doc, previousDoc, req }) => {
        if (doc.status !== 'validated' || previousDoc?.status === 'validated' || !doc.geoPrompts)
          return doc
        for (const prompt of String(doc.geoPrompts)
          .split('\n')
          .map((p: string) => p.trim())
          .filter(Boolean)) {
          const ex = await req.payload.find({
            collection: 'ai-prompts',
            depth: 0,
            limit: 1,
            overrideAccess: true,
            where: { prompt: { equals: prompt } },
            req,
          })
          if (ex.docs[0]) continue
          await req.payload.create({
            collection: 'ai-prompts',
            overrideAccess: true,
            req,
            data: {
              prompt,
              language: doc.language,
              city: doc.city ?? undefined,
              service: doc.service ?? undefined,
              sector: doc.sector ?? undefined,
              origin: 'suggested',
              active: true,
            } as never,
          })
        }
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'key',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'langue|type|service|ville|secteur',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'proposed',
      index: true,
      options: [
        { label: 'Proposée', value: 'proposed' },
        { label: 'Validée', value: 'validated' },
        { label: 'Brouillon créé', value: 'draft-created' },
        { label: 'Publiée (après relecture)', value: 'published' },
        { label: 'Rejetée', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'priority',
      type: 'select',
      options: [
        { label: 'P1 — publier en premier', value: '1' },
        { label: 'P2', value: '2' },
        { label: 'P3', value: '3' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'score',
      type: 'number',
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Indice × poids d’intention (×1,2 si la page n’existe pas).',
      },
    },
    {
      name: 'localServiceDraft',
      type: 'relationship',
      relationTo: 'local-services',
      label: 'Brouillon de page (Page Builder)',
      admin: { position: 'sidebar' },
    },
    { name: 'computedAt', type: 'date', admin: { position: 'sidebar', readOnly: true } },
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'select',
          label: 'Type',
          options: [
            { label: 'Optimiser une page existante', value: 'optimize-existing' },
            { label: 'Nouvelle page service × ville', value: 'new-local-page' },
            { label: 'Compléter une page service (brouillon)', value: 'complete-service-page' },
            { label: 'Section sectorielle', value: 'sector-section' },
            { label: 'Guide / article (informationnel)', value: 'content-guide' },
            { label: 'Stratégique (demande non mesurée)', value: 'strategic' },
          ],
          admin: { width: '34%' },
        },
        {
          name: 'language',
          type: 'select',
          options: ['fr', 'en', 'ar'].map((v) => ({ label: v.toUpperCase(), value: v })),
          admin: { width: '16%' },
        },
        {
          name: 'intent',
          type: 'select',
          options: [
            { label: 'Commerciale locale', value: 'local-commercial' },
            { label: 'Commerciale', value: 'commercial' },
            { label: 'Transactionnelle', value: 'transactional' },
            { label: 'Informationnelle', value: 'informational' },
            { label: 'Navigationnelle', value: 'navigational' },
          ],
          admin: { width: '25%' },
        },
        {
          name: 'pageExists',
          type: 'checkbox',
          label: 'Page publiée',
          admin: { width: '25%', readOnly: true },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '34%' } },
        { name: 'city', type: 'relationship', relationTo: 'cities', admin: { width: '33%' } },
        { name: 'sector', type: 'relationship', relationTo: 'sectors', admin: { width: '33%' } },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Mots-clés & données',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'primaryKeywordText',
                  type: 'text',
                  label: 'Mot-clé principal',
                  admin: { width: '50%' },
                },
                {
                  name: 'primaryVolumeRange',
                  type: 'text',
                  label: 'Volume (tranche Google)',
                  admin: { width: '25%', readOnly: true },
                },
                {
                  name: 'cpcMax',
                  type: 'number',
                  label: 'Enchère haute max (MAD)',
                  admin: { width: '25%', readOnly: true },
                },
              ],
            },
            {
              name: 'primaryKeyword',
              type: 'relationship',
              relationTo: 'keywords',
              admin: { readOnly: true },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'demandIndex',
                  type: 'number',
                  label: 'Indice de demande',
                  admin: { width: '33%', readOnly: true },
                },
                {
                  name: 'keywordCount',
                  type: 'number',
                  label: 'Mots-clés regroupés',
                  admin: { width: '33%', readOnly: true },
                },
                {
                  name: 'measuredCount',
                  type: 'number',
                  label: 'dont avec volume',
                  admin: { width: '34%', readOnly: true },
                },
              ],
            },
            {
              name: 'secondaryText',
              type: 'textarea',
              label: 'Mots-clés secondaires (synonymes regroupés)',
              admin: { readOnly: true, rows: 10 },
            },
            {
              name: 'secondaryKeywords',
              type: 'relationship',
              relationTo: 'keywords',
              hasMany: true,
              admin: { readOnly: true },
            },
            {
              name: 'cannibalisation',
              type: 'textarea',
              label: '⚠️ Risque de cannibalisation',
              admin: { readOnly: true, condition: (d) => Boolean(d?.cannibalisation) },
            },
          ],
        },
        {
          label: 'Brief SEO',
          fields: [
            { name: 'recommendedUrl', type: 'text', label: 'URL recommandée' },
            { name: 'seoTitle', type: 'text', label: 'Title SEO', maxLength: 70 },
            {
              name: 'metaDescription',
              type: 'textarea',
              label: 'Meta description',
              maxLength: 170,
            },
            { name: 'h1', type: 'text', label: 'H1' },
            {
              name: 'outline',
              type: 'array',
              label: 'Plan H2 / H3',
              fields: [
                { name: 'h2', type: 'text', required: true },
                { name: 'h3', type: 'text', label: 'H3 (séparés par ·)' },
              ],
            },
          ],
        },
        {
          label: 'Maillage interne',
          fields: [
            {
              name: 'internalLinks',
              type: 'array',
              label: 'Pages à relier',
              admin: {
                description:
                  'Calculé par l’Internal Linking Engine : parent, ville, même ville, même service, services liés, conversion.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'url', type: 'text', admin: { width: '40%' } },
                    { name: 'anchor', type: 'text', label: 'Ancre', admin: { width: '30%' } },
                    { name: 'reason', type: 'text', label: 'Rôle', admin: { width: '20%' } },
                    { name: 'exists', type: 'checkbox', label: 'Publiée', admin: { width: '10%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'GEO',
          fields: [
            {
              name: 'geoPrompts',
              type: 'textarea',
              label: 'Questions à suivre dans les moteurs IA',
              admin: {
                rows: 4,
                description:
                  'Suggestions (fréquence réelle inconnue). Ajoutées aux « Prompts IA » quand l’opportunité est validée.',
              },
            },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Audit on-page (page existante vs brief)',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'coverageScore',
              type: 'number',
              label: 'Couverture des mots-clés (%)',
              admin: { width: '33%', readOnly: true },
            },
            {
              name: 'auditedAt',
              type: 'date',
              label: 'Audité le',
              admin: { width: '33%', readOnly: true },
            },
            {
              name: 'optimizationDraft',
              type: 'checkbox',
              label: 'Optimisation préparée en brouillon',
              admin: {
                width: '34%',
                readOnly: true,
                description:
                  'Title / meta proposés enregistrés comme version brouillon de la page.',
              },
            },
          ],
        },
        {
          name: 'onPageAudit',
          type: 'textarea',
          label: 'Constats et actions',
          admin: { rows: 10, readOnly: true },
        },
        {
          name: 'strategicRationale',
          type: 'textarea',
          label: 'Justification stratégique',
          admin: { condition: (d) => d?.kind === 'strategic' },
        },
      ],
    },
    { name: 'notes', type: 'textarea' },
  ],
  endpoints: [
    {
      // POST /api/seo-opportunities/generate : recalcule les opportunités (statuts et modifications conservés)
      path: '/generate',
      method: 'post',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo'))
          return Response.json({ error: 'Accès refusé' }, { status: 403 })
        return Response.json(await syncOpportunities(req.payload))
      },
    },
    {
      // POST /api/seo-opportunities/:id/create-draft : brouillon de page locale pré-rempli (jamais publié)
      path: '/:id/create-draft',
      method: 'post',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo'))
          return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const res = await createDraftFromOpportunity(req.payload, Number(req.routeParams?.id))
        return 'error' in res
          ? Response.json({ error: res.error }, { status: 400 })
          : Response.json(res)
      },
    },
    {
      // GET /api/seo-opportunities/export : export CSV des opportunités (plan de publication)
      path: '/export',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst', 'editor'))
          return new Response('Accès refusé', { status: 403 })
        const res = await req.payload.find({
          collection: 'seo-opportunities',
          depth: 1,
          limit: 10000,
          pagination: false,
          overrideAccess: true,
          sort: '-score',
        })
        const cols = [
          'priority',
          'status',
          'kind',
          'language',
          'service',
          'city',
          'primaryKeywordText',
          'primaryVolumeRange',
          'demandIndex',
          'keywordCount',
          'recommendedUrl',
          'seoTitle',
          'metaDescription',
          'h1',
          'outline',
          'internalLinks',
          'cannibalisation',
        ] as const
        const esc = (v: unknown) => `"${String(neutralizeFormula(String(v ?? ''))).replace(/"/g, '""')}"`
        const val = (d: Record<string, unknown>, c: string) => {
          const v = d[c]
          if (c === 'outline')
            return ((v as { h2: string; h3?: string }[]) ?? [])
              .map((x) => `H2 ${x.h2}${x.h3 ? ` [H3 ${x.h3}]` : ''}`)
              .join(' | ')
          if (c === 'internalLinks')
            return ((v as { url: string }[]) ?? []).map((x) => x.url).join(' | ')
          if (v && typeof v === 'object')
            return (
              (v as { title?: string; name?: string }).title ?? (v as { name?: string }).name ?? ''
            )
          return v
        }
        const csv = [
          cols.join(','),
          ...res.docs.map((d) =>
            cols.map((c) => esc(val(d as unknown as Record<string, unknown>, c))).join(','),
          ),
        ].join('\n')
        return new Response('﻿' + csv, {
          headers: {
            'content-type': 'text/csv; charset=utf-8',
            'content-disposition': 'attachment; filename="opportunites-seo.csv"',
          },
        })
      },
    },
  ],
}
