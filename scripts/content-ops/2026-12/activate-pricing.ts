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
async function main() {
  const payload = await getPayload({ config })
  const before: Record<string, any> = {}
  for (const id of IDS) {
    const pub: any = await payload.findByID({ collection: 'services', id, draft: false, depth: 0, overrideAccess: true, locale: 'all' as any })
    const lat: any = await payload.findByID({ collection: 'services', id, draft: true, depth: 0, overrideAccess: true, locale: 'all' as any })
    if (pub._status !== 'published') throw new Error(`#${id} : service non publié`)
    if (JSON.stringify(lat) !== JSON.stringify(pub)) throw new Error(`#${id} : un brouillon non publié existe, arrêt (l'enregistrement le publierait)`)
    before[id] = pub
    const ranges = (l: Loc) => (pub.pricing?.ranges ?? []).map((r: any) => `${typeof r.label === 'object' ? r.label[l] : r.label} : ${typeof r.price === 'object' ? r.price[l] : r.price}`)
    if (!ranges('fr').length) throw new Error(`#${id} : aucune fourchette`)
    const slug = (l: Loc) => (typeof pub.slug === 'object' ? pub.slug[l] : pub.slug)
    console.log(`#${id} ${slug('fr')} | validé : ${pub.pricing?.rangesValidated} → ${!REVERT}`)
    for (const l of LOCS) console.log(`   ${l} /${l}/${slug(l)} + /${l}/${PRICING_PATH[l]}/${slug(l)} :: ${ranges(l).join(' ; ')}`)
  }
  if (!APPLY) { console.log(`MODE CONTRÔLE : rien écrit (${IDS.length} services, ${IDS.length * 6} pages concernées)`); process.exit(0) }
  fs.writeFileSync('/out/services-avant-activation-' + Date.now() + '.json', JSON.stringify(before))
  for (const id of IDS) await payload.update({ collection: 'services', id, draft: false, overrideAccess: true, data: { pricing: { rangesValidated: !REVERT } } as any })
  let ok = true
  for (const id of IDS) {
    const after: any = await payload.findByID({ collection: 'services', id, draft: false, depth: 0, overrideAccess: true, locale: 'all' as any })
    const strip = (d: any) => { const { updatedAt: _u, pricing, ...rest } = d; const { rangesValidated: _r, ...p } = pricing ?? {}; return JSON.stringify({ ...rest, pricing: p }) }
    const same = strip(after) === strip(before[id])
    const flag = after.pricing?.rangesValidated === !REVERT
    if (!same || !flag) { ok = false; console.log(`✘ #${id} : autres champs inchangés ${same}, drapeau ${after.pricing?.rangesValidated}`) }
  }
  console.log(ok ? `FIN OK : ${IDS.length} services ${REVERT ? 'repassés en « Sur devis »' : 'avec tarifs publics'}` : 'FIN AVEC ÉCARTS')
  process.exit(ok ? 0 : 1)
}
main().catch((e) => { console.error('ERREUR', e.message); process.exit(1) })
