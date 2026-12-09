import { SITEMAP_SEGMENTS, buildSegment, type SitemapSegment } from '@/lib/sitemap'

export const dynamic = 'force-dynamic'
const CACHE = { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' }

export async function GET(_req: Request, { params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params
  const name = segment.replace(/\.xml$/, '') as SitemapSegment
  if (!SITEMAP_SEGMENTS.includes(name)) return new Response('Not found', { status: 404 })
  return new Response(await buildSegment(name), { headers: { 'content-type': 'application/xml; charset=utf-8', ...CACHE } })
}
