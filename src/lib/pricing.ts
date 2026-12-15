import { cache } from 'react'
import { PRICING, pricingForSlug, type PricingDef } from '@/content/pricing'
import { getAllSlugs, getServices } from '@/lib/data'

/**
 * Pages tarifs : les définitions sont indexées par slug FR (stable d'une base à l'autre), et non par identifiant
 * numérique. Ces fonctions font la correspondance avec les services de la base courante.
 */

/** Services publiés ayant une page tarifs, dans l'ordre des définitions : identifiant → définition. */
export const getPricingIndex = cache(async (): Promise<Map<number, PricingDef>> => {
  const bySlug = new Map((await getServices('fr')).map((s) => [s.slug, s.id]))
  const index = new Map<number, PricingDef>()
  for (const def of PRICING) {
    const id = bySlug.get(def.service)
    if (id) index.set(id, def)
  }
  return index
})

/** Définition tarifaire d'un service (brouillon compris en prévisualisation). */
export async function pricingForService(id: number, preview = false): Promise<PricingDef | undefined> {
  const slugs = await getAllSlugs('services', id, preview)
  return pricingForSlug(typeof slugs === 'object' && slugs ? slugs.fr : null)
}
