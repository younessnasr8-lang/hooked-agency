/**
 * Étape 1 (--list) : projets dont le site doit être capturé (travail confirmé comme celui de Hooked Digital, URL https,
 * pas encore de captures) → JSON pour scripts/site-screenshots.mjs.
 * Étape 2 (<dossier>) : import des captures dans la médiathèque (WebP optimisé, « en attente de vérification »,
 * nom SEO) et rattachement au projet. Les captures suivent ensuite le statut de publication du projet.
 */
import 'dotenv/config'
import { readFileSync, readdirSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({ config })
const arg = process.argv[2]
if (arg === '--list') {
  const r = await payload.find({ collection: 'portfolio-projects', where: { and: [{ ownershipConfirmed: { equals: true } }, { websiteUrl: { like: 'https://' } }] }, limit: 500, depth: 0, overrideAccess: true })
  const todo = r.docs.filter((p) => !(p.screenshots as unknown[] | undefined)?.length || process.argv.includes('--refresh')).map((p) => ({ id: p.id, url: p.websiteUrl }))
  console.log(JSON.stringify(todo))
  process.exit(0)
}
if (!arg) throw new Error('usage : --list | <dossier de captures>')
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50)
const byProject = new Map<number, string[]>()
for (const f of readdirSync(arg).filter((f) => /^\d+-(desktop|tablet|mobile)\.png$/.test(f)).sort()) {
  const id = Number(f.split('-')[0])
  byProject.set(id, [...(byProject.get(id) ?? []), f])
}
for (const [id, files] of byProject) {
  const p = await payload.findByID({ collection: 'portfolio-projects', id, depth: 0, locale: 'fr', overrideAccess: true })
  const ids: number[] = []
  for (const f of files) {
    const data = readFileSync(`${arg}/${f}`)
    const device = f.replace(/^\d+-|\.png$/g, '')
    try {
      const m = await payload.create({
        collection: 'media',
        data: { category: 'work', publication: 'pending', services: p.services ?? [], sectors: p.sectors ?? [], cities: p.cities ?? [], source: { origin: 'screenshot', originalName: f } } as never,
        file: { data, name: `capture-site-${slug(String(p.title ?? id))}-${device}-hooked-agency.png`, mimetype: 'image/png', size: data.length },
        overrideAccess: true,
      })
      ids.push(m.id as number)
    } catch (e) {
      const dup = /n° (\d+)/.exec((e as Error).message)
      if (dup) ids.push(Number(dup[1]))
      else console.log(`projet ${id} ${device} : ${(e as Error).message}`)
    }
  }
  const existing = ((p.screenshots as unknown[]) ?? []).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x)))
  await payload.update({ collection: 'portfolio-projects', id, data: { screenshots: [...new Set([...existing, ...ids])] } as never, overrideAccess: true })
  console.log(`projet ${id} : ${ids.length} capture(s) importée(s), en attente de vérification`)
}
process.exit(0)
