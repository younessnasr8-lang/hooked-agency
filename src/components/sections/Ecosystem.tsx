import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { systemPath } from '@/lib/urls'
import { THEME_LABELS, topSearchesForTheme } from '@/lib/observatory'
import type { Track } from '@/lib/academy'
import { resourceVisibility } from '@/lib/resources'

/**
 * Bloc « écosystème » : recherches réelles du thème (Observatory, si validé), guides liés et parcours Academy.
 * N'affiche rien de ce qui n'est pas disponible (Observatory non validé, aucun guide publié).
 */
export async function EcosystemBlock({
  locale,
  theme,
  guides,
  track,
}: {
  locale: Locale
  theme?: string
  guides: { href: string; label: string }[]
  track?: Track
}) {
  const t = getDictionary(locale)
  const rv = await resourceVisibility(locale)
  const searches = theme && rv.observatory ? await topSearchesForTheme(theme) : []
  if (!rv.academy) track = undefined
  if (!searches.length && !guides.length && !track) return null
  const E = t.ecosystem
  return (
    <section className="container-x pb-10" aria-labelledby="eco-block">
      <h2 id="eco-block" className="text-xl font-bold text-ink">
        {E.title}
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {searches.length > 0 && theme && (
          <div className="card p-5">
            <h3 className="font-semibold text-ink">
              {E.searches(THEME_LABELS[theme]?.[locale] ?? theme)}
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm">
              {searches.map((s) => (
                <li key={s.keyword + s.language} className="flex justify-between gap-3">
                  <span dir="auto" className="text-ink/85">
                    {s.keyword}
                  </span>
                  <span dir="ltr" className="shrink-0 text-xs text-muted tabular-nums">
                    {s.range}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">
              {E.source}{' '}
              <Link
                href={systemPath(locale, 'observatory')}
                className="text-violet hover:underline"
              >
                {t.observatory.name}
              </Link>
            </p>
          </div>
        )}
        {guides.length > 0 && (
          <div className="card p-5">
            <h3 className="font-semibold text-ink">{E.guides}</h3>
            <ul className="mt-3 space-y-1.5 text-sm">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="text-ink/85 hover:text-violet hover:underline">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {track && (
          <Link
            href={`${systemPath(locale, 'academy')}#${track.key}`}
            className="card card-hover p-5"
          >
            <span className="text-sm font-semibold text-violet">{t.academy.name}</span>
            <span className="mt-1 block font-semibold text-ink">{track.loc[locale].title}</span>
            <span className="mt-1 block text-sm text-muted">{track.loc[locale].description}</span>
          </Link>
        )}
      </div>
    </section>
  )
}
