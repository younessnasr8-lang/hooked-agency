import type { Access, Field, Where } from 'payload'

export const PUBLICATION_OPTIONS = [
  { label: 'En attente de vérification', value: 'pending' },
  { label: 'Publication autorisée', value: 'authorized' },
  { label: 'Publication restreinte', value: 'restricted' },
  { label: 'Publication refusée', value: 'refused' },
]

/**
 * Droits de publication d'un contenu client (portfolio, vidéos) : propriété du travail confirmée, autorisation du
 * client, consentements pour les contenus sensibles. Rien n'est public tant que les trois conditions ne sont pas
 * remplies. Modifiable à l'unité ou en masse (sélection multiple → Modifier) dans Hooked OS.
 */
export const publicationFields = (defaultValue: 'pending' | 'authorized' = 'pending'): Field[] => [
  {
    name: 'publication',
    type: 'select',
    defaultValue,
    index: true,
    label: 'Publication',
    options: PUBLICATION_OPTIONS,
    admin: { position: 'sidebar' },
    validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
      if (value !== 'authorized') return true
      if (!siblingData?.ownershipConfirmed) return 'Confirmez d’abord que le travail a été réalisé par Hooked Digital.'
      if (siblingData?.sensitive && !siblingData?.consentConfirmed) return 'Contenu sensible : confirmez d’abord les consentements.'
      return true
    },
  },
  {
    name: 'ownershipConfirmed',
    type: 'checkbox',
    defaultValue: false,
    label: 'Travail réalisé par Hooked Digital (confirmé)',
    admin: { position: 'sidebar' },
  },
  {
    name: 'sensitive',
    type: 'checkbox',
    defaultValue: false,
    label: 'Contenu sensible (santé, personnes identifiables)',
    admin: { position: 'sidebar' },
  },
  {
    name: 'consentConfirmed',
    type: 'checkbox',
    defaultValue: false,
    label: 'Autorisations et consentements confirmés',
    admin: { position: 'sidebar', condition: (d) => Boolean(d?.sensitive) },
  },
  { name: 'rightsNote', type: 'textarea', label: 'Justificatif des droits (référence interne, jamais publiée)', admin: { position: 'sidebar' } },
]

/** Contenu visible publiquement : autorisé, propriété confirmée, et consentements si sensible. */
export const PUBLIC_APPROVED: Where = {
  and: [
    { publication: { equals: 'authorized' } },
    { ownershipConfirmed: { equals: true } },
    { or: [{ sensitive: { not_equals: true } }, { consentConfirmed: { equals: true } }] },
  ],
}

/** API publique : l'équipe connectée voit tout ; un visiteur ne voit que le contenu approuvé. */
export const publicApproved: Access = ({ req }) => (req.user ? true : PUBLIC_APPROVED)

/** Même règle que PUBLIC_APPROVED, pour un document déjà chargé (propagation aux médias). */
export function isApproved(d: Record<string, unknown>): boolean {
  return d.publication === 'authorized' && Boolean(d.ownershipConfirmed) && (!d.sensitive || Boolean(d.consentConfirmed))
}
