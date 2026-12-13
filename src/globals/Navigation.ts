import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { globalPublishRoleGuard } from '../lib/publishGuard'
import { navLinkFields as linkFields } from '../fields/navLink'
import { revalidateGlobal } from '../lib/revalidate'

const canEdit = ({ req }: { req: { user?: unknown } }) => hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor')
const labelHelp = 'Vide = libellé par défaut (Textes du site), traduit automatiquement dans chaque langue.'

/**
 * Menus, sous-menus, CTA et pied de page, modifiables sans code. Les modifications sont des brouillons jusqu'à
 * « Publier » (historique des versions et restauration disponibles). Par défaut, la structure reproduit le site actuel.
 */
export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Menus et pied de page',
  admin: {
    group: 'Réglages du site',
    description: 'Menu principal, sous-menus, bouton d’appel à l’action et colonnes du pied de page. Enregistrer = brouillon ; « Publier » = en ligne.',
  },
  access: { read: () => true, update: canEdit },
  versions: { drafts: { schedulePublish: true }, max: 30 },
  hooks: { beforeChange: [globalPublishRoleGuard], afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Menu principal',
          name: 'header',
          fields: [
            {
              name: 'items',
              type: 'array',
              label: 'Entrées du menu',
              labels: { singular: 'Entrée', plural: 'Entrées' },
              admin: { initCollapsed: true, components: { RowLabel: '@/components/admin/NavRowLabel#NavRowLabel' } },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'kind',
                      type: 'select',
                      label: 'Type',
                      required: true,
                      defaultValue: 'link',
                      options: [
                        { label: 'Accueil', value: 'home' },
                        { label: 'Méga-menu Services (automatique, par catégorie)', value: 'services' },
                        { label: 'Villes (automatique)', value: 'cities' },
                        { label: 'Secteurs (automatique)', value: 'sectors' },
                        { label: 'Études de cas (si au moins une est vérifiée)', value: 'cases' },
                        { label: 'Ressources (Observatory, Academy, Insights, Outils — selon publication)', value: 'resources' },
                        { label: 'À propos (page « À propos » publiée)', value: 'about' },
                        { label: 'Lien simple', value: 'link' },
                        { label: 'Sous-menu manuel', value: 'submenu' },
                      ],
                      admin: { width: '45%' },
                    },
                    { name: 'label', type: 'text', label: 'Libellé', localized: true, admin: { width: '40%', description: labelHelp } },
                    { name: 'hidden', type: 'checkbox', label: 'Masquer', admin: { width: '15%' } },
                  ],
                },
                {
                  type: 'group',
                  name: 'link',
                  label: 'Lien',
                  admin: { condition: (_, s) => s?.kind === 'link' },
                  fields: linkFields(),
                },
                {
                  name: 'children',
                  type: 'array',
                  label: 'Liens du sous-menu',
                  admin: { condition: (_, s) => s?.kind === 'submenu', initCollapsed: true },
                  fields: [
                    { name: 'label', type: 'text', label: 'Libellé', localized: true, admin: { description: 'Vide = titre du contenu lié.' } },
                    ...linkFields(),
                  ],
                },
                {
                  name: 'showAllLink',
                  type: 'checkbox',
                  label: 'Ajouter le lien « Tous les… » en bas du menu',
                  defaultValue: true,
                  admin: { condition: (_, s) => ['services', 'cities'].includes(s?.kind) },
                },
              ],
            },
            {
              type: 'group',
              name: 'cta',
              label: 'Bouton d’appel à l’action (en-tête et menu mobile)',
              fields: [
                { name: 'label', type: 'text', label: 'Libellé', localized: true, admin: { description: 'Vide = « Demander un devis ».' } },
                ...linkFields(),
              ],
            },
          ],
        },
        {
          label: 'Pied de page',
          name: 'footer',
          fields: [
            {
              name: 'columns',
              type: 'array',
              label: 'Colonnes',
              labels: { singular: 'Colonne', plural: 'Colonnes' },
              maxRows: 4,
              admin: { initCollapsed: true, components: { RowLabel: '@/components/admin/NavRowLabel#NavRowLabel' } },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'kind',
                      type: 'select',
                      label: 'Contenu',
                      required: true,
                      defaultValue: 'links',
                      options: [
                        { label: 'Services mis en avant (automatique)', value: 'services' },
                        { label: 'Villes (automatique)', value: 'cities' },
                        { label: 'Agence et ressources (automatique)', value: 'agency' },
                        { label: 'Coordonnées (paramètres du site) + bouton', value: 'contact' },
                        { label: 'Agence + coordonnées', value: 'agency-contact' },
                        { label: 'Liens manuels', value: 'links' },
                      ],
                      admin: { width: '50%' },
                    },
                    { name: 'title', type: 'text', label: 'Titre', localized: true, admin: { width: '35%', description: labelHelp } },
                    { name: 'limit', type: 'number', label: 'Nombre max.', defaultValue: 8, admin: { width: '15%', condition: (_, s) => s?.kind === 'services' } },
                  ],
                },
                {
                  name: 'links',
                  type: 'array',
                  label: 'Liens',
                  admin: { condition: (_, s) => s?.kind === 'links' || s?.kind === 'agency' || s?.kind === 'agency-contact', initCollapsed: true, description: 'Pour « Agence » : liens ajoutés après les liens automatiques.' },
                  fields: [{ name: 'label', type: 'text', label: 'Libellé', localized: true }, ...linkFields()],
                },
              ],
            },
            {
              name: 'legalLinks',
              type: 'array',
              label: 'Liens supplémentaires de la barre légale',
              admin: { initCollapsed: true, description: 'Mentions légales, confidentialité, cookies et gestion du consentement restent automatiques.' },
              fields: [{ name: 'label', type: 'text', label: 'Libellé', localized: true, required: true }, ...linkFields()],
            },
          ],
        },
      ],
    },
  ],
}
