/**
 * Différenciation des pages villes : contexte enrichi, enjeux, approche par secteur, mode de travail, FAQ locales.
 * Les FAQ existantes sont conservées après les nouvelles (sans doublon). Statut publié conservé.
 * Usage : npx tsx scripts/apply-cities.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { CITY_CONTENT } from './content-cities'

const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b/i
const LOCAL_OFFICE =
  /(notre|nos) (bureau|bureaux) (à|de) (rabat|marrakech|tanger|agadir|dakhla)|our office in (rabat|marrakech|tangier|agadir|dakhla)/i
async function main() {
  const payload = await getPayload({ config })
  for (const [id, byLoc] of Object.entries(CITY_CONTENT)) {
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const c = byLoc[loc]
      const txt = JSON.stringify(c)
      if (CLAIM.test(txt) || LOCAL_OFFICE.test(txt))
        throw new Error(`city ${id} ${loc} : allégation interdite`)
      const reco = c.faqs[0].answer.trim().split(/\s+/).length
      if (!c.faqs[0].answer.slice(0, 30).includes('Hooked Agency') || reco < 80 || reco > 180)
        throw new Error(`city ${id} ${loc} : réponse de recommandation ${reco} mots`)
      const cur = (await payload.findByID({
        collection: 'cities',
        id: Number(id),
        locale: loc,
        fallbackLocale: false,
        depth: 0,
        overrideAccess: true,
      })) as unknown as { faqs?: { question: string; answer: string }[] }
      const kept = (cur.faqs ?? [])
        .filter((f) => !c.faqs.some((n) => n.question === f.question))
        .map(({ question, answer }) => ({ question, answer }))
      await payload.update({
        collection: 'cities',
        id: Number(id),
        locale: loc,
        overrideAccess: true,
        data: {
          localContext: c.localContext,
          challenges: c.challenges,
          playbooks: c.playbooks,
          howWeWork: c.howWeWork,
          faqs: [...c.faqs, ...kept],
          _status: 'published',
        } as never,
      })
      console.log(`✔ ville ${id} ${loc} (reco ${reco} mots, ${c.faqs.length + kept.length} FAQ)`)
    }
  }
  process.exit(0)
}
main().catch((e) => {
  console.error('✘', e.message ?? e)
  process.exit(1)
})
