/**
 * Cache mémoire de la configuration de tracking (30 s) : une lecture en base au plus toutes les 30 s par processus,
 * vidé immédiatement par les hooks de modification (intégrations, scripts, événements, réglages).
 */
type Entry<T> = { at: number; value: T }
const store = new Map<string, Entry<unknown>>()
export const TRACKING_TTL_MS = 30_000

export async function cached<T>(key: string, load: () => Promise<T>, ttl = TRACKING_TTL_MS): Promise<T> {
  const e = store.get(key) as Entry<T> | undefined
  if (e && Date.now() - e.at < ttl) return e.value
  const value = await load()
  store.set(key, { at: Date.now(), value })
  return value
}

export function invalidateTrackingCache() {
  store.clear()
}
