import type { Endpoint, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { translationConfigured, translationProvider } from './seoAssistant'
import {
  TRANSLATION_COLLECTIONS,
  baseline,
  collectionStatus,
  docStatus,
  logAutomation,
  markValidated,
  runTranslation,
  type TCollection,
  type TargetLocale,
} from './translationMemory'

const can = (req: PayloadRequest, ...roles: Role[]) => hasRole(req.user as { roles?: Role[] }, ...roles)
const body = async (req: PayloadRequest) => ((await req.json?.()) ?? {}) as Record<string, any>
const TR: Role[] = ['admin', 'seo', 'editor', 'translator']
const wrap = (fn: (req: PayloadRequest) => Promise<unknown>, roles: Role[] = TR) => async (req: PayloadRequest) => {
  if (!can(req, ...roles)) return Response.json({ error: 'Accès refusé pour votre rôle' }, { status: 403 })
  try {
    return Response.json(await fn(req))
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 })
  }
}
const coll = (v: unknown): TCollection => {
  if (!TRANSLATION_COLLECTIONS.includes(v as TCollection)) throw new Error('Collection non traduisible')
  return v as TCollection
}
const tl = (v: unknown): TargetLocale[] => {
  const arr = (Array.isArray(v) ? v : [v]).filter((x) => x === 'en' || x === 'ar')
  return arr.length ? (arr as TargetLocale[]) : ['en', 'ar']
}

/** Endpoints de la vue « Traductions » (traduction intelligente). */
export const translationEndpoints: Endpoint[] = [
  {
    path: '/translation/info',
    method: 'get',
    handler: wrap(async (req) => {
      const [glossary, logs, tracked] = await Promise.all([
        req.payload.count({ collection: 'glossary', overrideAccess: true }),
        req.payload.find({ collection: 'automation-logs', where: { type: { equals: 'translation' } }, sort: '-createdAt', limit: 20, depth: 1, overrideAccess: true }),
        req.payload.count({ collection: 'translation-memory', overrideAccess: true }),
      ])
      return { configured: translationConfigured(), provider: translationProvider(), glossary: glossary.totalDocs, tracked: tracked.totalDocs, collections: TRANSLATION_COLLECTIONS, logs: logs.docs }
    }, [...TR, 'analyst']),
  },
  { path: '/translation/status', method: 'get', handler: wrap(async (req) => collectionStatus(req.payload, coll(req.searchParams.get('collection'))), [...TR, 'analyst']) },
  {
    path: '/translation/doc',
    method: 'get',
    handler: wrap(async (req) => {
      const s = await docStatus(req.payload, coll(req.searchParams.get('collection')), Number(req.searchParams.get('id')))
      if (!s) throw new Error('Contenu introuvable')
      return { collection: s.collection, id: s.id, title: s.title, status: s.status, fields: s.fields }
    }, [...TR, 'analyst']),
  },
  {
    path: '/translation/run',
    method: 'post',
    handler: wrap(async (req) => {
      const b = await body(req)
      const apply = b.apply === true
      const items: { collection: string; id: number }[] = Array.isArray(b.items) ? b.items.slice(0, 200) : []
      const results = []
      const errors = []
      for (const it of items)
        for (const l of tl(b.locales)) {
          try {
            results.push(await runTranslation(req.payload, coll(it.collection), Number(it.id), l, { apply, paths: b.paths, force: b.force === true }))
          } catch (e) {
            errors.push({ item: `${it.collection}/${it.id}`, locale: l, error: (e as Error).message })
            if (apply && /non installé/.test((e as Error).message)) break
          }
        }
      const counts = {
        contenus: items.length,
        aTraduire: results.reduce((a, r) => a + r.plan.filter((p) => p.action === 'translate').length, 0),
        aRevoir: results.reduce((a, r) => a + r.plan.filter((p) => p.action === 'review').length, 0),
        traduits: results.reduce((a, r) => a + r.applied.length, 0),
        erreurs: errors.length + results.reduce((a, r) => a + r.errors.length, 0),
      }
      await logAutomation(req.payload, {
        type: 'translation',
        action: apply ? 'Traduction (brouillons à relire)' : 'Simulation de traduction',
        mode: apply ? 'application' : 'simulation',
        status: counts.erreurs ? (counts.traduits ? 'partial' : 'error') : 'ok',
        user: (req.user as { id?: number } | null)?.id ?? null,
        scope: items.map((i) => `${i.collection}/${i.id}`).join(', ') + ` · ${tl(b.locales).join('+')}`,
        counts,
        details: results.map((r) => ({ doc: `${r.collection}/${r.id}`, locale: r.locale, applied: r.applied, review: r.plan.filter((p) => p.action === 'review').map((p) => p.path) })),
        errors: [...errors, ...results.flatMap((r) => r.errors.map((e) => ({ item: `${r.collection}/${r.id}`, locale: r.locale, ...e })))],
      })
      return { apply, counts, results, errors }
    }),
  },
  {
    path: '/translation/validate',
    method: 'post',
    handler: wrap(async (req) => {
      const b = await body(req)
      const n = await markValidated(req.payload, coll(b.collection), Number(b.id), tl(b.locale)[0], b.paths)
      await logAutomation(req.payload, { type: 'translation', action: 'Traductions marquées validées', mode: 'application', status: 'ok', user: (req.user as { id?: number } | null)?.id ?? null, scope: `${b.collection}/${b.id} · ${b.locale}`, counts: { valides: n } })
      return { validated: n }
    }),
  },
  {
    path: '/translation/baseline',
    method: 'post',
    handler: wrap(async (req) => {
      const n = await baseline(req.payload)
      await logAutomation(req.payload, { type: 'translation', action: 'Initialisation du suivi (traductions humaines existantes)', mode: 'application', status: 'ok', user: (req.user as { id?: number } | null)?.id ?? null, counts: { champs: n } })
      return { tracked: n }
    }, ['admin', 'seo']),
  },
]
