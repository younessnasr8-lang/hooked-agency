import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'node:fs'
// Correction de l'incident du 27/12/2026 (staging) : publication involontaire des 16 articles.
// - 15 articles (#2, #4, #48–60) : retour au statut brouillon ; leur contenu reste la dernière version.
// - #41 : la version publiée reprend exactement le contenu d'avant l'incident (instantané), puis la version
//   brouillon (2 liens ajoutés) est réenregistrée comme dernière version brouillon.
// Simulation par défaut ; --apply pour écrire. --snap=/chemin/instantane.json
type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const APPLY = process.argv.includes('--apply')
const SNAP = (process.argv.find((a) => a.startsWith('--snap=')) || '').slice(7)
const DRAFTS = [2, 4, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60]
const SYS = new Set(['id', 'createdAt', 'updatedAt', '_status'])
const isLoc = (v: any) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0 && Object.keys(v).every((k) => k === 'fr' || k === 'en' || k === 'ar')
const loc = (v: any, l: Loc): any => isLoc(v) ? v[l] : Array.isArray(v) ? v.map((x) => loc(x, l)) : v && typeof v === 'object' && !('root' in v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, loc(x, l)])) : v
const pick = (doc: any, l: Loc) => Object.fromEntries(Object.entries(doc).filter(([k]) => !SYS.has(k)).map(([k, v]: any) => [k, loc(v, l)]))
async function main() {
  const payload = await getPayload({ config })
  const snap = JSON.parse(fs.readFileSync(SNAP, 'utf8'))
  for (const id of DRAFTS) if (snap[id]._status !== 'draft') throw new Error(`#${id} n'était pas brouillon dans l'instantané`)
  if (snap[41]._status !== 'published') throw new Error('#41 non publié dans l’instantané')
  for (const id of [...DRAFTS, 41]) {
    const cur: any = await payload.findByID({ collection: 'posts', id, draft: false, depth: 0, overrideAccess: true })
    console.log(`#${id} statut actuel : ${cur._status}`)
  }
  // contenu brouillon actuel de #41 (avec les 2 liens), par langue
  const d41: Record<string, any> = {}
  for (const l of LOCS) d41[l] = await payload.findByID({ collection: 'posts', id: 41, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as any })
  for (const l of LOCS) console.log(`#41 ${l} : brouillon actuel contient le lien = ${JSON.stringify(d41[l].body).includes('generer-leads-qualifies') || JSON.stringify(d41[l].body).includes('qualified-leads') || JSON.stringify(d41[l].body).includes('مؤهلين')}, instantané contient le lien = ${JSON.stringify(pick(snap[41], l).body).includes('/blog/generer-leads-qualifies-maroc')}`)
  if (!APPLY) { console.log('MODE CONTRÔLE : rien écrit'); process.exit(0) }
  for (const id of DRAFTS) await payload.update({ collection: 'posts', id, overrideAccess: true, data: { _status: 'draft' } as any })
  for (const l of LOCS) await payload.update({ collection: 'posts', id: 41, locale: l, draft: false, overrideAccess: true, data: { ...pick(snap[41], l), _status: 'published' } as any })
  for (const l of LOCS) { const { id: _i, createdAt: _c, updatedAt: _u, _status: _s, ...rest } = d41[l]; await payload.update({ collection: 'posts', id: 41, locale: l, draft: true, overrideAccess: true, data: rest as any }) }
  let ok = true
  for (const id of DRAFTS) { const p: any = await payload.findByID({ collection: 'posts', id, draft: false, depth: 0, overrideAccess: true }); if (p._status !== 'draft') { ok = false; console.log(`✘ #${id} statut ${p._status}`) } }
  for (const l of LOCS) {
    const pub: any = await payload.findByID({ collection: 'posts', id: 41, locale: l, draft: false, depth: 0, overrideAccess: true, fallbackLocale: false as any })
    const dr: any = await payload.findByID({ collection: 'posts', id: 41, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as any })
    const s = pick(snap[41], l)
    const pubOk = pub._status === 'published' && JSON.stringify(pub.body) === JSON.stringify(s.body) && pub.title === s.title && pub.slug === s.slug
    const drOk = JSON.stringify(dr.body) === JSON.stringify(d41[l].body)
    console.log(`#41 ${l} : publié = instantané ${pubOk} | brouillon avec liens ${drOk}`)
    ok = ok && pubOk && drOk
  }
  console.log(ok ? 'FIN OK' : 'FIN AVEC ÉCARTS')
  process.exit(ok ? 0 : 1)
}
main().catch((e) => { console.error('ERREUR', e.message); process.exit(1) })
