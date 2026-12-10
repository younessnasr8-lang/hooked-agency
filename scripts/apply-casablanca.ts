/**
 * Enrichit les 4 pages service × Casablanca publiées (contenu propre, FAQ locales). Les FAQ existantes sont conservées
 * après les nouvelles, sans doublon ; le statut publié est conservé. Usage : npx tsx scripts/apply-casablanca.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { CASA } from './content-casablanca'

const words = (s: string) => s.trim().split(/\s+/).length
async function main() {
  for (const [id, byLoc] of Object.entries(CASA))
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const w = words(byLoc[loc].faqs[0].answer)
      if (w < 80 || w > 180) throw new Error(`${id} ${loc} : réponse de recommandation ${w} mots`)
    }
  const payload = await getPayload({ config })
  for (const [id, byLoc] of Object.entries(CASA))
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const cur = (await payload.findByID({
        collection: 'local-services',
        id: Number(id),
        locale: loc,
        fallbackLocale: false,
        depth: 0,
        overrideAccess: true,
      })) as unknown as { faqs?: { question: string; answer: string }[] }
      const c = byLoc[loc]
      const kept = (cur.faqs ?? [])
        .filter((f) => !c.faqs.some((n) => n.question === f.question))
        .map(({ question, answer }) => ({ question, answer }))
      await payload.update({
        collection: 'local-services',
        id: Number(id),
        locale: loc,
        overrideAccess: true,
        data: {
          aboutHooked: c.aboutHooked,
          localSectors: c.localSectors,
          localProblems: c.localProblems,
          localSolutions: c.localSolutions,
          faqs: [...c.faqs, ...kept],
          qualityChecked: true,
          _status: 'published',
        } as never,
      })
      console.log(`✔ ${id} ${loc} (${c.faqs.length + kept.length} FAQ)`)
    }
  process.exit(0)
}
main().catch((e) => {
  console.error('✘', e.message ?? e)
  process.exit(1)
})
