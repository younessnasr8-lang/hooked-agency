/**
 * Ajoute la section « Données Google Business Profile » à la politique de confidentialité, en BROUILLON (FR/EN/AR).
 * La version publiée n'est pas modifiée : la direction relit l'aperçu dans Hooked OS (Pages → Politique de
 * confidentialité → Versions / Aperçu) puis publie. Idempotent : ne réinsère pas une section déjà présente.
 * Usage : npx tsx scripts/apply-privacy-gbp.ts            (staging)
 *         ALLOW_PRODUCTION_DRAFT=1 npx tsx scripts/apply-privacy-gbp.ts   (production, brouillon seulement, après accord)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { md } from './lib/lexical'
import { PRIVACY_GBP } from './content-privacy-gbp'

type Node = { type?: string; tag?: string; children?: Node[]; text?: string; [k: string]: unknown }
const textOf = (n: Node): string => (n.text ?? '') + (n.children ?? []).map(textOf).join('')

async function main() {
  if (process.env.CONTENT_PREVIEW !== 'true' && process.env.ALLOW_PRODUCTION_DRAFT !== '1')
    throw new Error('Hors staging : relancer avec ALLOW_PRODUCTION_DRAFT=1 après accord (brouillon uniquement).')
  const payload = await getPayload({ config })
  const slugs = { fr: 'politique-de-confidentialite', en: 'privacy-policy', ar: 'سياسة-الخصوصية' } as const
  const found = await payload.find({ collection: 'pages', where: { slug: { equals: slugs.fr } }, locale: 'fr', limit: 1, depth: 0, draft: true, overrideAccess: true })
  const page = found.docs[0] as unknown as { id: number } | undefined
  if (!page) throw new Error('Page « politique de confidentialité » introuvable.')
  for (const loc of ['fr', 'en', 'ar'] as const) {
    const doc = (await payload.findByID({ collection: 'pages', id: page.id, locale: loc, depth: 0, draft: true, overrideAccess: true })) as unknown as { layout?: { blockType: string; content?: { root: Node } }[] }
    const layout = doc.layout ?? []
    const block = layout.find((b) => b.content?.root?.children?.length)
    if (!block?.content) throw new Error(`${loc} : bloc de texte introuvable`)
    const kids = block.content.root.children!
    const heading = PRIVACY_GBP[loc].md.split('\n')[0].replace(/^##\s+/, '')
    if (kids.some((n) => n.type === 'heading' && textOf(n).trim() === heading)) {
      console.log(`= ${loc} : section déjà présente`)
      continue
    }
    const at = kids.findIndex((n) => n.type === 'heading' && textOf(n).trim() === PRIVACY_GBP[loc].before)
    const nodes = (md(PRIVACY_GBP[loc].md).root as Node).children!
    kids.splice(at >= 0 ? at : kids.length, 0, ...nodes)
    await payload.update({ collection: 'pages', id: page.id, locale: loc, data: { layout } as never, draft: true, overrideAccess: true })
    console.log(`✔ ${loc} : section ajoutée en brouillon (${at >= 0 ? `avant « ${PRIVACY_GBP[loc].before} »` : 'en fin de page'})`)
  }
  process.exit(0)
}
main().catch((e) => {
  console.error('✖', (e as Error).message)
  process.exit(1)
})
