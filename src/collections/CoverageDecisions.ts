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
      async ({ data, req }) => {
        if (!data) return data
        const id = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | undefined))
        const svc = id(data.service) ? await req.payload.findByID({ collection: 'services', id: id(data.service)!, depth: 0, locale: 'fr', overrideAccess: true, draft: true }).catch(() => null) : null
        const city = id(data.city) ? await req.payload.findByID({ collection: 'cities', id: id(data.city)!, depth: 0, locale: 'fr', overrideAccess: true }).catch(() => null) : null
        data.label = `${(svc as { title?: string } | null)?.title ?? '?'} × ${(city as { name?: string } | null)?.name ?? 'Maroc (national)'}`
        return data
      },
    ],
  },
  fields: [
    { name: 'label', type: 'text', admin: { readOnly: true, description: 'Calculé : service × ville.' } },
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
      validate: (v: unknown, { req }: { req: PayloadRequest }) =>
        req?.user && AUTO_REASON.test(String(v ?? ''))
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
