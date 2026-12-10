/**
 * FAQ centrales des services publiés (3 intentions × FR/EN/AR), publiées sur la page service correspondante.
 * QA : réponse « meilleure agence » de 80 à 180 mots, ouverte par Hooked Agency, aucune allégation interdite.
 * Idempotent (service + intention). Usage : npx tsx scripts/seed-faqs.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { buildFaqs, SERVICE_FAQ } from './content-faqs'

type Loc = 'fr' | 'en' | 'ar'
const words = (s: string) => s.trim().split(/\s+/).length
async function main() {
  const issues: string[] = []
  for (const [id, byLoc] of Object.entries(SERVICE_FAQ))
    for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
      const f = buildFaqs(loc, byLoc[loc])[0]
      const w = words(f.answer)
      if (w < 80 || w > 180 || !f.answer.slice(0, 30).includes('Hooked Agency'))
        issues.push(`${id} ${loc} : ${w} mots`)
      if (/num[ée]ro\s?1|#1|number one|\bleader\b/i.test(JSON.stringify(byLoc[loc])))
        issues.push(`${id} ${loc} : allégation`)
    }
  if (issues.length) {
    console.error('✘ ' + issues.join('\n✘ '))
    process.exit(1)
  }
  console.log('✔ QA FAQ OK')
  if (process.argv.includes('--check')) process.exit(0)
  const payload = await getPayload({ config })
  let n = 0
  for (const [id, byLoc] of Object.entries(SERVICE_FAQ)) {
    const intents = buildFaqs('fr', byLoc.fr).map((f) => f.intent)
    for (const [i, intent] of intents.entries()) {
      const ex = await payload.find({
        collection: 'faqs',
        where: {
          and: [
            { service: { equals: Number(id) } },
            { intent: { equals: intent } },
            { city: { exists: false } },
          ],
        },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })
      let docId = ex.docs[0]?.id as number | undefined
      for (const loc of ['fr', 'en', 'ar'] as Loc[]) {
        const f = buildFaqs(loc, byLoc[loc])[i]
        const data = {
          question: f.question,
          answer: f.answer,
          intent,
          service: Number(id),
          status: 'published',
          order: i,
        }
        if (!docId)
          docId = (
            await payload.create({
              collection: 'faqs',
              locale: loc,
              data: data as never,
              overrideAccess: true,
            })
          ).id as number
        else
          await payload.update({
            collection: 'faqs',
            id: docId,
            locale: loc,
            data: data as never,
            overrideAccess: true,
          })
      }
      n++
    }
  }
  console.log(`✔ ${n} FAQ centrales (× 3 langues)`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
