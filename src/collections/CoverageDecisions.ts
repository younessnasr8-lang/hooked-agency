import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { AUTO_REASON } from '../lib/coverageRules'

export { AUTO_REASON }

const canSeo = ({ req }: { req: PayloadRequest }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst', 'editor')
const canEdit = ({ req }: { req: PayloadRequest }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo')

export const COVERAGE_DECISIONS = [
  { label: 'En préparation', value: 'in-progress' },
  { label: 'Consolidée dans une autre page', value: 'consolidated' },
  { label: 'Différée', value: 'deferred' },
] as const
export type CoverageDecision = (typeof COVERAGE_DECISIONS)[number]['value']

/**
 * Registre des décisions de couverture : pour chaque service × ville (ou service « national », sans ville) qui n'a pas
 * de page publiée, la décision et son motif. Lu par la matrice de couverture : aucune combinaison n'est exclue sans
 * motif écrit. Une page publiée n'a pas besoin de décision (son statut suffit).
 */
export const CoverageDecisions: CollectionConfig = {
  slug: 'coverage-decisions',
  labels: { singular: 'Décision de couverture', plural: 'Décisions de couverture' },
  admin: {
    useAsTitle: 'label',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['label', 'decision', 'reviewAt', 'updatedAt'],
    listSearchableFields: ['label', 'reason'],
    description:
      'Une ligne par combinaison service × ville sans page publiée (ville vide = couverture nationale). Motif obligatoire ; une consolidation nomme la page qui couvre l’intention.',
  },
  access: { read: canSeo, create: canEdit, update: canEdit, delete: canEdit },
  indexes: [{ fields: ['service', 'city'], unique: true }],
  hooks: {
    beforeValidate: [
      async ({ data, req, originalDoc }) => {
        if (!data) return data
        const id = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | undefined))
        const svc = id(data.service) ? await req.payload.findByID({ collection: 'services', id: id(data.service)!, depth: 0, locale: 'fr', overrideAccess: true, draft: true }).catch(() => null) : null
        const city = id(data.city) ? await req.payload.findByID({ collection: 'cities', id: id(data.city)!, depth: 0, locale: 'fr', overrideAccess: true }).catch(() => null) : null
        data.label = `${(svc as { title?: string } | null)?.title ?? '?'} × ${(city as { name?: string } | null)?.name ?? 'Maroc (national)'}`
        // Propriété explicite : toute modification humaine de la décision ou du motif la rend manuelle et verrouillée
        // (les scripts ne la touchent plus). Seul un humain peut la rendre aux scripts (propriété « automatique », non verrouillée).
        if (req.user) {
          const diff = (k: 'decision' | 'reason' | 'reviewAt') => k in data && String(data[k] ?? '') !== String(originalDoc?.[k] ?? '')
          const changed = !originalDoc || diff('decision') || diff('reason') || diff('reviewAt')
          if (changed) {
            data.ownership = 'manual'
            data.locked = true
          }
          if (data.ownership === 'manual' && changed) {
            data.decidedBy = (req.user as { id: number }).id
            data.decidedAt = new Date().toISOString()
          }
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'label', type: 'text', admin: { readOnly: true, description: 'Calculé : service × ville.' } },
    {
      name: 'ownership',
      type: 'select',
      label: 'Propriété de la décision',
      required: true,
      defaultValue: 'automatic',
      options: [
        { label: 'Automatique (scripts de réexamen)', value: 'automatic' },
        { label: 'Manuelle (décision humaine)', value: 'manual' },
      ],
      admin: { position: 'sidebar', description: 'Une modification humaine rend la décision manuelle et verrouillée.' },
    },
    {
      name: 'locked',
      type: 'checkbox',
      label: 'Verrouillée (aucun script ne la modifie)',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    { name: 'decidedBy', type: 'relationship', relationTo: 'users', label: 'Décidée par', admin: { position: 'sidebar', readOnly: true } },
    { name: 'decidedAt', type: 'date', label: 'Décidée le', admin: { position: 'sidebar', readOnly: true, date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'service', type: 'relationship', relationTo: 'services', required: true },
    { name: 'city', type: 'relationship', relationTo: 'cities', admin: { description: 'Vide = couverture nationale (page service).' } },
    { name: 'decision', type: 'select', required: true, options: [...COVERAGE_DECISIONS] },
    {
      name: 'reason',
      type: 'textarea',
      required: true,
      label: 'Motif',
      admin: { description: 'Données réelles uniquement : demande mesurée ou non, contenu local disponible ou non, doublon évité. Une décision saisie ici est manuelle : les scripts de réexamen ne la modifient jamais.' },
      // Une modification humaine doit porter son propre motif : un texte au format automatique serait ensuite
      // réécrit par le réexamen (scripts/reassess-coverage.ts ne touche qu'aux motifs automatiques).
      validate: (v: unknown, { req, siblingData }: { req: PayloadRequest; siblingData: { ownership?: string } }) =>
        req?.user && siblingData?.ownership === 'manual' && AUTO_REASON.test(String(v ?? ''))
          ? 'Décision manuelle : rédigez votre propre motif (preuves, source) ; le texte automatique ne peut pas être conservé tel quel.'
          : true,
    },
    {
      name: 'consolidatedInto',
      type: 'relationship',
      relationTo: ['services', 'cities', 'local-services'],
      label: 'Page qui couvre l’intention',
      admin: { condition: (_d, s) => s?.decision === 'consolidated' },
      validate: (v: unknown, { siblingData }: { siblingData: { decision?: string } }) =>
        siblingData?.decision === 'consolidated' && !v ? 'Une consolidation doit nommer la page qui couvre l’intention.' : true,
    },
    {
      name: 'reviewAt',
      type: 'date',
      label: 'Réexamen',
      admin: { condition: (_d, s) => s?.decision === 'deferred', date: { pickerAppearance: 'dayOnly' } },
      validate: (v: unknown, { siblingData }: { siblingData: { decision?: string } }) =>
        siblingData?.decision === 'deferred' && !v ? 'Une décision différée doit avoir une date de réexamen.' : true,
    },
  ],
}
