import type { Locale, SystemPageKey } from '@/i18n/config'
import { homePath, pagePath, systemPath } from './urls'

/** Lien saisi dans le dashboard (champs de src/fields/link.ts), relation peuplée (depth 1). */
export type CmsLink = {
  linkType?: 'internal' | 'system' | 'external' | null
  doc?: { relationTo: string; value: number | { slug?: string | null; title?: string | null; name?: string | null; _status?: string | null } } | null
  system?: string | null
  url?: string | null
  newTab?: boolean | null
  label?: string | null
}
export type ResolvedLink = { href: string; label: string; external: boolean; newTab: boolean }

/** Libellés standard des pages système, dans la langue de la page (Textes du site). */
export type SystemLabels = Partial<Record<string, string>>
let systemLabels: Record<string, SystemLabels> = {}
export const setSystemLabels = (locale: Locale, labels: SystemLabels) => (systemLabels = { ...systemLabels, [locale]: labels })

/** URL d'un lien du dashboard ; null si le contenu lié n'est pas publié (jamais de lien vers un brouillon). */
export function resolveLink(link: CmsLink | null | undefined, locale: Locale, fallbackLabel = ''): ResolvedLink | null {
  if (!link) return null
  const type = link.linkType ?? 'internal'
  if (type === 'external') {
    if (!link.url) return null
    return { href: link.url, label: link.label || fallbackLabel || link.url, external: /^https?:/.test(link.url), newTab: !!link.newTab }
  }
  if (type === 'system') {
    if (!link.system) return null
    const href = link.system === 'home' ? homePath(locale) : link.system === 'blog' ? `/${locale}/blog` : systemPath(locale, link.system as SystemPageKey)
    return { href, label: link.label || fallbackLabel || systemLabels[locale]?.[link.system] || '', external: false, newTab: false }
  }
  const v = link.doc?.value
  if (!v || typeof v !== 'object' || !v.slug || v._status === 'draft') return null
  const href = link.doc!.relationTo === 'posts' ? `/${locale}/blog/${v.slug}` : pagePath(locale, v.slug)
  return { href, label: link.label || fallbackLabel || v.title || v.name || '', external: false, newTab: false }
}

export type ServiceCategory = { id: number; key: string; name: string; order?: number | null; showInMenu?: boolean | null; description?: string | null }

/** Catégorie d'un service : relation « Catégorie » d'abord, ancienne clé fixe en repli. */
export function categoryOf<T extends { serviceCategory?: unknown; category?: string | null }>(s: T, cats: ServiceCategory[]): ServiceCategory | undefined {
  const ref = s.serviceCategory as number | { id: number } | null | undefined
  const id = typeof ref === 'object' && ref ? ref.id : ref
  return (id ? cats.find((c) => c.id === id) : undefined) ?? cats.find((c) => c.key === s.category)
}

export type NavItem = {
  kind: 'home' | 'services' | 'cities' | 'sectors' | 'cases' | 'resources' | 'about' | 'link' | 'submenu'
  label?: string | null
  hidden?: boolean | null
  link?: CmsLink | null
  children?: (CmsLink & { label?: string | null })[] | null
  showAllLink?: boolean | null
}
export type FooterColumn = {
  kind: 'services' | 'cities' | 'agency' | 'contact' | 'agency-contact' | 'links'
  title?: string | null
  limit?: number | null
  links?: (CmsLink & { label?: string | null })[] | null
}
export type NavConfig = {
  header?: { items?: NavItem[] | null; cta?: (CmsLink & { label?: string | null }) | null } | null
  footer?: { columns?: FooterColumn[] | null; legalLinks?: (CmsLink & { label?: string | null })[] | null } | null
}

/** Structure par défaut = site actuel (utilisée tant que rien n'est publié dans « Menus et pied de page »). */
export const DEFAULT_HEADER: NavItem[] = [
  { kind: 'services', showAllLink: true },
  { kind: 'sectors' },
  { kind: 'cities', showAllLink: true },
  { kind: 'cases' },
  { kind: 'resources' },
  { kind: 'about' },
]
export const DEFAULT_FOOTER: FooterColumn[] = [{ kind: 'services', limit: 8 }, { kind: 'cities' }, { kind: 'agency-contact' }]

export const headerItems = (nav: NavConfig | null | undefined) => {
  const items = nav?.header?.items?.length ? nav.header.items : DEFAULT_HEADER
  return items.filter((i) => !i.hidden)
}
export const footerColumns = (nav: NavConfig | null | undefined) => (nav?.footer?.columns?.length ? nav.footer.columns : DEFAULT_FOOTER)
