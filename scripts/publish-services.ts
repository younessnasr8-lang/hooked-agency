/**
 * Publication contrôlée de services en brouillon, APRÈS validation éditoriale de la direction.
 * Sans --confirm : simulation (contrôles + liste des actions), rien n'est écrit.
 * Avec --confirm : publie le dernier brouillon FR/EN/AR de chaque service (contenu + visuels), puis ajoute le maillage prévu
 * (services liés) sur les services déjà publiés.
 *
 * Usage : npx tsx scripts/publish-services.ts --ids=123,119 [--confirm]
 * Maillage prévu :
 *   123 Growth marketing      → lié depuis Stratégie digitale (101), 360° (116), Leads B2B (121)
 *   119 Community management  → lié depuis Réseaux sociaux & Contenu (104), Vidéo & UGC (106)
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const LINKS: Record<number, number[]> = { 123: [101, 116, 121], 119: [104, 106] }
const LOCS = ['fr', 'en', 'ar'] as const
const ids = (process.argv.find((a) => a.startsWith('--ids='))?.split('=')[1] ?? '').split(',').map(Number).filter(Boolean)
const confirm = process.argv.includes('--confirm')
if (!ids.length) {
  console.error('--ids=123,119 requis')
  process.exit(1)
}
const payload = await getPayload({ config })
type Doc = Record<string, any>
const strip = (d: Doc) => {
  const { id, createdAt, updatedAt, _status, ...rest } = d
  return rest
}
const problems: string[] = []
const plan: string[] = []
const drafts = new Map<number, Record<string, Doc>>()
for (const id of ids) {
  const per: Record<string, Doc> = {}
  for (const l of LOCS) {
    const d = (await payload.findByID({ collection: 'services', id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as Doc
    per[l] = d
    for (const f of ['title', 'slug', 'h1', 'intro', 'directAnswer']) if (!d[f]) problems.push(`${id} ${l} : ${f} vide`)
    if (!d.seo?.title || !d.seo?.description) problems.push(`${id} ${l} : SEO incomplet`)
    if ((d.subServices ?? []).length < 4) plan.push(`${id} ${l} : moins de 4 sous-services (avertissement)`)
    if ((d.faqs ?? []).length < 4) problems.push(`${id} ${l} : moins de 4 FAQ`)
    if (d.review && d.review !== 'approved' && d.review !== 'validated') plan.push(`${id} ${l} : statut de relecture « ${d.review} » (à passer en validé dans le CMS)`)
  }
  drafts.set(id, per)
  plan.push(`publier services/${id} : ${LOCS.map((l) => `/${l}/${per[l].slug}`).join(' · ')}`)
  for (const target of LINKS[id] ?? []) plan.push(`ajouter services/${id} aux services liés de services/${target}`)
}
console.log(plan.map((p) => '• ' + p).join('\n'))
if (problems.length) {
  console.error('✘ ' + problems.join('\n✘ '))
  process.exit(1)
}
if (!confirm) {
  console.log('\nSimulation uniquement. Relancer avec --confirm après validation éditoriale.')
  process.exit(0)
}
for (const [id, per] of drafts) {
  for (const l of LOCS) {
    await payload.update({ collection: 'services', id, locale: l, draft: false, overrideAccess: true, data: { ...strip(per[l]), review: 'approved', _status: 'published' } as never })
  }
  console.log(`✔ publié services/${id}`)
  for (const target of LINKS[id] ?? []) {
    const t = (await payload.findByID({ collection: 'services', id: target, depth: 0, overrideAccess: true })) as Doc
    const rel: number[] = (t.relatedServices ?? []).map((x: any) => (typeof x === 'object' ? x.id : x))
    if (rel.includes(id)) continue
    // Service publié : on publie la relation ; service en brouillon : on reste en brouillon
    await payload.update({ collection: 'services', id: target, draft: t._status !== 'published', overrideAccess: true, data: { relatedServices: [...rel, id], _status: t._status } as never })
    console.log(`  ↳ lié depuis services/${target} (${t._status})`)
  }
}
process.exit(0)
