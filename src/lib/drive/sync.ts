import type { Payload } from 'payload'
import { classify, seoFilename } from './classify'
import type { DriveFile } from './client'

/**
 * Synchronisation incrémentale de l'inventaire Drive et import de versions optimisées.
 * - Inventaire : création des nouveaux fichiers, « modifié » si la somme de contrôle ou la date change, « disparu »
 *   pour ceux qui ne sont plus dans le dossier (signalé, jamais supprimé). Les décisions humaines (classement,
 *   publication, projet) ne sont jamais écrasées.
 * - Import : images et aperçus de PDF seulement, en WebP optimisé (médiathèque : doublons refusés par empreinte),
 *   toujours « en attente de vérification ». Vidéos et originaux restent dans le Drive.
 * Le contenu des fichiers est une donnée : rien n'est exécuté ni interprété.
 */
export type DriveSource = {
  walk: (rootId: string) => Promise<(DriveFile & { folderPath: string })[]>
  download: (id: string, maxBytes: number) => Promise<Buffer>
  preview: (f: DriveFile, width?: number) => Promise<Buffer | null>
}

export const MAX_IMAGE_BYTES = 40 * 1024 * 1024

type Asset = Record<string, any>

export async function syncInventory(payload: Payload, source: DriveSource, rootId: string, now = new Date()) {
  const files = await source.walk(rootId)
  const stats = { seen: files.length, created: 0, changed: 0, unchanged: 0, missing: 0, duplicates: 0 }
  const seen = new Set<string>()
  const checksums = new Map<string, string>()
  for (const f of files) {
    seen.add(f.id)
    const existing = (await payload.find({ collection: 'drive-assets', where: { driveId: { equals: f.id } }, limit: 1, depth: 0, overrideAccess: true })).docs[0] as Asset | undefined
    const facts = {
      name: f.name.slice(0, 300),
      folderPath: f.folderPath.slice(0, 500),
      parentId: f.parents?.[0] ?? null,
      mimeType: f.mimeType,
      size: f.size ? Number(f.size) : null,
      checksum: f.md5Checksum ?? null,
      modifiedTime: f.modifiedTime ?? null,
      lastSeenAt: now.toISOString(),
    }
    if (f.md5Checksum) {
      const twin = checksums.get(f.md5Checksum)
      if (twin) stats.duplicates++
      else checksums.set(f.md5Checksum, f.id)
    }
    if (!existing) {
      const c = classify(f)
      await payload.create({
        collection: 'drive-assets',
        data: {
          driveId: f.id,
          ...facts,
          state: 'new',
          kind: c.kind,
          classificationNote: c.reason,
          uncertain: true,
          suggestedProject: c.suggestedProject,
          sensitive: c.sensitive,
          importStatus: c.importable === 'none' ? 'skipped' : 'none',
          importNote: c.importable === 'none' ? 'reste dans le Drive' : null,
          publication: 'pending',
        } as never,
        overrideAccess: true,
      })
      stats.created++
      continue
    }
    const changed = (facts.checksum && existing.checksum && facts.checksum !== existing.checksum) || (facts.modifiedTime && existing.modifiedTime && new Date(facts.modifiedTime).getTime() !== new Date(existing.modifiedTime).getTime())
    const state = changed ? 'changed' : existing.state === 'changed' ? 'changed' : 'unchanged'
    if (changed) stats.changed++
    else stats.unchanged++
    await payload.update({ collection: 'drive-assets', id: existing.id, data: { ...facts, state } as never, overrideAccess: true })
  }
  // Fichiers disparus du dossier : signalés, jamais supprimés (les médias importés restent en place).
  let page = 1
  for (;;) {
    const r = await payload.find({ collection: 'drive-assets', where: { state: { not_equals: 'missing' } }, limit: 200, page, depth: 0, overrideAccess: true, select: { driveId: true } as never })
    for (const d of r.docs as Asset[]) {
      if (!seen.has(d.driveId)) {
        await payload.update({ collection: 'drive-assets', id: d.id, data: { state: 'missing' } as never, overrideAccess: true })
        stats.missing++
      }
    }
    if (!r.hasNextPage) break
    page++
  }
  return stats
}

const CATEGORY: Record<string, string> = { branding: 'work', photo: 'work', creative: 'work', screenshot: 'work', performance: 'other', pdf: 'work' }

/** Importe une version optimisée d'un fichier inventorié (image ou aperçu de PDF). Idempotent. */
export async function importAsset(payload: Payload, source: DriveSource, assetId: number, index = 1) {
  const a = (await payload.findByID({ collection: 'drive-assets', id: assetId, depth: 0, overrideAccess: true })) as Asset
  if (a.media && a.importStatus === 'imported' && a.state !== 'changed') return { id: assetId, status: 'already', media: a.media }
  const c = classify({ name: a.name, mimeType: a.mimeType, folderPath: a.folderPath ?? '' })
  const kind = a.kind ?? c.kind
  let data: Buffer | null = null
  let mimetype = a.mimeType as string
  try {
    if (c.importable === 'image') data = await source.download(a.driveId, MAX_IMAGE_BYTES)
    else if (c.importable === 'preview') {
      data = await source.preview({ id: a.driveId, name: a.name, mimeType: a.mimeType, thumbnailLink: await thumbLink(source, a) }, 1600)
      mimetype = 'image/png'
    }
  } catch (e) {
    await payload.update({ collection: 'drive-assets', id: assetId, data: { importStatus: 'failed', importNote: (e as Error).message.slice(0, 200) } as never, overrideAccess: true })
    return { id: assetId, status: 'failed', note: (e as Error).message }
  }
  if (!data) {
    await payload.update({ collection: 'drive-assets', id: assetId, data: { importStatus: 'skipped', importNote: 'aucune version importable (reste dans le Drive)' } as never, overrideAccess: true })
    return { id: assetId, status: 'skipped' }
  }
  const name = seoFilename({ ...c, kind, suggestedProject: a.suggestedProject ?? c.suggestedProject }, a.folderPath ?? '', index, mimetype === 'image/png' ? 'png' : (a.name.split('.').pop() || 'jpg').toLowerCase())
  let mediaId: number | undefined
  let note = ''
  try {
    const m = await payload.create({
      collection: 'media',
      data: {
        category: CATEGORY[kind] ?? 'other',
        publication: 'pending',
        sensitive: Boolean(a.sensitive),
        services: ids(a.services),
        sectors: ids(a.sectors),
        cities: ids(a.cities),
        source: { origin: 'drive', driveFileId: a.driveId, driveFolder: a.folderPath, originalName: a.name, driveModifiedTime: a.modifiedTime, driveChecksum: a.checksum },
      } as never,
      file: { data, name, mimetype, size: data.length },
      overrideAccess: true,
    })
    mediaId = m.id as number
  } catch (e) {
    const dup = /n° (\d+)/.exec((e as Error).message)
    if (!dup) {
      await payload.update({ collection: 'drive-assets', id: assetId, data: { importStatus: 'failed', importNote: (e as Error).message.slice(0, 200) } as never, overrideAccess: true })
      return { id: assetId, status: 'failed', note: (e as Error).message }
    }
    mediaId = Number(dup[1])
    note = `doublon : média n° ${mediaId} réutilisé`
  } finally {
    data = null
  }
  const media = (await payload.findByID({ collection: 'media', id: mediaId!, depth: 0, overrideAccess: true })) as Asset
  await payload.update({
    collection: 'drive-assets',
    id: assetId,
    data: { media: mediaId, importStatus: 'imported', importedAt: new Date().toISOString(), importNote: note || null, optimizedBytes: media.filesize ?? null, state: a.state === 'changed' ? 'unchanged' : a.state } as never,
    overrideAccess: true,
  })
  return { id: assetId, status: note ? 'duplicate' : 'imported', media: mediaId }
}

async function thumbLink(source: DriveSource & { meta?: (id: string) => Promise<DriveFile> }, a: Asset): Promise<string | undefined> {
  return source.meta ? (await source.meta(a.driveId)).thumbnailLink : undefined
}

const ids = (v: unknown): number[] => (Array.isArray(v) ? v : []).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x))).filter(Boolean)
