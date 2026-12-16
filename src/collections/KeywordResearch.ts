import type { CollectionConfig, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'

const canRead = ({ req }: { req: PayloadRequest }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst', 'editor')
const canEdit = ({ req }: { req: PayloadRequest }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'analyst')

/**
 * File de recherche de mots-clés : une ligne par combinaison service × ville sans demande mesurée (verdict « à mesurer »
 * ou demande non mesurée). Les requêtes candidates FR/EN/AR sont au registre des mots-clés (source « generator »,
 * exclues de tout score) ; les mesures arrivent par l'import Keyword Planner du registre. Aucun volume, CPC ou niveau
 * de concurrence n'est saisi ici sans source et sans date.
 */
export const KeywordResearch: CollectionConfig = {
  slug: 'keyword-research',
  labels: { singular: 'Recherche de mots-clés', plural: 'File de recherche (mots-clés)' },
  admin: {
    useAsTitle: 'label',
    group: 'Intelligence SEO / GEO',
    defaultColumns: ['label', 'status', 'priority', 'leadValue', 'candidates', 'measured', 'updatedAt'],
    listSearchableFields: ['label'],
    description:
      'Combinaisons à mesurer avant toute décision de page. Candidats générés = requêtes à vérifier, jamais une demande. Mesures : importer un export Keyword Planner dans « Mots-clés & prompts ».',
  },
  access: { read: canRead, create: canEdit, update: canEdit, delete: canEdit },
  // Unicité service × ville vérifiée dans le hook : un index composé porterait le même nom (service_city_idx) que celui
  // des décisions de couverture, et la migration générée supprimerait ce dernier.
  hooks: {
    beforeValidate: [
      async ({ data, req, originalDoc }) => {
        if (!data) return data
        const id = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number | undefined))
        if (id(data.service) && id(data.city)) {
          const dup = await req.payload.find({ collection: 'keyword-research', where: { and: [{ service: { equals: id(data.service) } }, { city: { equals: id(data.city) } }, ...(originalDoc?.id ? [{ id: { not_equals: originalDoc.id } }] : [])] }, limit: 1, depth: 0, overrideAccess: true })
          if (dup.docs.length) throw new Error('Cette combinaison service × ville est déjà dans la file de recherche.')
        }
        if (data.label) return data
        const svc = id(data.service) ? await req.payload.findByID({ collection: 'services', id: id(data.service)!, depth: 0, locale: 'fr', overrideAccess: true }).catch(() => null) : null
        const city = id(data.city) ? await req.payload.findByID({ collection: 'cities', id: id(data.city)!, depth: 0, locale: 'fr', overrideAccess: true }).catch(() => null) : null
        data.label = `${(svc as { title?: string } | null)?.title ?? '?'} × ${(city as { name?: string } | null)?.name ?? '?'}`
        return data
      },
    ],
  },
  fields: [
    { name: 'label', type: 'text', admin: { readOnly: true } },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'relationship', relationTo: 'services', required: true, admin: { width: '50%' } },
        { name: 'city', type: 'relationship', relationTo: 'cities', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'candidates-ready',
          label: 'Étape',
          options: [
            { label: 'Candidats prêts (à exporter)', value: 'candidates-ready' },
            { label: 'Export envoyé, mesure attendue', value: 'measurement-pending' },
            { label: 'Mesurée (au moins une requête avec volume)', value: 'measured' },
            { label: 'Mesurée : aucune demande trouvée', value: 'no-demand-found' },
            { label: 'Revue terminée', value: 'reviewed' },
          ],
          admin: { width: '34%' },
        },
        {
          name: 'priority',
          type: 'select',
          required: true,
          label: 'Priorité commerciale',
          options: ['P1', 'P2', 'P3'].map((v) => ({ label: v, value: v })),
          admin: { width: '33%' },
        },
        {
          name: 'leadValue',
          type: 'select',
          label: 'Valeur potentielle d’un lead (estimation)',
          options: [
            { label: 'Élevée', value: 'high' },
            { label: 'Moyenne', value: 'medium' },
            { label: 'Faible', value: 'low' },
          ],
          admin: { width: '33%' },
        },
      ],
    },
    { name: 'priorityBasis', type: 'text', label: 'Motif de la priorité et de la valeur (estimation)' },
    {
      type: 'row',
      fields: [
        { name: 'primaryFr', type: 'text', label: 'Requête principale FR (candidate)', admin: { width: '34%' } },
        { name: 'primaryEn', type: 'text', label: 'Requête principale EN (candidate)', admin: { width: '33%' } },
        { name: 'primaryAr', type: 'text', label: 'Requête principale AR (candidate)', admin: { width: '33%' } },
      ],
    },
    {
      name: 'intent',
      type: 'select',
      label: 'Intention de recherche dominante',
      options: [
        { label: 'Commerciale locale', value: 'local-commercial' },
        { label: 'Commerciale', value: 'commercial' },
        { label: 'Transactionnelle', value: 'transactional' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'candidates', type: 'number', label: 'Requêtes candidates', admin: { width: '25%', readOnly: true } },
        { name: 'observed', type: 'number', label: 'Requêtes observées', admin: { width: '25%', readOnly: true } },
        { name: 'measured', type: 'number', label: 'Avec volume mesuré', admin: { width: '25%', readOnly: true } },
        { name: 'bestVolume', type: 'text', label: 'Meilleur volume mesuré', admin: { width: '25%', readOnly: true } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'measurementSource', type: 'text', label: 'Source de la mesure', admin: { width: '34%', readOnly: true } },
        { name: 'measuredAt', type: 'date', label: 'Date de la mesure', admin: { width: '33%', readOnly: true } },
        {
          name: 'confidence',
          type: 'select',
          label: 'Confiance',
          defaultValue: 'none',
          options: [
            { label: 'Aucune (non mesurée)', value: 'none' },
            { label: 'Basse (tranche ou peu de requêtes)', value: 'low' },
            { label: 'Haute (volumes mesurés)', value: 'high' },
          ],
          admin: { width: '33%', readOnly: true },
        },
      ],
    },
    { name: 'exportedAt', type: 'date', label: 'Dernier export vers Keyword Planner', admin: { readOnly: true } },
    {
      name: 'competingPages',
      type: 'array',
      label: 'Pages concurrentes relevées (Google, date et source obligatoires)',
      fields: [
        { name: 'url', type: 'text', required: true },
        { name: 'query', type: 'text', label: 'Requête observée' },
        { name: 'position', type: 'number' },
        { name: 'observedAt', type: 'date', required: true, label: 'Date du relevé' },
        { name: 'source', type: 'text', required: true, label: 'Source (ex. recherche Google manuelle, Search Console)' },
      ],
    },
    { name: 'seoOpportunity', type: 'textarea', label: 'Opportunité SEO (faits connus)' },
    { name: 'geoOpportunity', type: 'textarea', label: 'Opportunité GEO (faits connus)' },
    { name: 'notes', type: 'textarea' },
  ],
}
