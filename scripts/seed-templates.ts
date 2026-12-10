/** Crée ou met à jour les modèles de pages (idempotent, par nom). Usage : npx tsx scripts/seed-templates.ts */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { TEMPLATES } from './content-templates'

async function main() {
  const payload = await getPayload({ config })
  for (const t of TEMPLATES) {
    const ex = await payload.find({
      collection: 'page-templates',
      where: { name: { equals: t.name } },
      limit: 1,
      overrideAccess: true,
      depth: 0,
    })
    let id = ex.docs[0]?.id as number | undefined
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const data = {
        name: t.name,
        description: t.description,
        pageType: t.pageType,
        schemaType: t.schemaType,
        layout: t.layout[loc],
      }
      if (!id)
        id = (
          await payload.create({
            collection: 'page-templates',
            locale: loc,
            data: data as never,
            overrideAccess: true,
          })
        ).id as number
      else
        await payload.update({
          collection: 'page-templates',
          id,
          locale: loc,
          data: data as never,
          overrideAccess: true,
        })
    }
    console.log('✔ modèle', t.name)
  }
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
