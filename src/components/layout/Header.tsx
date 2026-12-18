import type { ResourceVisibility } from '@/lib/resources'
import Link from 'next/link'
import { Fragment } from 'react'
import { PORTFOLIO_NAV } from '@/components/authority/portfolio-i18n'
import { BookOpen, ChevronDown, Globe, GraduationCap, LineChart, Newspaper, Wrench, type LucideIcon } from 'lucide-react'
import { localeMeta, locales, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import type { City, Sector, Service } from '@/payload-types'
import { SERVICE_CATEGORIES } from '@/collections/Services'
import {
  categoryOf,
  headerItems,
  resolveLink,
  type NavConfig,
  type NavItem,
  type ServiceCategory,
} from '@/lib/navigation'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import { Logo } from '../brand/Brand'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'
import { MobileMenu, type MenuGroup, type MenuLink, type MobileMenuData } from './MobileMenu'
import { systemPages } from '@/i18n/config'

const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  fr: Object.fromEntries(SERVICE_CATEGORIES.map((c) => [c.value, c.label])),
  en: {
    strategy: 'Marketing & strategy',
    seo: 'Search & visibility',
    ads: 'Digital advertising',
    social: 'Social media',
    web: 'Web development',
    brand: 'Branding & video',
    ai: 'AI & technology',
  },
  ar: {
    strategy: 'التسويق والاستراتيجية',
    seo: 'محركات البحث والظهور',
    ads: 'الإعلان الرقمي',
    social: 'وسائل التواصل',
    web: 'تطوير المواقع',
    brand: 'الهوية والإنتاج المرئي',
    ai: 'الذكاء الاصطناعي والتكنولوجيا',
  },
}
export const categoryLabel = (locale: Locale, cat: string) => CATEGORY_LABELS[locale][cat] ?? cat

type Props = {
  locale: Locale
  alternates: Partial<Record<Locale, string>>
  services: Service[]
  cities: City[]
  sectors: Sector[]
  active?: 'home' | 'services' | 'cities' | 'sectors'
  /** Menus publiés depuis le dashboard (vide = structure par défaut) */
  nav?: NavConfig
  categories?: ServiceCategory[]
  /** Études de cas visibles (production : vérifiées) — rubrique affichée seulement s'il y en a. */
  caseCount?: number
  /** Projets publiés : rubrique « Réalisations » seulement s'il y en a. */
  portfolioCount?: number
  /** Articles publiés — Insights affiché seulement s'il y en a. */
  postCount?: number
  resources?: ResourceVisibility
  /** Page « À propos » publiée (Page Builder, rôle about). */
  aboutPath?: string
  whatsapp?: string | null
}

/** Méga-menu Ressources : une rubrique n'apparaît que si son hub est publié et non vide (aucun lien vers une page vide). */
const RES: Record<Locale, Record<'blog' | 'guides' | 'academy' | 'tools' | 'observatory', [string, string]>> = {
  fr: {
    blog: ['Articles et blog', 'Analyses, comparatifs et actualités du marketing au Maroc'],
    guides: ['Guides pratiques', 'Méthodes pas à pas pour agir sur votre acquisition'],
    academy: ['Hooked Academy', 'Learn. Build. Grow. Se former au marketing digital'],
    tools: ['Outils gratuits', 'Calculateurs et générateurs, sans inscription'],
    observatory: ['Études et Observatoire', 'Données du marché marocain, sources citées'],
  },
  en: {
    blog: ['Articles & blog', 'Analysis, comparisons and marketing news in Morocco'],
    guides: ['Practical guides', 'Step-by-step methods to improve your acquisition'],
    academy: ['Hooked Academy', 'Learn. Build. Grow. Digital marketing education'],
    tools: ['Free tools', 'Calculators and generators, no sign-up'],
    observatory: ['Studies & Observatory', 'Moroccan market data with cited sources'],
  },
  ar: {
    blog: ['المقالات والمدونة', 'تحليلات ومقارنات وأخبار التسويق في المغرب'],
    guides: ['أدلة عملية', 'طرق خطوة بخطوة لتحسين اكتساب العملاء'],
    academy: ['Hooked Academy', 'Learn. Build. Grow. تعلّم التسويق الرقمي'],
    tools: ['أدوات مجانية', 'حاسبات ومولدات بدون تسجيل'],
    observatory: ['الدراسات والمرصد', 'بيانات السوق المغربية مع ذكر المصادر'],
  },
}
const RES_ICON: Record<keyof (typeof RES)['fr'], LucideIcon> = { blog: Newspaper, guides: BookOpen, academy: GraduationCap, tools: Wrench, observatory: LineChart }

const UI = {
  fr: { close: 'Fermer le menu', open: 'Menu principal', sectorsAll: 'Tous les secteurs', explore: 'Explorer', company: 'Agence' },
  en: { close: 'Close menu', open: 'Main menu', sectorsAll: 'All sectors', explore: 'Explore', company: 'Agency' },
  ar: { close: 'إغلاق القائمة', open: 'القائمة الرئيسية', sectorsAll: 'كل القطاعات', explore: 'استكشف', company: 'الوكالة' },
} as const

function NavTrigger({ label, active }: { label: string; active?: boolean }) {
  return (
    <span
      className={`relative inline-flex items-center gap-1 py-2 text-[14px] font-medium transition ${active ? 'text-white' : 'text-white/80 group-hover:text-white'}`}
    >
      {label}
      <ChevronDown className="size-3.5 transition group-hover:rotate-180" aria-hidden="true" />
      {active && (
        <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-violet-light" />
      )}
    </span>
  )
}

export function Header({
  locale,
  alternates,
  services,
  cities,
  sectors,
  active,
  nav,
  categories = [],
  caseCount = 0,
  portfolioCount = 0,
  postCount = 0,
  resources: rv = { observatory: false, academy: false, blog: false, guides: false },
  aboutPath,
  whatsapp,
}: Props) {
  const ui = UI[locale]
  const t = getDictionary(locale)
  // Catégories gérées dans le dashboard ; repli sur les anciennes catégories fixes si la collection est vide
  const cats: ServiceCategory[] = categories.length
    ? categories
    : SERVICE_CATEGORIES.map((c, i) => ({
        id: -1 - i,
        key: c.value,
        name: categoryLabel(locale, c.value),
        order: i,
        showInMenu: true,
      }))
  const byCat = cats
    .filter((c) => c.showInMenu !== false)
    .map((c) => ({ ...c, items: services.filter((s) => (s as { showInMenu?: boolean | null }).showInMenu !== false && categoryOf(s, cats)?.key === c.key) }))
    .filter((c) => c.items.length)
  const items = headerItems(nav)
  const ctaLink = resolveLink(nav?.header?.cta, locale) ?? {
    href: systemPath(locale, 'quote'),
    label: '',
  }
  const ctaLabel = nav?.header?.cta?.label || t.nav.quote
  const ctaHref = ctaLink.href
  const labelOf = (i: NavItem, def: string) => i.label || def

  // Ressources : seulement ce qui est publié et non vide (articles, guides, Academy, Observatoire publics)
  const R = RES[locale]
  const resItems: { key: keyof typeof R; href: string }[] = [
    ...(postCount > 0 && rv.blog ? [{ key: 'blog' as const, href: `/${locale}/blog` }] : []),
    ...(rv.guides ? [{ key: 'guides' as const, href: `${systemPath(locale, 'academy')}#guides` }] : []),
    ...(rv.academy ? [{ key: 'academy' as const, href: systemPath(locale, 'academy') }] : []),
    { key: 'tools' as const, href: systemPath(locale, 'tools') },
    ...(rv.observatory ? [{ key: 'observatory' as const, href: systemPath(locale, 'observatory') }] : []),
  ]
  const resources: MenuLink[] = resItems.map((r) => ({ href: r.href, label: R[r.key][0], description: R[r.key][1], icon: r.key }))
  const casesHref = `/${locale}/${systemPages.caseStudies[locale]}`
  const portfolioHref = `/${locale}/${systemPages.portfolio[locale]}`
  // Rubrique Réalisations : placée avant « Études de cas » (ou en fin de menu), uniquement si des projets sont publiés
  const portfolioAt = portfolioCount > 0 ? Math.max(0, items.findIndex((i) => i.kind === 'cases')) : -1
  const portfolioIdx = portfolioAt >= 0 && items.findIndex((i) => i.kind === 'cases') < 0 ? items.length : portfolioAt
  const sectorLinks: MenuLink[] = sectors.filter((x) => x.pageEnabled).map((x) => ({ href: pagePath(locale, x.slug), label: x.name }))

  // Menu mobile : même architecture que le desktop, catégories au premier niveau.
  const entries: MobileMenuData['entries'] = []
  items.forEach((item, idx) => {
    if (idx === portfolioIdx) entries.push({ type: 'link', link: { href: portfolioHref, label: PORTFOLIO_NAV[locale] } })
    pushEntry(item)
  })
  if (portfolioIdx === items.length) entries.push({ type: 'link', link: { href: portfolioHref, label: PORTFOLIO_NAV[locale] } })
  function pushEntry(item: NavItem) {
    if (item.kind === 'services') {
      entries.push({ type: 'heading', label: labelOf(item, t.nav.services) })
      for (const c of byCat)
        entries.push({
          type: 'group',
          group: { key: `cat-${c.key}`, label: c.name, links: c.items.map((x) => ({ href: pagePath(locale, x.slug), label: x.title })) },
        })
      if (item.showAllLink !== false) entries.push({ type: 'link', link: { href: systemPath(locale, 'services'), label: t.nav.allServices } })
      entries.push({ type: 'heading', label: ui.explore })
    } else if (item.kind === 'sectors' && sectorLinks.length) {
      entries.push({ type: 'group', group: { key: 'sectors', label: labelOf(item, t.nav.sectors), links: sectorLinks } })
    } else if (item.kind === 'cities' && cities.length) {
      const g: MenuGroup = { key: 'cities', label: labelOf(item, t.nav.cities), links: cities.map((c) => ({ href: pagePath(locale, c.slug), label: c.name })) }
      if (item.showAllLink !== false) g.footer = { href: systemPath(locale, 'cities'), label: t.nav.allCities }
      entries.push({ type: 'group', group: g })
    } else if (item.kind === 'cases' && caseCount > 0) {
      entries.push({ type: 'link', link: { href: casesHref, label: labelOf(item, t.nav.cases) } })
    } else if (item.kind === 'resources') {
      entries.push({ type: 'group', group: { key: 'resources', label: labelOf(item, t.nav.resources), links: resources } })
    } else if (item.kind === 'about' && aboutPath) {
      entries.push({ type: 'link', link: { href: aboutPath, label: labelOf(item, t.nav.about) } })
    } else if (item.kind === 'home') {
      entries.push({ type: 'link', link: { href: homePath(locale), label: labelOf(item, t.nav.home) } })
    } else if (item.kind === 'link') {
      const l = resolveLink(item.link, locale, item.label ?? '')
      if (l) entries.push({ type: 'link', link: { href: l.href, label: labelOf(item, l.label), newTab: l.newTab } })
    } else if (item.kind === 'submenu') {
      const links = (item.children ?? []).map((c) => resolveLink(c, locale, c.label ?? '')).filter(Boolean) as { href: string; label: string; newTab: boolean }[]
      if (links.length) entries.push({ type: 'group', group: { key: `sub-${item.label}`, label: item.label || '', links } })
    }
  }
  const mobile: MobileMenuData = {
    locale,
    home: homePath(locale),
    entries,
    languages: locales.map((l) => ({ code: l, label: localeMeta[l].label, href: alternates[l] ?? homePath(l), hreflang: localeMeta[l].hreflang, current: l === locale })),
    cta: { href: ctaHref, label: ctaLabel },
    whatsapp,
    labels: { open: ui.open, close: ui.close, language: t.nav.language, whatsapp: t.cookieBanner.whatsapp },
  }
  const dropdown = 'invisible absolute top-full z-50 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100'

  return (
    <header className="absolute inset-x-0 top-0 z-[80]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.nav.skip}
      </a>
      <div className="container-x relative flex h-[76px] items-center gap-6">
        <Logo href={homePath(locale)} />

        <nav
          aria-label="Navigation principale"
          className="ms-auto hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7"
        >
          {items.map((item, idx) => {
            if (idx === portfolioIdx && item.kind === 'cases')
              return (
                <Fragment key={idx}>
                  <Link href={portfolioHref} className="relative py-2 text-[14px] font-medium text-white/80 hover:text-white">{PORTFOLIO_NAV[locale]}</Link>
                  {caseCount > 0 && (
                    <Link href={casesHref} className="relative py-2 text-[14px] font-medium text-white/80 hover:text-white">{labelOf(item, t.nav.cases)}</Link>
                  )}
                </Fragment>
              )
            if (item.kind === 'home')
              return (
                <Link
                  key={idx}
                  href={homePath(locale)}
                  className={`relative py-2 text-[14px] font-medium ${active === 'home' ? 'text-white' : 'text-white/80 hover:text-white'}`}
                >
                  {labelOf(item, t.nav.home)}
                  {active === 'home' && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-violet-light" />
                  )}
                </Link>
              )
            if (item.kind === 'link') {
              const l = resolveLink(item.link, locale, item.label ?? '')
              if (!l) return null
              return (
                <Link
                  key={idx}
                  href={l.href}
                  {...(l.newTab ? { target: '_blank', rel: 'noopener' } : {})}
                  className="relative py-2 text-[14px] font-medium text-white/80 hover:text-white"
                >
                  {labelOf(item, l.label)}
                </Link>
              )
            }
            if (item.kind === 'submenu') {
              const links = (item.children ?? [])
                .map((c) => resolveLink(c, locale, c.label ?? ''))
                .filter(Boolean)
              if (!links.length) return null
              return (
                <div key={idx} className="group relative">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger label={item.label || ''} />
                  </button>
                  <div className="invisible absolute start-0 top-full z-50 w-64 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-2xl border border-line bg-white p-3 shadow-2xl">
                      {links.map((l) => (
                        <li key={l!.href}>
                          <Link
                            href={l!.href}
                            {...(l!.newTab ? { target: '_blank', rel: 'noopener' } : {})}
                            className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-lavande"
                          >
                            {l!.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            }
            if (item.kind === 'services')
              return (
                /* Méga-menu Services : vrais liens HTML, ouverts au survol et au clavier (focus-within), centré sur l'en-tête ; la zone de survol couvre toute la hauteur de l'en-tête */
                <div key={idx} className="group flex h-[76px] items-center">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger
                      label={labelOf(item, t.nav.services)}
                      active={active === 'services'}
                    />
                  </button>
                  <div className="invisible absolute inset-x-0 top-full z-50 mx-auto w-[min(96vw,1180px)] pt-1 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {/* Catégories empilées en colonnes (CSS columns) : pas de rangées alignées sur la plus longue catégorie,
                        donc pas d'espaces vides ; lignes compactes pour tenir sans défilement sur un écran portable. */}
                    <div className="max-h-[calc(100vh-6rem)] overflow-y-auto whitespace-normal overscroll-contain rounded-3xl border border-line bg-white p-5 shadow-2xl">
                      <div className="columns-3 gap-x-5 xl:columns-4">
                        {byCat.map((cat) => (
                          <div key={cat.key} className="mb-4 break-inside-avoid">
                            <p className="mb-1 px-2 text-[11px] font-semibold tracking-wide text-violet uppercase rtl:tracking-normal">
                              {cat.name}
                            </p>
                            <ul>
                              {cat.items.map((s) => (
                                <li key={s.id}>
                                  <Link
                                    href={pagePath(locale, s.slug)}
                                    className="flex items-start gap-2 rounded-lg px-2 py-1 text-[13px] leading-snug text-ink hover:bg-lavande"
                                  >
                                    <span className="mt-0.5 grid size-3.5 shrink-0 place-items-center" aria-hidden="true">
                                      <Icon name={s.icon || 'sparkles'} className="size-3.5 text-violet" />
                                    </span>
                                    {s.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {item.showAllLink !== false && (
                        <div className="mt-1 flex items-center justify-between rounded-2xl bg-ice px-4 py-2.5">
                          <Link
                            href={systemPath(locale, 'services')}
                            className="text-sm font-semibold text-hooked hover:underline"
                          >
                            {t.nav.allServices} <span className="flip-rtl inline-block" aria-hidden>→</span>
                          </Link>
                          <Button href={ctaHref} size="sm">
                            {ctaLabel}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            if (item.kind === 'cities')
              return (
                <div key={idx} className="group relative">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger label={labelOf(item, t.nav.cities)} active={active === 'cities'} />
                  </button>
                  <div className="invisible absolute start-0 top-full z-50 w-64 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-2xl border border-line bg-white p-3 shadow-2xl">
                      {cities.map((c) => (
                        <li key={c.id}>
                          <Link
                            href={pagePath(locale, c.slug)}
                            className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-lavande"
                          >
                            {t.city.eyebrow(c.name)}
                          </Link>
                        </li>
                      ))}
                      {item.showAllLink !== false && (
                        <li className="mt-1 border-t border-line pt-1">
                          <Link
                            href={systemPath(locale, 'cities')}
                            className="block rounded-lg px-3 py-2 text-sm font-semibold text-hooked hover:bg-lavande"
                          >
                            {t.nav.allCities} <span className="flip-rtl inline-block" aria-hidden>→</span>
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              )
            if (item.kind === 'sectors' && sectorLinks.length > 0)
              return (
                <div key={idx} className="group relative">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger
                      label={labelOf(item, t.nav.sectors)}
                      active={active === 'sectors'}
                    />
                  </button>
                  {/* Secteurs : deux colonnes compactes, seulement les pages publiées (comme le menu mobile). Ancré en fin d’élément sous 1280 px : le menu invisible ne doit pas élargir la page (tablette paysage). */}
                  <div className="invisible absolute end-0 top-full z-50 w-[min(92vw,34rem)] xl:end-auto xl:start-0 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="grid max-h-[calc(100vh-7rem)] grid-cols-2 gap-x-2 overflow-y-auto whitespace-normal rounded-2xl border border-line bg-white p-3 shadow-2xl">
                      {sectors.filter((s) => s.pageEnabled).map((s) => (
                        <li key={s.id}>
                          <Link
                            href={pagePath(locale, s.slug)}
                            className="flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-[13px] leading-snug text-ink hover:bg-lavande"
                          >
                            <Icon name={s.icon} className="mt-0.5 size-3.5 shrink-0 text-violet" />
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            if (item.kind === 'cases' && caseCount > 0)
              return (
                <Link key={idx} href={casesHref} className="relative py-2 text-[14px] font-medium text-white/80 hover:text-white">
                  {labelOf(item, t.nav.cases)}
                </Link>
              )
            if (item.kind === 'about' && aboutPath)
              return (
                <Link key={idx} href={aboutPath} className="relative py-2 text-[14px] font-medium text-white/80 hover:text-white">
                  {labelOf(item, t.nav.about)}
                </Link>
              )
            if (item.kind === 'resources')
              return (
                <div key={idx} className="group relative">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger label={labelOf(item, t.nav.resources)} />
                  </button>
                  <div className={`${dropdown} end-0 w-[22rem] translate-y-1 whitespace-normal group-focus-within:translate-y-0 group-hover:translate-y-0`}>
                    <ul className="grid gap-0.5 rounded-2xl border border-line bg-white p-2 shadow-2xl">
                      {resItems.map((r) => {
                        const I = RES_ICON[r.key]
                        return (
                          <li key={r.key}>
                            <Link href={r.href} className="group/res flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-lavande focus-visible:bg-lavande">
                              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-lavande text-violet transition group-hover/res:bg-violet group-hover/res:text-white">
                                <I className="size-[18px]" aria-hidden="true" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-ink">{R[r.key][0]}</span>
                                <span className="block text-xs leading-snug text-muted">{R[r.key][1]}</span>
                              </span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              )
            return null
          })}
          {portfolioIdx === items.length && (
            <Link href={portfolioHref} className="relative py-2 text-[14px] font-medium text-white/80 hover:text-white">{PORTFOLIO_NAV[locale]}</Link>
          )}
        </nav>

        <div className="ms-auto flex items-center gap-3 lg:ms-0">
          <span className="hidden sm:block lg:hidden xl:block">
            <Button href={ctaHref} variant="outline-light" size="sm">
              {ctaLabel}
            </Button>
          </span>

          {/* Sélecteur de langue : lien vers la version traduite de la page courante (pas de redirection auto). */}
          <div className="group relative hidden lg:block">
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-2 py-2 text-sm font-semibold text-white"
              aria-haspopup="true"
              aria-label={t.nav.language}
            >
              <Globe className="size-4 opacity-70" aria-hidden="true" />
              {localeMeta[locale].short}
              <ChevronDown className="size-3.5" aria-hidden="true" />
            </button>
            <ul className="invisible absolute end-0 top-full z-50 mt-2 w-40 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-2xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {locales.map((l) => (
                <li key={l}>
                  <Link
                    href={alternates[l] ?? homePath(l)}
                    hrefLang={localeMeta[l].hreflang}
                    lang={l}
                    aria-current={l === locale ? 'true' : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm hover:bg-lavande ${l === locale ? 'font-semibold text-violet' : 'text-ink'}`}
                  >
                    {localeMeta[l].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu mobile : panneau en accordéons (liens présents dans le HTML même fermé) */}
          <MobileMenu data={mobile} logo={<Logo href={homePath(locale)} variant="dark" />} />
        </div>
      </div>
    </header>
  )
}
