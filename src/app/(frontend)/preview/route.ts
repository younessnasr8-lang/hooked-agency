import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { hasRole, type Role } from '@/access/roles'

/**
 * Aperçu des brouillons : réservé aux utilisateurs connectés au CMS. Les pages en aperçu sont en noindex et ne sont
 * jamais mises en cache (mode brouillon de Next). URL acceptées : /fr/<page>, /fr/blog/<article>,
 * /fr/<section>/<élément> (projets du portfolio non encore publiés, par exemple).
 */
export async function GET(req: Request) {
  const url = new URL(req.url).searchParams.get('url') ?? '/fr'
  if (!/^\/(fr|en|ar)(\/[^/?#]+){1,2}$/.test(url)) return new Response('URL invalide', { status: 400 })
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user || !hasRole(user as { roles?: Role[] }, 'admin', 'seo', 'editor', 'translator', 'analyst', 'sales'))
    return new Response('Connectez-vous au CMS pour voir les brouillons.', { status: 401 })
  ;(await draftMode()).enable()
  // En-tête Location en ASCII : chaque segment (slugs arabes compris) est encodé
  const parts = url.split('/').slice(1)
  redirect('/' + parts.map((p, i) => (i === 0 ? p : encodeURIComponent(decodeURIComponent(p)))).join('/'))
}
