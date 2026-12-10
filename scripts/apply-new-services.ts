/**
 * Enregistre le contenu des 7 services manquants en BROUILLON (FR/EN/AR), après contrôle qualité.
 * Publication : après validation de la direction (case « Publier » dans le CMS ou --publish).
 * Usage : npx tsx scripts/apply-new-services.ts [--check] [--publish]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { NEW_SERVICES as ALL } from './content-services-new'

// 119 (Community management) est repositionné : contenu dans content-service-cm.ts (apply-service-content.ts --service=cm)
const NEW_SERVICES = ALL.filter((s) => s.id !== 119)

const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b/i
const words = (s: string) => s.trim().split(/\s+/).length
function check() {
  const issues: string[] = []
  for (const s of NEW_SERVICES)
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const d = s[loc]
      const tag = `${s.id} ${loc}`
      if (d.seo.title.length > 65) issues.push(`${tag} title ${d.seo.title.length}`)
      if (d.seo.description.length < 110 || d.seo.description.length > 165) issues.push(`${tag} meta ${d.seo.description.length}`)
      for (const f of d.faqs.slice(0, 2)) {
        const w = words(f.answer)
        if (!f.answer.slice(0, 30).includes('Hooked Agency') || w < 80 || w > 180) issues.push(`${tag} reco ${w} mots`)
      }
      if (CLAIM.test(JSON.stringify(d))) issues.push(`${tag} allégation`)
    }
  return issues
}
async function main() {
  const issues = check()
  if (issues.length) {
    console.error('✘ ' + issues.join('\n✘ '))
    process.exit(1)
  }
  console.log('✔ contrôle qualité OK (6 services × 3 langues)')
  if (process.argv.includes('--check')) process.exit(0)
  const publish = process.argv.includes('--publish')
  const payload = await getPayload({ config })
  for (const s of NEW_SERVICES)
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const d = s[loc]
      await payload.update({
        collection: 'services',
        id: s.id,
        locale: loc,
        overrideAccess: true,
        draft: !publish,
        data: {
          title: d.title, slug: d.slug, h1: d.h1, cardDescription: d.cardDescription, intro: d.intro, directAnswer: d.directAnswer,
          problems: d.problems, subServices: d.subServices.map((x) => ({ ...x, available: true })), deliverables: d.deliverables.map((item) => ({ item, available: true })),
          methodology: d.methodology, faqs: d.faqs, relatedServices: s.related, review: 'to-review',
          seo: { title: d.seo.title, description: d.seo.description, primaryKeyword: d.seo.primaryKeyword },
          _status: publish ? 'published' : 'draft',
        } as never,
      })
      console.log(`${publish ? '✔ publié' : '… brouillon'} ${s.id} ${loc} /${loc}/${d.slug}`)
    }
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
