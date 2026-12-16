import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'

/**
 * État de la connexion Google Business Profile (avis Google officiels).
 * Écrit uniquement par le serveur (connexion OAuth, synchronisation) : aucune modification depuis l'administration.
 * Le jeton d'actualisation est stocké chiffré et n'est JAMAIS lisible par l'API, même par un administrateur.
 * La note et le nombre d'avis sont les valeurs officielles renvoyées par Google (jamais recalculées) et expirent
 * avec la politique de conservation de 30 jours (voir src/lib/gbp/config.ts).
 */
const staff = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor', 'analyst')
const never = () => false

export const GoogleBusiness: GlobalConfig = {
  slug: 'google-business',
  label: 'Connexion Google Business Profile',
  admin: {
    group: 'Autorité & Réputation',
    description:
      'Avis Google officiels de la fiche Hooked Digital (Technopark). Lecture seule : la connexion et la synchronisation se pilotent depuis l’écran « Avis Google — connexion ».',
  },
  access: { read: staff, update: never },
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'disconnected',
      admin: { readOnly: true },
      options: [
        { label: 'Non connecté', value: 'disconnected' },
        { label: 'Connecté', value: 'connected' },
        { label: 'Reconnexion nécessaire', value: 'reauth-required' },
        { label: 'Erreur', value: 'error' },
      ],
    },
    { name: 'connectedAt', type: 'date', admin: { readOnly: true } },
    { name: 'connectedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'accountId', type: 'text', admin: { readOnly: true, description: 'Compte Google utilisé pour l’API des avis (v4).' } },
    { name: 'locationId', type: 'text', admin: { readOnly: true, description: 'Fiche autorisée (GBP_LOCATION_ID). Toute autre fiche est refusée.' } },
    { name: 'locationTitle', type: 'text', admin: { readOnly: true } },
    { name: 'mapsUri', type: 'text', admin: { readOnly: true } },
    { name: 'grantedScopes', type: 'text', admin: { readOnly: true } },
    {
      name: 'refreshTokenEnc',
      type: 'text',
      access: { read: never, update: never, create: never },
      admin: { hidden: true },
    },
    { name: 'tokenUpdatedAt', type: 'date', admin: { readOnly: true } },
    {
      type: 'row',
      fields: [
        { name: 'averageRating', type: 'number', admin: { readOnly: true, width: '33%', description: 'Note officielle (API Google).' } },
        { name: 'totalReviewCount', type: 'number', admin: { readOnly: true, width: '33%' } },
        { name: 'ratingFetchedAt', type: 'date', admin: { readOnly: true, width: '33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'lastSyncAt', type: 'date', admin: { readOnly: true, width: '33%' } },
        { name: 'lastSuccessAt', type: 'date', admin: { readOnly: true, width: '33%' } },
        {
          name: 'lastSyncStatus',
          type: 'select',
          options: ['ok', 'error', 'skipped'].map((v) => ({ label: v, value: v })),
          admin: { readOnly: true, width: '33%' },
        },
      ],
    },
    { name: 'lastSyncMessage', type: 'textarea', admin: { readOnly: true } },
  ],
}
