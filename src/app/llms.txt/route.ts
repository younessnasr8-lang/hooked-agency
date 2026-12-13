import { loadSiteConfig } from '@/lib/siteConfig'
import { getDictionary } from '@/i18n/dictionaries'
import { getCities, getServices, getSettings } from '@/lib/data'
import { absolute, homePath, pagePath, systemPath } from '@/lib/urls'

export const dynamic = 'force-dynamic'
const CACHE = { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' }

/**
 * llms.txt (fonctionnalité expérimentale, format proposé sur llmstxt.org).
 * Généré depuis le CMS : présentation factuelle de l’entité, services, villes et contact.
 */
export async function GET() {
  const locale = 'fr' as const
  await loadSiteConfig(locale)
  const [settings, services, cities] = await Promise.all([getSettings(locale), getServices(locale), getCities(locale)])
  const t = getDictionary(locale)
  const a = settings.address
  const out: string[] = []
  out.push(`# ${settings.brandName}`)
  out.push('')
  out.push(`> ${settings.llmsIntro || t.common.footerAbout}`)
  out.push('')
  out.push(`- Raison sociale : ${settings.legalName}`)
  if (a?.street) out.push(`- Adresse : ${[a.street, a.office, a.postalCode, a.city].filter(Boolean).join(', ')}, Maroc`)
  if (settings.phone) out.push(`- Téléphone : ${settings.phone}`)
  if (settings.email) out.push(`- Email : ${settings.email}`)
  out.push(`- Langues du site : français, anglais, arabe`)
  out.push(`- Zone desservie : tout le Maroc, depuis Casablanca`)
  out.push('')
  out.push('## Services')
  for (const s of services) out.push(`- [${s.title}](${absolute(pagePath(locale, s.slug))}): ${s.cardDescription}`)
  out.push('')
  out.push('## Villes')
  for (const c of cities) out.push(`- [${t.city.eyebrow(c.name)}](${absolute(pagePath(locale, c.slug))})`)
  out.push('')
  out.push('## Pages clés')
  out.push(`- [Accueil](${absolute(homePath(locale))})`)
  out.push(`- [Demander un devis](${absolute(systemPath(locale, 'quote'))})`)
  out.push(`- [English version](${absolute(homePath('en'))})`)
  out.push(`- [النسخة العربية](${absolute(homePath('ar'))})`)
  out.push('')
  out.push('## Version détaillée')
  out.push(`- [llms-full.txt](${absolute('/llms-full.txt')}) : services en FR/EN/AR, FAQ, villes, études de cas vérifiées`)
  return new Response(out.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8', ...CACHE } })
}
