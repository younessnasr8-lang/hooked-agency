/**
 * Rattachement d'une URL Search Console à la langue, au type de page, au service, à la ville et au document Hooked OS
 * qui la porte (lien direct vers l'éditeur SEO). Fonctions pures : la table des slugs est construite par sync.ts.
 */
export type Locale = 'fr' | 'en' | 'ar'
export type PageKind = 'home' | 'service' | 'local' | 'city' | 'sector' | 'page' | 'post' | 'case' | 'other'
export type DocRef = { collection: string; id: number; kind: PageKind; serviceId?: number; cityId?: number }
export type Attribution = { path: string; locale: Locale | null; kind: PageKind; serviceId?: number; cityId?: number; docCollection?: string; docId?: number }

/** Chemin décodé, sans domaine, sans slash final ni paramètres. */
export function pathOf(url: string): string {
  let p = url
  try {
    p = new URL(url).pathname
  } catch {
    p = url.split(/[?#]/)[0]
  }
  try {
    p = decodeURIComponent(p)
  } catch {
    /* chemin déjà décodé ou mal encodé : laissé tel quel */
  }
  return p.length > 1 ? p.replace(/\/+$/, '') : p
}

export function localeOf(path: string): Locale | null {
  const m = /^\/(fr|en|ar)(?:\/|$)/.exec(path)
  return m ? (m[1] as Locale) : null
}

/** Clé de la table des slugs : langue + chemin après la langue. */
export const docKey = (locale: Locale, rest: string) => `${locale}:${rest}`

export function attribute(url: string, docs: Map<string, DocRef>): Attribution {
  const path = pathOf(url)
  const locale = localeOf(path)
  if (!locale) return { path, locale: null, kind: path === '/' ? 'home' : 'other' }
  const rest = path.slice(locale.length + 2)
  if (!rest) return { path, locale, kind: 'home' }
  const doc = docs.get(docKey(locale, rest))
  if (doc) return { path, locale, kind: doc.kind, serviceId: doc.serviceId, cityId: doc.cityId, docCollection: doc.collection, docId: doc.id }
  if (/^blog\//.test(rest)) return { path, locale, kind: 'post' }
  return { path, locale, kind: 'other' }
}

/** Lien vers l'éditeur Hooked OS du document (onglet SEO compris). */
export const editHref = (collection?: string, id?: number) => (collection && id ? `/admin/collections/${collection}/${id}` : null)
