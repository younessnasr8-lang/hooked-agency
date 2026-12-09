import { buildIndex } from '@/lib/sitemap'

export const dynamic = 'force-dynamic'
const CACHE = { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' }

export function GET() {
  return new Response(buildIndex(), { headers: { 'content-type': 'application/xml; charset=utf-8', ...CACHE } })
}
