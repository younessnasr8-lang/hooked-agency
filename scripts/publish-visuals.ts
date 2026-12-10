/**
 * Publication des ILLUSTRATIONS seules, après validation visuelle de la direction.
 * Pour chaque service / ville / secteur déjà publié : reprend la version publiée et n'y ajoute que les champs
 * d'image du dernier brouillon (heroImage, cardImage, image, seo.ogImage, subServices[].image).
 * Aucun autre changement en attente n'est publié. Les contenus en brouillon recevront leurs visuels à leur publication.
 * Sans --confirm : simulation.
 * Usage : npx tsx scripts/publish-visuals.ts [--confirm]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

type Doc = Record<string, any>
const LOCS = ['fr', 'en', 'ar'] as const
const confirm = process.argv.includes('--confirm')
const payload = await getPayload({ config })
const idOf = (x: any) => (x && typeof x === 'object' ? x.id : x ?? null)
const strip = (d: Doc) => {
  const { id, createdAt, updatedAt, ...rest } = d
  return rest
}
const FIELDS: Record<'services' | 'cities' | 'sectors', string[]> = {
  services: ['heroImage'],
  cities: ['heroImage', 'cardImage'],
  sectors: ['image'],
}
let n = 0
for (const collection of Object.keys(FIELDS) as (keyof typeof FIELDS)[]) {
  const docs = (await payload.find({ collection, limit: 200, depth: 0, overrideAccess: true, pagination: false, where: { _status: { equals: 'published' } } })).docs as Doc[]
  for (const d of docs) {
    for (const l of LOCS) {
      const pub = (await payload.findByID({ collection, id: d.id, locale: l, draft: false, depth: 0, overrideAccess: true })) as Doc
      const draft = (await payload.findByID({ collection, id: d.id, locale: l, draft: true, depth: 0, overrideAccess: true })) as Doc
      const data: Doc = strip(pub)
      let changed = false
      if (l === 'fr')
        for (const f of FIELDS[collection])
          if (idOf(draft[f]) && idOf(draft[f]) !== idOf(pub[f])) ((data[f] = idOf(draft[f])), (changed = true))
      if (l === 'fr' && idOf(draft.seo?.ogImage) && idOf(draft.seo?.ogImage) !== idOf(pub.seo?.ogImage)) {
        data.seo = { ...(pub.seo ?? {}), ogImage: idOf(draft.seo.ogImage) }
        changed = true
      }
      if (collection === 'services' && Array.isArray(pub.subServices)) {
        data.subServices = pub.subServices.map((row: Doc, i: number) => {
          const img = idOf(draft.subServices?.[i]?.image)
          if (img && img !== idOf(row.image) && draft.subServices?.[i]?.title === row.title) changed = true
          return { ...row, page: idOf(row.page), image: img && draft.subServices?.[i]?.title === row.title ? img : idOf(row.image) }
        })
      }
      if (!changed) continue
      n++
      console.log(`${confirm ? '✔ publié' : '• à publier'} ${collection}/${d.id} ${l}`)
      if (confirm) await payload.update({ collection, id: d.id, locale: l, draft: false, overrideAccess: true, data: { ...data, _status: 'published' } as never })
    }
  }
}
console.log(confirm ? `✔ ${n} versions publiées (visuels uniquement)` : `\nSimulation : ${n} versions à publier. Relancer avec --confirm après validation des visuels.`)
process.exit(0)
