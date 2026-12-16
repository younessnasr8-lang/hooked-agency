import type { Locale } from '@/i18n/config'

/**
 * Métadonnées contextuelles des images (texte alternatif) en FR, EN et AR.
 * Construites uniquement à partir de faits du CMS (catégorie, services, villes, secteurs associés) : aucune
 * description inventée de ce que montre l'image. Les textes saisis à la main ne sont jamais écrasés.
 */
const CATEGORY: Record<string, Record<Locale, string>> = {
  office: { fr: 'Bureaux de Hooked Agency', en: 'Hooked Agency offices', ar: 'مكاتب Hooked Agency' },
  team: { fr: 'Équipe Hooked Agency', en: 'Hooked Agency team', ar: 'فريق Hooked Agency' },
  work: { fr: 'Réalisation de Hooked Agency', en: 'Hooked Agency project', ar: 'عمل من إنجاز Hooked Agency' },
  shooting: { fr: 'Tournage Hooked Agency', en: 'Hooked Agency video shoot', ar: 'تصوير من Hooked Agency' },
  clients: { fr: 'Logo client', en: 'Client logo', ar: 'شعار عميل' },
  sectors: { fr: 'Secteur d’activité', en: 'Industry', ar: 'قطاع النشاط' },
  city: { fr: 'Ville', en: 'City', ar: 'مدينة' },
  logos: { fr: 'Logo', en: 'Logo', ar: 'شعار' },
  video: { fr: 'Vidéo', en: 'Video', ar: 'فيديو' },
  'service-illustration': { fr: 'Illustration du service', en: 'Service illustration', ar: 'رسم توضيحي للخدمة' },
  'subservice-illustration': { fr: 'Illustration de la prestation', en: 'Service detail illustration', ar: 'رسم توضيحي للخدمة الفرعية' },
  'city-illustration': { fr: 'Illustration de la ville', en: 'City illustration', ar: 'رسم توضيحي للمدينة' },
  'sector-illustration': { fr: 'Illustration du secteur', en: 'Industry illustration', ar: 'رسم توضيحي للقطاع' },
  other: { fr: 'Image', en: 'Image', ar: 'صورة' },
}
const BRAND: Record<Locale, string> = { fr: 'Hooked Agency', en: 'Hooked Agency', ar: 'Hooked Agency' }
const IN: Record<Locale, (s: string) => string> = { fr: (s) => `à ${s}`, en: (s) => `in ${s}`, ar: (s) => `في ${s}` }
const JOIN: Record<Locale, string> = { fr: ', ', en: ', ', ar: '، ' }

export type AltFacts = { category?: string | null; services: string[]; sectors: string[]; cities: string[] }

/** Texte alternatif factuel (≤ 125 caractères) à partir des associations de l'image. */
export function autoAlt(locale: Locale, f: AltFacts): string {
  const head = CATEGORY[f.category ?? 'other']?.[locale] ?? CATEGORY.other[locale]
  const topic = [...f.services.slice(0, 2), ...f.sectors.slice(0, 1)].filter(Boolean).join(JOIN[locale])
  const place = f.cities.length ? IN[locale](f.cities.slice(0, 2).join(JOIN[locale])) : ''
  const parts = [head, topic && `— ${topic}`, place].filter(Boolean).join(' ')
  const text = topic || place ? parts : head.includes(BRAND[locale]) ? head : `${head} — ${BRAND[locale]}`
  return text.length > 125 ? `${text.slice(0, 122).trimEnd()}…` : text
}

/**
 * Texte alternatif selon le contexte d'affichage : une même image réutilisée sur plusieurs pages (un seul fichier
 * stocké) reçoit l'alt de la page qui l'affiche, sauf si un texte a été saisi à la main pour l'image.
 */
export function contextAlt(
  image: { alt?: string | null; altOrigin?: string | null } | null | undefined,
  context?: string | null,
): string {
  if (!image) return context ?? ''
  if (image.altOrigin === 'auto' && context) return context
  return image.alt || context || ''
}
