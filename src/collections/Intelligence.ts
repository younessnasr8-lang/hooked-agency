import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { importSearchCsv } from '../lib/intelligence/searchImport'
import { runSync } from '../lib/intelligence/sync'
import { syncSearchConsole } from '../lib/searchconsole/sync'
import { documentPerformance, searchConsoleDashboard, type Lang } from '../lib/searchconsole/dashboard'
import { searchConsoleOAuthEndpoints } from '../lib/searchconsole/endpoints'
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
    {
      type: 'row',
      fields: [
        { name: 'date', type: 'date', index: true, label: 'Jour (API)', admin: { width: '25%', date: { pickerAppearance: 'dayOnly' } } },
        {
          name: 'grain',
          type: 'select',
          label: 'Niveau',
          options: [
            { label: 'Requête × page', value: 'query' },
            { label: 'Page (totaux)', value: 'page' },
          ],
          admin: { width: '25%', description: 'Les totaux par page incluent les requêtes anonymisées par Google.' },
        },
        {
          name: 'locale',
          type: 'select',
          index: true,
          label: 'Langue',
          options: [
            { label: 'Français', value: 'fr' },
            { label: 'English', value: 'en' },
            { label: 'العربية', value: 'ar' },
          ],
          admin: { width: '25%' },
        },
        {
          name: 'pageKind',
          type: 'select',
          label: 'Type de page',
          options: ['home', 'service', 'local', 'city', 'sector', 'page', 'post', 'case', 'other'].map((v) => ({ label: v, value: v })),
          admin: { width: '25%' },
        },
      ],
    },
    { name: 'query', type: 'text', index: true },
    { name: 'page', type: 'text', index: true },
    { name: 'path', type: 'text', index: true, label: 'Chemin décodé', admin: { readOnly: true } },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '25%', readOnly: true } },
        { name: 'city', type: 'relationship', relationTo: 'cities', admin: { width: '25%', readOnly: true } },
        { name: 'docCollection', type: 'text', label: 'Collection du document', admin: { width: '25%', readOnly: true } },
        { name: 'docId', type: 'number', label: 'Document', admin: { width: '25%', readOnly: true } },
      ],
    },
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
    ...searchConsoleOAuthEndpoints,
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
    {
      // POST /api/search-performance/gsc-sync { mode: 'daily' | 'backfill' } — lancé en arrière-plan
      path: '/gsc-sync',
      method: 'post',
      handler: async (req) => {
        if (!canRun({ req })) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const b = ((await req.json?.().catch(() => null)) ?? {}) as { mode?: string }
        const mode = b.mode === 'backfill' ? 'backfill' : 'daily'
        void syncSearchConsole(req.payload, mode).catch((e) => req.payload.logger.error(`Search Console : ${(e as Error).message}`))
        return Response.json({ ok: true, message: 'Synchronisation lancée : rechargez la page dans quelques minutes.' })
      },
    },
    {
      // GET /api/search-performance/doc?collection=services&id=12 — panneau de l'éditeur SEO
      path: '/doc',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst', 'editor', 'translator')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const u = new URL(req.url ?? 'http://x')
        const collection = u.searchParams.get('collection') ?? ''
        const id = Number(u.searchParams.get('id'))
        if (!['services', 'cities', 'local-services', 'sectors', 'pages', 'posts'].includes(collection) || !Number.isInteger(id)) return Response.json({ error: 'Paramètres invalides' }, { status: 400 })
        return Response.json(await documentPerformance(req.payload, collection, id))
      },
    },
    {
      // GET /api/search-performance/dashboard?lang=fr&days=28 — données du tableau de bord (JSON)
      path: '/dashboard',
      method: 'get',
      handler: async (req) => {
        if (!canSee({ req })) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const u = new URL(req.url ?? 'http://x')
        const lang = u.searchParams.get('lang')
        return Response.json(await searchConsoleDashboard(req.payload, { lang: (['fr', 'en', 'ar'].includes(lang ?? '') ? lang : 'all') as Lang, days: Number(u.searchParams.get('days')) || 28 }))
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
