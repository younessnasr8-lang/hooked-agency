import type { CollectionConfig, Endpoint, PayloadRequest } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { locales, type Locale } from '@/i18n/config'
import {
  ROUTABLE,
  type Routable,
  auditDoc,
  autoRedirect,
  captureSlugsBeforePublish,
  cannibalisation,
  prePublishAudit,
  seoStatus,
  suggestFaq,
  suggestKeywords,
  suggestMeta,
  suggestSlug,
  translateDoc,
} from './seoAssistant'
import { scheduleLinkRebuild } from './linking'
import { logAutomation, runTranslation, type TargetLocale } from './translationMemory'
import type { CollectionAfterChangeHook } from 'payload'

/** Publication (ou republication après changement d'alias) : le maillage interne est recalculé automatiquement.
 *  Les sauvegardes de brouillon ne déclenchent rien ; les cibles dépubliées sont déjà filtrées à l'affichage. */
const rebuildLinksAfterPublish: CollectionAfterChangeHook = ({ doc, req }) => {
  if (doc?._status === 'published') scheduleLinkRebuild(req.payload)
  return doc
}

/** Ajoute aux collections routables : assistant SEO/GEO (barre latérale), audit avant publication, redirections 301. */
export function withSeoAutomation(collections: CollectionConfig[]): CollectionConfig[] {
  return collections.map((c) => {
    if (!ROUTABLE.includes(c.slug as Routable)) return c
    const slug = c.slug as Routable
    return {
      ...c,
      fields: [
        ...c.fields,
        {
          name: 'seoAssistant',
          type: 'ui',
          admin: { position: 'sidebar', components: { Field: '@/components/admin/SeoAssistant#SeoAssistant' } },
        },
        {
          // Performances Search Console réelles du document (28 jours), sous l'assistant SEO
          name: 'searchConsolePanel',
          type: 'ui',
          admin: { position: 'sidebar', components: { Field: '@/components/admin/SearchConsoleActions#SearchConsolePanel' } },
        },
      ],
      hooks: {
        ...c.hooks,
        beforeChange: [...(c.hooks?.beforeChange ?? []), prePublishAudit(slug), captureSlugsBeforePublish(slug)],
        afterChange: [...(c.hooks?.afterChange ?? []), autoRedirect(slug), rebuildLinksAfterPublish],
      },
    }
  })
}

const can = (req: PayloadRequest, ...roles: Role[]) => hasRole(req.user as { roles?: Role[] }, ...roles)
const deny = () => Response.json({ error: 'Accès refusé' }, { status: 403 })
const loc = (v: unknown): Locale => (locales.includes(v as Locale) ? (v as Locale) : 'fr')
const body = async (req: PayloadRequest) => ((await req.json?.()) ?? {}) as Record<string, any>
const EDIT: Role[] = ['admin', 'seo', 'editor', 'translator']
const wrap = (fn: (req: PayloadRequest) => Promise<unknown>, roles: Role[] = EDIT) => async (req: PayloadRequest) => {
  if (!can(req, ...roles)) return deny()
  try {
    return Response.json(await fn(req))
  } catch (e: any) {
    return Response.json({ error: e.message }, { status: e.status ?? 500 })
  }
}

export const seoEndpoints: Endpoint[] = [
  { path: '/seo/slug', method: 'post', handler: wrap(async (req) => { const b = await body(req); return { slug: suggestSlug(String(b.text ?? ''), loc(b.locale)) } }) },
  { path: '/seo/meta', method: 'post', handler: wrap(async (req) => { const b = await body(req); return suggestMeta(b.fields ?? {}, loc(b.locale)) }) },
  { path: '/seo/keywords', method: 'get', handler: wrap(async (req) => { const q = req.searchParams; return suggestKeywords(req.payload, q.get('q') ?? '', loc(q.get('locale'))) }) },
  {
    path: '/seo/faq', method: 'get',
    handler: wrap(async (req) => { const q = req.searchParams; return suggestFaq(req.payload, q.get('q') ?? '', loc(q.get('locale')), q.get('service') ? Number(q.get('service')) : undefined) }),
  },
  {
    path: '/seo/translate', method: 'post',
    handler: wrap(async (req) => {
      const b = await body(req)
      if (!ROUTABLE.includes(b.collection)) throw Object.assign(new Error('Collection non prise en charge'), { status: 400 })
      const to = loc(b.to)
      if (to === 'fr') throw Object.assign(new Error('La langue source est le français'), { status: 400 })
      // Moteur suivi (mémoire de traduction) : manquants et obsolètes seulement, validées à la main préservées
      const r = await runTranslation(req.payload, b.collection, Number(b.id), to as TargetLocale, { apply: true })
      await logAutomation(req.payload, { type: 'translation', action: 'Traduction depuis la fiche', mode: 'application', status: r.errors.length ? 'partial' : 'ok', user: (req.user as { id?: number } | null)?.id ?? null, scope: `${b.collection}/${b.id} · ${to}`, counts: { traduits: r.applied.length, aRevoir: r.plan.filter((p) => p.action === 'review').length }, errors: r.errors })
      return { translated: [...r.applied, ...(r.slug ? ['slug'] : [])], review: r.plan.filter((p) => p.action === 'review').map((p) => p.path) }
    }),
  },
  {
    path: '/seo/audit', method: 'get',
    handler: wrap(async (req) => {
      const q = req.searchParams
      const collection = q.get('collection') as Routable
      if (!ROUTABLE.includes(collection)) throw Object.assign(new Error('Collection non prise en charge'), { status: 400 })
      const locale = loc(q.get('locale'))
      const doc = await req.payload.findByID({ collection, id: Number(q.get('id')), locale, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })
      return auditDoc(req.payload, collection, doc, locale)
    }),
  },
  {
    path: '/seo/audit-all', method: 'get',
    handler: wrap(async (req) => {
      const out: { path: string; collection: string; locale: string; score: number; errors: string[]; warnings: string[] }[] = []
      for (const collection of ROUTABLE)
        for (const locale of locales) {
          const r = await req.payload.find({ collection, locale, draft: true, limit: 1000, depth: 0, overrideAccess: true, pagination: false, fallbackLocale: false as never } as never)
          for (const d of r.docs as any[]) {
            if (!d.slug) continue
            const a = await auditDoc(req.payload, collection, d, locale)
            out.push({ path: `${collection === 'posts' ? `/${locale}/blog` : `/${locale}`}/${d.slug}`, collection, locale, score: a.score, errors: a.checks.filter((c) => c.level === 'error').map((c) => c.label), warnings: a.checks.filter((c) => c.level === 'warning').map((c) => c.label) })
          }
        }
      return { total: out.length, withErrors: out.filter((o) => o.errors.length).length, average: Math.round(out.reduce((s, o) => s + o.score, 0) / (out.length || 1)), rows: out.sort((a, b) => a.score - b.score).slice(0, 300) }
    }, ['admin', 'seo']),
  },
  { path: '/seo/cannibalisation', method: 'get', handler: wrap(async (req) => cannibalisation(req.payload), ['admin', 'seo']) },
  { path: '/seo/status', method: 'get', handler: wrap(async (req) => seoStatus(req.payload), ['admin', 'seo', 'editor', 'analyst']) },
]
