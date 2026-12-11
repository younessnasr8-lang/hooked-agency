import { loadSiteConfig } from '@/lib/siteConfig'
import Link from 'next/link'
import { getDictionary } from '@/i18n/dictionaries'

export default async function NotFound() {
  await loadSiteConfig('fr')
  const t = getDictionary('fr')
  return (
    <main className="bg-hero grid min-h-screen place-items-center px-6 text-center text-white">
      <div>
        <p className="text-gradient text-7xl font-bold">404</p>
        <h1 className="mt-4 text-3xl font-bold">{t.notFound.title}</h1>
        <p className="mt-2 text-white/75">{t.notFound.text}</p>
        <Link
          href="/fr"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 font-semibold text-ink"
        >
          {t.notFound.back}
        </Link>
      </div>
    </main>
  )
}
