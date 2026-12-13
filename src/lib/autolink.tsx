import Link from 'next/link'
import { cache, Fragment, type ReactNode } from 'react'
import type { Locale } from '@/i18n/config'
import { getPayloadClient } from './payload'
import { pagePath } from './urls'

/**
 * Maillage contextuel : transforme en lien les expressions déclarées dans le CMS (« Ancres de maillage » des services
 * et des secteurs) lorsqu'elles apparaissent dans les textes d'une page.
 * Règles : une seule fois par page et par cible, jamais vers la page elle-même, 2 liens maximum par bloc,
 * 12 par page, uniquement vers des pages publiées. Aucun lien n'est stocké : il suit les contenus et les slugs.
 */
type Dict = { re: RegExp | null; map: Map<string, string> }
const key = (s: string) => s.normalize('NFC').toLocaleLowerCase().replace(/[’']/g, "'")
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const linkDictionary = cache(async (locale: Locale): Promise<Dict> => {
  const payload = await getPayloadClient()
  const [services, sectors] = await Promise.all([
    payload.find({ collection: 'services', locale, limit: 500, depth: 0, pagination: false, where: { _status: { equals: 'published' } }, select: { slug: true, linkAnchors: true } as never }),
    payload.find({ collection: 'sectors', locale, limit: 200, depth: 0, pagination: false, where: { and: [{ _status: { equals: 'published' } }, { pageEnabled: { equals: true } }] }, select: { slug: true, linkAnchors: true } as never }),
  ])
  const map = new Map<string, string>()
  for (const d of [...services.docs, ...sectors.docs] as unknown as { slug?: string; linkAnchors?: string | null }[]) {
    if (!d.slug || !d.linkAnchors) continue
    const href = pagePath(locale, d.slug)
    for (const a of d.linkAnchors.split(/\r?\n/).map((x) => x.trim()).filter((x) => x.length >= 3))
      if (!map.has(key(a))) map.set(key(a), href)
  }
  if (!map.size) return { re: null, map }
  const alts = [...map.keys()].sort((a, b) => b.length - a.length).map((a) => esc(a).replace(/'/g, "['’]"))
  return { re: new RegExp(`(^|[^\\p{L}\\p{N}_-])(${alts.join('|')})(?=$|[^\\p{L}\\p{N}_-])`, 'giu'), map }
})

export type Linkify = (text?: string | null, perBlock?: number) => ReactNode

/** Crée un « linkifieur » pour une page : partage le budget de liens entre tous les blocs de la page. */
export async function createAutoLinker(locale: Locale, selfPaths: string[] = [], max = 12): Promise<Linkify> {
  const { re, map } = await linkDictionary(locale)
  const used = new Set(selfPaths.map((p) => decodeURI(p)))
  let count = 0
  let seq = 0
  return function linkify(text, perBlock = 2) {
    if (!text || !re || count >= max) return text ?? null
    const out: ReactNode[] = []
    let last = 0
    let n = 0
    for (const m of text.matchAll(re)) {
      if (count >= max || n >= perBlock) break
      const anchor = m[2]
      const href = map.get(key(anchor))
      if (!href || used.has(decodeURI(href))) continue
      const start = (m.index ?? 0) + m[1].length
      out.push(text.slice(last, start))
      out.push(
        <Link key={`al${seq++}`} href={href} className="font-medium text-hooked underline decoration-violet/40 underline-offset-[3px] hover:decoration-violet">
          {anchor}
        </Link>,
      )
      last = start + anchor.length
      used.add(decodeURI(href))
      count++
      n++
    }
    if (!out.length) return text
    out.push(text.slice(last))
    return <Fragment>{out}</Fragment>
  }
}
