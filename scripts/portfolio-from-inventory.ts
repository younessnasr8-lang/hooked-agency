/**
 * Crée les projets du portfolio proposés à partir de l'inventaire Google Drive, tous « en attente de vérification ».
 *
 *   npx tsx scripts/portfolio-from-inventory.ts <fichier.json> [--apply]
 *
 * Le fichier JSON est PRIVÉ (noms de clients et de marques) : il vit hors dépôt (/srv/hooked-private/). Sans --apply,
 * le script affiche seulement ce qu'il ferait. Idempotent : un projet déjà créé (même dossier Drive et même titre)
 * n'est jamais recréé ni modifié, pour ne pas écraser une vérification faite dans Hooked OS.
 *
 * Garanties : publication « pending », travail non confirmé, aucun résultat, aucun texte de présentation inventé.
 * Le client n'est rattaché que s'il existe déjà sous ce nom exact ; secteurs et services par slug existant seulement.
 *
 * Format : [{ "title": "…", "slug": "…", "categories": ["branding"], "year": 2025, "driveFolder": "…",
 *            "client": "Nom exact", "sectors": ["slug"], "services": ["slug"], "sensitive": true, "note": "…" }]
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { PORTFOLIO_CATEGORIES } from '../src/collections/Authority'

type Item = {
  title: string
  slug?: string
  categories: string[]
  year?: number
  driveFolder: string
  client?: string
  sectors?: string[]
  services?: string[]
  sensitive?: boolean
  note?: string
  websiteUrl?: string
  cities?: string[]
  presentation?: 'website' | 'visual' | 'video'
  featured?: boolean
  onHome?: boolean
  capture?: boolean
}

const [file] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const apply = process.argv.includes('--apply')
if (!file) throw new Error('usage : portfolio-from-inventory.ts <fichier.json> [--apply]')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (apply && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  throw new Error(`refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
}

const items = JSON.parse(readFileSync(file, 'utf8')) as Item[]
const allowed = new Set(PORTFOLIO_CATEGORIES.map((c) => c.value))
const payload = await getPayload({ config })

async function idsBySlug(collection: 'sectors' | 'services' | 'cities', slugs: string[] = []) {
  const out: number[] = []
  for (const slug of slugs) {
    const r = await payload.find({ collection, where: { slug: { equals: slug } }, locale: 'fr', limit: 1, depth: 0, overrideAccess: true })
    if (!r.docs[0]) throw new Error(`${collection} : slug inconnu « ${slug} »`)
    out.push(r.docs[0].id as number)
  }
  return out
}

let created = 0
let skipped = 0
for (const it of items) {
  const bad = it.categories.filter((c) => !allowed.has(c))
  if (!it.title || !it.driveFolder || !it.categories.length || bad.length) throw new Error(`entrée invalide : ${it.title} ${bad.join(',')}`)
  const exists = await payload.find({
    collection: 'portfolio-projects',
    where: it.websiteUrl ? { or: [{ websiteUrl: { equals: it.websiteUrl } }, { and: [{ driveFolder: { equals: it.driveFolder } }, { title: { equals: it.title } }] }] } : { and: [{ driveFolder: { equals: it.driveFolder } }, { title: { equals: it.title } }] },
    locale: 'fr',
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  if (exists.docs[0]) {
    skipped++
    console.log(`= déjà présent (n° ${exists.docs[0].id}) : ${it.title}`)
    continue
  }
  let client: number | undefined
  if (it.client) {
    const c = await payload.find({ collection: 'clients', where: { name: { equals: it.client } }, limit: 1, depth: 0, overrideAccess: true })
    client = c.docs[0]?.id as number | undefined
  }
  const data = {
    title: it.title,
    ...(it.slug ? { slug: it.slug } : {}),
    categories: it.categories,
    ...(it.year ? { year: it.year } : {}),
    driveFolder: it.driveFolder,
    ...(client ? { client } : {}),
    sectors: await idsBySlug('sectors', it.sectors),
    services: await idsBySlug('services', it.services),
    cities: await idsBySlug('cities', it.cities),
    ...(it.websiteUrl && /^https:\/\//.test(it.websiteUrl) ? { websiteUrl: it.websiteUrl } : {}),
    ...(it.presentation ? { presentation: it.presentation } : {}),
    ...(it.capture && it.websiteUrl ? { capture: { requested: true } } : {}),
    placement: { onHome: Boolean(it.onHome), exclude: false },
    publication: 'pending',
    ownershipConfirmed: false,
    sensitive: Boolean(it.sensitive),
    consentConfirmed: false,
    featured: Boolean(it.featured),
    rightsNote: [
      `Proposé automatiquement depuis l'inventaire Drive (${new Date().toISOString().slice(0, 10)}).`,
      'À confirmer : travail réalisé par Hooked Digital, client exact, autorisation de publication.',
      it.client && !client ? `Client suggéré non trouvé dans Hooked OS : « ${it.client} ».` : '',
      it.note ?? '',
    ].filter(Boolean).join('\n'),
  }
  if (!apply) {
    console.log(`+ créerait : ${it.title} [${it.categories.join(', ')}]${client ? ' · client lié' : ''}${it.sensitive ? ' · sensible' : ''}`)
    continue
  }
  const doc = await payload.create({ collection: 'portfolio-projects', data: data as never, locale: 'fr', overrideAccess: true })
  created++
  console.log(`+ créé n° ${doc.id} : ${it.title}`)
}
console.log(`\n${apply ? 'créés' : 'à créer'} : ${apply ? created : items.length - skipped} · déjà présents : ${skipped} · tous « en attente de vérification »`)
process.exit(0)
