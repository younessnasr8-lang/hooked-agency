import { ExternalLink, PenLine, Star } from 'lucide-react'
import type { Locale } from '@/i18n/config'
import type { Review, SiteSetting } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'

const T = {
  fr: { title: 'Avis Google', count: (n: number) => `${n} avis`, checked: 'relevé le', see: 'Voir la fiche Google', write: 'Laisser un avis', legacy: 'Avis laissé à Hooked Digital, notre ancienne marque (même société, HOOKED DIGITAL SARL).' },
  en: { title: 'Google reviews', count: (n: number) => `${n} reviews`, checked: 'checked on', see: 'See our Google profile', write: 'Leave a review', legacy: 'Review left for Hooked Digital, our former brand (same company, HOOKED DIGITAL SARL).' },
  ar: { title: 'تقييمات Google', count: (n: number) => `${n} تقييم`, checked: 'بتاريخ', see: 'صفحتنا على Google', write: 'أضف تقييمك', legacy: 'تقييم تُرك لـ Hooked Digital، اسمنا السابق (نفس الشركة HOOKED DIGITAL SARL).' },
}

/** Avis Google authentiques : note et nombre relevés manuellement sur la fiche (date affichée), avis publiés avec source. */
export async function GoogleReviews({ locale, settings }: { locale: Locale; settings: SiteSetting }) {
  const L = T[locale]
  const g = settings as unknown as { googleMapsUrl?: string; googleRating?: number; googleReviewCount?: number; googleReviewsCheckedAt?: string; googleWriteReviewUrl?: string }
  const payload = await getPayloadClient()
  const reviews = (await payload.find({ collection: 'reviews', depth: 0, limit: 9, sort: '-reviewedAt', where: { and: [{ published: { equals: true } }, { platform: { equals: 'google' } }] } })).docs as Review[]
  if (!g.googleRating && !reviews.length) return null
  const date = g.googleReviewsCheckedAt ? new Date(g.googleReviewsCheckedAt).toLocaleDateString(locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : null
  return (
    <section className="container-x py-12" aria-labelledby="google-reviews">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="google-reviews" className="text-2xl font-bold text-ink sm:text-3xl">{L.title}</h2>
          {g.googleRating && (
            <p className="mt-2 flex flex-wrap items-center gap-2 text-ink">
              <span className="text-3xl font-bold">{g.googleRating.toLocaleString(locale === 'en' ? 'en' : 'fr')}</span>
              <span className="flex text-amber-500" aria-hidden="true">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className={`size-5 ${k < Math.round(g.googleRating!) ? 'fill-current' : ''}`} />)}</span>
              {g.googleReviewCount ? <span className="text-muted">· {L.count(g.googleReviewCount)}</span> : null}
              {date && <span className="text-sm text-muted">({L.checked} {date})</span>}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {g.googleMapsUrl && (
            <a href={g.googleMapsUrl} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:border-violet">
              <ExternalLink className="size-4" aria-hidden="true" /> {L.see}
            </a>
          )}
          {g.googleWriteReviewUrl && (
            <a href={g.googleWriteReviewUrl} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-full bg-violet px-4 text-sm font-semibold text-white hover:bg-hooked">
              <PenLine className="size-4" aria-hidden="true" /> {L.write}
            </a>
          )}
        </div>
      </div>
      {reviews.length > 0 && (
        <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
          {reviews.map((r) => (
            <li key={r.id} className="card w-[300px] shrink-0 snap-start p-6 sm:w-[360px]">
              {r.rating && (
                <p className="flex text-amber-500" aria-label={`${r.rating}/5`}>
                  {Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="size-4 fill-current" aria-hidden="true" />)}
                </p>
              )}
              <p className="mt-3 line-clamp-6 text-ink/85">{r.text}</p>
              <p className="mt-4 text-sm font-semibold text-ink">{r.author}</p>
              <p className="text-xs text-muted">
                {r.reviewedAt ? new Date(r.reviewedAt).toLocaleDateString(locale === 'ar' ? 'ar-MA' : 'fr-FR') : ''}{' '}
                <a href={r.sourceUrl} target="_blank" rel="noopener" className="text-violet underline">Google</a>
              </p>
              {r.brand === 'hooked-digital' && <p className="mt-2 text-[11px] text-muted">{L.legacy}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
