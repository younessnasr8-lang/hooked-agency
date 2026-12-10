import '@fontsource-variable/inter/index.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css'
import '../globals.css'
import { notFound } from 'next/navigation'
import type { Viewport } from 'next'
import { isLocale, localeMeta } from '@/i18n/config'

export const viewport: Viewport = { themeColor: '#0B0B2B', width: 'device-width', initialScale: 1 }

// Pas de pré-rendu au build (la base n’est pas disponible pendant le build Docker) :
// les pages sont rendues à la première visite puis mises en cache (ISR, revalidate = 300 s)
// et invalidées à chaque modification dans le CMS.
export function generateStaticParams() {
  return []
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <html lang={locale} dir={localeMeta[locale].dir}>
      <body>{children}</body>
    </html>
  )
}
