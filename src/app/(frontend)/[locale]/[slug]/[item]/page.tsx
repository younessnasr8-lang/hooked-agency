import { loadSiteConfig } from '@/lib/siteConfig'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound, permanentRedirect } from 'next/navigation'
import { isLocale, locales, systemPages, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { CaseStudy, PortfolioProject, Service } from '@/payload-types'
import { buildMetadata } from '@/lib/seo'
import { getAllSlugs, getCaseStudy, getServices, resolveSlug } from '@/lib/data'
import { CaseStudyTemplate, casePath } from '@/components/templates/CaseStudyTemplate'
import { PortfolioProjectTemplate } from '@/components/authority/Portfolio'
import { portfolioPath } from '@/components/authority/portfolio-i18n'
import { getPortfolioProject, getRelatedProjects } from '@/lib/authority'
import { getPost } from '@/lib/blog'
import { slugFor } from '@/lib/urls'
import { TOOLS_SECTION, toolBySlug, toolPath, type ToolDef } from '@/lib/tools/registry'
import { PRICING_SECTION } from '@/content/pricing'
import { getPricingIndex, pricingForService } from '@/lib/pricing'
import { PageShell } from '@/components/layout/PageShell'
import { ToolTemplate } from '@/components/templates/ToolTemplate'
import { PricingTemplate, pricingPath } from '@/components/templates/PricingTemplate'

/**
 * Sous-pages de section :
 * - outils gratuits (/fr/outils/…, /en/tools/…, /ar/ادوات/…)
 * - tarifs par service (/fr/tarifs/<slug du service>, /en/pricing/…, /ar/الاسعار/…), « Sur devis »
 */
export const revalidate = 300
export const dynamicParams = true
/** ISR comme le reste du site : rien n'est pré-rendu au build (le rendu interroge la base). */
export function generateStaticParams() {
  return []
}
type Params = Promise<{ locale: string; slug: string; item: string }>

const dec = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

type Resolved =
  | { kind: 'tool'; locale: Locale; tool: ToolDef; alternates: Record<Locale, string> }
  | { kind: 'case'; locale: Locale; study: CaseStudy; alternates: Partial<Record<Locale, string>> }
  | { kind: 'project'; locale: Locale; project: PortfolioProject; alternates: Partial<Record<Locale, string>> }
  | {
      kind: 'pricing'
      locale: Locale
      service: Service
      alternates: Partial<Record<Locale, string>>
    }

async function resolve(
  locale: string,
  slug: string,
  item: string,
  preview: boolean,
): Promise<Resolved | null> {
  if (!isLocale(locale)) return null
  await loadSiteConfig(locale)
  const section = dec(slug)
  if (section === TOOLS_SECTION[locale]) {
    const tool = toolBySlug(locale, dec(item))
    if (!tool) return null
    const alternates = Object.fromEntries(locales.map((l) => [l, toolPath(l, tool)])) as Record<
      Locale,
      string
    >
    return { kind: 'tool', locale, tool, alternates }
  }
  if (section === systemPages.caseStudies[locale]) {
    const r = await getCaseStudy(locale, dec(item), preview)
    if (!r) return null
    const alternates: Partial<Record<Locale, string>> = {}
    for (const l of locales) if (r.slugs[l]) alternates[l] = casePath(l, r.slugs[l]!)
    return { kind: 'case', locale, study: r.doc, alternates }
  }
  if (section === systemPages.portfolio[locale]) {
    const r = await getPortfolioProject(locale, dec(item), preview)
    if (!r) return null
    const alternates: Partial<Record<Locale, string>> = {}
    for (const l of locales) if (r.slugs[l]) alternates[l] = portfolioPath(l, r.slugs[l]!)
    return { kind: 'project', locale, project: r.doc, alternates }
  }
  if (section === PRICING_SECTION[locale]) {
    const r = await resolveSlug(locale, dec(item), preview)
    if (!r || r.type !== 'service' || !(await pricingForService(r.doc.id, preview))) return null
    const slugs = await getAllSlugs('services', r.doc.id, preview)
    const alternates: Partial<Record<Locale, string>> = {}
    for (const l of locales) {
      const s = slugFor(slugs, l)
      if (s) alternates[l] = pricingPath(l, s)
    }
    return { kind: 'pricing', locale, service: r.doc as Service, alternates }
  }
  return null
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await params
  const preview = (await draftMode()).isEnabled
  const r = await resolve(p.locale, p.slug, p.item, preview)
  if (!r) return {}
  if (r.kind === 'tool') {
    const L = r.tool.loc[r.locale]
    const short = L.title.split(/\s*[:：]\s+|\s[–-]\s/)[0]
    // Titles d'outils trop courts (< 30 car.) : précision « outil gratuit » (intention de recherche), sinon titre court
    const free = { fr: 'outil gratuit', en: 'free tool', ar: 'أداة مجانية' }[r.locale]
    // Jamais de coupure au milieu d'un mot : titre complet, sinon version courte, sinon version courte sans la marque.
    const base = [`${L.title} | Hooked`, `${short} | Hooked`, short].find((t) => t.length <= 65) ?? short.slice(0, 65).replace(/\s+\S*$/, '')
    // Trop court : on précise « outil gratuit » sur la version courte (jamais au-delà de 65 caractères).
    const withFree = [`${short} (${free}) | Hooked Agency`, `${short} (${free}) | Hooked`].find((t) => t.length <= 65)
    const title = base.length < 30 ? (withFree ?? base) : base
    const suffix = {
      fr: ' Outil gratuit Hooked Agency, calcul dans votre navigateur.',
      en: ' Free Hooked Agency tool that runs in your browser.',
      ar: ' أداة مجانية من Hooked Agency تعمل في متصفحك دون إرسال بياناتك.',
    }[r.locale]
    const description =
      L.description.length < 110 ? `${L.description}${suffix}`.slice(0, 165) : L.description
    return buildMetadata({
      locale: r.locale,
      title,
      description,
      path: toolPath(r.locale, r.tool),
      alternates: r.alternates,
    })
  }
  if (r.kind === 'case') {
    const st = r.study
    return buildMetadata({
      locale: r.locale,
      title: st.seo?.title || `${st.title} | Hooked Agency`.slice(0, 65),
      description: st.seo?.description || st.summary || '',
      path: casePath(r.locale, st.slug as string),
      alternates: r.alternates,
      noindex: preview || !st.verified,
      image: st.seo?.ogImage || st.image,
    })
  }
  if (r.kind === 'project') {
    const pr = r.project
    return buildMetadata({
      locale: r.locale,
      title: `${pr.title} | Hooked Agency`.slice(0, 65),
      description: clipMeta(pr.summary),
      path: portfolioPath(r.locale, pr.slug),
      alternates: r.alternates,
      noindex: preview,
      image: (pr.cover as { publication?: string } | null)?.publication === 'authorized' ? pr.cover : undefined,
    })
  }
  const P = getDictionary(r.locale).pricingPage
  const full = `${P.title(r.service.title)} | Hooked`
  return buildMetadata({
    locale: r.locale,
    title: full.length <= 65 ? full : P.title(r.service.title).slice(0, 65),
    description: P.meta(r.service.title),
    path: pricingPath(r.locale, r.service.slug),
    alternates: r.alternates,
    // Noindex temporaire décidé page par page dans la fiche service (Tarifs → « Page tarif : ne pas indexer »)
    noindex: preview || Boolean((r.service as { pricing?: { pageNoindex?: boolean } }).pricing?.pageNoindex),
  })
}

export default async function SectionItemPage({ params }: { params: Params }) {
  const p = await params
  const preview = (await draftMode()).isEnabled
  const r = await resolve(p.locale, p.slug, p.item, preview)
  if (!r) {
    // Projet publié seulement en français, demandé en EN/AR (anciens liens, ancien sélecteur de langue) :
    // redirection 301 vers la version française plutôt qu'une 404.
    const fallback = await frenchOnlyProjectPath(p.locale, p.slug, p.item)
    if (fallback) permanentRedirect(fallback)
    notFound()
  }
  if (r.kind === 'tool')
    return (
      <PageShell locale={r.locale} alternates={r.alternates} pageType="tools">
        <ToolTemplate locale={r.locale} tool={r.tool} />
      </PageShell>
    )
  if (r.kind === 'case')
    return (
      <PageShell locale={r.locale} alternates={r.alternates} pageType="case-study">
        <CaseStudyTemplate locale={r.locale} study={r.study} />
      </PageShell>
    )
  if (r.kind === 'project')
    return (
      <PageShell locale={r.locale} alternates={r.alternates} pageType="system">
        <PortfolioProjectTemplate locale={r.locale} project={r.project} preview={preview} related={await getRelatedProjects(r.locale, r.project.id, (r.project.categories ?? []) as string[], preview)} />
      </PageShell>
    )
  const services = await getServices(r.locale)
  // Autres tarifs : même catégorie d'abord, puis les suivants en rotation (et non toujours les 8 premiers), pour que
  // chaque page tarifs reçoive autant de liens contextuels.
  const catOf = (s: { serviceCategory?: unknown } | undefined) => {
    const c = s?.serviceCategory
    return c && typeof c === 'object' ? (c as { id: number }).id : (c as number | undefined)
  }
  const pricing = await getPricingIndex()
  const priced = [...pricing.keys()].map((id) => services.find((s) => s.id === id)).filter(Boolean) as typeof services
  const at = priced.findIndex((s) => s.id === r.service.id)
  const rotated = [...priced.slice(at + 1), ...priced.slice(0, Math.max(at, 0))].filter((s) => s.id !== r.service.id)
  const cat = catOf(r.service)
  const others = [...rotated.filter((s) => cat && catOf(s) === cat), ...rotated.filter((s) => !cat || catOf(s) !== cat)]
    .slice(0, 8)
    .map((s) => ({ href: pricingPath(r.locale, s.slug), label: s.title }))
  const costSlug = {
    fr: 'combien-coute-agence-marketing-digital-maroc',
    en: 'how-much-does-digital-marketing-agency-cost-morocco',
    ar: '',
  }[r.locale]
  const costArticlePublished = Boolean(costSlug && (await getPost(r.locale, costSlug, false)))
  return (
    <PageShell locale={r.locale} alternates={r.alternates} pageType="pricing">
      <PricingTemplate
        locale={r.locale}
        service={r.service}
        def={(await pricingForService(r.service.id, preview))!}
        others={others}
        costArticlePublished={costArticlePublished}
      />
    </PageShell>
  )
}

/** Meta description : 160 caractères au plus, coupée à la fin d'un mot (jamais au milieu). */
function clipMeta(s?: string | null): string {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim()
  if (t.length <= 160) return t
  const cut = t.slice(0, 159)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 120)).replace(/[\s,;:.–—-]+$/, '')}…`
}

/** Chemin FR d'un projet de réalisation sans version dans la langue demandée (sinon null). */
async function frenchOnlyProjectPath(locale: string, slug: string, item: string): Promise<string | null> {
  if (!isLocale(locale) || locale === 'fr') return null
  if (dec(slug) !== systemPages.portfolio[locale]) return null
  const fr = await getPortfolioProject('fr', dec(item))
  if (!fr || fr.slugs[locale]) return null
  return portfolioPath('fr', fr.slugs.fr ?? dec(item))
}
