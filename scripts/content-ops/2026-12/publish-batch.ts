import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'node:fs'
import { rebuildLinks } from '@/lib/linking'
import { revalidateAll } from '@/lib/revalidate'
// Publication GROUPÉE des articles du lot « 16 articles » : tous publiés dans la même exécution, pour qu'aucun lien
// entre articles ne pointe vers un brouillon (404). Simulation par défaut ; --apply pour publier.
// --ids=2,4,48,...  (défaut : le lot complet). Le comparatif #41 publie sa dernière version brouillon (2 liens ajoutés).
// Contrôles AVANT : chaque post existe, sa dernière version est complète en FR/EN/AR (titre, slug, SEO, corps),
// slugs uniques, et chaque lien /xx/blog/<slug> du lot vise un post du lot ou un post déjà publié.
// Pendant le lot : LINKS_AUTO_REBUILD=off et INDEXATION_AUTO_SCAN=off (vérifiés au démarrage), sinon chaque publication
// relance le recalcul du maillage et le contrôle d'indexation, qui s'accumulent. À la fin : un recalcul du maillage et
// une revalidation du site, une seule fois (FINAL_REVALIDATE_URL). Lancer le conteneur avec --add-host app:127.0.0.1 et
// INTERNAL_APP_URL vide : les revalidations déclenchées par chaque enregistrement échouent alors immédiatement (pas de
// rafale de revalidations sur la production, pas d'attente de 5 s par cible).
// Contrôles APRÈS : statut publié, version publiée identique à la dernière version brouillon (titre, slug, corps), par langue.
type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const APPLY = process.argv.includes('--apply')
const arg = process.argv.find((a) => a.startsWith('--ids='))
const IDS = arg ? arg.slice(6).split(',').map(Number) : [2, 4, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 41]
const stop = (m: string): never => { console.error('ARRÊT : ' + m); process.exit(1) }
const links = (n: any, out: string[] = []): string[] => { if (n?.fields?.url) out.push(n.fields.url); for (const c of n?.children ?? []) links(c, out); return out }
async function main() {
  const payload = await getPayload({ config })
  const latest: Record<string, any> = {}
  const slugOwner: Record<string, number> = {}
  for (const id of IDS) for (const l of LOCS) {
    const d: any = await payload.findByID({ collection: 'posts', id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as any }).catch(() => null)
    if (!d) stop(`#${id} introuvable`)
    for (const f of ['title', 'slug']) if (!d[f]) stop(`#${id} ${l} : ${f} vide`)
    if (!d.seo?.title || !d.seo?.description) stop(`#${id} ${l} : SEO incomplet`)
    if (!d.body?.root?.children?.length) stop(`#${id} ${l} : corps vide`)
    if (d.seo?.noindex) stop(`#${id} ${l} : noindex coché`)
    latest[id + l] = d
    const k = l + '/' + d.slug
    if (slugOwner[k] && slugOwner[k] !== id) stop(`slug en double ${k}`)
    slugOwner[k] = id
  }
  // posts déjà publiés hors lot
  const pub = await payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 1000, depth: 0, overrideAccess: true, locale: 'all' as any, pagination: false })
  const published = new Set<string>()
  for (const p of pub.docs as any[]) for (const l of LOCS) { const s = typeof p.slug === 'object' ? p.slug?.[l] : p.slug; if (s) published.add(l + '/' + s) }
  let total = 0, inBatch = 0, already = 0
  const broken: string[] = []
  for (const id of IDS) for (const l of LOCS) for (const u of links(latest[id + l].body.root)) {
    const m = u.match(/^\/(fr|en|ar)\/blog\/([^/?#]+)/)
    if (!m) continue
    total++
    const k = m[1] + '/' + decodeURIComponent(m[2])
    if (slugOwner[k]) inBatch++
    else if (published.has(k)) already++
    else broken.push(`#${id} ${l} → ${u}`)
  }
  console.log(`liens entre articles : ${total} (vers le lot : ${inBatch}, vers des articles déjà publiés : ${already}, non résolus : ${broken.length})`)
  if (broken.length) stop('liens non résolus :\n' + broken.join('\n'))
  for (const id of IDS) console.log(`#${id} prêt : ${LOCS.map((l) => l + ' /' + l + '/blog/' + latest[id + l].slug).join(' | ')}`)
  if (APPLY && (process.env.LINKS_AUTO_REBUILD !== 'off' || process.env.INDEXATION_AUTO_SCAN !== 'off')) stop('lancer avec LINKS_AUTO_REBUILD=off et INDEXATION_AUTO_SCAN=off')
  if (APPLY && process.env.NODE_ENV === 'production' && !process.env.FINAL_REVALIDATE_URL && process.env.ALLOW_NO_REVALIDATE !== '1') stop('indiquer FINAL_REVALIDATE_URL (ex. http://hooked-production-app-1:3000) ou ALLOW_NO_REVALIDATE=1 (test)')
  if (!APPLY) { console.log('MODE CONTRÔLE : rien publié'); process.exit(0) }
  const snap: any = {}
  for (const id of IDS) snap[id] = await payload.findByID({ collection: 'posts', id, draft: false, depth: 0, overrideAccess: true, locale: 'all' as any })
  fs.writeFileSync('/out/avant-publication-' + Date.now() + '.json', JSON.stringify(snap))
  const t0 = Date.now()
  for (const id of IDS) for (const l of LOCS) {
    const { id: _i, createdAt: _c, updatedAt: _u, _status: _s, ...data } = latest[id + l]
    await payload.update({ collection: 'posts', id, locale: l, draft: false, overrideAccess: true, data: { ...data, _status: 'published' } as any })
    if (l === 'ar') console.log(`#${id} publié (${Math.round((Date.now() - t0) / 1000)} s)`)
  }
  console.log(`fenêtre de publication : ${Math.round((Date.now() - t0) / 1000)} s`)
  let ok = true
  for (const id of IDS) for (const l of LOCS) {
    const p: any = await payload.findByID({ collection: 'posts', id, locale: l, draft: false, depth: 0, overrideAccess: true, fallbackLocale: false as any })
    const d = latest[id + l]
    const same = p._status === 'published' && p.title === d.title && p.slug === d.slug && JSON.stringify(p.body) === JSON.stringify(d.body)
    if (!same) { ok = false; console.log(`✘ #${id} ${l} : version publiée différente de la version préparée`) }
  }
  console.log(ok ? 'contrôle des versions publiées : OK' : 'contrôle des versions publiées : ÉCARTS')
  const r0 = Date.now()
  const r = await rebuildLinks(payload).catch((e: Error) => ({ error: e.message }))
  console.log(`maillage recalculé (${Math.round((Date.now() - r0) / 1000)} s) :`, JSON.stringify(r))
  // Une seule revalidation, vers l'application réelle (pendant le lot, les revalidations échouent immédiatement : --add-host app:127.0.0.1)
  if (process.env.FINAL_REVALIDATE_URL) process.env.INTERNAL_APP_URL = process.env.FINAL_REVALIDATE_URL
  console.log('revalidation du site :', await revalidateAll())
  console.log(ok ? `FIN OK : ${IDS.length} articles publiés (FR, EN, AR)` : 'FIN AVEC ÉCARTS : voir ci-dessus')
  process.exit(ok ? 0 : 1)
}
main().catch((e) => { console.error('ERREUR', e.message); process.exit(1) })
