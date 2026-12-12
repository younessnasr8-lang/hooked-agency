import { logBulkPublish, logExternalLinks, logLeadChange, logLeadView, logRedirectChange } from './security/events'
import type { Access, CollectionBeforeChangeHook, CollectionBeforeOperationHook, CollectionConfig, GlobalConfig, Where } from 'payload'

/**
 * Gestion des contenus, ajoutée sans modifier chaque collection :
 * - publication programmée (bouton « Programmer la publication ») sur toutes les collections avec brouillons ;
 * - filtres enregistrés et partagés (« Préréglages » des listes) ;
 * - « Modifié par » : dernier auteur, conservé dans chaque version (historique et comparaison).
 * Sécurité (API REST, toutes collections) :
 * - un visiteur anonyme ne lit jamais un brouillon (contrainte _status = published ajoutée à la lecture publique) ;
 * - volume et profondeur des requêtes REST bornés (déni de service applicatif : limit=0&depth=10 bloquait le serveur).
 */
export const REST_MAX_ANON = 100
export const REST_MAX_AUTH = 2000
export const REST_MAX_DEPTH = 3

const boundRestQueries: CollectionBeforeOperationHook = ({ args, operation, req }) => {
  if (req.payloadAPI !== 'REST' || (operation !== 'read' && operation !== 'readDistinct')) return args
  const a = args as { limit?: number; pagination?: boolean; depth?: number }
  const max = req.user ? REST_MAX_AUTH : REST_MAX_ANON
  if (!a.limit || a.limit > max) a.limit = max
  a.pagination = true
  if (typeof a.depth !== 'number' || a.depth > REST_MAX_DEPTH) a.depth = Math.min(a.depth ?? 2, REST_MAX_DEPTH)
  return args
}

const publishedOnlyForAnonymous = (orig: Access | undefined): Access => async (args) => {
  const r = orig ? await orig(args) : Boolean(args.req.user)
  if (args.req.user || r === false) return r
  const pub: Where = { _status: { equals: 'published' } }
  return r === true ? pub : { and: [r as Where, pub] }
}
export const EDITORIAL = ['services', 'service-categories', 'cities', 'local-services', 'sectors', 'pages', 'posts', 'case-studies', 'faqs']
const PRESETS = [...EDITORIAL, 'leads', 'keywords', 'redirects', 'internal-links', 'seo-opportunities']

const stampAuthor: CollectionBeforeChangeHook = ({ data, req, originalDoc }) => {
  if (req.user && req.user.collection === 'users') data.updatedBy = req.user.id
  // Date de mise à jour éditoriale réelle : posée quand la relecture de la langue passe à « Validé »
  // (utilisée pour dateModified dans les données structurées ; jamais l'horodatage technique).
  if (data.review === 'approved' && (originalDoc as { review?: string } | undefined)?.review !== 'approved') data.contentReviewedAt = new Date().toISOString()
  return data
}

export function withContentOps(collections: CollectionConfig[]): CollectionConfig[] {
  return collections.map((c) => {
    let out: CollectionConfig = c
    const v = c.versions
    if (v && typeof v === 'object' && v.drafts) {
      const drafts = typeof v.drafts === 'object' ? v.drafts : {}
      out = { ...out, versions: { ...v, drafts: { ...drafts, schedulePublish: true } } }
    }
    if (v && typeof v === 'object' && v.drafts)
      out = { ...out, access: { ...out.access, read: publishedOnlyForAnonymous(out.access?.read) } }
    out = { ...out, hooks: { ...out.hooks, beforeOperation: [...(out.hooks?.beforeOperation ?? []), boundRestQueries] } }
    // Journal de sécurité
    if (c.slug === 'leads') out = { ...out, hooks: { ...out.hooks, afterRead: [...(out.hooks?.afterRead ?? []), logLeadView], afterChange: [...(out.hooks?.afterChange ?? []), logLeadChange] } }
    if (c.slug === 'redirects') out = { ...out, hooks: { ...out.hooks, afterChange: [...(out.hooks?.afterChange ?? []), logRedirectChange] } }
    if (v && typeof v === 'object' && v.drafts) out = { ...out, hooks: { ...out.hooks, afterOperation: [...(out.hooks?.afterOperation ?? []), logBulkPublish], afterChange: [...(out.hooks?.afterChange ?? []), logExternalLinks] } }
    if (PRESETS.includes(c.slug)) out = { ...out, enableQueryPresets: true }
    if (EDITORIAL.includes(c.slug)) {
      out = {
        ...out,
        fields: [
          ...out.fields,
          {
            name: 'updatedBy',
            type: 'relationship',
            relationTo: 'users',
            label: 'Modifié par',
            admin: { position: 'sidebar', readOnly: true, description: 'Dernier auteur (renseigné automatiquement, visible dans l’historique des versions).' },
          },
          {
            name: 'contentReviewedAt',
            type: 'date',
            localized: true,
            label: 'Dernière mise à jour validée',
            admin: { position: 'sidebar', readOnly: true, description: 'Posée automatiquement quand la relecture de cette langue passe à « Validé ». Sert de date de mise à jour (données structurées).' },
          },
        ],
        hooks: { ...out.hooks, beforeChange: [...(out.hooks?.beforeChange ?? []), stampAuthor] },
      }
    }
    return out
  })
}

/** Globals avec brouillons (navigation, textes du site) : un visiteur anonyme ne lit jamais la version brouillon. */
export function withGlobalDraftProtection(globals: GlobalConfig[]): GlobalConfig[] {
  return globals.map((g) => {
    const v = g.versions
    if (!(v && typeof v === 'object' && v.drafts)) return g
    const orig = g.access?.read
    return {
      ...g,
      access: {
        ...g.access,
        read: async (args) => {
          const r = orig ? await orig(args) : true
          if (args.req.user) return r
          const draft = args.req.searchParams?.get('draft') ?? (args.req.query as { draft?: string } | undefined)?.draft
          return draft === 'true' ? false : r
        },
      },
    }
  })
}
