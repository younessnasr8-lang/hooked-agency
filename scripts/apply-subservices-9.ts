/**
 * Ajoute EN BROUILLON les 49 sous-services des 9 services qui n'en avaient pas (FR/EN/AR, mot-clé, intention, lien).
 * Contrôles : 49 blocs, intention distincte (mots-clés uniques par langue), textes non vides, arabe en arabe.
 * Ne remplace pas un sous-service existant de même titre. Usage : npx tsx scripts/apply-subservices-9.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { SUBSERVICES_9 } from './data/subservices-9'

const LOCS = ['fr', 'en', 'ar'] as const
const INTENT = { commerciale: 'commercial', transactionnelle: 'transactional', informationnelle: 'informational' } as const
const issues: string[] = []
if (SUBSERVICES_9.length !== 49) issues.push(`${SUBSERVICES_9.length} blocs au lieu de 49`)
for (const l of LOCS) {
  const kws = SUBSERVICES_9.map((s) => s.keyword[l].toLowerCase())
  const dup = kws.filter((k, i) => kws.indexOf(k) !== i)
  if (dup.length) issues.push(`${l} mots-clés en double : ${dup.join(', ')}`)
}
for (const s of SUBSERVICES_9)
  for (const l of LOCS) {
    if (!s.title[l] || !s.text[l]) issues.push(`${s.service} ${s.title.fr} ${l} vide`)
    if (l === 'ar' && !/\p{Script=Arabic}/u.test(s.text.ar)) issues.push(`${s.title.fr} ar non arabe`)
  }
if (issues.length) {
  console.error('✘ ' + issues.join('\n✘ '))
  process.exit(1)
}
console.log('✔ contrôle OK (49 sous-services × 3 langues)')
if (process.argv.includes('--check')) process.exit(0)
const payload = await getPayload({ config })
const idOf = (x: any) => (x && typeof x === 'object' ? x.id : x ?? null)
const services = [...new Set(SUBSERVICES_9.map((s) => s.service))]
for (const id of services) {
  const items = SUBSERVICES_9.filter((s) => s.service === id)
  for (const l of LOCS) {
    const d = (await payload.findByID({ collection: 'services', id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as Record<string, any>
    const cur: any[] = (d.subServices ?? []).map((r: any) => ({ ...r, page: idOf(r.page), image: idOf(r.image) }))
    const titles = new Set(cur.map((r) => r.title))
    const add = items.filter((s) => !titles.has(s.title[l])).map((s) => ({ available: true, title: s.title[l], text: s.text[l], keyword: s.keyword[l], intent: INTENT[s.intent], page: s.link ?? null }))
    await payload.update({ collection: 'services', id, locale: l, draft: true, overrideAccess: true, data: { subServices: [...cur, ...add], _status: 'draft' } as never })
  }
  console.log(`… services/${id} : ${items.length} sous-services en brouillon`)
}
process.exit(0)
