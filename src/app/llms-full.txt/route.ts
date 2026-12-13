import { loadSiteConfig } from '@/lib/siteConfig'
import { getDictionary } from '@/i18n/dictionaries'
import { getCaseStudyList, getCities, getServices, getSettings } from '@/lib/data'
import { absolute, homePath, pagePath, systemPath } from '@/lib/urls'
import { casePath } from '@/components/templates/CaseStudyTemplate'
import type { Locale } from '@/i18n/config'

export const dynamic = 'force-dynamic'
const CACHE = { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' }
const LOCALES: Locale[] = ['fr', 'en', 'ar']
const clean = (s?: string | null) => (s ?? '').replace(/\s+/g, ' ').trim()

/**
 * llms-full.txt : version détaillée de llms.txt, générée depuis le CMS à chaque mise à jour (cache 1 h).
 * Ressource complémentaire pour les assistants IA, pas un facteur de classement garanti.
 * Contenu publié uniquement : faits vérifiables de l'entreprise, services (réponse directe, description, FAQ),
 * villes desservies, études de cas vérifiées. Aucun chiffre ni avis non vérifié.
 */
export async function GET() {
  await loadSiteConfig('fr')
  const settings = await getSettings('fr')
  const t = getDictionary('fr')
  const a = settings.address
  const out: string[] = []
  out.push(`# ${settings.brandName} — informations complètes`)
  out.push('')
  out.push(`> ${clean(settings.llmsIntro) || t.common.footerAbout}`)
  out.push('')
  out.push('## Entreprise')
  out.push(`- Nom commercial : ${settings.brandName}`)
  out.push(`- Raison sociale : ${settings.legalName}`)
  if (a?.street) out.push(`- Siège : ${[a.street, a.office, a.postalCode, a.city].filter(Boolean).join(', ')}, Maroc`)
  out.push('- Zone desservie : tout le Maroc, depuis Casablanca (pas d’autre bureau)')
  out.push('- Langues de travail et du site : français, anglais, arabe')
  if (settings.phone) out.push(`- Téléphone : ${settings.phone}`)
  if (settings.email) out.push(`- Email : ${settings.email}`)
  const g = settings as unknown as { googleMapsUrl?: string }
  if (g.googleMapsUrl) out.push(`- Fiche Google : ${g.googleMapsUrl}`)
  out.push(`- Site : ${absolute(homePath('fr'))}`)
  out.push('- Tarifs : sur devis après diagnostic ; il n’existe pas de classement officiel des agences au Maroc.')
  out.push('')

  for (const locale of LOCALES) {
    await loadSiteConfig(locale)
    const [services, cities] = await Promise.all([getServices(locale), getCities(locale)])
    const tl = getDictionary(locale)
    const head = { fr: 'Services (français)', en: 'Services (English)', ar: 'الخدمات (العربية)' }[locale]
    out.push(`## ${head}`)
    out.push('')
    for (const s of services) {
      out.push(`### ${s.title}`)
      out.push(`URL : ${absolute(pagePath(locale, s.slug))}`)
      const direct = clean(s.directAnswer) || clean(s.cardDescription)
      if (direct) out.push(direct)
      if (locale === 'fr' && clean(s.intro) && clean(s.intro) !== direct) out.push(clean(s.intro))
      // FAQ complètes en français ; EN/AR : réponse directe et lien (le texte complet est sur la page).
      if (locale === 'fr')
        for (const f of (s.faqs ?? []) as { question?: string; answer?: string }[])
          if (f.question && f.answer) out.push(`- Q : ${clean(f.question)}\n  R : ${clean(f.answer)}`)
      out.push('')
    }
    const cityHead = { fr: 'Villes', en: 'Cities', ar: 'المدن' }[locale]
    out.push(`## ${cityHead}`)
    for (const c of cities) out.push(`- [${tl.city.eyebrow(c.name)}](${absolute(pagePath(locale, c.slug))})`)
    out.push('')
    out.push(`- [${tl.nav.quote}](${absolute(systemPath(locale, 'quote'))})`)
    out.push('')
  }

  const cases = await getCaseStudyList('fr')
  if (cases.length) {
    out.push('## Études de cas vérifiées')
    for (const c of cases) out.push(`- [${c.title}](${absolute(casePath('fr', c.slug as string))})`)
    out.push('')
  }
  out.push(`Version courte : ${absolute('/llms.txt')}`)
  return new Response(out.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8', ...CACHE } })
}
