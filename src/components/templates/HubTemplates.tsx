import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCategories, getPostList } from '@/lib/blog'
import { breadcrumbJsonLd } from '@/lib/seo'
import { homePath, systemPath } from '@/lib/urls'
import { SITE_URL } from '@/lib/payload'
import { TOOLS, toolPath } from '@/lib/tools/registry'
import { TRACKS } from '@/lib/academy'
import { RANGES, THEME_LABELS, getObservatory, type Trend } from '@/lib/observatory'
import { Hero } from '../sections/Hero'
import { Breadcrumbs, CTABand } from '../sections/Sections'
import { JsonLd } from '../JsonLd'
import type { Post } from '@/payload-types'

function crumbs(locale: Locale, name: string, path: string) {
  const t = getDictionary(locale)
  return {
    json: breadcrumbJsonLd([
      { name: t.common.breadcrumbHome, path: homePath(locale) },
      { name, path },
    ]),
    ui: (
      <Breadcrumbs items={[{ name: t.common.breadcrumbHome, href: homePath(locale) }, { name }]} />
    ),
  }
}

/* ------------------------------------------------------------------ Academy */

/** Guides publiés par parcours (catégories identifiées par leur slug FR, ids stables). */
export async function academyGuides(locale: Locale) {
  const [frCats, posts] = await Promise.all([
    getCategories('fr'),
    getPostList(locale, undefined, 200),
  ])
  const idBySlug = new Map(frCats.map((c) => [c.slug, c.id]))
  const catIds = (p: Post) => (p.categories ?? []).map((c) => (typeof c === 'object' ? c.id : c))
  const guides = posts.filter((p) => p.kind !== 'news')
  return TRACKS.map((track) => {
    const ids = track.categories.map((s) => idBySlug.get(s)).filter(Boolean) as number[]
    return { track, posts: guides.filter((p) => catIds(p).some((id) => ids.includes(id))) }
  })
}

export async function AcademyTemplate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const path = systemPath(locale, 'academy')
  const c = crumbs(locale, t.academy.name, path)
  const tracks = await academyGuides(locale)
  const course = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t.academy.title,
    itemListElement: tracks.map(({ track }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: track.loc[locale].title,
      url: `${SITE_URL}${path}#${track.key}`,
    })),
  }
  return (
    <>
      <JsonLd data={[c.json, course]} />
      <Hero
        compact
        breadcrumbs={c.ui}
        eyebrow={t.academy.name}
        title={t.academy.title}
        lead={t.academy.intro}
      />
      <div className="container-x space-y-10 py-12">
        {tracks.map(({ track, posts }, i) => (
          <section
            key={track.key}
            id={track.key}
            className="card scroll-mt-24 p-6 md:p-8"
            aria-labelledby={`track-${track.key}`}
          >
            <p className="text-sm font-semibold text-violet">{String(i + 1).padStart(2, '0')}</p>
            <h2 id={`track-${track.key}`} className="mt-1 text-2xl font-bold text-ink">
              {track.loc[locale].title}
            </h2>
            <p className="mt-2 max-w-3xl text-muted">{track.loc[locale].description}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-ink">{t.academy.guides}</h3>
                {posts.length ? (
                  <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm">
                    {posts.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/${locale}/blog/${p.slug}`}
                          className="text-ink hover:text-violet hover:underline"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-3 text-sm text-muted">{t.academy.pending}</p>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-ink">{t.academy.tools}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {track.tools.map((k) => {
                    const tool = TOOLS.find((x) => x.key === k)!
                    return (
                      <li key={k}>
                        <Link
                          href={toolPath(locale, tool)}
                          className="inline-block rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink hover:border-violet hover:text-violet"
                        >
                          {tool.loc[locale].title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </section>
        ))}
        <p>
          <Link href={`/${locale}/blog`} className="font-semibold text-violet hover:underline">
            {t.academy.allGuides}
          </Link>
        </p>
      </div>
      <CTABand locale={locale} />
    </>
  )
}

/* -------------------------------------------------------------- Observatory */

const CITY_LABELS: Record<string, Record<Locale, string>> = {
  casablanca: { fr: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء' },
  rabat: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' },
  marrakech: { fr: 'Marrakech', en: 'Marrakesh', ar: 'مراكش' },
  tanger: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' },
  agadir: { fr: 'Agadir', en: 'Agadir', ar: 'أكادير' },
  fes: { fr: 'Fès', en: 'Fez', ar: 'فاس' },
  maroc: { fr: 'Maroc (sans ville)', en: 'Morocco (no city)', ar: 'المغرب (دون مدينة)' },
}
const nf = (locale: Locale) =>
  new Intl.NumberFormat(locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en-US' : 'fr-FR')
const pct = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0)

function Bar({
  label,
  value,
  total,
  locale,
}: {
  label: string
  value: number
  total: number
  locale: Locale
}) {
  const p = pct(value, total)
  return (
    <div>
      <div className="flex justify-between gap-4 text-sm">
        <span className="text-ink">{label}</span>
        <span className="tabular-nums text-muted">
          {nf(locale).format(value)} · {p} %
        </span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-lavande" aria-hidden="true">
        <div
          className="h-2 rounded-full bg-violet"
          style={{ width: `${Math.max(p, value ? 1 : 0)}%` }}
        />
      </div>
    </div>
  )
}

export async function ObservatoryTemplate({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const o = t.observatory
  const path = systemPath(locale, 'observatory')
  const c = crumbs(locale, o.name, path)
  const d = await getObservatory()
  const f = nf(locale)
  const date = d.importedAt
    ? new Date(d.importedAt).toLocaleDateString(
        locale === 'ar' ? 'ar-MA' : locale === 'en' ? 'en-GB' : 'fr-FR',
        {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        },
      )
    : '—'
  const dataset = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: o.title,
    description: o.methodText(String(d.total), date),
    url: `${SITE_URL}${path}`,
    inLanguage: locale,
    spatialCoverage: { '@type': 'Place', name: 'Morocco' },
    creator: { '@type': 'Organization', name: 'Hooked Agency', url: SITE_URL },
    isBasedOn: 'Google Ads Keyword Planner',
    ...(d.importedAt ? { dateModified: d.importedAt } : {}),
  }
  const trendKeys: Trend[] = ['up', 'new', 'down', 'flat']
  return (
    <>
      <JsonLd data={[c.json, dataset]} />
      <Hero compact breadcrumbs={c.ui} eyebrow={o.name} title={o.title} lead={o.intro} />
      <div className="container-x space-y-12 py-12">
        <section className="grid gap-6 lg:grid-cols-3" aria-labelledby="obs-method">
          <div className="card p-6 lg:col-span-2">
            <h2 id="obs-method" className="text-xl font-bold text-ink">
              {o.method}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">
              {o.methodText(f.format(d.total), date)}
            </p>
            <p className="mt-3 text-xs text-muted">{o.limits}</p>
          </div>
          <div className="card flex flex-col justify-center p-6 text-center">
            <p className="text-4xl font-bold text-hooked">{f.format(d.total)}</p>
            <p className="mt-1 text-sm text-muted">{o.keywords}</p>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">{o.byRange}</h2>
            <div className="mt-4 space-y-3">
              {RANGES.filter((r) => d.byRange[r]).map((r) => (
                <Bar key={r} label={r} value={d.byRange[r]} total={d.total} locale={locale} />
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink">{o.byLang}</h2>
            <div className="mt-4 space-y-3">
              {(['fr', 'en', 'ar'] as const).map((l) => (
                <Bar
                  key={l}
                  label={o.langs[l]}
                  value={d.byLang[l] ?? 0}
                  total={d.total}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="obs-themes">
          <h2 id="obs-themes" className="text-2xl font-bold text-ink">
            {o.themes}
          </h2>
          <div className="mt-5 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-white">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-ice text-start text-xs text-muted">
                <tr>
                  <th scope="col" className="p-3 text-start">
                    {o.theme}
                  </th>
                  <th scope="col" className="p-3 text-end">
                    {o.keywords}
                  </th>
                  <th scope="col" className="p-3 text-end">
                    {o.upper}
                  </th>
                  {trendKeys.map((k) => (
                    <th key={k} scope="col" className="p-3 text-end">
                      {o[k]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {d.themes.map((th) => {
                  const upper = RANGES.slice(2).reduce((s, r) => s + (th.byRange[r] ?? 0), 0)
                  return (
                    <tr key={th.theme}>
                      <th scope="row" className="p-3 text-start font-semibold text-ink">
                        <a href={`#theme-${th.theme}`} className="hover:text-violet">
                          {THEME_LABELS[th.theme][locale]}
                        </a>
                      </th>
                      <td className="p-3 text-end tabular-nums">{f.format(th.total)}</td>
                      <td className="p-3 text-end tabular-nums font-semibold text-hooked">
                        {f.format(upper)}
                      </td>
                      {trendKeys.map((k) => (
                        <td key={k} className="p-3 text-end tabular-nums text-muted">
                          {f.format(th.trends[k])}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted">{o.trend}</p>
        </section>

        <section className="grid gap-6 md:grid-cols-2" aria-label={o.top}>
          {d.themes
            .filter((th) => th.top.length)
            .map((th) => (
              <div key={th.theme} id={`theme-${th.theme}`} className="card scroll-mt-24 p-6">
                <h3 className="font-bold text-ink">
                  {o.top} · {THEME_LABELS[th.theme][locale]}
                </h3>
                <ul className="mt-3 divide-y divide-line text-sm">
                  {th.top.map((k) => (
                    <li key={k.keyword + k.language} className="flex justify-between gap-3 py-2">
                      <span dir="auto" className="text-ink">
                        {k.keyword}
                      </span>
                      <span className="shrink-0 tabular-nums text-muted" dir="ltr">
                        {k.range} · {k.language.toUpperCase()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </section>

        {d.cities.length > 0 && (
          <section className="card p-6" aria-labelledby="obs-cities">
            <h2 id="obs-cities" className="text-lg font-bold text-ink">
              {o.cities}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.cities.map((ci) => (
                <Bar
                  key={ci.city}
                  label={CITY_LABELS[ci.city]?.[locale] ?? ci.city}
                  value={ci.total}
                  total={d.cities.reduce((s, x) => s + x.total, 0)}
                  locale={locale}
                />
              ))}
            </div>
          </section>
        )}
      </div>
      <CTABand locale={locale} />
    </>
  )
}

/** Utilisé par les métadonnées : nombre de guides publiés (seuil d'indexation de l'Academy). */
export async function publishedGuideCount(locale: Locale) {
  const tracks = await academyGuides(locale)
  return new Set(tracks.flatMap((x) => x.posts.map((p) => p.id))).size
}
