import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { detectLanguage, parseKeywordFile, type KeywordSource } from '../lib/keywords/parse'
import { analyseKeywords, buildBrief, loadKeywords } from '../lib/keywords/analysis'

const canSeo = ({ req }: { req: PayloadRequest }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')

/**
 * Keyword Intelligence : mots-clés (recherche Google) et prompts IA, avec leur source et leur date.
 * Aucune donnée inventée : un volume vide signifie « non mesuré ».
 */
export const Keywords: CollectionConfig = {
  slug: 'keywords',
  labels: { singular: 'Mot-clé', plural: 'Mots-clés & prompts' },
  admin: {
    useAsTitle: 'keyword',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['keyword', 'language', 'city', 'service', 'volume', 'dataStatus', 'intent', 'mapping', 'targetUrl', 'priority'],
    listSearchableFields: ['keyword', 'cluster'],
    components: { beforeListTable: ['@/components/admin/KeywordInsights#KeywordInsights', '@/components/admin/KeywordImport#KeywordImport'] },
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data) data.dataStatus = typeof data.volume === 'number' ? 'measured' : 'to-analyze'
        return data
      },
    ],
  },
  access: { read: canSeo, create: canSeo, update: canSeo, delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo') },
  fields: [
    { name: 'keyword', type: 'text', required: true, index: true, label: 'Mot-clé ou prompt' },
    {
      type: 'row',
      fields: [
        {
          name: 'keywordType',
          type: 'select',
          label: 'Type de mot-clé',
          options: [
            { label: 'Principal', value: 'primary' },
            { label: 'Secondaire', value: 'secondary' },
            { label: 'Longue traîne', value: 'long-tail' },
            { label: 'Question', value: 'question' },
            { label: 'Prix', value: 'price' },
            { label: 'Comparatif', value: 'comparison' },
            { label: 'Sectoriel', value: 'sector' },
          ],
          admin: { width: '25%' },
        },
        {
          name: 'dataStatus',
          type: 'select',
          defaultValue: 'to-analyze',
          label: 'Données',
          options: [
            { label: 'À analyser (aucune donnée)', value: 'to-analyze' },
            { label: 'Mesuré', value: 'measured' },
          ],
          admin: { width: '25%', readOnly: true, description: 'Calculé : « Mesuré » dès qu’un volume réel est importé.' },
        },
        {
          name: 'language',
          type: 'select',
          required: true,
          defaultValue: 'fr',
          options: [
            { label: 'Français', value: 'fr' },
            { label: 'English', value: 'en' },
            { label: 'العربية', value: 'ar' },
          ],
          admin: { width: '25%' },
        },
        { name: 'country', type: 'text', defaultValue: 'MA', label: 'Pays', admin: { width: '25%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'relationship', relationTo: 'services', admin: { width: '33%' } },
        { name: 'subService', type: 'text', label: 'Sous-service', admin: { width: '33%' } },
        { name: 'city', type: 'relationship', relationTo: 'cities', label: 'Ville ciblée (vide = national)', admin: { width: '33%' } },
        { name: 'dataLocation', type: 'text', label: 'Zone géographique des données (ex. Maroc, Casablanca)', admin: { width: '33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'sector', type: 'relationship', relationTo: 'sectors', admin: { width: '33%' } },
        { name: 'cluster', type: 'text', index: true, admin: { width: '33%' } },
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
          admin: { width: '33%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'volume', type: 'number', label: 'Volume mensuel', admin: { width: '20%' } },
        { name: 'difficulty', type: 'number', label: 'Difficulté', admin: { width: '20%' } },
        { name: 'cpc', type: 'number', label: 'CPC', admin: { width: '20%' } },
        { name: 'adCompetition', type: 'text', label: 'Concurrence pub.', admin: { width: '20%' } },
        { name: 'position', type: 'number', label: 'Position Google', admin: { width: '20%' } },
        {
          name: 'priority',
          type: 'select',
          defaultValue: '2',
          options: [
            { label: 'P1', value: '1' },
            { label: 'P2', value: '2' },
            { label: 'P3', value: '3' },
          ],
          admin: { width: '20%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'targetUrl', type: 'text', label: 'URL cible (ex. /fr/agence-seo-casablanca)', admin: { width: '60%' } },
        {
          name: 'mapping',
          type: 'select',
          defaultValue: 'unmapped',
          label: 'Mapping',
          options: [
            { label: 'Page dédiée publiée', value: 'mapped' },
            { label: 'Page parente (page locale manquante)', value: 'missing-page' },
            { label: 'Non mappé', value: 'unmapped' },
          ],
          admin: { width: '40%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'source',
          type: 'select',
          required: true,
          defaultValue: 'manual',
          options: [
            { label: 'Google Keyword Planner', value: 'keyword-planner' },
            { label: 'Ahrefs', value: 'ahrefs' },
            { label: 'Semrush', value: 'semrush' },
            { label: 'Keyword Tool', value: 'keyword-tool' },
            { label: 'Google Search Console', value: 'search-console' },
            { label: 'Google Trends', value: 'google-trends' },
            { label: 'Google Autocomplete', value: 'google-autocomplete' },
            { label: 'Bing Webmaster Tools', value: 'bing-webmaster' },
            { label: 'Générateur Hooked (non mesuré)', value: 'generator' },
            { label: 'Saisie manuelle', value: 'manual' },
            { label: 'Autre', value: 'other' },
          ],
          admin: { width: '50%' },
        },
        { name: 'collectedAt', type: 'date', label: 'Date de collecte', admin: { width: '50%' } },
      ],
    },
    { name: 'competitorUrls', type: 'text', hasMany: true, label: 'Pages concurrentes positionnées (URL)' },
    { name: 'notes', type: 'textarea' },
  ],
  endpoints: [
    {
      // GET /api/keywords/analysis : opportunités, pages manquantes, cannibalisation
      path: '/analysis',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        return Response.json(await analyseKeywords(req.payload))
      },
    },
    {
      // GET /api/keywords/export : export CSV complet
      path: '/export',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')) return new Response('Accès refusé', { status: 403 })
        const rows = await loadKeywords(req.payload)
        const cols = ['keyword', 'language', 'service', 'city', 'cluster', 'intent', 'volume', 'position', 'targetUrl', 'mapping', 'dataStatus', 'priority'] as const
        const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
        const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc((r as Record<string, unknown>)[c])).join(','))].join('\n')
        return new Response('\uFEFF' + csv, {
          headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="keywords-${new Date().toISOString().slice(0, 10)}.csv"` },
        })
      },
    },
    {
      // GET /api/keywords/brief?language=fr&cluster=seo : brief SEO en Markdown
      path: '/brief',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor')) return new Response('Accès refusé', { status: 403 })
        const url = new URL(req.url || '', 'http://x')
        const md = await buildBrief(req.payload, url.searchParams.get('language') || 'fr', url.searchParams.get('cluster') || '')
        return new Response(md, { headers: { 'content-type': 'text/markdown; charset=utf-8' } })
      },
    },
    {
      // POST /api/keywords/create-draft {serviceId, cityId} : brouillon de page service × ville (jamais publié automatiquement)
      path: '/create-draft',
      method: 'post',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const body = (await req.json?.()) as { serviceId?: number; cityId?: number }
        if (!body?.serviceId || !body?.cityId) return Response.json({ error: 'serviceId et cityId requis' }, { status: 400 })
        const exists = await req.payload.find({
          collection: 'local-services',
          depth: 0,
          limit: 1,
          draft: true,
          overrideAccess: true,
          where: { and: [{ service: { equals: body.serviceId } }, { city: { equals: body.cityId } }] },
        })
        if (exists.docs[0]) return Response.json({ id: exists.docs[0].id, existed: true })
        const [svc, city] = await Promise.all([
          req.payload.findByID({ collection: 'services', id: body.serviceId, locale: 'fr', depth: 0, draft: true, overrideAccess: true }),
          req.payload.findByID({ collection: 'cities', id: body.cityId, locale: 'fr', depth: 0, overrideAccess: true }),
        ])
        const cityPart = city.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
        const doc = await req.payload.create({
          collection: 'local-services',
          locale: 'fr',
          draft: true,
          overrideAccess: true,
          data: {
            internalName: `${svc.title} × ${city.name}`,
            service: svc.id,
            city: city.id,
            slug: `${svc.slug}-${cityPart}`,
            h1: `${svc.title} à ${city.name}`,
            intro: '',
            localContent: '',
            qualityChecked: false,
            review: 'todo',
            _status: 'draft',
          } as never,
        })
        return Response.json({ id: doc.id, existed: false })
      },
    },
    {
      // POST /api/keywords/import (multipart : file, source, language, collectedAt)
      path: '/import',
      method: 'post',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        const form = await req.formData?.()
        const file = form?.get('file')
        if (!file || typeof file === 'string') return Response.json({ error: 'Fichier manquant' }, { status: 400 })
        if (file.size > 10 * 1024 * 1024) return Response.json({ error: 'Fichier trop lourd (10 Mo max)' }, { status: 400 })
        const source = String(form?.get('source') || 'other') as KeywordSource
        const language = (String(form?.get('language') || 'fr') as 'fr' | 'en' | 'ar')
        const collectedAt = String(form?.get('collectedAt') || new Date().toISOString().slice(0, 10))

        let parsed
        try {
          parsed = await parseKeywordFile(file.name, Buffer.from(await file.arrayBuffer()))
        } catch (e) {
          return Response.json({ error: (e as Error).message }, { status: 400 })
        }

        // Détection de la ville à partir des noms connus (toutes langues)
        const cities = await req.payload.find({ collection: 'cities', locale: 'all', depth: 0, limit: 200, draft: true, overrideAccess: true })
        const cityNames = cities.docs.flatMap((c) => {
          const names = (c as unknown as { name: Record<string, string> }).name || {}
          return Object.values(names)
            .filter(Boolean)
            .map((n) => ({ id: c.id, n: n.toLowerCase() }))
        })
        cityNames.push(...cities.docs.filter((c) => /casablanca/i.test(JSON.stringify((c as unknown as { name: unknown }).name))).map((c) => ({ id: c.id, n: 'casa' })))

        let created = 0
        let updated = 0
        for (const r of parsed.rows.slice(0, 5000)) {
          const lang = detectLanguage(r.keyword, language)
          const lower = r.keyword.toLowerCase()
          const city = cityNames.find((c) => new RegExp(`(^|\\s)${c.n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(lower))?.id
          const data = {
            keyword: r.keyword,
            dataLocation: city ? undefined : 'Maroc',
            language: lang,
            source: (['keyword-planner', 'ahrefs', 'semrush', 'keyword-tool', 'search-console'].includes(source) ? source : 'other') as 'other',
            collectedAt,
            volume: r.volume ?? undefined,
            difficulty: r.difficulty ?? undefined,
            cpc: r.cpc ?? undefined,
            position: r.position ?? undefined,
            ...(r.url ? { targetUrl: r.url } : {}),
            ...(r.competition ? { adCompetition: r.competition } : {}),
            ...(city ? { city } : {}),
          }
          const candidates = await req.payload.find({
            collection: 'keywords',
            depth: 0,
            limit: 50,
            overrideAccess: true,
            // Un mot-clé = une ligne par langue, quelle que soit la source : les métriques réelles remplacent la base générée
            where: {
              and: [
                { keyword: { like: r.keyword } },
                { language: { equals: lang } },
              ],
            },
          })
          // Correspondance exacte, sans tenir compte de la casse
          const match = candidates.docs.find((d) => String((d as { keyword?: string }).keyword).toLowerCase() === lower)
          if (match) {
            await req.payload.update({ collection: 'keywords', id: match.id, data: { ...data, keyword: String((match as { keyword?: string }).keyword) }, overrideAccess: true })
            updated++
          } else {
            await req.payload.create({ collection: 'keywords', data, overrideAccess: true })
            created++
          }
        }
        return Response.json({
          created,
          updated,
          total: parsed.rows.length,
          maskedMetrics: parsed.maskedMetrics,
          columns: parsed.headerRow,
        })
      },
    },
  ],
}
