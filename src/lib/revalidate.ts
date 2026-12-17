import { createHmac, timingSafeEqual } from 'node:crypto'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Endpoint, GlobalAfterChangeHook } from 'payload'

/**
 * Invalidation du cache des pages publiques après une modification dans le CMS.
 *
 * Dans une requête Next (Hooked OS, API), revalidatePath expire immédiatement les pages : la requête suivante est
 * recalculée, aucune version périmée n'est servie. Hors requête Next (scripts d'import, tâches, traitements différés
 * comme la propagation des droits aux médias), revalidatePath n'a pas de contexte et lève une erreur : on appelle
 * alors l'endpoint interne authentifié, qui exécute la même invalidation dans le serveur Next. Sans cela, une page
 * retirée pouvait être servie une dernière fois depuis le cache (constaté le 17/12/2026).
 */
const TOKEN_CONTEXT = 'hooked-revalidate-v1'
const token = () => createHmac('sha256', process.env.PAYLOAD_SECRET ?? '').update(TOKEN_CONTEXT).digest('hex')
const TARGETS = () => [process.env.INTERNAL_APP_URL, `http://127.0.0.1:${process.env.PORT || 3000}`, 'http://app:3000'].filter(Boolean) as string[]

async function revalidateInNext(): Promise<boolean> {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
    return true
  } catch {
    return false
  }
}

async function revalidateViaEndpoint(): Promise<boolean> {
  if (!process.env.PAYLOAD_SECRET) return false
  for (const base of TARGETS()) {
    try {
      const r = await fetch(`${base}/api/internal/revalidate`, { method: 'POST', headers: { 'x-hooked-revalidate': token() }, signal: AbortSignal.timeout(5000) })
      if (r.ok) return true
    } catch {
      // cible suivante
    }
  }
  return false
}

export async function revalidateAll(): Promise<boolean> {
  if (await revalidateInNext()) return true
  const ok = await revalidateViaEndpoint()
  if (!ok && process.env.NODE_ENV === 'production') console.warn('[revalidate] invalidation impossible hors requête Next (endpoint interne injoignable)')
  return ok
}

/** POST /api/internal/revalidate : jeton dérivé du secret du serveur (jamais exposé), aucun paramètre. */
export const revalidateEndpoint: Endpoint = {
  path: '/internal/revalidate',
  method: 'post',
  handler: async (req) => {
    const got = Buffer.from(String(req.headers.get('x-hooked-revalidate') ?? ''))
    const want = Buffer.from(token())
    if (!process.env.PAYLOAD_SECRET || got.length !== want.length || !timingSafeEqual(got, want)) return Response.json({ error: 'forbidden' }, { status: 403 })
    const ok = await revalidateInNext()
    return Response.json({ ok }, { status: ok ? 200 : 500 })
  },
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc }) => {
  await revalidateAll()
  return doc
}
export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  await revalidateAll()
  return doc
}
export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc }) => {
  await revalidateAll()
  return doc
}
