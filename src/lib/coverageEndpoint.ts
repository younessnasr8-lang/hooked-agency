import type { Endpoint } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import { hasRole, type Role } from '@/access/roles'
import { coverageCsv, coverageMatrix } from './coverage'
import { coverageAudit, coverageAuditCsv } from './coverageAudit'
import { DEFAULT_RULES, validateRules, type CoverageRules } from './coverageRules'

/** GET /api/coverage-csv : export de la matrice de couverture (équipe connectée uniquement). */
export const coverageEndpoint: Endpoint = {
  path: '/coverage-csv',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
    const csv = coverageCsv(await coverageMatrix(req.payload))
    return new Response(csv, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="couverture-${new Date().toISOString().slice(0, 10)}.csv"` } })
  },
}

/** GET /api/coverage-audit-csv : audit exhaustif des 693 combinaisons (équipe connectée uniquement). */
export const coverageAuditEndpoint: Endpoint = {
  path: '/coverage-audit-csv',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
    const csv = coverageAuditCsv(await coverageAudit(req.payload))
    return new Response(csv, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="audit-couverture-693-${new Date().toISOString().slice(0, 10)}.csv"` } })
  },
}

/**
 * POST /api/coverage-rules : nouvelle version des règles de score (admin et SEO uniquement), depuis le formulaire du
 * Coverage Manager. Bornes contrôlées, motif obligatoire ; chaque version est conservée (journal des intégrations).
 */
export const coverageRulesEndpoint: Endpoint = {
  path: '/coverage-rules',
  method: 'post',
  handler: async (req) => {
    const back = (msg: string) => Response.redirect(new URL(`/admin/coverage?regles=${encodeURIComponent(msg)}#regles`, req.url ?? 'http://localhost'), 303)
    if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
    const form = await (req as unknown as Request).formData().catch(() => null)
    if (!form) return back('formulaire illisible')
    const num = (k: string, d: number) => {
      const v = form.get(k)
      return v === null || v === '' ? d : Number(v)
    }
    const reason = String(form.get('reason') ?? '').trim()
    if (reason.length < 10) return back('motif obligatoire (10 caractères au moins)')
    const weights = Object.fromEntries(Object.entries(DEFAULT_RULES.weights).map(([k, d]) => [k, num(`w.${k}`, d)])) as CoverageRules['weights']
    const rules: CoverageRules = { weights, threshold: num('threshold', DEFAULT_RULES.threshold), nationalDemandMin: num('nationalDemandMin', DEFAULT_RULES.nationalDemandMin), overlapMin: num('overlapMin', DEFAULT_RULES.overlapMin), strategicReviewMargin: num('strategicReviewMargin', DEFAULT_RULES.strategicReviewMargin) }
    const errors = validateRules(rules)
    if (errors.length) return back(errors.join(' ; '))
    await req.payload.create({ collection: 'integration-runs', overrideAccess: true, data: { integration: 'coverage-rules', status: 'ok', imported: 0, costUsd: 0, message: JSON.stringify({ ...rules, reason }) } as never })
    return back('ok')
  },
}

/**
 * GET /api/keyword-research-export?priority=P1&lang=fr : requêtes candidates de la file de recherche, une par ligne
 * (colonne « Keyword », format accepté par Keyword Planner). Lecture seule ; aucun appel externe. Zone à choisir dans
 * Keyword Planner : Maroc. Les mesures reviennent par l'import du registre « Mots-clés & prompts ».
 */
export const keywordResearchExportEndpoint: Endpoint = {
  path: '/keyword-research-export',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
    const url = new URL(req.url ?? 'http://localhost')
    const prio = url.searchParams.get('priority')
    const lang = url.searchParams.get('lang')
    if ((prio && !['P1', 'P2', 'P3'].includes(prio)) || (lang && !['fr', 'en', 'ar'].includes(lang))) return Response.json({ error: 'Paramètre invalide' }, { status: 400 })
    const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | null | undefined))
    const queue = (await req.payload.find({ collection: 'keyword-research', where: { status: { in: ['candidates-ready', 'measurement-pending'] }, ...(prio ? { priority: { equals: prio } } : {}) }, limit: 100000, pagination: false, depth: 0, overrideAccess: true })).docs as unknown as { service: unknown; city: unknown }[]
    const cells = new Set(queue.map((q) => `${rel(q.service)}:${rel(q.city)}`))
    const res = await req.payload.db.drizzle.execute(sql`select service_id as s, city_id as c, keyword, language::text as language from keywords where source::text = 'generator' and service_id is not null and city_id is not null order by language, keyword`)
    const kws = (((res as { rows?: unknown[] }).rows ?? res) as { s: number; c: number; keyword: string; language: string }[]).filter((k) => cells.has(`${k.s}:${k.c}`) && (!lang || k.language === lang))
    const body = ['Keyword', ...kws.map((k) => (/^[=+\-@]/.test(k.keyword) ? `'${k.keyword}` : k.keyword))].join('\n')
    return new Response('﻿' + body + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="recherche-mots-cles-${prio ?? 'toutes'}-${lang ?? 'fr-en-ar'}-${new Date().toISOString().slice(0, 10)}.csv"` } })
  },
}
