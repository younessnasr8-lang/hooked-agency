/**
 * Contrôle du Page Manager (lecture seule) : chaque page publiée de l'inventaire est-elle
 *  1. reliée à sa vraie source éditable (document CMS existant, alias identique à l'URL),
 *  2. ouvrable dans le bon éditeur (éditeur de page pour les collections éditables, sinon fiche ou global),
 *  3. servie en HTTP 200 par l'application ?
 *   npx tsx scripts/seo/check-page-manager.ts [--base=http://app:3000] [--delay=150] [--no-http]
 * Les requêtes HTTP partent une par une (délai entre chaque) : aucune surcharge de la production.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { buildInventory, editHref } from '../../src/lib/os/pageInventory'
import { isEditable } from '../../src/lib/os/pageEditor'
import type { Locale } from '../../src/i18n/config'

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1]
const BASE = arg('base') ?? process.env.INTERNAL_APP_URL ?? 'http://app:3000'
const DELAY = Number(arg('delay') ?? 150)
const HTTP = !process.argv.includes('--no-http')
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function main() {
  const payload = await getPayload({ config })
  const inv = await buildInventory(payload)
  const problems: string[] = []
  const counts = { pages: 0, urls: 0, sourceOk: 0, editorPage: 0, editorOther: 0, http200: 0, httpOther: 0 }
  for (const p of inv) {
    if (p.status !== 'published') continue
    counts.pages++
    for (const [l, x] of Object.entries(p.locales) as [Locale, NonNullable<(typeof p.locales)[Locale]>][]) {
      if (!x || x.noindex) continue
      counts.urls++
      const href = editHref(p, l)
      if (p.source.kind === 'collection') {
        const d = (await payload.findByID({ collection: p.source.collection as never, id: p.source.id, locale: l, depth: 0, overrideAccess: true, fallbackLocale: false as never }).catch(() => null)) as { slug?: string } | null
        const slugOk = d?.slug && decodeURI(x.path).endsWith(`/${d.slug}`)
        if (d && (slugOk || p.type === 'pricing')) counts.sourceOk++
        else problems.push(`source ✘ ${x.path} → ${p.source.collection}#${p.source.id} (${d ? `alias ${d.slug}` : 'introuvable'})`)
        if (isEditable(p.source.collection) && p.source.editable) {
          if (href.startsWith(`/admin/page/${p.source.collection}/${p.source.id}?locale=${l}`)) counts.editorPage++
          else problems.push(`éditeur ✘ ${x.path} → ${href}`)
        } else counts.editorOther++
      } else {
        counts.sourceOk++
        counts.editorOther++
      }
      if (HTTP) {
        const r = await fetch(BASE + encodeURI(decodeURI(x.path)), { redirect: 'manual', headers: { 'user-agent': 'HookedOS-check' }, signal: AbortSignal.timeout(30000) }).catch(() => null)
        if (r?.status === 200) counts.http200++
        else {
          counts.httpOther++
          problems.push(`HTTP ${r?.status ?? 'erreur'} ${x.path}`)
        }
        await r?.body?.cancel().catch(() => undefined)
        await sleep(DELAY)
      }
    }
  }
  console.log(JSON.stringify(counts))
  for (const p of problems.slice(0, 60)) console.log(p)
  if (problems.length > 60) console.log(`… ${problems.length - 60} autre(s)`)
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
