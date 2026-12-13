import { indexNowKey } from '@/lib/indexation/config'

/**
 * Fichier de clé IndexNow (keyLocation) : prouve aux moteurs compatibles (Bing, Yandex, Seznam, Naver, Yep) que les
 * soumissions viennent du propriétaire du domaine. Contient uniquement la clé publique INDEXNOW_KEY ; 404 sans clé.
 */
export const dynamic = 'force-dynamic'

export function GET() {
  const key = indexNowKey()
  if (!key) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } })
  return new Response(key, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } })
}
