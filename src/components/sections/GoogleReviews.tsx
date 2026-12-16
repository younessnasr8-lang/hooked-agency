import { ExternalLink, PenLine, Star } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import type { SiteSetting } from '@/payload-types'
import { officialRating, publicGoogleReviews, type ReviewFilter } from '@/lib/gbp/public'

const T = {
  fr: {
    title: 'Avis Google',
    titleScoped: 'Ce que nos clients disent sur Google',
    count: (n: number) => `${n} avis`,
    checked: 'relevé le',
    api: 'note officielle Google, mise à jour le',
    see: 'Voir la fiche Google',
    write: 'Laisser un avis',
    on: 'Voir sur Google',
    source: 'Source : avis publiés sur la fiche Google de Hooked Digital. Textes affichés tels que publiés, dans leur langue d’origine.',
    legacy: 'Avis laissé à Hooked Digital, notre ancienne marque (même société, HOOKED DIGITAL SARL).',
    reply: 'Réponse de Hooked',
  },
  en: {
    title: 'Google reviews',
    titleScoped: 'What our clients say on Google',
    count: (n: number) => `${n} reviews`,
    checked: 'checked on',
    api: 'official Google rating, updated on',
    see: 'See our Google profile',
    write: 'Leave a review',
    on: 'See on Google',
    source: 'Source: reviews published on the Hooked Digital Google profile. Texts shown as published, in their original language.',
    legacy: 'Review left for Hooked Digital, our former brand (same company, HOOKED DIGITAL SARL).',
    reply: 'Reply from Hooked',
  },
  ar: {
    title: 'تقييمات Google',
    titleScoped: 'ماذا يقول عملاؤنا على Google',
    count: (n: number) => `${n} تقييم`,
    checked: 'بتاريخ',
    api: 'التقييم الرسمي على Google، محدّث بتاريخ',
    see: 'صفحتنا على Google',
    write: 'أضف تقييمك',
    on: 'عرض على Google',
    source: 'المصدر: تقييمات منشورة على صفحة Hooked Digital في Google. النصوص معروضة كما نُشرت وبلغتها الأصلية.',
    legacy: 'تقييم تُرك لـ Hooked Digital، اسمنا السابق (نفس الشركة HOOKED DIGITAL SARL).',
    reply: 'رد Hooked',
  },
}
const dateLocale = (l: Locale) => (l === 'ar' ? 'ar-MA' : l === 'en' ? 'en-GB' : 'fr-FR')

/**
 * Avis Google authentiques (accueil, services, secteurs, études de cas).
 * Note et nombre : valeurs officielles de l'API Google Business Profile (sinon relevé manuel daté). Avis : uniquement ceux
 * choisis dans Hooked OS, à jour (≤ 29 jours), texte non modifié, auteur, date et lien vers Google. Présentation propre à
 * Hooked (pas de reprise de l'interface Google). Rien n'est affiché si aucune donnée réelle n'existe.
 */
export async function GoogleReviews({
  locale,
  filter,
  limit = 9,
  showRating = true,
  id = 'google-reviews',
}: {
  locale: Locale
  settings?: SiteSetting
  filter?: ReviewFilter
  limit?: number
  showRating?: boolean
  id?: string
}) {
  const L = T[locale]
  const [rating, reviews] = await Promise.all([showRating ? officialRating() : Promise.resolve(null), publicGoogleReviews(filter, limit)])
  // Sur une page de service, secteur ou étude de cas : seulement s'il existe des avis liés (pas de note seule hors contexte).
  if (filter && !reviews.length) return null
  if (!rating && !reviews.length) return null
  const date = rating?.date ? new Date(rating.date).toLocaleDateString(dateLocale(locale), { day: 'numeric', month: 'long', year: 'numeric' }) : null
  return (
    <section className="container-x py-12" aria-labelledby={id}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id={id} className="text-2xl font-bold text-ink sm:text-3xl">
            {filter ? L.titleScoped : L.title}
          </h2>
          {rating && (
            <p className="mt-2 flex flex-wrap items-center gap-2 text-ink">
              <span className="text-3xl font-bold" dir="ltr">{rating.rating.toLocaleString(locale === 'en' ? 'en' : 'fr', { maximumFractionDigits: 1 })}</span>
              <span className="flex text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className={`size-5 ${k < Math.round(rating.rating) ? 'fill-current' : ''}`} />
                ))}
              </span>
              <span className="sr-only">{`${rating.rating}/5`}</span>
              {rating.count ? <span className="text-muted">· {L.count(rating.count)}</span> : null}
              {date && (
                <span className="text-sm text-muted">
                  ({rating.origin === 'api' ? L.api : L.checked} {date})
                </span>
              )}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {rating?.profileUrl && (
            <a href={rating.profileUrl} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:border-violet">
              <ExternalLink className="size-4" aria-hidden="true" /> {L.see}
            </a>
          )}
          {!filter && rating?.writeUrl && (
            <a href={rating.writeUrl} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full bg-violet px-4 text-sm font-semibold text-white hover:bg-hooked">
              <PenLine className="size-4" aria-hidden="true" /> {L.write}
            </a>
          )}
        </div>
      </div>
      {reviews.length > 0 && (
        <>
          <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {reviews.map((r) => (
              <li key={r.id} className="card w-[300px] shrink-0 snap-start p-6 sm:w-[360px]">
                {r.rating && (
                  <p className="flex text-amber-500" aria-label={`${r.rating}/5`}>
                    {Array.from({ length: r.rating }).map((_, k) => (
                      <Star key={k} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </p>
                )}
                <p className="mt-3 line-clamp-6 whitespace-pre-line text-ink/85" dir="auto">
                  {r.text}
                </p>
                <p className="mt-4 text-sm font-semibold text-ink" dir="auto">
                  {r.author}
                </p>
                <p className="text-xs text-muted">
                  {r.reviewedAt ? new Date(r.reviewedAt).toLocaleDateString(dateLocale(locale)) : ''} ·{' '}
                  <a href={r.sourceUrl} target="_blank" rel="noopener" className="text-violet underline">
                    {L.on}
                  </a>
                </p>
                {r.reply && (
                  <div className="mt-3 border-s-2 border-violet/40 ps-3 text-xs text-ink/75">
                    <p className="font-semibold">{L.reply}</p>
                    <p className="line-clamp-3" dir="auto">
                      {r.reply}
                    </p>
                  </div>
                )}
                {r.brand === 'hooked-digital' && <p className="mt-2 text-[11px] text-muted">{L.legacy}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">{L.source}</p>
        </>
      )}
    </section>
  )
}
