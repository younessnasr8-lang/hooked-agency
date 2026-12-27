import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'node:fs'
// Activation PUBLIQUE des fourchettes tarifaires 2027 (services.pricing.rangesValidated = true).
// N'exécuter qu'après validation écrite de la grille. Simulation par défaut ; --apply pour activer ; --revert pour désactiver.
// Effet : les pages tarifs (/fr/tarifs/…, /en/pricing/…, /ar/الاسعار/…) et la section tarifs des pages services
// affichent les montants à la place de « Sur devis ». Aucun autre champ n'est modifié (vérifié après écriture).
type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const APPLY = process.argv.includes('--apply')
const REVERT = process.argv.includes('--revert')
// Services avec montants chiffrés ; 108, 120, 122 restent « Sur devis » (non activés).
const IDS = [101, 102, 103, 104, 105, 106, 109, 110, 111, 112, 113, 115, 116, 117, 118, 119, 121]
const PRICING_PATH: Record<Loc, string> = { fr: 'tarifs', en: 'pricing', ar: 'الاسعار' }
const flat = (o: any, p = '', out: Record<string, string> = {}) => {
  if (o && typeof o === 'object') for (const k of Object.keys(o)) flat(o[k], p ? `${p}.${k}` : k, out)
  else out[p] = JSON.stringify(o)
  return out
}
async function main() {
  const payload = await getPayload({ config })
  const before: Record<string, any> = {}
  for (const id of IDS) {
    const pub: any = await payload.findByID({ collection: 'services', id, draft: false, depth: 0, overrideAccess: true, locale: 'all' as any })
    const v = await payload.findVersions({ collection: 'services', where: { and: [{ parent: { equals: id } }, { latest: { equals: true } }] }, limit: 1, depth: 0, overrideAccess: true })
    const lastStatus = (v.docs[0] as any)?.version?._status
    if (pub._status !== 'published') throw new Error(`#${id} : service non publié`)
    if (lastStatus && lastStatus !== 'published') throw new Error(`#${id} : un brouillon non publié existe, arrêt (l'enregistrement le publierait)`)
    before[id] = pub
    const rangeArr = (l: Loc): any[] => { const r = pub.pricing?.ranges; return Array.isArray(r) ? r : (r?.[l] ?? []) }
    const ranges = (l: Loc) => rangeArr(l).map((r: any) => `${typeof r.label === 'object' ? r.label[l] : r.label} : ${typeof r.price === 'object' ? r.price[l] : r.price}`)
    if (!ranges('fr').length) throw new Error(`#${id} : aucune fourchette`)
    const slug = (l: Loc) => (typeof pub.slug === 'object' ? pub.slug[l] : pub.slug)
    console.log(`#${id} ${slug('fr')} | validé : ${pub.pricing?.rangesValidated} → ${!REVERT}`)
    for (const l of LOCS) console.log(`   ${l} /${l}/${slug(l)} + /${l}/${PRICING_PATH[l]}/${slug(l)} :: ${ranges(l).join(' ; ')}`)
  }
  const VERIFY = process.argv.find((a) => a.startsWith('--verify='))?.slice(9)
  if (VERIFY) Object.assign(before, JSON.parse(fs.readFileSync(VERIFY, 'utf8')))
  if (!APPLY && !VERIFY) { console.log(`MODE CONTRÔLE : rien écrit (${IDS.length} services : ${IDS.length * 3} pages services + pages tarifs existantes, 102 et 116 sans page tarifs)`); process.exit(0) }
  if (!VERIFY) fs.writeFileSync('/out/services-avant-activation-' + Date.now() + '.json', JSON.stringify(before))
  if (!VERIFY) for (const id of IDS) await payload.update({ collection: 'services', id, draft: false, overrideAccess: true, data: { pricing: { rangesValidated: !REVERT } } as any })
  let ok = true
  for (const id of IDS) {
    const after: any = await payload.findByID({ collection: 'services', id, draft: false, depth: 0, overrideAccess: true, locale: 'all' as any })
    // comparaison champ par champ (l'ordre des clés renvoyées par Payload peut varier : pas de JSON.stringify global)
    const A = flat(after), B = flat(before[id])
    const diffs = [...new Set([...Object.keys(A), ...Object.keys(B)])].filter((k) => A[k] !== B[k] && !/(^|\.)(updatedAt|createdAt)$/.test(k) && k !== 'pricing.rangesValidated')
    const same = diffs.length === 0
    if (!same) console.log(`   #${id} champs modifiés : ${diffs.slice(0, 8).join(', ')}`)
    const flag = after.pricing?.rangesValidated === !REVERT
    if (!same || !flag) { ok = false; console.log(`✘ #${id} : autres champs inchangés ${same}, drapeau ${after.pricing?.rangesValidated}`) }
  }
  console.log(ok ? `FIN OK : ${IDS.length} services ${REVERT ? 'repassés en « Sur devis »' : 'avec tarifs publics'}` : 'FIN AVEC ÉCARTS')
  process.exit(ok ? 0 : 1)
}
main().catch((e) => { console.error('ERREUR', e.message); process.exit(1) })
