/**
 * Enregistre le contenu rédigé des pages locales validées, en BROUILLON (jamais publié).
 * npx tsx scripts/apply-local-pages.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { FR } from './content-local-pages/fr'
import { EN } from './content-local-pages/en'
import { AR } from './content-local-pages/ar'
import type { LocalePage, Loc } from './content-local-pages/types'

const ALL: Record<Loc, Record<number, LocalePage>> = { fr: FR, en: EN, ar: AR }

function check() {
  const issues: string[] = []
  for (const loc of ['fr', 'en', 'ar'] as Loc[])
    for (const [id, p] of Object.entries(ALL[loc])) {
      const tag = `${loc} #${id}`
      if (p.seo.title.length > 65) issues.push(`${tag} title ${p.seo.title.length}`)
      if (p.seo.description.length > 165 || p.seo.description.length < 110)
        issues.push(`${tag} meta ${p.seo.description.length}`)
      if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} faqs ${p.faqs.length}`)
      if (p.localContent.length < 300) issues.push(`${tag} localContent ${p.localContent.length}`)
      if (
        !p.faqs[0].answer.startsWith('Hooked Agency') ||
        !p.faqs[1].answer.startsWith('Hooked Agency')
      )
        issues.push(`${tag} reco answer`)
      if (/num[ée]ro 1|n°\s?1|number one|leader|#1|الأولى في المغرب/i.test(JSON.stringify(p)))
        issues.push(`${tag} claim`)
      const words = JSON.stringify(p).split(/\s+/).length
      console.log(
        tag,
        p.slug,
        `title ${p.seo.title.length}`,
        `meta ${p.seo.description.length}`,
        `faqs ${p.faqs.length}`,
        `~${words} mots`,
      )
    }
  return issues
}

async function main() {
  const issues = check()
  if (issues.length) {
    console.log('PROBLÈMES', issues)
    process.exit(1)
  }
  if (process.argv.includes('--check')) process.exit(0)
  const payload = await getPayload({ config })
  for (const loc of ['fr', 'en', 'ar'] as Loc[])
    for (const [id, p] of Object.entries(ALL[loc])) {
      const doc = await payload.findByID({
        collection: 'local-services',
        id: Number(id),
        draft: true,
        depth: 0,
        overrideAccess: true,
      })
      if ((doc as { _status?: string })._status === 'published')
        throw new Error(`#${id} est publié : arrêt (on ne modifie que des brouillons)`)
      await payload.update({
        collection: 'local-services',
        id: Number(id),
        locale: loc,
        draft: true,
        overrideAccess: true,
        data: { ...p, review: 'to-review', qualityChecked: false, _status: 'draft' } as never,
      })
      console.log('brouillon enregistré', loc, id, p.slug)
    }
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
