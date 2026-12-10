import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLocale, locales, type Locale } from '@/i18n/config'
import { buildMetadata } from '@/lib/seo'
import { TOOLS_SECTION, toolBySlug, toolPath, type ToolDef } from '@/lib/tools/registry'
import { PageShell } from '@/components/layout/PageShell'
import { ToolTemplate } from '@/components/templates/ToolTemplate'

/** Sous-pages de section : aujourd'hui uniquement les outils gratuits (/fr/outils/…, /en/tools/…, /ar/ادوات/…). */
export const revalidate = 300
export const dynamicParams = true
/** ISR comme le reste du site : rien n'est pré-rendu au build (le rendu interroge la base). */
export function generateStaticParams() {
  return []
}
type Params = Promise<{ locale: string; slug: string; item: string }>

const dec = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}
function resolve(locale: string, slug: string, item: string) {
  if (!isLocale(locale) || dec(slug) !== TOOLS_SECTION[locale]) return null
  const tool = toolBySlug(locale, dec(item))
  return tool ? { locale, tool } : null
}
const alternates = (tool: ToolDef) =>
  Object.fromEntries(locales.map((l) => [l, toolPath(l, tool)])) as Record<Locale, string>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await params
  const r = resolve(p.locale, p.slug, p.item)
  if (!r) return {}
  const L = r.tool.loc[r.locale]
  return buildMetadata({
    locale: r.locale,
    title: `${L.title} | Hooked`.length <= 65 ? `${L.title} | Hooked` : L.title,
    description: L.description,
    path: toolPath(r.locale, r.tool),
    alternates: alternates(r.tool),
  })
}

export default async function ToolPage({ params }: { params: Params }) {
  const p = await params
  const r = resolve(p.locale, p.slug, p.item)
  if (!r) notFound()
  return (
    <PageShell locale={r.locale} alternates={alternates(r.tool)}>
      <ToolTemplate locale={r.locale} tool={r.tool} />
    </PageShell>
  )
}
