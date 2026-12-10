/**
 * Valide les opportunités d'une priorité et crée les brouillons des pages locales (jamais publiés).
 * npx tsx scripts/validate-opportunities.ts --priority 1
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { createDraftFromOpportunity, validateOpportunities } from '../src/lib/keywords/drafts'

async function main() {
  const i = process.argv.indexOf('--priority')
  const priority = i > 0 ? process.argv[i + 1] : '1'
  const payload = await getPayload({ config })
  const before = await payload.count({ collection: 'ai-prompts', overrideAccess: true })
  const ids = await validateOpportunities(payload, { priority: { equals: priority } })
  console.log(`validées : ${ids.length}`)
  const locals = await payload.find({
    collection: 'seo-opportunities',
    depth: 0,
    limit: 100,
    pagination: false,
    overrideAccess: true,
    where: {
      and: [
        { priority: { equals: priority } },
        { kind: { equals: 'new-local-page' } },
        { status: { in: ['validated', 'draft-created'] } },
      ],
    },
  })
  for (const o of locals.docs) {
    const r = await createDraftFromOpportunity(payload, o.id as number)
    console.log(
      (o as unknown as { primaryKeywordText: string }).primaryKeywordText,
      '→',
      JSON.stringify(r),
    )
  }
  const after = await payload.count({ collection: 'ai-prompts', overrideAccess: true })
  console.log(`prompts IA : ${before.totalDocs} → ${after.totalDocs}`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
