import type { CollectionConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { aiTrafficSecret, geoDashboard, recordAiTraffic } from '../lib/geo/traffic'
import { verifyBot } from '../lib/geo/verify'

/**
 * Trafic IA observé sur le site public, agrégé par jour × type × agent × page :
 * - « bot » : requête d'un robot IA identifié par son user-agent (déclaratif : un user-agent se copie) ;
 * - « referral » : visite d'une personne arrivant depuis une plateforme IA (referrer ou utm_source).
 * Alimenté uniquement par src/proxy.ts (appel interne signé). Les robots sont vérifiés par IP (listes officielles des éditeurs) ;
 * aucune donnée personnelle n'est conservée (ni IP, ni user-agent complet).
 */
const canRead = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')

export const AiTraffic: CollectionConfig = {
  slug: 'ai-traffic',
  labels: { singular: 'Trafic IA', plural: 'Trafic IA' },
  admin: {
    group: 'Intelligence',
    useAsTitle: 'agent',
    defaultColumns: ['day', 'kind', 'agent', 'verification', 'path', 'hits'],
    description: 'Visites des robots IA et visiteurs venus des plateformes IA, relevées automatiquement. Tableau de bord : Hooked OS → Visibilité IA.',
  },
  access: { read: canRead, create: () => false, update: () => false, delete: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin') },
  timestamps: false,
  fields: [
    { name: 'day', type: 'text', required: true, index: true, label: 'Jour (AAAA-MM-JJ)' },
    { name: 'kind', type: 'select', required: true, index: true, options: [{ label: 'Robot IA', value: 'bot' }, { label: 'Visite depuis une IA', value: 'referral' }] },
    { name: 'agent', type: 'text', required: true, index: true, label: 'Robot ou plateforme' },
    { name: 'category', type: 'text', label: 'Catégorie (recherche, à la demande, entraînement, moteur de recherche)' },
    {
      name: 'verification',
      type: 'select',
      label: 'Vérification (robots)',
      defaultValue: 'unverifiable',
      index: true,
      options: [
        { label: 'Vérifié (IP officielle)', value: 'verified' },
        { label: 'Usurpé (IP hors liste officielle)', value: 'spoofed' },
        { label: 'Non vérifiable (pas de liste publiée)', value: 'unverifiable' },
      ],
    },
    { name: 'path', type: 'text', required: true, label: 'Page' },
    { name: 'hits', type: 'number', required: true, defaultValue: 0 },
  ],
  endpoints: [
    {
      // POST /api/ai-traffic/hit — appel interne de src/proxy.ts, signé ; jamais public.
      path: '/hit',
      method: 'post',
      handler: async (req) => {
        if (req.headers.get('x-hooked-internal') !== aiTrafficSecret()) return Response.json({ error: 'interdit' }, { status: 403 })
        const body = (await req.json?.().catch(() => null)) as { kind?: string; agent?: string; category?: string; path?: string; ip?: string } | null
        if (!body?.agent || !body.path || (body.kind !== 'bot' && body.kind !== 'referral')) return Response.json({ ok: false }, { status: 400 })
        // L'IP sert uniquement à la vérification, elle n'est jamais enregistrée.
        const verification = body.kind === 'bot' ? await verifyBot(body.agent, body.ip) : 'unverifiable'
        await recordAiTraffic(req.payload, { kind: body.kind, agent: body.agent, category: body.category ?? '', path: body.path, verification })
        return Response.json({ ok: true })
      },
    },
    {
      // GET /api/ai-traffic/dashboard — tableau de bord GEO (robots, visites, leads, mentions, citations).
      path: '/dashboard',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
        return Response.json(await geoDashboard(req.payload))
      },
    },
  ],
}
