import type { Block } from 'payload'

/**
 * Tableau comparatif des articles « Choisir une agence ».
 * Colonnes imposées et source obligatoire pour chaque ligne : aucune donnée sans origine.
 * Bloc du corps Lexical des articles : stocké dans le JSON du champ body (aucune table SQL, aucune migration).
 */
export const CompareTableBlock: Block = {
  slug: 'compareTable',
  interfaceName: 'CompareTableBlock',
  labels: { singular: 'Tableau comparatif', plural: 'Tableaux comparatifs' },
  fields: [
    { name: 'caption', type: 'text', required: true, label: 'Légende (nature de la sélection, date du relevé)' },
    {
      name: 'labels',
      type: 'group',
      label: 'Intitulés des colonnes',
      fields: [
        { name: 'rank', type: 'text', required: true, defaultValue: 'Rang' },
        { name: 'agency', type: 'text', required: true, defaultValue: 'Agence' },
        { name: 'city', type: 'text', required: true, defaultValue: 'Ville' },
        { name: 'specialty', type: 'text', required: true, defaultValue: 'Spécialités' },
        { name: 'source', type: 'text', required: true, defaultValue: 'Source' },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      required: true,
      minRows: 2,
      maxRows: 15,
      label: 'Lignes',
      fields: [
        { name: 'rank', type: 'number', required: true, min: 1 },
        { name: 'agency', type: 'text', required: true },
        { name: 'city', type: 'text' },
        { name: 'specialty', type: 'text', required: true },
        { name: 'source', type: 'text', required: true, admin: { description: 'Origine vérifiable de la ligne (site, annuaire, article).' } },
        { name: 'publisher', type: 'checkbox', defaultValue: false, label: 'Éditeur de l’article (Hooked)' },
      ],
    },
  ],
}
