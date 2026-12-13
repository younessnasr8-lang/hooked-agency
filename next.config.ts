import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/**
 * Content-Security-Policy : d'abord en « report-only » (rapports → /api/security/csp-report → journal de sécurité),
 * puis appliquée avec CSP_ENFORCE=true une fois les rapports vides. Domaines autorisés : GTM, GA4, Google Ads, Meta Pixel,
 * Cloudflare Turnstile, Monaco (éditeur de code de l'admin Payload, jsDelivr).
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://connect.facebook.net https://challenges.cloudflare.com https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://googleads.g.doubleclick.net https://www.google.com https://www.google.co.ma https://www.facebook.com",
  "font-src 'self' data: https://cdn.jsdelivr.net",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.google.com https://connect.facebook.net https://www.facebook.com https://challenges.cloudflare.com https://cdn.jsdelivr.net",
  "frame-src https://challenges.cloudflare.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'report-uri /api/security/csp-report',
].join('; ')
const https = (process.env.NEXT_PUBLIC_SITE_URL || '').startsWith('https://')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: process.env.CSP_ENFORCE === 'true' ? 'Content-Security-Policy' : 'Content-Security-Policy-Report-Only', value: CSP },
  // HSTS : seulement en HTTPS. Sans includeSubDomains : d'autres sous-domaines du domaine (messagerie,
  // sites tiers) ne doivent pas être forcés en HTTPS par le site principal.
  ...(https ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : []),
]

const nextConfig: NextConfig = {
  output: 'standalone',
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
    return [{ source: '/', destination: '/fr', permanent: true }]
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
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
