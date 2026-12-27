import { getPayload } from 'payload'
import config from './src/payload.config'
import fs from 'node:fs'
// Titles SEO des 13 pages institutionnelles (29 versions) : « Hooked Agency » -> « Hooked Digital Agency ».
// Seul seo.title change ; le statut (publié / brouillon) de chaque page est conservé.
const T: Record<number, Record<string, string>> = {
  1: {
    fr: 'À propos de Hooked Digital Agency | Agence marketing digital au Maroc',
    en: 'About Hooked Digital Agency | Digital marketing agency in Morocco',
    ar: 'من نحن | Hooked Digital Agency، وكالة تسويق رقمي في المغرب',
  },
  2: {
    fr: 'Notre agence au Technopark de Casablanca | Hooked Digital Agency',
    en: 'Our agency at Technopark Casablanca | Hooked Digital Agency',
    ar: 'وكالتنا في تكنوبارك الدار البيضاء | Hooked Digital Agency',
  },
  3: {
    fr: 'Expertises SEO, GEO, Ads, web et branding | Hooked Digital Agency',
    en: 'Expertise: SEO, GEO, Ads, web and branding | Hooked Digital Agency',
    ar: 'خبراتنا: SEO وGEO والإعلانات والمواقع | Hooked Digital Agency',
  },
  4: {
    fr: 'Contact Hooked Digital Agency | Agence marketing digital à Casablanca',
    en: 'Contact Hooked Digital Agency | Digital marketing agency in Casablanca',
    ar: 'اتصل بـ Hooked Digital Agency | وكالة تسويق رقمي في الدار البيضاء',
  },
  5: { fr: 'Équipe : spécialistes SEO, Ads et web | Hooked Digital Agency' },
  6: { fr: 'Références clients | Hooked Digital Agency' },
  7: { fr: 'Réalisations : sites, campagnes et marques | Hooked Digital Agency' },
  8: { fr: 'Études de cas marketing digital au Maroc | Hooked Digital Agency' },
  9: { fr: 'Tarifs agence marketing digital au Maroc | Hooked Digital Agency' },
  10: {
    fr: 'Mentions légales | Hooked Digital Agency',
    en: 'Legal notice | Hooked Digital Agency',
    ar: 'الإشعار القانوني | Hooked Digital Agency',
  },
  11: {
    fr: 'Politique de confidentialité (loi 09-08) | Hooked Digital Agency',
    en: 'Privacy policy (Law 09-08) | Hooked Digital Agency',
    ar: 'سياسة الخصوصية (القانون 09-08) | Hooked Digital Agency',
  },
  12: {
    fr: 'Politique cookies | Hooked Digital Agency',
    en: 'Cookie policy | Hooked Digital Agency',
    ar: 'سياسة ملفات الارتباط | Hooked Digital Agency',
  },
  13: {
    fr: 'Gestion du consentement aux cookies | Hooked Digital Agency',
    en: 'Cookie consent management | Hooked Digital Agency',
    ar: 'إدارة الموافقة على ملفات الارتباط | Hooked Digital Agency',
  },
}
async function main() {
  const payload = await getPayload({ config })
  const apply = process.argv.includes('--apply')
  const snap: any = {}
  let n = 0
  for (const id of Object.keys(T).map(Number)) {
    for (const l of Object.keys(T[id])) {
      const d: any = await payload.findByID({ collection: 'pages', id, locale: l as any, depth: 0, draft: true, overrideAccess: true })
      snap[`${id}-${l}`] = { status: d._status, seo: d.seo, title: d.title, slug: d.slug }
      if (!/Hooked Agency/.test(d.seo?.title || '')) throw new Error(`title inattendu ${id}-${l}: ${d.seo?.title}`)
      console.log(id, l, d._status, '|', d.seo?.title, '->', T[id][l], `(${T[id][l].length})`)
      n++
    }
  }
  const f = '/out/titles-avant.json'
  if (!fs.existsSync(f)) fs.writeFileSync(f, JSON.stringify(snap))
  console.log('versions :', n)
  if (!apply) { console.log('FIN OK (simulation)'); process.exit(0) }
  let ok = true
  for (const id of Object.keys(T).map(Number)) {
    for (const l of Object.keys(T[id])) {
      const s = snap[`${id}-${l}`]
      const draft = s.status !== 'published'
      await payload.update({ collection: 'pages', id, locale: l as any, draft, depth: 0, overrideAccess: true, data: { seo: { ...s.seo, title: T[id][l] } } as any })
      const a: any = await payload.findByID({ collection: 'pages', id, locale: l as any, depth: 0, draft: true, overrideAccess: true })
      const g = a.seo?.title === T[id][l] && a._status === s.status && a.slug === s.slug && a.title === s.title && a.seo?.description === s.seo?.description && a.seo?.noindex === s.seo?.noindex
      console.log(id, l, g ? 'OK' : '⚠ ÉCART', a._status); ok = ok && g
    }
  }
  if (!ok) throw new Error('vérification échouée')
  console.log('FIN OK'); process.exit(0)
}
main().catch((e) => { console.error(e); process.exit(1) })
