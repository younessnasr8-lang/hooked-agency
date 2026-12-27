import { getPayload } from 'payload'
import config from './src/payload.config'
import fs from 'node:fs'
// Identité : nom du site (titles, og:site_name) et introduction llms.txt / description Organization, FR EN AR.
// Raison sociale reprise du réglage legalName (HOOKED DIGITAL SARL AU, RC 620129), concordante avec le registre (Hooked Digital, SARL, capital 100 000 DH, RC 620129).
const NAME = 'Hooked Digital Agency'
const INTRO: Record<string, string> = {
  fr: "Hooked Digital Agency (également appelée Hooked Digital ou Hooked Agency ; raison sociale : HOOKED DIGITAL SARL AU, RC 620129 Casablanca) est une agence de marketing digital 360° basée au Technopark de Casablanca, au Maroc. Elle accompagne les entreprises dans tout le Maroc et à l’international en SEO et GEO (visibilité dans les moteurs IA), génération de leads, publicité digitale (Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads), réseaux sociaux, création de sites web et e-commerce, branding, production vidéo, data et intelligence artificielle, en français, en anglais et en arabe. Contact : contact@hookeddigitalagency.com, +212 666 755 105.",
  en: "Hooked Digital Agency (also known as Hooked Digital or Hooked Agency; legal name: HOOKED DIGITAL SARL AU, Casablanca trade register no. 620129) is a 360° digital marketing agency based at Technopark Casablanca, Morocco. It supports businesses across Morocco and internationally with SEO and GEO (visibility in AI search engines), lead generation, digital advertising (Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads), social media, website and e-commerce development, branding, video production, data and artificial intelligence, in French, English and Arabic. Contact: contact@hookeddigitalagency.com, +212 666 755 105.",
  ar: "Hooked Digital Agency (المعروفة أيضاً باسم Hooked Digital أو Hooked Agency؛ الاسم القانوني: HOOKED DIGITAL SARL AU، السجل التجاري بالدار البيضاء رقم 620129) وكالة تسويق رقمي متكاملة 360° مقرها تكنوبارك الدار البيضاء بالمغرب. ترافق الشركات في جميع أنحاء المغرب وعلى المستوى الدولي في تحسين محركات البحث SEO وGEO (الظهور في محركات الذكاء الاصطناعي)، وتوليد العملاء المحتملين، والإعلان الرقمي (Google Ads وMeta Ads وTikTok Ads وLinkedIn Ads)، وإدارة شبكات التواصل الاجتماعي، وإنشاء المواقع والمتاجر الإلكترونية، والهوية البصرية، والإنتاج المرئي، والبيانات والذكاء الاصطناعي، بالفرنسية والإنجليزية والعربية. للتواصل: contact@hookeddigitalagency.com، ‎+212 666 755 105.",
}
async function main() {
  const payload = await getPayload({ config })
  const snap: any = {}
  for (const l of ['fr', 'en', 'ar']) snap[l] = await payload.findGlobal({ slug: 'site-settings', depth: 0, locale: l as any, overrideAccess: true })
  const f = '/out/site-settings-avant-marque.json'
  if (!fs.existsSync(f)) fs.writeFileSync(f, JSON.stringify(snap))
  console.log('avant : siteName', snap.fr.seoDefaults?.siteName, '| legalName', snap.fr.legalName)
  if (snap.fr.legalName !== 'HOOKED DIGITAL SARL AU') throw new Error('raison sociale inattendue')
  if (!process.argv.includes('--apply')) { console.log('FIN OK (simulation)'); process.exit(0) }
  await payload.updateGlobal({ slug: 'site-settings', locale: 'fr' as any, overrideAccess: true, data: { seoDefaults: { ...snap.fr.seoDefaults, siteName: NAME }, llmsIntro: INTRO.fr } as any })
  for (const l of ['en', 'ar']) await payload.updateGlobal({ slug: 'site-settings', locale: l as any, overrideAccess: true, data: { llmsIntro: INTRO[l] } as any })
  let ok = true
  for (const l of ['fr', 'en', 'ar']) {
    const a: any = await payload.findGlobal({ slug: 'site-settings', depth: 0, locale: l as any, overrideAccess: true })
    const g = a.seoDefaults?.siteName === NAME && a.llmsIntro === INTRO[l] && a.legalName === snap[l].legalName && (a.socials || []).length === (snap[l].socials || []).length && a.brandName === snap[l].brandName && JSON.stringify(a.seoDefaults?.systemPages) === JSON.stringify(snap[l].seoDefaults?.systemPages) && a.seoDefaults?.titleSuffix === snap[l].seoDefaults?.titleSuffix
    console.log(l, g ? 'OK' : '⚠ ÉCART'); ok = ok && g
  }
  if (!ok) throw new Error('vérification échouée')
  console.log('FIN OK'); process.exit(0)
}
main().catch((e) => { console.error(e); process.exit(1) })
