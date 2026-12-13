import Link from 'next/link'
import { ChevronDown, Globe, Menu } from 'lucide-react'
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
}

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
}: Props) {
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

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.nav.skip}
      </a>
      <div className="container-x flex h-[76px] items-center gap-6">
        <Logo href={homePath(locale)} />

        <nav
          aria-label="Navigation principale"
          className="ms-auto hidden items-center gap-7 lg:flex"
        >
          {items.map((item, idx) => {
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
                /* Méga-menu Services : vrais liens HTML, ouverts au survol et au clavier (focus-within) */
                <div key={idx} className="group relative">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger
                      label={labelOf(item, t.nav.services)}
                      active={active === 'services'}
                    />
                  </button>
                  <div className="invisible absolute start-1/2 top-full z-50 w-[min(92vw,880px)] -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 rtl:translate-x-1/2">
                    <div className="grid max-h-[calc(100vh-7rem)] grid-cols-3 gap-6 overflow-y-auto overscroll-contain rounded-3xl border border-line bg-white p-6 shadow-2xl">
                      {byCat.map((cat) => (
                        <div key={cat.key}>
                          <p className="mb-2 text-xs font-semibold tracking-wide text-violet uppercase rtl:tracking-normal">
                            {cat.name}
                          </p>
                          <ul className="space-y-1">
                            {cat.items.map((s) => (
                              <li key={s.id}>
                                <Link
                                  href={pagePath(locale, s.slug)}
                                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink hover:bg-lavande"
                                >
                                  <Icon name={s.icon} className="size-4 text-violet" />
                                  {s.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {item.showAllLink !== false && (
                        <div className="col-span-3 flex items-center justify-between rounded-2xl bg-ice px-4 py-3">
                          <Link
                            href={systemPath(locale, 'services')}
                            className="text-sm font-semibold text-hooked hover:underline"
                          >
                            {t.nav.allServices} →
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
                            {t.nav.allCities} →
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              )
            if (item.kind === 'sectors' && sectors.length > 0)
              return (
                <div key={idx} className="group relative">
                  <button type="button" className="cursor-default" aria-haspopup="true">
                    <NavTrigger
                      label={labelOf(item, t.nav.sectors)}
                      active={active === 'sectors'}
                    />
                  </button>
                  <div className="invisible absolute start-0 top-full z-50 w-60 pt-4 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-2xl border border-line bg-white p-3 shadow-2xl">
                      {sectors.map((s) => (
                        <li key={s.id}>
                          {s.pageEnabled ? (
                            <Link
                              href={pagePath(locale, s.slug)}
                              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink hover:bg-lavande"
                            >
                              <Icon name={s.icon} className="size-4 text-violet" />
                              {s.name}
                            </Link>
                          ) : (
                            <span className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink">
                              <Icon name={s.icon} className="size-4 text-violet" />
                              {s.name}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            return null
          })}
        </nav>

        <div className="ms-auto flex items-center gap-3 lg:ms-0">
          <span className="hidden sm:block">
            <Button href={ctaHref} variant="outline-light" size="sm">
              {ctaLabel}
            </Button>
          </span>

          {/* Sélecteur de langue : lien vers la version traduite de la page courante (pas de redirection auto). */}
          <div className="group relative">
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

          {/* Menu mobile sans JavaScript */}
          <details className="group/m relative lg:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-white/20 text-white [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">{t.nav.menu}</span>
            </summary>
            <div className="fixed inset-x-3 top-[84px] z-50 max-h-[80vh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl">
              <Link href={homePath(locale)} className="block py-2 font-semibold">
                {t.nav.home}
              </Link>
              <p className="mt-3 text-xs font-semibold text-violet uppercase">{t.nav.services}</p>
              <ul className="mt-1 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link href={pagePath(locale, s.slug)} className="block py-1.5 text-sm">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-semibold text-violet uppercase">{t.nav.cities}</p>
              <ul className="mt-1 grid grid-cols-2 gap-1">
                {cities.map((c) => (
                  <li key={c.id}>
                    <Link href={pagePath(locale, c.slug)} className="block py-1.5 text-sm">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              {items
                .filter((i) => i.kind === 'link' || i.kind === 'submenu')
                .flatMap((i) =>
                  i.kind === 'link'
                    ? [resolveLink(i.link, locale, i.label ?? '')]
                    : (i.children ?? []).map((c) => resolveLink(c, locale, c.label ?? '')),
                )
                .filter(Boolean)
                .map((l) => (
                  <Link
                    key={l!.href}
                    href={l!.href}
                    className="mt-2 block py-1.5 text-sm font-semibold"
                  >
                    {l!.label}
                  </Link>
                ))}
              <Button href={ctaHref} className="mt-5 w-full">
                {ctaLabel}
              </Button>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
