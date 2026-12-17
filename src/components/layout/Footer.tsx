import type { ResourceVisibility } from '@/lib/resources'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { systemPages, type Locale } from '@/i18n/config'
import { PORTFOLIO_NAV } from '@/components/authority/portfolio-i18n'
import { getDictionary } from '@/i18n/dictionaries'
import type { City, Service, SiteSetting } from '@/payload-types'
import type { SystemPageLinks } from '@/lib/data'
import { homePath, pagePath, systemPath } from '@/lib/urls'
import {
  footerColumns,
  resolveLink,
  type FooterColumn,
  type NavConfig,
  type ResolvedLink,
} from '@/lib/navigation'
import { Logo } from '../brand/Brand'
import { Button } from '../ui/Button'

const SOCIAL_LABEL: Record<string, string> = {
  linkedin: 'in',
  instagram: 'IG',
  facebook: 'f',
  tiktok: 'TT',
  youtube: 'YT',
  x: 'X',
  clutch: 'C',
  sortlist: 'S',
  google: 'G',
}

export function Footer({
  locale,
  settings,
  services,
  cities,
  pageLinks = {},
  nav,
  resources = { observatory: false, academy: false, blog: false },
  portfolioCount = 0,
}: {
  /** Projets publiés : lien « Réalisations » seulement s'il y en a (aucun lien vers une page vide). */
  portfolioCount?: number
  locale: Locale
  settings: SiteSetting
  services: Service[]
  cities: City[]
  pageLinks?: SystemPageLinks
  nav?: NavConfig
  resources?: ResourceVisibility
}) {
  const t = getDictionary(locale)
  const a = settings.address
  const year = new Date().getFullYear()
  const columns = footerColumns(nav)
  const extraLinks = (col: FooterColumn) =>
    (col.links ?? [])
      .map((l) => resolveLink(l, locale, l.label ?? ''))
      .filter((l): l is ResolvedLink => !!l)
  const agency = (col: FooterColumn) => (
    <>
      {(['about', 'agency', 'expertise', 'team', 'references', 'contact'] as const).some(
        (k) => pageLinks[k],
      ) && (
        <nav aria-label={t.nav.agency} className="mb-8">
          <p className="mb-3 font-semibold text-white">{col.title || t.nav.agency}</p>
          <ul className="space-y-2 text-sm">
            {(['about', 'agency', 'expertise', 'team', 'references', 'contact'] as const).map(
              (k) =>
                pageLinks[k] ? (
                  <li key={k}>
                    <Link href={pageLinks[k]!.path} className="hover:text-white">
                      {pageLinks[k]!.title}
                    </Link>
                  </li>
                ) : null,
            )}
            {portfolioCount > 0 && (
              <li>
                <Link href={`/${locale}/${systemPages.portfolio[locale]}`} className="hover:text-white">
                  {PORTFOLIO_NAV[locale]}
                </Link>
              </li>
            )}
            {resources.blog && (
            <li>
              <Link href={`/${locale}/blog`} className="hover:text-white">
                {t.blog.name}
              </Link>
            </li>
            )}
            <li>
              <Link href={systemPath(locale, 'tools')} className="hover:text-white">
                {t.tools.name}
              </Link>
            </li>
            <li>
              <Link href={systemPath(locale, 'pricing')} className="hover:text-white">
                {t.pricingPage.navLabel}
              </Link>
            </li>
            {resources.academy && (
            <li>
              <Link href={systemPath(locale, 'academy')} className="hover:text-white">
                {t.academy.name}
              </Link>
            </li>
            )}
            {extraLinks(col).map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  {...(l.newTab ? { target: '_blank', rel: 'noopener' } : {})}
                  className="hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
  const contact = () => (
    <>
      <p className="mb-3 font-semibold text-white">{t.nav.contact}</p>
      {/* NAP : doit rester identique à la fiche Google Business Profile */}
      <address className="space-y-3 text-sm not-italic">
        {a?.street && (
          <p className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-violet-light" aria-hidden="true" />
            <span>
              {[a.street, a.office].filter(Boolean).join(', ')}
              <br />
              {[a.postalCode, a.city].filter(Boolean).join(' ')}
            </span>
          </p>
        )}
        {settings.phone && (
          <p className="flex gap-2">
            <Phone className="size-4 shrink-0 text-violet-light" aria-hidden="true" />
            <a
              href={`tel:${settings.phone.replace(/\s/g, '')}`}
              dir="ltr"
              className="hover:text-white"
            >
              {settings.phone}
            </a>
          </p>
        )}
        {settings.email && (
          <p className="flex gap-2">
            <Mail className="size-4 shrink-0 text-violet-light" aria-hidden="true" />
            <a href={`mailto:${settings.email}`} className="hover:text-white">
              {settings.email}
            </a>
          </p>
        )}
      </address>
      <Button
        href={resolveLink(nav?.header?.cta, locale)?.href ?? systemPath(locale, 'quote')}
        variant="outline-light"
        size="sm"
        className="mt-5"
      >
        {nav?.header?.cta?.label || t.nav.quote}
      </Button>
    </>
  )
  return (
    <footer className="bg-midnight text-white/75">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo href={homePath(locale)} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{t.common.footerAbout}</p>
          {settings.socials && settings.socials.length > 0 && (
            <ul className="mt-5 flex gap-2">
              {settings.socials.map((s) => (
                <li key={s.id ?? s.url}>
                  <a
                    href={s.url}
                    rel="me noopener"
                    target="_blank"
                    className="grid size-9 place-items-center rounded-full border border-white/20 text-xs font-bold text-white hover:bg-violet"
                    aria-label={s.network}
                  >
                    {SOCIAL_LABEL[s.network] ?? s.network}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {columns.map((col, idx) => {
          if (col.kind === 'services')
            return (
              <nav key={idx} aria-label={col.title || t.nav.services}>
                <p className="mb-3 font-semibold text-white">{col.title || t.nav.services}</p>
                <ul className="space-y-2 text-sm">
                  {services
                    .filter((s) => s.featured)
                    .slice(0, col.limit ?? 8)
                    .map((s) => (
                      <li key={s.id}>
                        <Link href={pagePath(locale, s.slug)} className="hover:text-white">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  <li>
                    <Link
                      href={systemPath(locale, 'services')}
                      className="text-violet-light hover:text-white"
                    >
                      {t.nav.allServices}
                    </Link>
                  </li>
                </ul>
              </nav>
            )
          if (col.kind === 'cities')
            return (
              <nav key={idx} aria-label={col.title || t.nav.cities}>
                <p className="mb-3 font-semibold text-white">{col.title || t.nav.cities}</p>
                <ul className="space-y-2 text-sm">
                  {cities.map((c) => (
                    <li key={c.id}>
                      <Link href={pagePath(locale, c.slug)} className="hover:text-white">
                        {t.city.eyebrow(c.name)}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={systemPath(locale, 'cities')}
                      className="text-violet-light hover:text-white"
                    >
                      {t.nav.allCities}
                    </Link>
                  </li>
                </ul>
              </nav>
            )
          if (col.kind === 'agency') return <div key={idx}>{agency(col)}</div>
          if (col.kind === 'contact') return <div key={idx}>{contact()}</div>
          if (col.kind === 'agency-contact')
            return (
              <div key={idx}>
                {agency(col)}
                {contact()}
              </div>
            )
          // Liens manuels
          return (
            <nav key={idx} aria-label={col.title || ''}>
              {col.title && <p className="mb-3 font-semibold text-white">{col.title}</p>}
              <ul className="space-y-2 text-sm">
                {extraLinks(col).map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      {...(l.newTab ? { target: '_blank', rel: 'noopener' } : {})}
                      className="hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )
        })}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings.brandName} — {settings.legalName}
            {settings.shareCapital ? ` · ${t.common.capital} ${settings.shareCapital}` : ''}
            {settings.rc ? ` · RC ${settings.rc}` : ''}
            {settings.ice ? ` · ICE ${settings.ice}` : ''}
            {settings.ifNumber ? ` · IF ${settings.ifNumber}` : ''}. {t.common.allRightsReserved}
          </p>
          <nav aria-label={t.common.legal} className="flex flex-wrap gap-x-5 gap-y-2">
            {(
              [
                ['legal-notice', t.common.legal],
                ['privacy', t.common.privacy],
                ['cookies', t.common.cookies],
              ] as const
            ).map(([k, label]) =>
              pageLinks[k] ? (
                <Link key={k} href={pageLinks[k]!.path} className="hover:text-white">
                  {label}
                </Link>
              ) : null,
            )}
            <a
              href={
                pageLinks.consent?.path
                  ? `${pageLinks.consent.path}#cookies-preferences`
                  : '#cookies-preferences'
              }
              data-consent-open
              className="hover:text-white"
            >
              {t.cookieBanner.manage}
            </a>
            {(nav?.footer?.legalLinks ?? [])
              .map((l) => resolveLink(l, locale, l.label ?? ''))
              .filter((l): l is ResolvedLink => !!l)
              .map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
