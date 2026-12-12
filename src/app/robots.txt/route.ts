import { AI_BOTS } from '@/globals/SiteSettings'
import { getSettings } from '@/lib/data'
import { SITE_INDEXABLE, SITE_URL } from '@/lib/payload'

export const dynamic = 'force-dynamic'
const CACHE = { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' }

/**
 * robots.txt piloté depuis le CMS (Paramètres du site → Robots & IA).
 * Hors production (SITE_INDEXABLE=false) : tout est bloqué pour éviter l’indexation du staging.
 */
export async function GET() {
  if (!SITE_INDEXABLE) {
    return new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain; charset=utf-8', ...CACHE } })
  }
  const settings = await getSettings('fr')
  const allowed = new Set<string>(settings.allowedAiBots ?? [])
  const lines: string[] = ['User-agent: *', 'Allow: /', 'Disallow: /admin', 'Disallow: /api/', '']
  const LABEL = { search: 'recherche', user: 'récupération à la demande', training: 'entraînement' } as const
  for (const bot of AI_BOTS) {
    lines.push(`# ${LABEL[bot.category]}`)
    lines.push(`User-agent: ${bot.value}`)
    lines.push(allowed.has(bot.value) ? 'Allow: /\nDisallow: /admin\nDisallow: /api/' : 'Disallow: /')
    lines.push('')
  }
  lines.push(`Sitemap: ${SITE_URL}/sitemap.xml`)
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8', ...CACHE } })
}
