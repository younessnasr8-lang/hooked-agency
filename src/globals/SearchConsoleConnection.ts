import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'

/**
 * Connexion OAuth Search Console (lecture seule, portée webmasters.readonly, propriété sc-domain:hookeddigitalagency.com).
 * Écrite uniquement par le serveur (connexion, renouvellement, déconnexion) : aucune modification depuis l'administration.
 * Le jeton d'actualisation est chiffré (AES-256-GCM, usage « gsc-refresh-token ») et n'est JAMAIS lisible par l'API.
 */
const staff = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'analyst')
const never = () => false

export const SearchConsoleConnection: GlobalConfig = {
  slug: 'search-console-connection',
  label: 'Connexion Search Console',
  admin: {
    group: 'Intelligence SEO / GEO',
    description: 'Lecture seule de sc-domain:hookeddigitalagency.com. Connexion et déconnexion : Hooked OS → SEO Intelligence → Search Console.',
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
    { name: 'site', type: 'text', admin: { readOnly: true } },
    { name: 'permissionLevel', type: 'text', admin: { readOnly: true, description: 'Niveau d’accès du compte Google sur la propriété (renvoyé par Google).' } },
    { name: 'grantedScopes', type: 'text', admin: { readOnly: true } },
    { name: 'connectedAt', type: 'date', admin: { readOnly: true } },
    { name: 'connectedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'refreshTokenEnc', type: 'text', access: { read: never, update: never, create: never }, admin: { hidden: true } },
    { name: 'tokenUpdatedAt', type: 'date', admin: { readOnly: true } },
    { name: 'lastError', type: 'text', admin: { readOnly: true } },
  ],
}
