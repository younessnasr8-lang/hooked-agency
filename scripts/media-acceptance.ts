/**
 * Recette de la médiathèque (lot 15) — STAGING UNIQUEMENT. Crée des médias de test, vérifie chaque scénario,
 * puis supprime ces seuls médias de test. Refuse de s'exécuter si PHASE2_PRODUCTION est défini.
 *   npx tsx scripts/media-acceptance.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'
import { fillAutoAlt } from '../src/lib/media/hooks'

if (process.env.PHASE2_PRODUCTION) throw new Error('recette réservée au staging')
const results: [string, boolean, string][] = []
const check = (name: string, ok: boolean, detail = '') => results.push([name, ok, detail])
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function main() {
  const payload = await getPayload({ config })
  const created: number[] = []
  const stamp = Date.now()
  const svc = (await payload.find({ collection: 'services', limit: 1, depth: 0, where: { _status: { equals: 'published' } } })).docs[0]
  const city = (await payload.find({ collection: 'cities', limit: 1, depth: 0 })).docs[0]
  const up = async (data: Buffer, name: string, mimetype: string, extra: Record<string, unknown> = {}) => {
    const doc = await payload.create({ collection: 'media', data: { category: 'service-illustration', services: [svc.id], cities: [city.id], rights: 'own', ...extra } as never, file: { data, name, mimetype, size: data.length }, overrideAccess: true })
    created.push(doc.id as number)
    return doc as unknown as Record<string, any>
  }
  try {
    // 1 et 2 : JPEG / PNG → WebP compressé, métadonnées contextuelles en FR, EN, AR
    const jpg = await sharp({ create: { width: 3200, height: 1800, channels: 3, background: { r: 98, g: 54, b: 245 } } }).jpeg({ quality: 95 }).toBuffer()
    const a = await up(jpg, `recette-${stamp}.jpg`, 'image/jpeg')
    check('1. JPEG → WebP', a.mimeType === 'image/webp' && String(a.filename).endsWith('.webp'), `${a.filename} ${a.width}px, ${jpg.length} → ${a.filesize} octets`)
    check('1. largeur bornée', (a.width ?? 0) <= 2560, `${a.width}px`)
    check('1. tailles générées', Boolean(a.sizes?.card?.url && a.sizes?.hero?.url && a.sizes?.og?.url))
    const png = await sharp({ create: { width: 1200, height: 800, channels: 4, background: { r: 51, g: 52, b: 152, alpha: 1 } } }).png().toBuffer()
    const b = await up(png, `recette-${stamp}.png`, 'image/png')
    check('2. PNG optimisé', b.optimization?.status === 'done' || b.optimization?.status === 'skipped', `${b.optimization?.status} — ${b.optimization?.note}`)
    await fillAutoAlt(payload, a.id)
    for (const locale of ['fr', 'en', 'ar'] as const) {
      const d = (await payload.findByID({ collection: 'media', id: a.id, locale, depth: 0 })) as unknown as Record<string, any>
      check(`1. alt ${locale} contextuel`, Boolean(d.alt) && d.altOrigin === 'auto', String(d.alt))
    }
    // 7 : alt saisi à la main jamais remplacé
    await payload.update({ collection: 'media', id: b.id, locale: 'fr', data: { alt: 'Texte saisi à la main' } as never, overrideAccess: true })
    await fillAutoAlt(payload, b.id)
    const bm = (await payload.findByID({ collection: 'media', id: b.id, locale: 'fr', depth: 0 })) as unknown as Record<string, any>
    check('7. alt manuel conservé', bm.alt === 'Texte saisi à la main' && bm.altOrigin === 'manual', `${bm.alt} (${bm.altOrigin})`)
    // 3 : SVG conservé en vectoriel, SVG dangereux refusé
    const svg = Buffer.from('<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h10v10H0z" fill="#6236F5"/></svg>')
    const c = await up(svg, `recette-${stamp}.svg`, 'image/svg+xml', { category: 'logos' })
    check('3. SVG conservé', c.mimeType === 'image/svg+xml' && !String(c.filename).endsWith('.webp'), String(c.filename))
    let refused = ''
    try {
      await up(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>'), `recette-bad-${stamp}.svg`, 'image/svg+xml')
    } catch (e) {
      refused = (e as Error).message
    }
    check('3. SVG dangereux refusé', refused.includes('SVG refusé'), refused)
    // 4 : même image → pas de second stockage
    let dup = ''
    try {
      await up(jpg, `recette-copie-${stamp}.jpg`, 'image/jpeg')
    } catch (e) {
      dup = (e as Error).message
    }
    check('4. doublon refusé', dup.includes('déjà présente'), dup.slice(0, 120))
    // 8 : échec d'optimisation → original conservé, état « failed »
    let failure = ''
    try {
      const f = await up(Buffer.concat([png.subarray(0, 200), Buffer.alloc(64)]), `recette-corrompu-${stamp}.png`, 'image/png')
      failure = `${f.optimization?.status} — ${f.optimization?.note}`
    } catch (e) {
      failure = `refus du fichier corrompu : ${(e as Error).message.slice(0, 100)}`
    }
    check('8. échec maîtrisé (original conservé ou refus explicite, aucune erreur serveur)', /failed|refus/.test(failure), failure)
    await sleep(100)
  } finally {
    for (const id of created) await payload.delete({ collection: 'media', id, overrideAccess: true }).catch(() => {})
  }
  for (const [n, ok, d] of results) console.log(`${ok ? '✔' : '✘'} ${n}${d ? ` : ${d}` : ''}`)
  console.log(`médias de test supprimés : ${created.length}`)
  process.exit(results.every((r) => r[1]) ? 0 : 1)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
