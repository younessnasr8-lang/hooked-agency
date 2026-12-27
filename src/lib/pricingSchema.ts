/**
 * Données structurées des pages tarifs : décrit exactement les fourchettes affichées (libellé et prix tels qu'ils
 * apparaissent à l'écran). Les montants min/max sont lus dans le texte affiché ; si un prix ne contient pas exactement
 * deux montants, l'offre est décrite par son texte seul, sans montant chiffré (aucune valeur déduite).
 */
export type PriceRange = { label: string; price: string }

const AMOUNT = /\d{1,3}(?:[\s\u00a0\u202f,.]\d{3})+|\d+/g
const MONTHLY = /mois|month|شهري/i

export function parseRange(price: string): { min: number; max: number; monthly: boolean } | null {
  const nums = (price.match(AMOUNT) ?? []).map((n) => Number(n.replace(/[^\d]/g, '')))
  if (nums.length !== 2 || !(nums[0] > 0) || !(nums[1] >= nums[0])) return null
  return { min: nums[0], max: nums[1], monthly: MONTHLY.test(price) }
}

export function rangeOffers(ranges: PriceRange[], url: string) {
  return ranges.map((r) => {
    const p = parseRange(r.price)
    return {
      '@type': 'Offer',
      name: r.label,
      description: `${r.label} : ${r.price}`,
      url,
      priceCurrency: 'MAD',
      ...(p
        ? {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              minPrice: p.min,
              maxPrice: p.max,
              priceCurrency: 'MAD',
              valueAddedTaxIncluded: false,
              ...(p.monthly
                ? { referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } }
                : {}),
            },
          }
        : {}),
    }
  })
}
