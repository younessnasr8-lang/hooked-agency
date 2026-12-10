import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { isLocale, systemPages, type Locale, type SystemPageKey } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { City, Service } from '@/payload-types'
import { findRedirect, getAllSlugs, resolveSlug } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'
import { alternatesForSystem, alternatesFromSlugs, pagePath } from '@/lib/urls'
import { PageShell } from '@/components/layout/PageShell'
import { CityTemplate } from '@/components/templates/CityTemplate'
import { ServiceTemplate } from '@/components/templates/ServiceTemplate'
import { PageTemplate } from '@/components/templates/PageTemplate'
import { SectorTemplate } from '@/components/templates/SectorTemplate'
import { LivePreviewRefresh } from '@/components/preview/LivePreviewRefresh'
import { SITE_URL } from '@/lib/payload'
import {
  CitiesIndexTemplate,
  QuoteTemplate,
  ServicesIndexTemplate,
} from '@/components/templates/SystemTemplates'

export const revalidate = 300
export const dynamicParams = true
/** ISR : aucune page pré-rendue au build, chaque page est générée à la première visite puis mise en cache. */
export function generateStaticParams() {
  return []
}

type Params = Promise<{ locale: string; slug: string }>

function decode(slug: string) {
  try {
    return decodeURIComponent(slug)
  } catch {
    return slug
  }
}

function systemKey(locale: Locale, slug: string): SystemPageKey | undefined {
  return (Object.keys(systemPages) as SystemPageKey[]).find((k) => systemPages[k][locale] === slug)
}

const SYSTEM_META: Record<SystemPageKey, Record<Locale, { title: string; description: string }>> = {
  quote: {
    fr: {
      title: 'Demander un devis | Hooked Agency',
      description:
        'Décrivez votre projet de marketing digital : réponse sous 24h ouvrées avec une première recommandation.',
    },
    en: {
      title: 'Get a quote | Hooked Agency',
      description:
        'Describe your digital marketing project: reply within one business day with a first recommendation.',
    },
    ar: {
      title: 'اطلب عرض سعر | Hooked Agency',
      description: 'صف مشروعك في التسويق الرقمي: رد خلال يوم عمل مع توصية أولى.',
    },
  },
  services: {
    fr: {
      title: 'Services de marketing digital au Maroc | Hooked Agency',
      description:
        'SEO & GEO, Google Ads, Meta Ads, réseaux sociaux, sites web, branding et IA : toutes nos expertises.',
    },
    en: {
      title: 'Digital marketing services in Morocco | Hooked Agency',
      description:
        'SEO & GEO, Google Ads, Meta Ads, social media, websites, branding and AI: all our expertise.',
    },
    ar: {
      title: 'خدمات التسويق الرقمي في المغرب | Hooked Agency',
      description:
        'تحسين محركات البحث، إعلانات Google وMeta، وسائل التواصل، المواقع، الهوية والذكاء الاصطناعي.',
    },
  },
  cities: {
    fr: {
      title: 'Agence marketing digital dans les villes du Maroc | Hooked Agency',
      description:
        'Basée à Casablanca, Hooked Agency accompagne les entreprises à Rabat, Marrakech, Tanger, Agadir et dans tout le Maroc.',
    },
    en: {
      title: 'Digital marketing agency across Morocco | Hooked Agency',
      description:
        'Based in Casablanca, Hooked Agency works with businesses in Rabat, Marrakech, Tangier, Agadir and across Morocco.',
    },
    ar: {
      title: 'وكالة تسويق رقمي في مدن المغرب | Hooked Agency',
      description:
        'من الدار البيضاء، نرافق الشركات في الرباط ومراكش وطنجة وأكادير وجميع أنحاء المغرب.',
    },
  },
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug: raw } = await params
  if (!isLocale(locale)) return {}
  const slug = decode(raw)
  const sys = systemKey(locale, slug)
  if (sys)
    return buildMetadata({
      locale,
      ...SYSTEM_META[sys][locale],
      path: pagePath(locale, slug),
      alternates: alternatesForSystem(sys),
    })

  const preview = (await draftMode()).isEnabled
  const r = await resolveSlug(locale, slug, preview)
  if (!r) return {}
  const t = getDictionary(locale)
  if (r.type === 'city') {
    const c = r.doc
    return buildMetadata({
      locale,
      title: c.seo?.title || `${t.city.eyebrow(c.name)} | Hooked Agency`,
      description: c.seo?.description || c.intro,
      path: pagePath(locale, slug),
      alternates: alternatesFromSlugs(await getAllSlugs('cities', c.id, preview)),
      noindex: preview || c.seo?.noindex,
      image: c.seo?.ogImage || c.heroImage,
    })
  }
  if (r.type === 'service') {
    const s = r.doc
    return buildMetadata({
      locale,
      title: s.seo?.title || `${s.h1 || s.title} | Hooked Agency`,
      description: s.seo?.description || s.intro || s.cardDescription,
      path: pagePath(locale, slug),
      alternates: alternatesFromSlugs(await getAllSlugs('services', s.id, preview)),
      noindex: preview || s.seo?.noindex,
      image: s.seo?.ogImage,
    })
  }
  if (r.type === 'sector') {
    const se = r.doc
    return buildMetadata({
      locale,
      title: se.seo?.title || `${se.h1 || se.name} | Hooked Agency`,
      description: se.seo?.description || se.intro || se.description || '',
      path: pagePath(locale, slug),
      alternates: alternatesFromSlugs(await getAllSlugs('sectors', se.id, preview)),
      noindex: preview || se.seo?.noindex,
    })
  }
  if (r.type === 'page') {
    const p = r.doc
    return buildMetadata({
      locale,
      title: p.seo?.title || `${p.title} | Hooked Agency`,
      description: p.seo?.description || '',
      path: pagePath(locale, slug),
      alternates: alternatesFromSlugs(await getAllSlugs('pages', p.id, preview)),
      noindex: preview || p.seo?.noindex,
      image: p.seo?.ogImage,
      canonical: p.canonical,
    })
  }
  const l = r.doc
  return buildMetadata({
    locale,
    title: l.seo?.title || `${l.h1} | Hooked Agency`,
    description: l.seo?.description || l.intro,
    path: pagePath(locale, slug),
    alternates: alternatesFromSlugs(await getAllSlugs('local-services', l.id, preview)),
    noindex: preview || l.seo?.noindex,
  })
}

export default async function SlugPage({ params }: { params: Params }) {
  const { locale, slug: raw } = await params
  if (!isLocale(locale)) notFound()
  const slug = decode(raw)

  const sys = systemKey(locale, slug)
  if (sys) {
    return (
      <PageShell
        locale={locale}
        alternates={alternatesForSystem(sys)}
        active={sys === 'cities' ? 'cities' : sys === 'services' ? 'services' : undefined}
      >
        {sys === 'quote' && <QuoteTemplate locale={locale} />}
        {sys === 'services' && <ServicesIndexTemplate locale={locale} />}
        {sys === 'cities' && <CitiesIndexTemplate locale={locale} />}
      </PageShell>
    )
  }

  const preview = (await draftMode()).isEnabled
  const r = await resolveSlug(locale, slug, preview)
  if (!r) {
    // Redirections gérées dans le CMS (anciens slugs)
    const rd = await findRedirect(`/${locale}/${slug}`)
    if (rd) (rd.type === '302' ? redirect : permanentRedirect)(rd.to)
    notFound()
  }

  if (r.type === 'city') {
    return (
      <PageShell
        locale={locale}
        alternates={alternatesFromSlugs(await getAllSlugs('cities', r.doc.id, preview))}
        active="cities"
      >
        {preview && (
          <div
            role="status"
            className="sticky top-0 z-50 bg-violet px-4 py-2 text-center text-sm font-medium text-white"
          >
            Aperçu — non publié, non indexé ·{' '}
            <a className="underline" href="/preview/exit">
              Quitter l’aperçu
            </a>
          </div>
        )}
        <CityTemplate locale={locale} city={r.doc} />
      </PageShell>
    )
  }
  if (r.type === 'service') {
    return (
      <PageShell
        locale={locale}
        alternates={alternatesFromSlugs(await getAllSlugs('services', r.doc.id, preview))}
        active="services"
      >
        {preview && (
          <div
            role="status"
            className="sticky top-0 z-50 bg-violet px-4 py-2 text-center text-sm font-medium text-white"
          >
            Aperçu — non publié, non indexé ·{' '}
            <a className="underline" href="/preview/exit">
              Quitter l’aperçu
            </a>
          </div>
        )}
        <ServiceTemplate locale={locale} service={r.doc} />
      </PageShell>
    )
  }
  if (r.type === 'sector') {
    return (
      <PageShell
        locale={locale}
        alternates={alternatesFromSlugs(await getAllSlugs('sectors', r.doc.id, preview))}
        active="sectors"
      >
        {preview && (
          <div
            role="status"
            className="sticky top-0 z-50 bg-violet px-4 py-2 text-center text-sm font-medium text-white"
          >
            Aperçu — non publié, non indexé ·{' '}
            <a className="underline" href="/preview/exit">
              Quitter l’aperçu
            </a>
          </div>
        )}
        <SectorTemplate locale={locale} sector={r.doc} />
      </PageShell>
    )
  }
  if (r.type === 'page') {
    const p = r.doc
    return (
      <PageShell
        locale={locale}
        alternates={alternatesFromSlugs(await getAllSlugs('pages', p.id, preview))}
      >
        {preview && (
          <>
            <LivePreviewRefresh serverURL={SITE_URL} />
            <div
              role="status"
              className="sticky top-0 z-50 bg-violet px-4 py-2 text-center text-sm font-medium text-white"
            >
              Aperçu — non publié, non indexé ·{' '}
              <a className="underline" href="/preview/exit">
                Quitter l’aperçu
              </a>
            </div>
          </>
        )}
        <PageTemplate locale={locale} page={p} />
      </PageShell>
    )
  }
  const l = r.doc
  const service = l.service as Service
  const city = l.city as City
  if (typeof service !== 'object' || typeof city !== 'object') notFound()
  return (
    <PageShell
      locale={locale}
      alternates={alternatesFromSlugs(await getAllSlugs('local-services', l.id, preview))}
      active="services"
    >
      {preview && (
        <div
          role="status"
          className="sticky top-0 z-50 bg-violet px-4 py-2 text-center text-sm font-medium text-white"
        >
          Aperçu {(l as { _status?: string })._status === 'published' ? '' : 'du brouillon '}— non
          publié, non indexé ·{' '}
          <a className="underline" href="/preview/exit">
            Quitter l’aperçu
          </a>
        </div>
      )}
      <ServiceTemplate locale={locale} service={service} local={{ doc: l, city }} />
    </PageShell>
  )
}
