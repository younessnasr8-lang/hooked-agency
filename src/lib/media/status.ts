import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Endpoint, Payload } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { locales } from '@/i18n/config'
import { fillAutoAlt, mediaSettings } from './hooks'
import { sha256 } from './optimize'

const MEDIA_DIR = path.resolve(process.cwd(), 'media')
type Row = { id: number; filename?: string; mimeType?: string; filesize?: number; contentHash?: string; optimization?: { status?: string; originalBytes?: number; storedBytes?: number; note?: string } }

/** État de la médiathèque pour le tableau de bord Hooked OS (lecture seule). */
export async function mediaStatus(payload: Payload) {
  const all = (await payload.find({ collection: 'media', limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { filename: true, mimeType: true, filesize: true, contentHash: true, optimization: true } as never })).docs as unknown as Row[]
  const byMime: Record<string, { count: number; bytes: number }> = {}
  const byStatus: Record<string, number> = { done: 0, skipped: 0, failed: 0, none: 0 }
  let original = 0
  let stored = 0
  const hashes = new Map<string, number[]>()
  for (const m of all) {
    const k = m.mimeType ?? '?'
    byMime[k] = { count: (byMime[k]?.count ?? 0) + 1, bytes: (byMime[k]?.bytes ?? 0) + (m.filesize ?? 0) }
    byStatus[m.optimization?.status ?? 'none']++
    stored += m.filesize ?? 0
    original += m.optimization?.originalBytes ?? m.filesize ?? 0
    if (m.contentHash) hashes.set(m.contentHash, [...(hashes.get(m.contentHash) ?? []), m.id])
  }
  const alt: Record<string, { missing: number; auto: number; manual: number }> = {}
  for (const locale of locales) {
    const r = (await payload.find({ collection: 'media', locale, fallbackLocale: false as never, limit: 0, pagination: false, depth: 0, overrideAccess: true, select: { alt: true, altOrigin: true } as never })).docs as unknown as { alt?: string; altOrigin?: string }[]
    alt[locale] = {
      missing: r.filter((d) => !String(d.alt ?? '').trim()).length,
      auto: r.filter((d) => String(d.alt ?? '').trim() && d.altOrigin === 'auto').length,
      manual: r.filter((d) => String(d.alt ?? '').trim() && d.altOrigin !== 'auto').length,
    }
  }
  return {
    total: all.length,
    byMime,
    byStatus,
    bytes: { original, stored },
    duplicates: [...hashes.values()].filter((v) => v.length > 1),
    withoutHash: all.filter((m) => !m.contentHash).length,
    failed: all.filter((m) => m.optimization?.status === 'failed').map((m) => ({ id: m.id, filename: m.filename, note: m.optimization?.note })),
    alt,
    settings: await mediaSettings(payload),
  }
}

/**
 * Optimisation en masse, par lots de 25, séquentielle (faible charge pour le VPS). Pour chaque média non encore traité :
 * empreinte du fichier stocké (détection des doublons), état et poids consignés, texte alternatif manquant complété.
 * Les fichiers existants ne sont jamais réécrits (URL et relations conservées) ; aucun média n'est supprimé.
 */
export async function mediaBulk(payload: Payload, limit: number) {
  const r = await payload.find({ collection: 'media', where: { or: [{ contentHash: { exists: false } }, { 'optimization.status': { exists: false } }, { 'optimization.status': { equals: 'failed' } }] }, limit, depth: 0, overrideAccess: true, sort: 'id' })
  let processed = 0
  let failures = 0
  const missing: number[] = []
  let alts = 0
  for (const m of r.docs as unknown as Row[]) {
    try {
      const data = await readFile(path.join(MEDIA_DIR, path.basename(m.filename ?? '')))
      const keep = m.optimization?.status === 'done'
      await payload.update({
        collection: 'media',
        id: m.id,
        data: {
          contentHash: m.contentHash || sha256(data),
          optimization: keep
            ? m.optimization
            : { status: 'skipped', originalBytes: m.filesize ?? data.length, storedBytes: data.length, note: 'média existant : fichier et URL conservés (déjà en WebP à l’import)', processedAt: new Date().toISOString() },
        } as never,
        overrideAccess: true,
        context: { mediaAuto: true },
      })
      alts += await fillAutoAlt(payload, m.id)
      processed++
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') {
        // Fichier absent du stockage : signalé (à téléverser de nouveau), rien n'est supprimé
        missing.push(m.id)
        await payload
          .update({ collection: 'media', id: m.id, data: { optimization: { status: 'failed', note: 'fichier absent du stockage : à téléverser de nouveau', processedAt: new Date().toISOString() } } as never, overrideAccess: true, context: { mediaAuto: true } })
          .catch(() => {})
        continue
      }
      failures++
      payload.logger.warn(`médiathèque (masse) : média ${m.id} non traité (${(e as Error).message})`)
    }
    await new Promise((res) => setTimeout(res, 50))
  }
  return { processed, failures, missing, alts, remaining: Math.max(0, r.totalDocs - processed - missing.length) }
}

let running = false
export const mediaEndpoints: Endpoint[] = [
  {
    path: '/os/media/status',
    method: 'get',
    handler: async (req) => {
      if (!hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
      return Response.json(await mediaStatus(req.payload), { headers: { 'cache-control': 'no-store' } })
    },
  },
  {
    path: '/os/media/optimize',
    method: 'post',
    handler: async (req) => {
      if (!hasRole(req.user as { roles?: Role[] } | null, 'admin')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
      if (running) return Response.json({ error: 'Un traitement est déjà en cours' }, { status: 409 })
      running = true
      try {
        const limit = Math.min(50, Math.max(1, Number(req.searchParams.get('limit')) || 25))
        return Response.json(await mediaBulk(req.payload, limit), { headers: { 'cache-control': 'no-store' } })
      } finally {
        running = false
      }
    },
  },
]
