import { NextResponse, type NextRequest } from 'next/server'

/**
 * Administration Hooked OS en français par défaut : si aucune langue n'a été choisie (cookie `payload-lng` absent),
 * on pose `fr` au lieu de suivre la langue du navigateur. Le choix fait ensuite dans « Compte » est conservé.
 * Ne concerne que /admin : aucune redirection, et rien sur le site public (pas de détection de langue des visiteurs).
 */
export function proxy(req: NextRequest) {
  if (req.cookies.get('payload-lng')) return NextResponse.next()
  // La requête transmise porte déjà la langue (premier affichage en français), la réponse la mémorise.
  const headers = new Headers(req.headers)
  headers.set('cookie', [req.headers.get('cookie'), 'payload-lng=fr'].filter(Boolean).join('; '))
  const res = NextResponse.next({ request: { headers } })
  res.cookies.set('payload-lng', 'fr', { path: '/', sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 })
  return res
}

export const config = { matcher: ['/admin', '/admin/:path*'] }
