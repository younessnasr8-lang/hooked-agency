import { NextResponse, type NextRequest } from 'next/server'
import { TFA_COOKIE, clientIp, tfaRequiredFor, verifyPayloadToken, verifyTfa } from './lib/security/core'
import { detectAiBot, detectAiPlatform } from './lib/geo/agents'
import { aiTrafficSecret } from './lib/geo/traffic'
import { ADMIN_HOSTS, adminHostRoute, hostOf, isAdminHost, legacyAdminTarget } from './lib/admin-host'

/**
 * Proxy (runtime Node) — trois rôles :
 * 1. Double authentification obligatoire pour les comptes administrateurs (et pour tout compte qui l'a activée) :
 *    tant que le second facteur n'est pas validé pour la session en cours, /admin redirige vers /securite/2fa,
 *    l'API et l'aperçu des brouillons répondent 401. Le cookie « hooked-2fa » est signé et lié à l'identifiant de
 *    session Payload (sid) : il ne sert à rien après une déconnexion, une révocation ou sur un autre compte.
 * 2. Liste d'adresses IP autorisées pour l'administration (ADMIN_ALLOWED_IPS, facultatif).
 * 3. Administration en français par défaut (cookie `payload-lng`), sans redirection ni effet sur le site public.
 * 4. Hooked OS sur os.hookeddigitalagency.com (voir lib/admin-host.ts) : « / » et « /login » réécrits vers /admin,
 *    pages publiques renvoyées vers le site, noindex partout ; ADMIN_REDIRECT=true redirige les anciennes URL /admin.
 * 5. Suivi GEO du site public : robots IA (user-agent) et visiteurs venus d'une plateforme IA (referrer, utm_source),
 *    comptés par jour et par page via un appel interne signé, sans bloquer ni ralentir la réponse.
 */
const API_OPEN_BEFORE_2FA = [
  /^\/api\/users\/(login|logout|forgot-password|reset-password|refresh-token)$/,
  /^\/api\/security\/2fa\/(status|setup|verify|recovery)$/,
  /^\/api\/security\/csp-report$/,
]
const ADMIN_OPEN = [/^\/admin\/(login|logout|forgot|reset)(\/|$)/]

function tokenOf(req: NextRequest): string | undefined {
  const auth = req.headers.get('authorization') || ''
  const m = auth.match(/^(?:JWT|Bearer)\s+(.+)$/i)
  return m?.[1] || req.cookies.get('payload-token')?.value
}

function adminIpAllowed(req: NextRequest): boolean {
  const list = (process.env.ADMIN_ALLOWED_IPS || '').split(',').map((x) => x.trim()).filter(Boolean)
  if (!list.length) return true
  return list.includes(clientIp((n) => req.headers.get(n)))
}

const NOINDEX = { 'x-robots-tag': 'noindex, nofollow, noarchive' }
function withNoindex(res: NextResponse): NextResponse {
  res.headers.set('x-robots-tag', NOINDEX['x-robots-tag'])
  return res
}
const SITE_ORIGIN = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').origin
  } catch {
    return 'http://localhost:3000'
  }
})()
const SITE_HOST = new URL(SITE_ORIGIN).hostname
const ADMIN_HOST = process.env.ADMIN_HOST || ADMIN_HOSTS[0]

/** Administration en français par défaut ; `rewriteTo` : chemin interne quand l'URL publique diffère (os.… → /admin). */
function withAdminLanguage(req: NextRequest, rewriteTo: string | null): NextResponse {
  const hasLng = Boolean(req.cookies.get('payload-lng'))
  const headers = new Headers(req.headers)
  if (!hasLng) headers.set('cookie', [req.headers.get('cookie'), 'payload-lng=fr'].filter(Boolean).join('; '))
  const init = { request: { headers } }
  let res: NextResponse
  if (rewriteTo) {
    const url = req.nextUrl.clone()
    url.pathname = rewriteTo
    res = NextResponse.rewrite(url, init)
  } else res = hasLng ? NextResponse.next() : NextResponse.next(init)
  if (!hasLng) res.cookies.set('payload-lng', 'fr', { path: '/', sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 })
  return res
}

function trackAiTraffic(req: NextRequest, path: string) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return
  const ua = req.headers.get('user-agent')
  const bot = detectAiBot(ua)
  let hit: { kind: 'bot' | 'referral'; agent: string; category: string } | null = null
  if (bot) hit = { kind: 'bot', agent: bot.token, category: bot.category }
  else if (req.headers.get('sec-fetch-dest') === 'document' || !req.headers.get('sec-fetch-dest')) {
    const platform = detectAiPlatform(req.headers.get('referer'), req.nextUrl.searchParams.get('utm_source'))
    if (platform) hit = { kind: 'referral', agent: platform, category: 'ai-platform' }
  }
  if (!hit) return
  const port = process.env.PORT || '3000'
  // Sans attendre : la page n'est jamais retardée ; une erreur d'enregistrement est ignorée.
  void fetch(`http://127.0.0.1:${port}/api/ai-traffic/hit`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-hooked-internal': aiTrafficSecret() },
    body: JSON.stringify({ ...hit, path, ip: hit.kind === 'bot' ? clientIp((n) => req.headers.get(n)) : undefined }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => undefined)
}

export function proxy(req: NextRequest) {
  const hostHeader = req.headers.get('host')
  const onAdminHost = isAdminHost(hostHeader)
  const rawPath = req.nextUrl.pathname
  let path = rawPath

  if (onAdminHost) {
    // Hooked OS (os.hookeddigitalagency.com) : jamais indexé, jamais de pages publiques hors aperçu de brouillon.
    if (rawPath === '/robots.txt')
      return new NextResponse('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', ...NOINDEX } })
    const internal = adminHostRoute(rawPath, Boolean(req.cookies.get('__prerender_bypass')))
    if (!internal) return NextResponse.redirect(new URL(`${rawPath}${req.nextUrl.search}`, SITE_ORIGIN), 308)
    path = internal
  } else if (process.env.ADMIN_REDIRECT === 'true' && hostOf(hostHeader) === SITE_HOST) {
    // Anciennes URL d'administration du site public → sous-domaine (redirection temporaire : réversible).
    const target = legacyAdminTarget(rawPath)
    if (target) return NextResponse.redirect(new URL(`${target}${req.nextUrl.search}`, `https://${ADMIN_HOST}`), 307)
  }

  const isAdmin = path === '/admin' || path.startsWith('/admin/')
  const isApi = path.startsWith('/api/')
  if (!isAdmin && !isApi && !path.startsWith('/preview')) {
    if (onAdminHost) return withNoindex(NextResponse.next())
    trackAiTraffic(req, path)
    return NextResponse.next()
  }

  if ((isAdmin || path === '/api/users/login') && !adminIpAllowed(req))
    return new NextResponse('Accès à l\'administration non autorisé depuis cette adresse.', { status: 403, headers: { 'cache-control': 'no-store' } })

  // Taille des requêtes API (refus propre 413 avant tout traitement) : médias 16 Mo, imports 8 Mo, le reste 2 Mo.
  if (isApi && req.method !== 'GET' && req.method !== 'HEAD') {
    const len = Number(req.headers.get('content-length') || 0)
    const max = path.startsWith('/api/media') ? 16 * 1024 * 1024 : /\/(import|content\/import)$/.test(path) ? 8 * 1024 * 1024 : 2 * 1024 * 1024
    if (len > max) return NextResponse.json({ error: `Requête trop volumineuse (${Math.round(max / 1024 / 1024)} Mo maximum).` }, { status: 413 })
  }

  const claims = verifyPayloadToken(tokenOf(req))
  if (claims && (claims.collection ?? 'users') === 'users' && tfaRequiredFor(claims)) {
    const ok = verifyTfa(req.cookies.get(TFA_COOKIE)?.value, claims.id, claims.sid ?? '')
    if (!ok) {
      if (isApi && !API_OPEN_BEFORE_2FA.some((r) => r.test(path)))
        return NextResponse.json({ error: 'Double authentification requise (2FA).' }, { status: 401, headers: { 'cache-control': 'no-store' } })
      if (isAdmin && !ADMIN_OPEN.some((r) => r.test(path))) {
        const url = req.nextUrl.clone()
        url.pathname = '/securite/2fa'
        url.search = `?next=${encodeURIComponent(path.startsWith('/admin') ? path : '/admin')}`
        return NextResponse.redirect(url)
      }
      if (path.startsWith('/preview'))
        return new NextResponse('Double authentification requise.', { status: 401, headers: { 'cache-control': 'no-store' } })
    }
  }
  if (isAdmin) {
    const res = withAdminLanguage(req, path !== rawPath ? path : null)
    res.headers.set('x-robots-tag', 'noindex, nofollow')
    res.headers.set('cache-control', 'no-store')
    return res
  }
  return onAdminHost ? withNoindex(NextResponse.next()) : NextResponse.next()
}

// Toutes les routes sauf les fichiers statiques de Next et les médias (les pages, robots.txt, llms.txt et sitemaps comptent).
export const config = {
  matcher: ['/((?!_next/|media/|favicon|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|css|js|mjs|map|woff2?|ttf|mp4|webm|pdf)$).*)'],
}
