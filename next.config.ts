import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'
import { allowedScriptDomains } from './src/lib/tracking/catalog'
import { ADMIN_HOST_PATTERN } from './src/lib/admin-host'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * Content-Security-Policy : d'abord en « report-only » (rapports → /api/security/csp-report → journal de sécurité),
 * puis appliquée avec CSP_ENFORCE=true une fois les rapports vides. Domaines autorisés : ceux des intégrations du
 * module Marketing, Tracking & Scripts (src/lib/tracking/catalog.ts : GTM, GA4, Google Ads, Meta, TikTok, LinkedIn,
 * Microsoft UET, Clarity), Cloudflare Turnstile et Monaco (éditeur de code de l'admin Payload, jsDelivr).
 * Un script personnalisé ne peut charger qu'un domaine de cette liste (contrôle à la validation).
 */
const TAG_HOSTS = allowedScriptDomains().map((d) => `https://${d}`).join(' ')
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${TAG_HOSTS}`,
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  `img-src 'self' data: blob: ${TAG_HOSTS} https://www.google.co.ma`,
  "font-src 'self' data: https://cdn.jsdelivr.net",
  `connect-src 'self' ${TAG_HOSTS}`,
  "frame-src https://challenges.cloudflare.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com https://www.youtube-nocookie.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'report-uri /api/security/csp-report',
].join('; ')
// Hooked OS (/admin) : aucun domaine de balise marketing autorisé (aucun script de tracking sur les pages privées)
const ADMIN_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "img-src 'self' data: blob:",
  "font-src 'self' data: https://cdn.jsdelivr.net",
  "connect-src 'self' https://cdn.jsdelivr.net",
  // 'self' : aperçu en direct du Page Builder (iframe sur le même hôte)
  "frame-src 'self' https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'report-uri /api/security/csp-report',
].join('; ')
const CSP_KEY = process.env.CSP_ENFORCE === 'true' ? 'Content-Security-Policy' : 'Content-Security-Policy-Report-Only'
const https = (process.env.NEXT_PUBLIC_SITE_URL || '').startsWith('https://')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: CSP_KEY, value: CSP },
  // HSTS : seulement en HTTPS. Sans includeSubDomains : d'autres sous-domaines du domaine (messagerie,
  // sites tiers) ne doivent pas être forcés en HTTPS par le site principal.
  ...(https ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : []),
]

const nextConfig: NextConfig = {
  output: 'standalone',
  // Pages ISR (revalidate = 300 s) : une copie périmée peut être resservie au plus 1 jour (stale-while-revalidate ≈ 1 j)
  // au lieu d'un an par défaut ; un cache partagé (CDN, proxy) ne montre donc jamais une page vieille de plus d'un jour.
  // L'invalidation à la publication (revalidatePath) reste immédiate.
  expireTime: 86400,
  // Chargés tels quels à l'exécution (non embarqués) : dépendances optionnelles non résolues (client S3 d'unzipper).
  serverExternalPackages: ['exceljs'],
  poweredByHeader: false,
  // URLs sans slash final : choix volontaire (compatibilité des routes API Payload).
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/brand/**' }],
  },
  async redirects() {
    // La racine sert la version française (langue par défaut). Pas de redirection par IP/langue
    // du navigateur : Googlebot doit pouvoir explorer toutes les versions.
    // Hooked OS (os.…) : « / » est le tableau de bord, pas la version française.
    return [{ source: '/', destination: '/fr', permanent: true, missing: [{ type: 'host', value: ADMIN_HOST_PATTERN }] }]
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/admin/:path*', headers: [{ key: CSP_KEY, value: ADMIN_CSP }] },
      { source: '/admin', headers: [{ key: CSP_KEY, value: ADMIN_CSP }] },
      // Sous-domaine Hooked OS : CSP d'administration (aucun domaine de balise) et noindex sur tout l'hôte.
      {
        source: '/:path*',
        has: [{ type: 'host', value: ADMIN_HOST_PATTERN }],
        headers: [
          { key: CSP_KEY, value: ADMIN_CSP },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
