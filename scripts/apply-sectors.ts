/**
 * Pages secteurs : enregistre le contenu FR/EN/AR (QA automatique). La page publique reste désactivée
 * (« Page secteur en ligne » décochée) jusqu'à validation ; aperçu possible pour les utilisateurs connectés.
 * Usage : npx tsx scripts/apply-sectors.ts [--check] [--enable]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { SECTORS } from './content-sectors'

const words = (s: string) => s.trim().split(/\s+/).length
async function main() {
  const issues: string[] = []
  for (const s of SECTORS)
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const d = s[loc]
      const w = words(d.faqs[0].answer)
      if (w < 80 || w > 180) issues.push(`${s.id} ${loc} reco ${w} mots`)
      if (d.seo.title.length > 65) issues.push(`${s.id} ${loc} title ${d.seo.title.length}`)
      if (d.seo.description.length < 110 || d.seo.description.length > 165)
        issues.push(`${s.id} ${loc} meta ${d.seo.description.length}`)
      if (/num[ée]ro\s?1|#1|number one|\bleader\b/i.test(JSON.stringify(d)))
        issues.push(`${s.id} ${loc} allégation`)
    }
  if (issues.length) {
    console.error('✘ ' + issues.join('\n✘ '))
    process.exit(1)
  }
  console.log('✔ QA secteurs OK')
  if (process.argv.includes('--check')) process.exit(0)
  const enable = process.argv.includes('--enable')
  const payload = await getPayload({ config })
  for (const s of SECTORS)
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const d = s[loc]
      await payload.update({
        collection: 'sectors',
        id: s.id,
        locale: loc,
        overrideAccess: true,
        data: {
          slug: d.slug,
          h1: d.h1,
          intro: d.intro,
          challenges: d.challenges,
          approach: d.approach,
          faqs: d.faqs,
          recommendedServices: s.services,
          seo: d.seo,
          pageEnabled: enable,
          _status: 'published',
        } as never,
      })
    }
  console.log(
    `✔ 8 secteurs × 3 langues enregistrés (pages ${enable ? 'EN LIGNE' : 'désactivées, aperçu seulement'})`,
  )
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
