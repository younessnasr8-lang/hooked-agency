import type { Locale } from '../i18n/config'

/**
 * Textes du site publiés depuis le dashboard (global « ui-texts »), gardés en mémoire côté serveur.
 * Chargés au début de chaque rendu (loadSiteConfig) ; rafraîchis après une publication (hook) ou au plus tard
 * toutes les 30 s (plusieurs processus). Aucun import du CMS ici : évite les dépendances circulaires.
 */
type Entry = { data: Record<string, unknown>; version: number; at: number }
const store = new Map<Locale, Entry>()
let version = 1
const TTL = 30_000

export const getUiOverrides = (locale: Locale): Entry | undefined => store.get(locale)

export function resetUiTexts() {
  store.clear()
  version++
}

export async function loadUiTexts(locale: Locale, loader: () => Promise<Record<string, unknown> | null>) {
  const cur = store.get(locale)
  if (cur && Date.now() - cur.at < TTL) return
  try {
    const data = (await loader()) ?? {}
    store.set(locale, { data, version: ++version, at: Date.now() })
  } catch {
    // base indisponible (build, incident) : les textes par défaut restent affichés
  }
}
