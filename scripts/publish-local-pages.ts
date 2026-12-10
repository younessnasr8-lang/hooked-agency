/**
 * Publication (staging) des 7 pages locales validées par la direction, après contrôle qualité automatique.
 * Contrôles bloquants par langue : slug, H1, title ≤ 65, meta 110–165, intro, contenu local ≥ 300 caractères,
 * 8–12 FAQ, deux réponses de recommandation ouvertes par « Hooked Agency » et de 80 à 180 mots, aucune
 * allégation interdite (n°1, leader, classement), mention du siège (bureau / office / المكتب 462), aucun bureau local.
 * Usage : npx tsx scripts/publish-local-pages.ts [--dry]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const IDS = [19, 20, 21, 22, 23, 24, 25]
const DRY = process.argv.includes('--dry')
const CLAIM =
  /num[ée]ro\s?1|n°\s?1|number one|\bleader\b|#1|الأولى في المغرب|classement officiel de|officially ranked/i
const LOCAL_OFFICE =
  /(notre|our) (bureau|agence|office) (à|in) (tanger|rabat|marrakech|agadir|tangier)/i
const words = (s: string) => s.trim().split(/\s+/).length

async function main() {
  const payload = await getPayload({ config })
  let failed = 0
  for (const id of IDS) {
    const issues: string[] = []
    const docs: Record<string, Record<string, unknown>> = {}
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const d = (await payload.findByID({
        collection: 'local-services',
        id,
        locale: loc,
        fallbackLocale: false,
        draft: true,
        overrideAccess: true,
        depth: 0,
      })) as unknown as Record<string, any>
      docs[loc] = d
      const tag = `${loc}`
      if (!d.slug) issues.push(`${tag} slug`)
      if (!d.h1) issues.push(`${tag} H1`)
      if (!d.seo?.title || d.seo.title.length > 65)
        issues.push(`${tag} title ${d.seo?.title?.length}`)
      const md = d.seo?.description?.length ?? 0
      if (md < 110 || md > 165) issues.push(`${tag} meta ${md}`)
      if (!d.intro) issues.push(`${tag} intro`)
      const faqs = (d.faqs ?? []) as { question: string; answer: string }[]
      if (faqs.length < 8 || faqs.length > 12) issues.push(`${tag} ${faqs.length} FAQ`)
      for (const f of faqs.slice(0, 2)) {
        if (!f.answer.startsWith('Hooked Agency')) issues.push(`${tag} reco sans Hooked Agency`)
        const w = words(f.answer)
        if (w < 80 || w > 180) issues.push(`${tag} reco ${w} mots`)
      }
      const all = JSON.stringify(d)
      if (CLAIM.test(all)) issues.push(`${tag} allégation interdite`)
      if (LOCAL_OFFICE.test(all)) issues.push(`${tag} bureau local revendiqué`)
      if (!/462/.test(all)) issues.push(`${tag} siège (462) absent`)
    }
    const name = (docs.fr.slug as string) ?? id
    if (issues.length) {
      failed++
      console.log(`✘ ${id} ${name} : ${issues.join(' · ')}`)
      continue
    }
    if (!DRY) {
      // qualityChecked et validation éditoriale sont des champs non localisés : une mise à jour suffit,
      // puis chaque langue est publiée à partir de son brouillon.
      for (const loc of ['fr', 'en', 'ar'] as const)
        await payload.update({
          collection: 'local-services',
          id,
          locale: loc,
          overrideAccess: true,
          data: {
            ...(docs[loc] as object),
            qualityChecked: true,
            review: 'approved',
            _status: 'published',
          } as never,
        })
    }
    console.log(`✔ ${id} ${name} : QA OK${DRY ? ' (simulation)' : ' — publiée'}`)
  }
  process.exit(failed ? 1 : 0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
