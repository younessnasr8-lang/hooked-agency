import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { importSearchCsv } from '../lib/intelligence/searchImport'
import { runSync } from '../lib/intelligence/sync'
import type { IntegrationKey } from '../lib/intelligence/registry'

const canSee = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')
const canRun = ({ req }: { req: PayloadRequest }) =>
  hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')

/** Performances de recherche (Google Search Console, Bing) : API ou import CSV. Une ligne = requête × page × jour/période. */
export const SearchPerformance: CollectionConfig = {
  slug: 'search-performance',
  labels: { singular: 'Performance de recherche', plural: 'Performances Google / Bing' },
  admin: {
    useAsTitle: 'query',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['source', 'query', 'page', 'clicks', 'impressions', 'position', 'periodEnd'],
  },
  access: { read: canSee, create: canRun, update: canRun, delete: canRun },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'source',
          type: 'select',
          required: true,
          options: [
            { label: 'Google Search Console', value: 'gsc' },
            { label: 'Bing Webmaster', value: 'bing' },
          ],
          admin: { width: '25%' },
        },
        {
          name: 'method',
          type: 'select',
          required: true,
          defaultValue: 'csv',
          options: [
            { label: 'Import CSV', value: 'csv' },
            { label: 'API', value: 'api' },
          ],
          admin: { width: '25%' },
        },
        { name: 'periodStart', type: 'date', admin: { width: '25%' } },
        { name: 'periodEnd', type: 'date', admin: { width: '25%' } },
      ],
    },
    { name: 'query', type: 'text', index: true },
    { name: 'page', type: 'text', index: true },
    {
      type: 'row',
      fields: [
        { name: 'clicks', type: 'number', admin: { width: '20%' } },
        { name: 'impressions', type: 'number', admin: { width: '20%' } },
        { name: 'ctr', type: 'number', admin: { width: '20%' } },
        { name: 'position', type: 'number', admin: { width: '20%' } },
        { name: 'country', type: 'text', admin: { width: '20%' } },
      ],
    },
    { name: 'device', type: 'text' },
    { name: 'batch', type: 'text', index: true, admin: { readOnly: true } },
  ],
  endpoints: [
    {
      path: '/import',
      method: 'post',
      handler: async (req) => {
        if (!canRun({ req })) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const form = await req.formData?.()
        const file = form?.get('file') as File | null
        const source = String(form?.get('source') ?? 'gsc') as 'gsc' | 'bing'
        if (!file) return Response.json({ error: 'Fichier manquant' }, { status: 400 })
        try {
          return Response.json(
            await importSearchCsv(
              req.payload,
              source,
              await file.text(),
              String(form?.get('periodEnd') ?? '') || undefined,
            ),
          )
        } catch (e) {
          return Response.json({ error: (e as Error).message }, { status: 400 })
        }
      },
    },
  ],
}

/** Journal des synchronisations : statut, volume importé, erreurs, coût estimé (0 pour les sources gratuites). */
export const IntegrationRuns: CollectionConfig = {
  slug: 'integration-runs',
  labels: { singular: 'Synchronisation', plural: 'Intégrations — journal' },
  admin: {
    useAsTitle: 'integration',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['integration', 'status', 'imported', 'costUsd', 'createdAt'],
  },
  access: { read: canSee, create: canRun, update: () => false, delete: canRun },
  defaultSort: '-createdAt',
  fields: [
    { name: 'integration', type: 'text', required: true, index: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      options: ['ok', 'error', 'skipped'].map((v) => ({ label: v, value: v })),
    },
    { name: 'imported', type: 'number', defaultValue: 0 },
    { name: 'costUsd', type: 'number', defaultValue: 0, label: 'Coût estimé (USD)' },
    { name: 'message', type: 'textarea' },
  ],
  endpoints: [
    {
      path: '/sync',
      method: 'post',
      handler: async (req) => {
        if (!canRun({ req })) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const key = String(
          new URL(req.url ?? 'http://x').searchParams.get('key') ?? '',
        ) as IntegrationKey
        return Response.json(await runSync(req.payload, key))
      },
    },
  ],
}

/** Mesures Core Web Vitals (PageSpeed Insights, laboratoire + données terrain CrUX si disponibles). */
export const PerformanceAudits: CollectionConfig = {
  slug: 'performance-audits',
  labels: { singular: 'Mesure de performance', plural: 'Performance (PageSpeed)' },
  admin: {
    useAsTitle: 'url',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['url', 'strategy', 'score', 'lcpMs', 'cls', 'inpMs', 'createdAt'],
  },
  access: { read: canSee, create: canRun, update: () => false, delete: canRun },
  defaultSort: '-createdAt',
  fields: [
    { name: 'url', type: 'text', required: true },
    {
      name: 'strategy',
      type: 'select',
      options: ['mobile', 'desktop'].map((v) => ({ label: v, value: v })),
    },
    { name: 'score', type: 'number', label: 'Score Lighthouse (0–100)' },
    { name: 'lcpMs', type: 'number', label: 'LCP (ms, labo)' },
    { name: 'cls', type: 'number', label: 'CLS (labo)' },
    { name: 'tbtMs', type: 'number', label: 'TBT (ms, labo)' },
    { name: 'inpMs', type: 'number', label: 'INP (ms, terrain CrUX)' },
    { name: 'fieldLcpMs', type: 'number', label: 'LCP (ms, terrain CrUX)' },
    {
      name: 'passes',
      type: 'checkbox',
      label: 'Objectifs atteints (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1)',
    },
  ],
}
