import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'node:fs'
// Lot « 16 articles » (27/12/2026) : création en BROUILLON sur le staging, ou mise à jour d'un brouillon réutilisé (reuse = id).
// Jamais de publication : _status reste 'draft'. Instantané des brouillons réutilisés avant écriture.
type Loc = 'fr' | 'en' | 'ar'
const POSTS = JSON.parse(fs.readFileSync('/x/posts-new.json', 'utf8')) as any[]
const APPLY = process.argv.includes('--apply')
// --existing=key:id,... : article déjà intégré par ce script, mise à jour du texte seulement (image conservée)
const EXIST: Record<string, number> = Object.fromEntries((process.argv.find((a) => a.startsWith('--existing=')) || '').slice(11).split(',').filter(Boolean).map((x) => [x.split(':')[0], Number(x.split(':')[1])]))
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean)
function stop(m: string): never { console.log('✘ ARRÊT : ' + m); process.exit(2) }
const get = (p: any, id: number, l: Loc) => p.findByID({ collection: 'posts', id, locale: l, fallbackLocale: false as never, draft: true, depth: 0, overrideAccess: true })
async function main() {
  const payload = await getPayload({ config })
  const todo = POSTS.filter((p) => !ONLY.length || ONLY.includes(p.key))
  const snap: any = {}
  for (const p of todo) {
    for (const id of [...p.shared.authors, p.shared.reviewedBy]) await payload.findByID({ collection: 'experts', id, depth: 0, overrideAccess: true }).catch(() => stop('expert ' + id))
    if (EXIST[p.key]) p.reuse = EXIST[p.key]
    if (p.reuse) {
      const pub = await payload.find({ collection: 'posts', depth: 0, limit: 1, overrideAccess: true, where: { and: [{ id: { equals: p.reuse } }, { _status: { equals: 'published' } }] } })
      if (pub.docs.length) stop('#' + p.reuse + ' a une version publiée : réutilisation refusée')
      const d: any = await payload.findByID({ collection: 'posts', id: p.reuse, draft: true, depth: 0, overrideAccess: true })
      if (d._status !== 'draft') stop(`#${p.reuse} n'est pas un brouillon`)
      snap[p.reuse] = {}
      for (const l of ['fr', 'en', 'ar'] as Loc[]) snap[p.reuse][l] = await get(payload, p.reuse, l)
    }
    for (const [l, x] of Object.entries(p.locales) as [Loc, any][]) {
      const r = await payload.find({ collection: 'posts', locale: l, fallbackLocale: false as never, draft: true, depth: 0, limit: 2, overrideAccess: true, where: { slug: { equals: x.data.slug } } })
      const other = r.docs.find((d: any) => d.id !== p.reuse)
      if (other) stop(`slug ${l} ${x.data.slug} déjà utilisé (#${(other as any).id})`)
    }
    if (EXIST[p.key]) { console.log(p.key + ' : mise à jour du texte de #' + p.reuse); continue }
    const m = await payload.find({ collection: 'media', depth: 0, limit: 1, overrideAccess: true, where: { filename: { like: p.image.file.replace('.png', '') } } })
    if (m.docs.length) stop('média déjà présent ' + p.image.file)
    if (!fs.existsSync('/x/' + p.image.file)) stop('image manquante ' + p.image.file)
    console.log(`${p.key} : contrôles OK${p.reuse ? ` (réutilise le brouillon #${p.reuse})` : ''}`)
  }
  if (Object.keys(snap).length) { const f = `/out/brouillons-reutilises-avant-${Date.now()}.json`; fs.writeFileSync(f, JSON.stringify(snap)); console.log('instantané', f) }
  if (!APPLY) { console.log('MODE CONTRÔLE : rien écrit'); process.exit(0) }
  const done: any[] = []
  for (const p of todo) {
    const media: any = EXIST[p.key] ? { id: (await payload.findByID({ collection: 'posts', id: p.reuse, draft: true, depth: 0, overrideAccess: true }) as any).image } : await payload.create({ collection: 'media', locale: 'fr', overrideAccess: true, filePath: '/x/' + p.image.file, data: { alt: p.image.alt.fr, category: 'other', publication: 'authorized' } as any })
    if (!EXIST[p.key]) for (const l of ['en', 'ar'] as Loc[]) await payload.update({ collection: 'media', id: media.id, locale: l, overrideAccess: true, data: { alt: p.image.alt[l] } as any })
    const shared = { category: p.shared.category, kind: p.shared.kind, updatedOn: p.shared.updatedOn, authors: p.shared.authors, reviewedBy: p.shared.reviewedBy, categories: p.shared.categories, relatedServices: p.shared.relatedServices, image: media.id }
    let id: number
    if (p.reuse) {
      id = p.reuse
      await payload.update({ collection: 'posts', id, locale: 'fr', draft: true, overrideAccess: true, data: { ...shared, ...p.locales.fr.data, geo: { ...p.locales.fr.data.geo, notes: p.shared.geo.notes }, _status: 'draft' } as any })
    } else {
      const doc: any = await payload.create({ collection: 'posts', locale: 'fr', draft: true, overrideAccess: true, data: { ...shared, ...p.locales.fr.data, geo: { ...p.locales.fr.data.geo, notes: p.shared.geo.notes }, _status: 'draft' } as any })
      id = doc.id
    }
    for (const l of ['en', 'ar'] as Loc[]) await payload.update({ collection: 'posts', id, locale: l, draft: true, overrideAccess: true, data: { ...p.locales[l].data, geo: { ...p.locales[l].data.geo, notes: p.shared.geo.notes }, _status: 'draft' } as any })
    const fails: string[] = []
    for (const l of ['fr', 'en', 'ar'] as Loc[]) {
      const a: any = await get(payload, id, l); const e = p.locales[l].data
      const tables = (a.body?.root?.children || []).filter((n: any) => n.type === 'block').length
      const want = (e.body.root.children || []).filter((n: any) => n.type === 'block').length
      if (a.slug !== e.slug || a.title !== e.title || a.seo?.title !== e.seo.title || a.seo?.description !== e.seo.description || (a.faqs || []).length !== e.faqs.length || a._status !== 'draft' || a.image !== media.id || tables !== want || a.seo?.noindex) fails.push(l)
    }
    if (fails.length) stop(`#${id} ${p.key} : écart ${fails.join(', ')}`)
    done.push({ key: p.key, id, media: media.id, reuse: !!p.reuse })
    console.log(`✔ #${id} ${p.key} ${p.reuse ? 'brouillon réutilisé mis à jour' : 'créé en brouillon'} (fr, en, ar), image #${media.id}`)
  }
  fs.writeFileSync(`/out/posts-crees-${Date.now()}.json`, JSON.stringify(done))
  console.log('FIN OK ' + done.map((d) => `${d.key}#${d.id}`).join(' '))
  process.exit(0)
}
main().catch((e) => { console.error(e); process.exit(1) })
