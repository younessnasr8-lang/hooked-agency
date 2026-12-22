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
  // Zones privées, jamais explorables (l'accès réel est protégé par authentification, robots.txt n'est qu'une consigne).
  const PRIVATE = ['/admin', '/api/', '/preview', '/securite']
  // Exception : les fichiers d'images publiques (servis sous /api/media/file/) restent explorables, pour Google Images
  // et le rendu des pages. Règle plus spécifique, donc prioritaire sur « Disallow: /api/ ». Les médias non autorisés
  // restent refusés par l'API elle-même.
  const privateRules = ['Allow: /api/media/file/', ...PRIVATE.map((p) => `Disallow: ${p}`)].join('\n')
  const lines: string[] = ['# Hooked Agency — contenus publics ouverts aux moteurs de recherche et aux IA', '# Résumé pour les modèles : ' + SITE_URL + '/llms.txt · version complète : ' + SITE_URL + '/llms-full.txt', '', 'User-agent: *', 'Allow: /', privateRules, '']
  const LABEL = { search: 'recherche', user: 'récupération à la demande', training: 'entraînement' } as const
  for (const bot of AI_BOTS) {
    lines.push(`# ${LABEL[bot.category]}`)
    lines.push(`User-agent: ${bot.value}`)
    lines.push(allowed.has(bot.value) ? `Allow: /\n${privateRules}` : 'Disallow: /')
    lines.push('')
  }
  lines.push(`Sitemap: ${SITE_URL}/sitemap.xml`)
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8', ...CACHE } })
}
