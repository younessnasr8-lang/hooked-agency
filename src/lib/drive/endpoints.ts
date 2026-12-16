import type { Endpoint, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../../access/roles'
import { driveConfigured, driveRootId, driveSource, serviceAccountEmail } from './client'
import { importAsset, syncInventory } from './sync'

const json = (b: unknown, status = 200) => Response.json(b, { status, headers: { 'cache-control': 'no-store' } })
const role = (req: PayloadRequest, ...r: Role[]) => hasRole(req.user as { roles?: Role[] } | null, ...r)
let running = false

/** /api/drive-assets/… : état (équipe), inventaire et import (administrateurs). Aucun secret renvoyé. */
export const driveEndpoints: Endpoint[] = [
  {
    path: '/drive/status',
    method: 'get',
    handler: async (req) => {
      if (!role(req, 'admin', 'seo', 'editor')) return json({ error: 'Accès refusé' }, 403)
      const count = async (where: object) => (await req.payload.count({ collection: 'drive-assets', where: where as never, overrideAccess: true })).totalDocs
      return json({
        configured: driveConfigured(),
        rootConfigured: Boolean(driveRootId()),
        serviceAccount: serviceAccountEmail(),
        running,
        total: await count({}),
        imported: await count({ importStatus: { equals: 'imported' } }),
        changed: await count({ state: { equals: 'changed' } }),
        missing: await count({ state: { equals: 'missing' } }),
        sensitive: await count({ sensitive: { equals: true } }),
        pending: await count({ publication: { equals: 'pending' } }),
      })
    },
  },
  {
    path: '/drive/inventory',
    method: 'post',
    handler: async (req) => {
      if (!role(req, 'admin')) return json({ error: 'Réservé aux administrateurs' }, 403)
      const root = driveRootId()
      if (!driveConfigured() || !root) return json({ error: 'Google Drive non configuré (compte de service ou dossier)' }, 409)
      if (running) return json({ error: 'Synchronisation déjà en cours' }, 409)
      running = true
      try {
        return json({ ok: true, ...(await syncInventory(req.payload, driveSource, root)) })
      } catch (e) {
        return json({ error: (e as Error).message }, 502)
      } finally {
        running = false
      }
    },
  },
  {
    path: '/drive/import',
    method: 'post',
    handler: async (req) => {
      if (!role(req, 'admin')) return json({ error: 'Réservé aux administrateurs' }, 403)
      if (!driveConfigured()) return json({ error: 'Google Drive non configuré' }, 409)
      const body = (await req.json?.().catch(() => ({}))) as { ids?: unknown }
      const list = (Array.isArray(body?.ids) ? body.ids : []).map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 50)
      if (!list.length) return json({ error: 'Aucun fichier sélectionné (50 au plus par lot)' }, 400)
      const results = []
      for (const [i, id] of list.entries()) results.push(await importAsset(req.payload, driveSource, id, i + 1))
      return json({ ok: true, results })
    },
  },
]
