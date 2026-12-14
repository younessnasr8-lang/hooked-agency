'use client'

import { useCallback, useEffect, useState } from 'react'

/**
 * Préférences d'interface de Hooked OS (favoris, récents, groupes ouverts, menu replié) : stockées dans le navigateur,
 * propres à chaque poste. Aucune donnée métier ni personnelle n'y est écrite (seulement des identifiants d'entrées).
 */
const KEY = (name: string) => `hk-os:${name}`

export function readPref<T>(name: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(KEY(name))
    return raw == null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function writePref(name: string, value: unknown) {
  try {
    window.localStorage.setItem(KEY(name), JSON.stringify(value))
    window.dispatchEvent(new CustomEvent('hk-os-pref', { detail: name }))
  } catch {
    /* stockage indisponible (navigation privée) : préférence non mémorisée */
  }
}

export function addRecent(id: string, max = 8): string[] {
  const next = [id, ...readPref<string[]>('recents', []).filter((r) => r !== id)].slice(0, max)
  writePref('recents', next)
  return next
}

/** État synchronisé avec le stockage local (et entre composants de la page). */
export function useOsPref<T>(name: string, fallback: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(fallback)
  useEffect(() => {
    setValue(readPref(name, fallback))
    const on = (e: Event) => {
      if ((e as CustomEvent).detail === name) setValue(readPref(name, fallback))
    }
    window.addEventListener('hk-os-pref', on)
    return () => window.removeEventListener('hk-os-pref', on)
  }, [name]) // eslint-disable-line react-hooks/exhaustive-deps
  const set = useCallback(
    (v: T) => {
      setValue(v)
      writePref(name, v)
    },
    [name],
  )
  return [value, set]
}
