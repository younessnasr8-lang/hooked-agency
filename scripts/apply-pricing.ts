/**
 * Recopie facteurs / prestations incluses des pages tarifs dans le champ « Tarifs et budgets » des services
 * (pour la section prix de la page service). Ne touche pas aux fourchettes (jamais affichées sans validation)
 * ni aux services déjà renseignés. Conserve le statut de publication (_status explicite).
 * Usage : npx tsx scripts/apply-pricing.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { PRICING } from '../src/content/pricing'

async function main() {
  const payload = await getPayload({ config })
  for (const p of PRICING) {
    if (!p.loc.fr.factors) continue
    // définitions indexées par slug FR : identifiant de la base courante
    const found = await payload.find({ collection: 'services', where: { slug: { equals: p.service } }, locale: 'fr', draft: true, limit: 1, overrideAccess: true, depth: 0 })
    const id = found.docs[0]?.id
    if (!id) {
      console.log(`– ${p.service} : service absent`)
      continue
    }
    const versions = await payload.findVersions({
      collection: 'services',
      where: { parent: { equals: id }, 'version._status': { equals: 'published' } },
      limit: 1,
      overrideAccess: true,
      depth: 0,
    })
    const isDraft = versions.totalDocs === 0
    for (const l of ['fr', 'en', 'ar'] as const) {
      const cur = (await payload.findByID({
        collection: 'services',
        id,
        locale: l,
        fallbackLocale: false,
        draft: isDraft,
        overrideAccess: true,
        depth: 0,
      })) as { pricing?: Record<string, unknown> }
      await payload.update({
        collection: 'services',
        id,
        locale: l,
        draft: isDraft,
        overrideAccess: true,
        data: {
          pricing: {
            ...(cur.pricing ?? {}),
            factors: p.loc[l].factors,
            included: p.loc[l].included,
          },
          _status: isDraft ? 'draft' : 'published',
        } as never,
      })
    }
    console.log(`✔ service ${p.service} (${id}) ${isDraft ? '(brouillon)' : '(publié)'}`)
  }
  process.exit(0)
}
main().catch((e) => {
  console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
  process.exit(1)
})
