/**
 * Planches de présentation (PDF client rendus en images) → projets EXISTANTS du portfolio. Aucun projet créé.
 *
 *   npx tsx scripts/branding-boards-import.ts <dossier des images> <spec.json> [--apply]
 *
 * La spec (PRIVÉE, hors dépôt) indique pour chaque projet : le titre actuel (correspondance exacte), les planches
 * retenues (fichier, page du PDF, section, sensibilité), la planche de couverture et les champs à compléter.
 * Garanties : chaque planche devient un média WebP « en attente de vérification » (origine « pdf ») ; les médias
 * déjà présents restent ; un champ déjà rempli dans Hooked OS n'est jamais écrasé (seuls les champs vides sont
 * complétés) ; le projet reste « en attente », travail non confirmé. Les PDF originaux ne sont jamais publiés.
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

type Board = { file: string; pdfPage: number; section?: number; sensitive?: boolean; caption?: string }
type Loc = { fr?: string; en?: string; ar?: string }
type Spec = {
  match: string
  title?: Loc
  slug?: Loc
  summary?: Loc
  work?: Loc
  sectors?: string[]
  services?: string[]
  sensitive?: boolean
  note?: string
  cover: string
  boards: Board[]
}

const [dir, specFile] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const apply = process.argv.includes('--apply')
if (!dir || !specFile) throw new Error('usage : branding-boards-import.ts <dossier> <spec.json> [--apply]')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (apply && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') throw new Error(`refusé : ${site} est la production ; PHASE2_PRODUCTION=confirme requis`)

const payload = await getPayload({ config })
const specs = JSON.parse(readFileSync(specFile, 'utf8')) as Spec[]
const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50)
const idsOf = (v: unknown) => ((Array.isArray(v) ? v : v ? [v] : []) as unknown[]).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x))).filter(Boolean)

async function idsBySlug(collection: 'sectors' | 'services', slugs: string[] = []) {
  const out: number[] = []
  for (const s of slugs) {
    const r = await payload.find({ collection, where: { slug: { equals: s } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true })
    if (!r.docs[0]) throw new Error(`${collection} : slug inconnu « ${s} »`)
    out.push(r.docs[0].id as number)
  }
  return out
}

for (const s of specs) {
  const found = await payload.find({ collection: 'portfolio-projects', where: { title: { equals: s.match } }, locale: 'fr', limit: 2, depth: 0, overrideAccess: true })
  if (found.docs.length !== 1) { console.log(`✘ « ${s.match} » : ${found.docs.length} projet(s) correspondant(s) — ignoré`); continue }
  const p = found.docs[0] as Record<string, any>
  const all = (await payload.findByID({ collection: 'portfolio-projects', id: p.id, locale: 'all' as never, depth: 0, overrideAccess: true })) as Record<string, any>
  const sectors = await idsBySlug('sectors', s.sectors)
  const services = await idsBySlug('services', s.services)
  if (!apply) { console.log(`+ n° ${p.id} « ${s.match} » : ${s.boards.length} planche(s), couverture ${s.cover}${s.sensitive ? ', sensible' : ''}`); continue }

  const added: number[] = []
  let cover: number | null = null
  for (const b of s.boards) {
    const data = readFileSync(`${dir}/${b.file}`)
    let id: number | null = null
    try {
      const m = await payload.create({
        collection: 'media',
        data: {
          category: 'work',
          publication: 'pending',
          sensitive: Boolean(b.sensitive || s.sensitive),
          services,
          sectors,
          source: { origin: 'pdf', originalName: b.file, device: 'board', pdfPage: b.pdfPage, section: b.section ?? null, capturedAt: new Date().toISOString(), version: 1 },
        } as never,
        file: { data, name: `${slugify(s.title?.fr ?? s.match)}-planche-${String(b.pdfPage).padStart(2, '0')}${b.section ? `-${b.section}` : ''}-hooked-agency.png`, mimetype: 'image/png', size: data.length },
        overrideAccess: true,
      })
      id = m.id as number
    } catch (e) {
      const dup = /n° (\d+)/.exec((e as Error).message)
      if (dup) id = Number(dup[1])
      else console.log(`  ✘ ${b.file} : ${(e as Error).message.slice(0, 120)}`)
    }
    if (id) {
      added.push(id)
      if (b.file === s.cover) cover = id
    }
  }
  const gallery = [...new Set([...idsOf(p.gallery), ...added])]
  const empty = (v: unknown) => v == null || v === '' || (Array.isArray(v) && !v.length)
  const base: Record<string, unknown> = {
    gallery,
    presentation: p.presentation && p.presentation !== 'auto' ? p.presentation : 'visual',
    ...(empty(p.cover) && cover ? { cover } : {}),
    ...(empty(p.sectors) && sectors.length ? { sectors } : {}),
    ...(empty(p.services) ? { services } : { services: [...new Set([...idsOf(p.services), ...services])] }),
    ...(s.sensitive && !p.sensitive ? { sensitive: true } : {}),
    rightsNote: s.note && String(p.rightsNote ?? '').includes(s.note) ? p.rightsNote : [p.rightsNote, s.note].filter(Boolean).join('\n'),
  }
  // Champs localisés : seulement s'ils sont vides dans cette langue (rien d'écrit à la main n'est remplacé)
  for (const locale of ['fr', 'en', 'ar'] as const) {
    const data: Record<string, unknown> = locale === 'fr' ? { ...base } : {}
    for (const k of ['title', 'slug', 'summary', 'work'] as const) {
      const v = s[k]?.[locale]
      if (!v) continue
      const cur = all[k]?.[locale]
      const auto = k === 'title' && locale === 'fr' && cur === s.match
      if (empty(cur) || auto) data[k] = v
    }
    if (Object.keys(data).length) await payload.update({ collection: 'portfolio-projects', id: p.id, locale, data: data as never, overrideAccess: true })
  }
  console.log(`✔ n° ${p.id} « ${s.title?.fr ?? s.match} » : ${added.length} planche(s) ajoutée(s) en attente`)
}
process.exit(0)
