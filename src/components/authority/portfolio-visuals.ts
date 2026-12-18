import type { Locale } from '@/i18n/config'
import type { Client, Media, PortfolioProject } from '@/payload-types'
import { CONTENT_PREVIEW } from '@/lib/payload'
import { mediaPath } from '@/lib/urls'
import { CATEGORY_LABELS, portfolioPath } from './portfolio-i18n'

export type Shot = { src: string; full: string; w: number | null; h: number | null; alt: string; device: string | null; caption?: string | null }
export type Showcase = {
  id: number
  title: string
  href: string | null
  /** Langue de la page liée quand elle diffère de la page courante (projet pas encore traduit) */
  hrefLang: Locale | null
  /** Mention affichée à côté du lien, ex. « in French » */
  hrefNote: string | null
  client: string | null
  labels: string[]
  site: string | null
  kind: 'website' | 'visual' | 'video'
  desktop: Shot | null
  desktopFull: Shot | null
  mobile: Shot | null
  mobileFull: Shot | null
  tablet: Shot | null
  pages: Shot[]
  cover: Shot | null
  gallery: Shot[]
  preview: boolean
}

const obj = <T,>(x: unknown): T | null => (x && typeof x === 'object' ? (x as T) : null)
const list = (v: unknown): Media[] => (Array.isArray(v) ? v : v ? [v] : []).map((m) => obj<Media>(m)).filter((m): m is Media => Boolean(m?.url))

/** Un média est montré s'il est lui-même autorisé ; en aperçu (équipe connectée), tout sauf refusé. */
export const visible = (m: Media, preview: boolean) => (preview ? m.publication !== 'refused' : (m.publication ?? 'authorized') === 'authorized' && (!m.sensitive || Boolean(m.consentConfirmed)))

type Src = { device?: string | null; pdfPage?: number | null; section?: number | null } | null | undefined
const deviceOf = (m: Media): string | null => {
  const d = (m.source as Src)?.device
  if (d) return d
  const f = m.filename ?? ''
  return /-(desktop|tablet|mobile)(-hooked-agency)?\.(png|webp|jpe?g)$/.exec(f)?.[1] ?? null
}

export function shot(m: Media, alt: string, kind: 'card' | 'hero' | 'full' = 'hero'): Shot {
  const full = mediaPath(m.url!)
  const sized = kind === 'full' ? null : (kind === 'card' ? m.sizes?.card?.url : m.sizes?.hero?.url) ?? null
  const altText = typeof m.alt === 'string' && m.alt ? m.alt : alt
  return { src: sized ? mediaPath(sized) : full, full, w: m.width ?? null, h: m.height ?? null, alt: altText, device: deviceOf(m) }
}

export const clientName = (p: PortfolioProject) => {
  const c = obj<Client>(p.client)
  return c && (CONTENT_PREVIEW || (c.verified && c.permission === 'granted')) ? c.name : null
}

/** Projet → données d'affichage : captures par appareil, planches, galerie complète pour le plein écran. */
export function toShowcase(p: PortfolioProject, locale: Locale, preview = false): Showcase {
  const ok = (v: unknown) => list(v).filter((m) => visible(m, preview))
  const shots = ok(p.screenshots)
  const by = (d: string) => shots.find((m) => deviceOf(m) === d) ?? null
  // Sans capture ordinateur retenue (rejet qualité), la capture tablette la remplace dans le cadre navigateur.
  const desktop = by('desktop') ?? by('tablet')
  const fullDesk = by('fullpage')
  const mobile = by('mobile')
  const fullMob = by('fullpage-mobile')
  const coverM = ok(p.cover)[0] ?? null
  const galleryM = ok(p.gallery)
  const presentation = (p as { presentation?: string | null }).presentation ?? 'auto'
  const kind: Showcase['kind'] = presentation === 'website' || (presentation === 'auto' && (desktop || fullDesk || by('mobile'))) ? 'website' : presentation === 'video' ? 'video' : 'visual'
  const alt = p.title
  const pages = shots.filter((m) => deviceOf(m) === 'page')
  const gallery = [
    ...(kind === 'website' ? [fullDesk ?? desktop, fullMob ?? mobile, by('tablet'), ...pages].filter(Boolean).map((m) => shot(m!, alt, 'full')) : []),
    ...(kind !== 'website' && coverM ? [shot(coverM, alt, 'full')] : []),
    ...galleryM.map((m) => shot(m, alt, 'full')),
    ...ok(p.evidence).map((m) => shot(m, alt, 'full')),
  ].filter((s, i, a) => a.findIndex((x) => x.full === s.full) === i)
  return {
    id: p.id,
    title: p.title,
    ...linkWithNote(p, locale),
    client: clientName(p),
    labels: ((p.categories ?? []) as string[]).map((c) => CATEGORY_LABELS[locale][c]).filter(Boolean),
    site: p.websiteUrl && /^https:\/\//.test(p.websiteUrl) ? p.websiteUrl : null,
    kind,
    desktop: desktop ? shot(desktop, alt, 'hero') : null,
    desktopFull: fullDesk ? shot(fullDesk, alt, 'full') : null,
    mobile: mobile ? shot(mobile, alt, 'full') : null,
    mobileFull: fullMob ? shot(fullMob, alt, 'full') : null,
    tablet: by('tablet') ? shot(by('tablet')!, alt, 'full') : null,
    pages: pages.map((m) => shot(m, alt, 'full')),
    cover: coverM ? shot(coverM, alt, 'hero') : desktop ? shot(desktop, alt, 'hero') : galleryM[0] ? shot(galleryM[0], alt, 'hero') : null,
    gallery,
    preview,
  }
}

/**
 * Lien d'un projet : sa page dans la langue courante si elle existe, sinon sa page française (langue indiquée).
 * `_link` est posé par withProjectLinks (lib/authority) ; sans lui, seul le français est sûr.
 */
export function projectHref(p: { slug?: string | null }, locale: Locale): { href: string | null; hrefLang: Locale | null } {
  const l = (p as { _link?: { locale: Locale; slug: string } | null })._link
  if (l) return { href: portfolioPath(l.locale, l.slug), hrefLang: l.locale === locale ? null : l.locale }
  if (l === null) return { href: null, hrefLang: null }
  return locale === 'fr' && p.slug ? { href: portfolioPath(locale, p.slug), hrefLang: null } : { href: null, hrefLang: null }
}

/** Mention de langue à côté d'un lien vers une page dans une autre langue. */
export const IN_LANGUAGE: Record<Locale, Partial<Record<Locale, string>>> = {
  fr: { en: 'en anglais', ar: 'en arabe' },
  en: { fr: 'in French', ar: 'in Arabic' },
  ar: { fr: 'بالفرنسية', en: 'بالإنجليزية' },
}

export function linkWithNote(p: { slug?: string | null }, locale: Locale) {
  const l = projectHref(p, locale)
  return { ...l, hrefNote: l.hrefLang ? IN_LANGUAGE[locale][l.hrefLang] ?? null : null }
}
