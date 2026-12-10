/** Renseigne en BROUILLON le mot-clé ciblé, l'intention et le renvoi des 76 sous-services existants.
 *  Usage : npx tsx scripts/apply-subservice-keywords.ts */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { EXISTING_KW } from './data/subservices-existing-keywords'
const LOCS = ['fr', 'en', 'ar'] as const
const payload = await getPayload({ config })
const idOf = (x: any) => (x && typeof x === 'object' ? x.id : x ?? null)
const ids = [...new Set(Object.keys(EXISTING_KW).map((k) => Number(k.split('|')[0])))]
let n = 0
for (const id of ids)
  for (const [li, l] of LOCS.entries()) {
    const d = (await payload.findByID({ collection: 'services', id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as Record<string, any>
    const rows = (d.subServices ?? []).map((r: any, i: number) => {
      const k = EXISTING_KW[`${id}|${i + 1}`]
      if (!k) return { ...r, page: idOf(r.page), image: idOf(r.image) }
      n++
      return { ...r, image: idOf(r.image), keyword: r.keyword || k[li], intent: r.intent || k[3], page: idOf(r.page) ?? k[4] ?? null }
    })
    await payload.update({ collection: 'services', id, locale: l, draft: true, overrideAccess: true, data: { subServices: rows, _status: 'draft' } as never })
  }
console.log(`✔ ${n} lignes renseignées (76 sous-services × 3 langues attendus = 228)`)
process.exit(0)
