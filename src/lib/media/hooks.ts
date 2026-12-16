import { APIError, type CollectionAfterChangeHook, type CollectionBeforeChangeHook, type CollectionBeforeOperationHook, type Payload, type PayloadRequest } from 'payload'
import { locales, type Locale } from '@/i18n/config'
import { autoAlt } from './metadata'
import { normalizeSettings, optimizeUpload, sha256, type MediaSettings } from './optimize'

type UploadFile = { data: Buffer; mimetype: string; name: string; size: number }
type Ctx = { mediaAuto?: boolean; mediaOpt?: Record<string, unknown>; mediaHash?: string }

export async function mediaSettings(payload: Payload): Promise<MediaSettings> {
  try {
    return normalizeSettings((await payload.findGlobal({ slug: 'media-settings' as never, depth: 0, overrideAccess: true })) as never)
  } catch {
    return normalizeSettings(null)
  }
}

/**
 * Avant création ou remplacement du fichier : refus des doublons (même contenu), assainissement des SVG,
 * conversion WebP et réduction selon les réglages. Un échec d'optimisation conserve l'original.
 */
export const mediaBeforeOperation: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (operation !== 'create' && operation !== 'update') return args
  const file = (req as PayloadRequest & { file?: UploadFile }).file
  if (!file?.data?.length) return args
  const ctx = req.context as Ctx
  const hash = sha256(file.data)
  const id = (args as { id?: number | string }).id
  const dup = await req.payload.find({
    collection: 'media',
    where: { and: [{ contentHash: { equals: hash } }, ...(id ? [{ id: { not_equals: id } }] : [])] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    select: { filename: true } as never,
  })
  const twin = dup.docs[0] as unknown as { id: number; filename?: string } | undefined
  if (twin)
    throw new APIError(`Image déjà présente dans la médiathèque (média n° ${twin.id}, ${twin.filename ?? ''}) : réutilisez-la plutôt que de la téléverser à nouveau.`, 409, null, true)
  let r
  try {
    r = await optimizeUpload(file, await mediaSettings(req.payload))
  } catch (e) {
    // SVG dangereux ou fichier illisible : refus explicite
    throw new APIError((e as Error).message, 400, null, true)
  }
  file.data = r.data
  file.mimetype = r.mimetype
  file.name = r.name
  file.size = r.data.length
  ctx.mediaHash = hash
  ctx.mediaOpt = { status: r.status, originalBytes: r.originalBytes, storedBytes: r.storedBytes, note: r.note, processedAt: new Date().toISOString() }
  if (r.status === 'failed') req.payload.logger.warn(`médiathèque : ${r.note}`)
  return args
}

/** Empreinte, état de l'optimisation et origine du texte alternatif (manuel dès qu'une personne le saisit). */
export const mediaBeforeChange: CollectionBeforeChangeHook = ({ data, req, originalDoc, operation }) => {
  const ctx = req.context as Ctx
  if (ctx.mediaAuto) return data
  if (ctx.mediaHash) data.contentHash = ctx.mediaHash
  if (ctx.mediaOpt) data.optimization = { ...(originalDoc?.optimization ?? {}), ...ctx.mediaOpt, attempts: Number(originalDoc?.optimization?.attempts ?? 0) + 1 }
  const alt = typeof data.alt === 'string' ? data.alt.trim() : ''
  if (alt && (operation === 'create' || alt !== (originalDoc?.alt ?? '').trim())) data.altOrigin = 'manual'
  else if (!alt) data.altOrigin = 'auto'
  return data
}

const ids = (v: unknown): number[] =>
  Array.isArray(v) ? v.map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : (x as number))).filter(Boolean) : []

async function names(payload: Payload, collection: 'services' | 'cities' | 'sectors', list: number[], locale: Locale, field: 'title' | 'name') {
  if (!list.length) return []
  const r = await payload.find({ collection, where: { id: { in: list } }, locale, depth: 0, limit: list.length, overrideAccess: true, select: { [field]: true } as never })
  return (r.docs as Record<string, unknown>[]).map((d) => String(d[field] ?? '')).filter(Boolean)
}

/** Complète le texte alternatif manquant (ou automatique) dans chaque langue ; jamais un texte saisi à la main. */
export async function fillAutoAlt(payload: Payload, id: number) {
  const s = await mediaSettings(payload)
  if (!s.autoMetadata) return 0
  let n = 0
  for (const locale of locales) {
    const d = (await payload.findByID({ collection: 'media', id, locale, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as unknown as Record<string, unknown>
    const cur = String(d.alt ?? '').trim()
    if (cur && d.altOrigin !== 'auto') continue
    const alt = autoAlt(locale, {
      category: d.category as string,
      services: await names(payload, 'services', ids(d.services), locale, 'title'),
      cities: await names(payload, 'cities', ids(d.cities), locale, 'name'),
      sectors: await names(payload, 'sectors', ids(d.sectors), locale, 'name'),
    })
    if (alt === cur && d.altOrigin === 'auto') continue
    await payload.update({ collection: 'media', id, locale, data: { alt, altOrigin: 'auto' } as never, overrideAccess: true, context: { mediaAuto: true } })
    n++
  }
  return n
}

/**
 * Génération après validation de la transaction (requête distincte : le fichier téléversé n'est jamais retraité).
 * Deux tentatives ; ce qui manquerait encore est complété par l'optimisation en masse de Hooked OS.
 */
export const mediaAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  if ((req.context as Ctx).mediaAuto) return doc
  const payload = req.payload
  const run = (attempt: number) =>
    setTimeout(() => {
      fillAutoAlt(payload, doc.id).catch((e: Error) => {
        if (attempt < 2) run(attempt + 1)
        else payload.logger.warn(`médiathèque : métadonnées automatiques non générées pour le média ${doc.id} (${e.message})`)
      })
    }, attempt * 3000)
  run(1)
  return doc
}
