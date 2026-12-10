/**
 * Test de régression « dépublication accidentelle » (incident du 10/12/2026).
 * Scénario reproduisant le bug sur un vrai document : page publiée → brouillon plus récent → mise à jour scriptée
 * sans `_status` → la page doit rester publiée. Vérifie aussi qu'une dépublication explicite fonctionne encore.
 * Tout est restauré à la fin. Usage : npm run test:publish-guard
 */
import 'dotenv/config'
import assert from 'node:assert/strict'
import { getPayload } from 'payload'
import config from '../src/payload.config'

async function main() {
  const payload = await getPayload({ config })
  const results: string[] = []
  for (const collection of ['services', 'cities', 'local-services', 'pages'] as const) {
    const doc = (
      await payload.find({
        collection,
        where: { _status: { equals: 'published' } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
        locale: 'fr',
      })
    ).docs[0] as unknown as { id: number; seo?: { title?: string | null } }
    assert.ok(doc, `aucun document publié dans ${collection}`)
    const original = doc.seo?.title ?? null
    try {
      // 1. brouillon plus récent
      await payload.update({
        collection,
        id: doc.id,
        locale: 'fr',
        draft: true,
        overrideAccess: true,
        data: { seo: { ...(doc.seo ?? {}), title: 'zz-guard brouillon' } } as never,
      })
      // 2. mise à jour non-brouillon sans _status (le cas qui dépubliait)
      await payload.update({
        collection,
        id: doc.id,
        locale: 'fr',
        overrideAccess: true,
        data: { seo: { ...(doc.seo ?? {}), title: original } } as never,
      })
      const after = (await payload.db.findOne({
        collection,
        where: { id: { equals: doc.id } },
      })) as { _status?: string }
      assert.equal(after._status, 'published', `${collection}#${doc.id} a été dépublié`)
      results.push(
        `✔ ${collection}#${doc.id} reste publié après brouillon + mise à jour sans statut`,
      )
    } finally {
      await payload.update({
        collection,
        id: doc.id,
        locale: 'fr',
        overrideAccess: true,
        data: { seo: { ...(doc.seo ?? {}), title: original }, _status: 'published' } as never,
      })
    }
  }
  // 3. dépublication explicite toujours possible (sur un document créé pour le test, puis supprimé)
  const tmp = await payload.create({
    collection: 'pages',
    locale: 'fr',
    overrideAccess: true,
    data: {
      title: 'zz-guard',
      slug: 'zz-guard-test',
      pageType: 'institutional',
      layout: [],
      _status: 'published',
    } as never,
  })
  await payload.update({
    collection: 'pages',
    id: tmp.id,
    locale: 'fr',
    overrideAccess: true,
    data: { _status: 'draft' } as never,
  })
  const tmpAfter = (await payload.db.findOne({
    collection: 'pages',
    where: { id: { equals: tmp.id } },
  })) as { _status?: string }
  await payload.delete({ collection: 'pages', id: tmp.id, overrideAccess: true })
  assert.equal(tmpAfter._status, 'draft', 'la dépublication explicite ne fonctionne plus')
  results.push('✔ dépublication explicite (_status: draft) toujours possible')
  console.log(results.join('\n'))
  process.exit(0)
}
main().catch((e) => {
  console.error('✘', e.message ?? e)
  process.exit(1)
})
