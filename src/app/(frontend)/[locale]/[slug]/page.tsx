import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { loadSiteConfig } from '@/lib/siteConfig'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { isLocale, systemPages, type Locale, type SystemPageKey } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { City, Service } from '@/payload-types'
import { findRedirect, getAllSlugs, getServices, resolveSlug } from '@/lib/data'
import { PricingHub } from '@/components/templates/PricingTemplate'
import { getPricingIndex } from '@/lib/pricing'
import { buildMetadata, systemMeta } from '@/lib/seo'
import { getCaseStudyList } from '@/lib/data'
import { CaseStudiesIndexTemplate } from '@/components/templates/CaseStudyTemplate'
import { PortfolioIndexTemplate } from '@/components/authority/Portfolio'
import { getPortfolioList } from '@/lib/authority'
import { alternatesForSystem, alternatesFromSlugs, pagePath } from '@/lib/urls'
import { PageShell } from '@/components/layout/PageShell'
import { CityTemplate } from '@/components/templates/CityTemplate'
import { ServiceTemplate } from '@/components/templates/ServiceTemplate'
import { PageTemplate } from '@/components/templates/PageTemplate'
import { SectorTemplate } from '@/components/templates/SectorTemplate'
import { LivePreviewRefresh } from '@/components/preview/LivePreviewRefresh'
import {
  CitiesIndexTemplate,
  QuoteTemplate,
  ToolsIndexTemplate,
  ServicesIndexTemplate,
} from '@/components/templates/SystemTemplates'
import {
  AcademyTemplate,
  ObservatoryTemplate,
  publishedGuideCount,
} from '@/components/templates/HubTemplates'
import { academyIndexable } from '@/lib/academy'
import { OBSERVATORY_PUBLIC, observatoryVisible } from '@/lib/observatory'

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
  portfolio: {
    fr: { title: 'Réalisations : sites, SEO, publicité, branding | Hooked Agency', description: 'Projets réalisés par Hooked Digital pour ses clients au Maroc : sites web, SEO et GEO, publicité, réseaux sociaux, branding, production audiovisuelle, IA et CRM.' },
    en: { title: 'Portfolio: websites, SEO, ads, branding | Hooked Agency', description: 'Projects delivered by Hooked Digital for clients in Morocco: websites, SEO and GEO, advertising, social media, branding, video production, AI and CRM.' },
    ar: { title: 'أعمالنا: مواقع، SEO، إعلانات، هوية بصرية | Hooked Agency', description: 'مشاريع أنجزتها Hooked Digital لعملائها في المغرب: مواقع إلكترونية، SEO و GEO، إعلانات، تواصل اجتماعي، هوية بصرية، إنتاج سمعي بصري، ذكاء اصطناعي و CRM.' },
  },
  caseStudies: {
    fr: {
      title: 'Études de cas marketing digital au Maroc | Hooked Agency',
      description: 'Projets SEO, GEO, publicité et web menés par Hooked Agency : contexte, stratégie, résultats mesurés, périodes et sources de chaque indicateur.',
    },
    en: {
      title: 'Digital marketing case studies in Morocco | Hooked Agency',
      description: 'SEO, GEO, advertising and web projects delivered by Hooked Agency: context, strategy, measured results, periods and the source of every metric.',
    },
    ar: {
      title: 'دراسات حالة في التسويق الرقمي بالمغرب | Hooked Agency',
      description: 'مشاريع السيو والظهور في الذكاء الاصطناعي والإعلانات والمواقع من Hooked Agency: السياق والاستراتيجية والنتائج المقاسة وفتراتها ومصادر كل مؤشر.',
    },
  },
  pricing: {
    fr: {
      title: 'Tarifs marketing digital au Maroc : prix sur devis | Hooked',
      description:
        'SEO, Google Ads, Meta Ads, sites web, e-commerce, branding, IA : ce qui est inclus, ce qui fait varier le budget et les formats d’accompagnement de chaque service.',
    },
    en: {
      title: 'Digital marketing pricing in Morocco: on quote | Hooked',
      description:
        'SEO, Google Ads, Meta Ads, websites, e-commerce, branding, AI: what is included, what drives the budget and the engagement formats for each service.',
    },
    ar: {
      title: 'أسعار التسويق الرقمي في المغرب: حسب عرض السعر | Hooked',
      description:
        'SEO وإعلانات Google وMeta والمواقع والتجارة الإلكترونية والهوية والذكاء الاصطناعي: ما يشمله كل عرض وما يغير الميزانية وصيغ المواكبة لكل خدمة.',
    },
  },
  academy: {
    fr: {
      title: 'Hooked Academy : apprendre le marketing digital',
      description:
        'Apprendre le marketing digital au Maroc avec Hooked Agency : outils gratuits, guides et futurs parcours en SEO, GEO, publicité, réseaux sociaux et IA.',
    },
    en: {
      title: 'Hooked Academy: learn digital marketing in Morocco',
      description:
        'Learn digital marketing in Morocco with Hooked Agency: free tools, guides and upcoming paths in SEO, GEO, advertising, social media and AI.',
    },
    ar: {
      title: 'Hooked Academy: تعلّم التسويق الرقمي في المغرب',
      description:
        'تعلّم التسويق الرقمي في المغرب مع Hooked Agency: أدوات مجانية وأدلة ومسارات قادمة في SEO وGEO والإعلان ووسائل التواصل والذكاء الاصطناعي.',
    },
  },
  observatory: {
    fr: {
      title: 'Observatoire de la recherche marketing au Maroc | Hooked',
      description:
        'Ce que le Maroc recherche sur Google en marketing digital : thématiques, langues, villes et tendances, d’après les fourchettes Keyword Planner.',
    },
    en: {
      title: 'Marketing search observatory, Morocco | Hooked Agency',
      description:
        'What Morocco searches for on Google in digital marketing: topics, languages, cities and trends, based on Keyword Planner ranges.',
    },
    ar: {
      title: 'مرصد البحث التسويقي في المغرب | Hooked Agency',
      description:
        'ما يبحث عنه المغاربة على Google في التسويق الرقمي: المواضيع واللغات والمدن والتوجهات، حسب نطاقات Keyword Planner.',
    },
  },
  tools: {
    fr: {
      title: 'Outils marketing gratuits : Ads, SEO et GEO | Hooked Digital Agency',
      description:
        'Calculateurs Google Ads, ROAS, coût par lead, générateurs UTM, schema, robots.txt et llms.txt : 16 outils gratuits, sans inscription.',
    },
    en: {
      title: 'Free marketing tools: Ads, SEO and GEO | Hooked Digital Agency',
      description:
        'Google Ads, ROAS and cost-per-lead calculators, UTM, schema, robots.txt and llms.txt generators: 16 free tools, no sign-up.',
    },
    ar: {
      title: 'أدوات تسويق مجانية: الإعلانات وSEO وGEO | Hooked Digital Agency',
      description:
        'حاسبات ميزانية Google Ads والعائد وتكلفة العميل، ومولدات UTM وschema وrobots.txt وllms.txt: 16 أداة مجانية دون تسجيل.',
    },
  },
  quote: {
    fr: {
      title: 'Demander un devis marketing digital | Hooked Digital Agency',
      description:
        'Décrivez votre projet de marketing digital en quelques lignes : réponse sous 24 h ouvrées avec une première recommandation, sans engagement.',
    },
    en: {
      title: 'Get a digital marketing quote | Hooked Digital Agency',
      description:
        'Describe your digital marketing project in a few lines: we reply within one business day with a first recommendation, no commitment.',
    },
    ar: {
      title: 'اطلب عرض سعر للتسويق الرقمي | Hooked Digital Agency',
      description: 'صف مشروعك في التسويق الرقمي في بضعة أسطر: يرد عليك فريق Hooked Digital Agency خلال يوم عمل بتوصية أولى تناسب أهدافك.',
    },
  },
  services: {
    fr: {
      title: 'Services de marketing digital au Maroc | Hooked Agency',
      description:
        'SEO & GEO, Google Ads, Meta Ads, réseaux sociaux, sites web, branding et IA : toutes les expertises de Hooked Agency, à Casablanca et partout au Maroc.',
    },
    en: {
      title: 'Digital marketing services in Morocco | Hooked Agency',
      description:
        'SEO & GEO, Google Ads, Meta Ads, social media, websites, branding and AI: every Hooked Agency service, from Casablanca across Morocco.',
    },
    ar: {
      title: 'خدمات التسويق الرقمي في المغرب | Hooked Agency',
      description:
        'تحسين محركات البحث والظهور في الذكاء الاصطناعي، إعلانات Google وMeta، وسائل التواصل، المواقع، الهوية البصرية: كل خدمات Hooked Agency في المغرب.',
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
        'من مقرها في الدار البيضاء، ترافق Hooked Agency الشركات في الرباط ومراكش وطنجة وأكادير والداخلة وجميع أنحاء المغرب.',
    },
  },
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug: raw } = await params
  if (!isLocale(locale)) return {}
  await loadSiteConfig(locale)
  const slug = decode(raw)
  const sys = systemKey(locale, slug)
  if (sys) {
    if (sys === 'observatory' && !observatoryVisible()) return {}
    if (sys === 'portfolio' && (await getPortfolioList(locale, (await draftMode()).isEnabled)).length === 0) return {}
    // Academy : noindex tant que trop peu de guides publiés ; Observatory : noindex avant validation
    const noindex =
      (sys === 'academy' && !academyIndexable(await publishedGuideCount(locale))) ||
      (sys === 'observatory' && !OBSERVATORY_PUBLIC) ||
      (sys === 'caseStudies' && (await getCaseStudyList(locale)).length === 0) ||
      (sys === 'portfolio' && (await draftMode()).isEnabled)
    return buildMetadata({
      locale,
      ...systemMeta(locale, sys, SYSTEM_META[sys][locale]),
      path: pagePath(locale, slug),
      alternates: alternatesForSystem(sys),
      noindex,
    })
  }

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
      image: s.seo?.ogImage || s.heroImage,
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
      image: se.seo?.ogImage || se.image,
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
    image:
      l.seo?.ogImage ||
      (typeof l.city === 'object' ? l.city?.heroImage : null) ||
      (typeof l.service === 'object' ? l.service?.heroImage : null),
  })
}

export default async function SlugPage({ params }: { params: Params }) {
  const { locale, slug: raw } = await params
  if (!isLocale(locale)) notFound()
  await loadSiteConfig(locale)
  const slug = decode(raw)

  const sys = systemKey(locale, slug)
  if (sys) {
    if (sys === 'observatory' && !observatoryVisible()) notFound()
    // Portfolio : aucune page vide (404 tant qu'aucun projet n'est approuvé)
    const portfolioPreview = sys === 'portfolio' && (await draftMode()).isEnabled
    const portfolio = sys === 'portfolio' ? await getPortfolioList(locale, portfolioPreview) : []
    if (sys === 'portfolio' && portfolio.length === 0) notFound()
    return (
      <PageShell
        locale={locale}
        alternates={alternatesForSystem(sys)}
        active={sys === 'cities' ? 'cities' : sys === 'services' ? 'services' : undefined}
        pageType={sys === 'quote' ? 'quote' : sys === 'tools' ? 'tools' : sys === 'pricing' ? 'pricing' : 'system'}
      >
        {sys === 'quote' && <QuoteTemplate locale={locale} />}
        {sys === 'services' && <ServicesIndexTemplate locale={locale} />}
        {sys === 'cities' && <CitiesIndexTemplate locale={locale} />}
        {sys === 'tools' && <ToolsIndexTemplate locale={locale} />}
        {sys === 'pricing' && <PricingHub locale={locale} services={await getServices(locale)} pricedIds={[...(await getPricingIndex()).keys()]} />}
        {sys === 'academy' && <AcademyTemplate locale={locale} />}
        {sys === 'observatory' && <ObservatoryTemplate locale={locale} />}
        {sys === 'portfolio' && <PortfolioIndexTemplate locale={locale} projects={portfolio} preview={portfolioPreview} />}
        {sys === 'caseStudies' && <CaseStudiesIndexTemplate locale={locale} cases={await getCaseStudyList(locale, (await draftMode()).isEnabled)} />}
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
        pageType="city"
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
        pageType="service"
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
        pageType="sector"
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
        pageType="page"
      >
        {preview && (
          <>
            <LivePreviewRefresh />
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
      pageType="local-service"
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
