import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

/**
 * Gestion des contenus, ajoutée sans modifier chaque collection :
 * - publication programmée (bouton « Programmer la publication ») sur toutes les collections avec brouillons ;
 * - filtres enregistrés et partagés (« Préréglages » des listes) ;
 * - « Modifié par » : dernier auteur, conservé dans chaque version (historique et comparaison).
 */
export const EDITORIAL = ['services', 'service-categories', 'cities', 'local-services', 'sectors', 'pages', 'posts', 'case-studies', 'faqs']
const PRESETS = [...EDITORIAL, 'leads', 'keywords', 'redirects', 'internal-links', 'seo-opportunities']

const stampAuthor: CollectionBeforeChangeHook = ({ data, req }) => {
  if (req.user && req.user.collection === 'users') data.updatedBy = req.user.id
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
        ],
        hooks: { ...out.hooks, beforeChange: [...(out.hooks?.beforeChange ?? []), stampAuthor] },
      }
    }
    return out
  })
}
