/** Applique les informations officielles de Hooked Agency (direction, 10/12/2026) aux paramètres globaux. */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { COMPANY } from './content-company'

async function main() {
  const payload = await getPayload({ config })
  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'fr',
    overrideAccess: true,
    data: {
      brandName: COMPANY.brandName,
      legalName: COMPANY.legalName,
      legalForm: COMPANY.legalForm,
      phone: COMPANY.phone,
      whatsapp: COMPANY.whatsapp,
      email: COMPANY.email,
      shareCapital: COMPANY.shareCapital,
      rc: COMPANY.rc,
      ice: COMPANY.ice,
      ifNumber: COMPANY.ifNumber,
      cnss: COMPANY.cnss,
      founderName: COMPANY.founderName,
      founderTitle: COMPANY.founderTitle.fr,
      serviceAreas: COMPANY.serviceAreas.fr,
      languages: ['fr', 'en', 'ar'],
      address: {
        street: COMPANY.street,
        office: COMPANY.office.fr,
        city: 'Casablanca',
        country: 'MA',
      },
      consentEnabled: true,
      llmsIntro:
        'Hooked Agency (HOOKED DIGITAL SARL, RC 620129 Casablanca) est une agence de marketing digital 360° basée au Technopark de Casablanca, au Maroc. Elle accompagne les entreprises dans tout le Maroc et à l’international en SEO et GEO (visibilité dans les moteurs IA), génération de leads, publicité digitale (Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads), réseaux sociaux, création de sites web et e-commerce, branding, production vidéo, data et intelligence artificielle, en français, en anglais et en arabe. Contact : contact@hookeddigitalagency.com, +212 666 755 105.',
    } as never,
  })
  for (const l of ['en', 'ar'] as const)
    await payload.updateGlobal({
      slug: 'site-settings',
      locale: l,
      overrideAccess: true,
      data: {
        founderTitle: COMPANY.founderTitle[l],
        serviceAreas: COMPANY.serviceAreas[l],
      } as never,
    })
  const s = await payload.findGlobal({ slug: 'site-settings', locale: 'fr', overrideAccess: true })
  console.log(
    JSON.stringify({
      phone: s.phone,
      whatsapp: s.whatsapp,
      email: s.email,
      address: s.address,
      ifNumber: (s as never as { ifNumber: string }).ifNumber,
      founder: (s as never as { founderName: string }).founderName,
    }),
  )
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
