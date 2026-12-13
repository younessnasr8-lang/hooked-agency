/**
 * Hooked OS sur son propre sous-domaine (os.hookeddigitalagency.com).
 *
 * - Sur l'hôte d'administration : « / » = tableau de bord, « /login » = connexion, /admin/*, /api/*, /securite/* et
 *   /preview servis ; les pages publiques ne sont servies qu'en aperçu de brouillon (cookie de draft mode) ;
 *   tout le reste renvoie vers le site public. robots.txt bloque tout, X-Robots-Tag noindex partout.
 * - Sur le site public : /admin, /securite et /preview redirigent vers le sous-domaine quand ADMIN_REDIRECT=true
 *   (activé seulement après validation de la connexion sur le sous-domaine).
 *
 * Module pur (aucune dépendance Node) : utilisé par le proxy, next.config.ts, payload.config.ts et les tests.
 */
export const ADMIN_HOSTS = ['os.hookeddigitalagency.com', 'os-staging.hookeddigitalagency.com'] as const
/** Expression pour les conditions `has` / `missing` de next.config (redirections, en-têtes). */
export const ADMIN_HOST_PATTERN = 'os(-staging)?\\.hookeddigitalagency\\.com'

export const hostOf = (hostHeader: string | null | undefined) =>
  (hostHeader || '').split(',')[0].trim().split(':')[0].toLowerCase()

export const isAdminHost = (hostHeader: string | null | undefined) =>
  (ADMIN_HOSTS as readonly string[]).includes(hostOf(hostHeader))

/** Origines admises pour l'authentification par cookie (contrôle CSRF de Payload). */
export function trustedOrigins(siteUrl: string | undefined): string[] {
  const list = new Set<string>(ADMIN_HOSTS.map((h) => `https://${h}`))
  if (siteUrl) {
    try {
      const u = new URL(siteUrl)
      list.add(u.origin)
      if (u.hostname.split('.').length === 2) list.add(`${u.protocol}//www.${u.host}`)
    } catch {
      /* URL invalide : ignorée */
    }
  }
  return [...list]
}

const PUBLIC_LOCALE = /^\/(fr|en|ar)(\/|$)/

/**
 * Hôte d'administration : chemin interne à servir, ou null s'il faut renvoyer vers le site public.
 * `draft` = cookie d'aperçu des brouillons présent (Next draft mode).
 */
export function adminHostRoute(path: string, draft: boolean): string | null {
  if (path === '/' || path === '') return '/admin'
  if (path === '/login') return '/admin/login'
  if (path === '/admin' || path.startsWith('/admin/')) return path
  if (path.startsWith('/api/') || path.startsWith('/securite/') || path === '/preview' || path.startsWith('/preview/')) return path
  if (draft && PUBLIC_LOCALE.test(path)) return path
  return null
}

/** Site public → sous-domaine : chemin de destination pour une ancienne URL d'administration, sinon null. */
export function legacyAdminTarget(path: string): string | null {
  if (path === '/admin' || path === '/admin/') return '/'
  if (path === '/admin/login' || path === '/admin/login/') return '/login'
  if (path.startsWith('/admin/') || path.startsWith('/securite/') || path === '/preview' || path.startsWith('/preview/')) return path
  return null
}

/** Origine (https://hôte) d'une requête quand l'hôte est connu (site public ou administration), sinon null. */
export function knownOrigin(hostHeader: string | null | undefined, siteUrl: string | undefined): string | null {
  const h = hostOf(hostHeader)
  if (!h) return null
  if ((ADMIN_HOSTS as readonly string[]).includes(h)) return `https://${h}`
  try {
    const u = new URL(siteUrl || '')
    if (u.hostname === h) return u.origin
  } catch {
    /* ignoré */
  }
  return null
}
