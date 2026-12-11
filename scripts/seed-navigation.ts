/**
 * Enregistre la structure actuelle des menus et du pied de page en BROUILLON dans « Menus et pied de page »
 * (Réglages du site), pour que l'équipe parte de l'existant. Le site n'en tient compte qu'après « Publier ».
 * Usage : npx tsx scripts/seed-navigation.ts   (sans effet si une version existe déjà, sauf --force)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { DEFAULT_FOOTER, DEFAULT_HEADER } from '../src/lib/navigation'

const payload = await getPayload({ config })
const existing = await payload.findGlobalVersions({ slug: 'navigation', limit: 1, overrideAccess: true })
if (existing.totalDocs && !process.argv.includes('--force')) {
  console.log('Menus déjà enregistrés : rien à faire (--force pour réécrire le brouillon)')
  process.exit(0)
}
await payload.updateGlobal({
  slug: 'navigation',
  locale: 'fr',
  draft: true,
  overrideAccess: true,
  data: {
    header: { items: DEFAULT_HEADER.map((i) => ({ kind: i.kind, showAllLink: i.showAllLink ?? undefined })), cta: { linkType: 'system', system: 'quote' } },
    footer: { columns: DEFAULT_FOOTER.map((c) => ({ kind: c.kind, limit: c.limit ?? undefined })) },
    _status: 'draft',
  } as never,
})
console.log('✔ Menus et pied de page actuels enregistrés en brouillon (site inchangé tant que non publié)')
process.exit(0)
