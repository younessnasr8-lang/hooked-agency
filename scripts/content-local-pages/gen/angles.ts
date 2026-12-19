import type { Loc } from '../types'
import { CITIES, type CityKey } from './cities'
import { ANGLES_1 } from './angles-1'
import { ANGLES_2 } from './angles-2'
import { ANGLES_3 } from './angles-3'

/** Huit paragraphes par langue, dans l'ordre de CITIES ; '' = page déjà publiée ou rédigée à la main. */
export type Angles = Record<string, Record<Loc, string[]>>
const ALL: Angles = { ...ANGLES_1, ...ANGLES_2, ...ANGLES_3 }

export function angle(service: string, city: CityKey, l: Loc): string {
  const list = ALL[service]?.[l]
  if (!list || list.length !== CITIES.length) throw new Error(`angles ${service} ${l} : ${list?.length ?? 0} textes au lieu de ${CITIES.length}`)
  return list[CITIES.findIndex((c) => c.key === city)]
}
