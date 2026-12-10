/**
 * Applique les titles / metas optimisés (scripts/content-titles.ts) et les publie.
 * - Seuls seo.title et seo.description changent ; le reste du document publié est conservé.
 * - L'ancienne version reste dans l'historique Payload (onglet « Versions » → Restaurer).
 * - Un document encore en brouillon (ex. service « Agence de communication ») reçoit les metas en brouillon.
 * Usage : npx tsx scripts/apply-titles.ts [--dry]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { TITLES } from './content-titles'

const DRY = process.argv.includes('--dry')
async function main() {
  const payload = await getPayload({ config })
  for (const t of TITLES) {
    // Un document est « en ligne » s'il possède au moins une version publiée (le statut de la ligne principale
    // peut être « draft » si un brouillon plus récent existe).
    const pubVersions = await payload.findVersions({
      collection: t.collection,
      where: {
        and: [{ parent: { equals: t.id } }, { 'version._status': { equals: 'published' } }],
      },
      limit: 1,
      overrideAccess: true,
    })
    const isDraft = pubVersions.totalDocs === 0
    for (const loc of ['fr', 'en', 'ar'] as const) {
      const cur = (await payload.findByID({
        collection: t.collection,
        id: t.id,
        locale: loc,
        fallbackLocale: false,
        depth: 0,
        overrideAccess: true,
        draft: isDraft,
      })) as unknown as { seo?: Record<string, unknown> }
      const before = (cur.seo?.title as string) || '(auto)'
      if (!DRY)
        await payload.update({
          collection: t.collection,
          id: t.id,
          locale: loc,
          overrideAccess: true,
          draft: isDraft,
          // _status explicite : sans lui, Payload repart de la dernière version (brouillon) et dépublierait la page.
          data: {
            seo: { ...(cur.seo ?? {}), title: t[loc].title, description: t[loc].description },
            _status: isDraft ? 'draft' : 'published',
          } as never,
        })
      console.log(
        `${isDraft ? '… brouillon' : '✔ publié  '} ${t.collection}#${t.id} ${loc}  « ${before} » → « ${t[loc].title} »`,
      )
    }
  }
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
