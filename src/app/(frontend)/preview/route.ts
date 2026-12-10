import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { hasRole, type Role } from '@/access/roles'

/** Aperçu des brouillons : réservé aux utilisateurs connectés au CMS. Les pages en aperçu sont en noindex. */
export async function GET(req: Request) {
  const url = new URL(req.url).searchParams.get('url') ?? '/fr'
  if (!/^\/(fr|en|ar)\/(blog\/)?[^/]+$/.test(url))
    return new Response('URL invalide', { status: 400 })
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (
    !user ||
    !hasRole(user as { roles?: Role[] }, 'admin', 'seo', 'editor', 'translator', 'analyst', 'sales')
  )
    return new Response('Connectez-vous au CMS pour voir les brouillons.', { status: 401 })
  ;(await draftMode()).enable()
  // En-tête Location en ASCII : le slug arabe est encodé
  const parts = url.split('/')
  const locale = parts[1]
  const slug = parts[parts.length - 1]
  const prefix = parts.length === 4 ? 'blog/' : ''
  redirect(`/${locale}/${prefix}${encodeURIComponent(decodeURIComponent(slug))}`)
}
