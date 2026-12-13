import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { invalidateTrackingCache } from '../lib/tracking/cache'

/**
 * Marketing, Tracking & Scripts — réglages généraux (sans brouillon : effet immédiat).
 * Coupure d'urgence : plus aucune balise marketing ni script personnalisé chargé sur le site public
 * (le bandeau de consentement et le Consent Mode « refusé » restent). Variable serveur de secours :
 * TRACKING_KILL_SWITCH=true (fonctionne même si la base est inaccessible).
 */
export const TrackingControl: GlobalConfig = {
  slug: 'tracking-control',
  label: 'Tracking : réglages généraux',
  admin: { group: 'Marketing & Tracking', description: 'Coupure d’urgence, attribution et mode test. Tableau de bord : Hooked OS → Marketing & Tracking.' },
  access: {
    read: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'analyst', 'seo'),
    update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin'),
  },
  versions: { max: 50 },
  hooks: { afterChange: [() => invalidateTrackingCache()] },
  fields: [
    {
      name: 'killSwitch',
      type: 'checkbox',
      defaultValue: false,
      label: 'Coupure d’urgence : désactiver toutes les balises marketing et tous les scripts',
      admin: { description: 'Effet immédiat sur toutes les pages publiques (30 secondes au plus). Préférez le bouton du tableau de bord, qui journalise la raison.' },
    },
    { name: 'killSwitchReason', type: 'text', label: 'Raison de la coupure', admin: { condition: (d) => Boolean(d?.killSwitch) } },
    { name: 'killSwitchAt', type: 'date', admin: { readOnly: true, condition: (d) => Boolean(d?.killSwitch) } },
    {
      name: 'gtmCentral',
      type: 'checkbox',
      defaultValue: true,
      label: 'GTM point central (recommandé)',
      admin: { description: 'Si GTM est actif, GA4, Google Ads et les pixels configurés « via GTM » ne sont pas chargés une seconde fois par le site.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'attributionDays', type: 'number', defaultValue: 90, min: 1, max: 395, label: 'Durée de l’attribution premier contact (jours)', admin: { description: 'Conservée dans le navigateur seulement avec l’accord « mesure ».' } },
        { name: 'clickIdDays', type: 'number', defaultValue: 90, min: 1, max: 90, label: 'Durée de conservation des identifiants de clic (jours)' },
      ],
    },
  ],
}
