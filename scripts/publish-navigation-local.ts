/**
 * Publie le brouillon « Navigation » dans la base LOCALE (validation du 12/12/2026). Aucune mise en ligne.
 * La version publiée précédente reste disponible dans l'historique des versions (restauration en un clic).
 */
import { getPayload } from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({ config })
const draft = (await payload.findGlobal({ slug: 'navigation', draft: true, depth: 0, overrideAccess: true })) as unknown as Record<string, unknown>
const live = (await payload.findGlobal({ slug: 'navigation', draft: false, depth: 0, overrideAccess: true })) as unknown as Record<string, unknown>
const items = ((draft.header as { items?: unknown[] })?.items ?? []).length
const cols = ((draft.footer as { columns?: unknown[] })?.columns ?? []).length
console.log(`Brouillon : ${items} entrées de menu, ${cols} colonnes de pied de page ; statut publié actuel : ${String(live._status ?? 'aucun')}`)
if (!process.argv.includes('--apply')) process.exit(0)
// Écriture langue par langue (contenu du brouillon de chaque langue, sans repli sur le français)
for (const locale of ['fr', 'en', 'ar'] as const) {
  const d = (await payload.findGlobal({ slug: 'navigation', draft: true, depth: 0, locale, fallbackLocale: false as never, overrideAccess: true })) as unknown as Record<string, unknown>
  const { id: _i, createdAt: _c, updatedAt: _u, globalType: _g, ...data } = d
  await payload.updateGlobal({ slug: 'navigation', data: { ...data, _status: 'published' } as never, locale, overrideAccess: true, draft: false })
}
const after = (await payload.findGlobal({ slug: 'navigation', draft: false, depth: 0, overrideAccess: true })) as unknown as Record<string, unknown>
console.log(`Publié dans la base locale : statut ${String(after._status)}, ${((after.header as { items?: unknown[] })?.items ?? []).length} entrées`)
process.exit(0)
