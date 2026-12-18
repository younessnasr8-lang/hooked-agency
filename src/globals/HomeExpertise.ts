import type { GlobalConfig } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { PORTFOLIO_CATEGORIES } from '../collections/Authority'
import { revalidateGlobal } from '../lib/revalidate'

/** Seules ces quatre expertises ont un carrousel sur l'accueil (réseaux sociaux, vidéo, IA/CRM : pages de services). */
export const HOME_SHOWCASE_CATEGORIES = ['ads', 'seo-geo', 'web', 'branding'] as const

/**
 * Accueil → quatre carrousels de réalisations indépendants (publicité, SEO & GEO, sites web, branding). Chaque carrousel
 * se règle ici : titre, description, ordre (glisser-déposer), visibilité, lien du service, projets et preuves.
 * Un carrousel sans contenu APPROUVÉ (projet autorisé ou média autorisé) n'est pas affiché ; un projet n'apparaît
 * qu'une fois sur l'accueil.
 */
export const HomeExpertise: GlobalConfig = {
  slug: 'home-expertise',
  label: 'Accueil — carrousels de réalisations',
  admin: {
    group: 'Contenus',
    description: 'Quatre carrousels de l’accueil, dans l’ordre de la liste : Google Ads & Meta Ads, SEO & GEO, sites web & e-commerce, branding. Seuls les projets et médias autorisés s’affichent ; un carrousel vide est masqué.',
  },
  access: {
    read: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'),
    update: ({ req }) => hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor'),
  },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'enabled', type: 'checkbox', defaultValue: true, label: 'Afficher les carrousels sur l’accueil' },
    { name: 'eyebrow', type: 'text', localized: true, label: 'Surtitre (non affiché, conservé)', admin: { hidden: true } },
    { name: 'title', type: 'text', localized: true, label: 'Titre (non affiché, conservé)', admin: { hidden: true } },
    {
      name: 'blocks',
      type: 'array',
      label: 'Carrousels (dans l’ordre d’affichage)',
      labels: { singular: 'Carrousel', plural: 'Carrousels' },
      maxRows: 4,
      validate: (value: unknown) => {
        const cats = (Array.isArray(value) ? value : []).map((b) => (b as { category?: string }).category)
        const dup = cats.find((c, i) => c && cats.indexOf(c) !== i)
        return dup ? `Un seul carrousel par expertise (« ${dup} » en double).` : true
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'category',
              type: 'select',
              required: true,
              options: PORTFOLIO_CATEGORIES,
              label: 'Expertise',
              admin: { width: '60%', description: 'Publicité, SEO & GEO, sites web ou branding uniquement.' },
              validate: (v: unknown) => (HOME_SHOWCASE_CATEGORIES as readonly string[]).includes(String(v)) ? true : 'Accueil : seules les expertises Publicité, SEO & GEO, Sites web et Branding ont un carrousel.',
            },
            { name: 'enabled', type: 'checkbox', defaultValue: true, label: 'Visible', admin: { width: '40%' } },
          ],
        },
        { name: 'title', type: 'text', localized: true, required: true, label: 'Titre du carrousel (H2)' },
        { name: 'description', type: 'textarea', localized: true, label: 'Description courte (une ou deux phrases)' },
        { name: 'service', type: 'relationship', relationTo: 'services', label: 'Page de service (bouton)' },
        { name: 'ctaLabel', type: 'text', localized: true, label: 'Texte du bouton (sinon : « Découvrir le service »)' },
        {
          name: 'projects',
          type: 'relationship',
          relationTo: 'portfolio-projects',
          hasMany: true,
          label: 'Projets (ordre du carrousel, 9 au plus)',
          admin: { description: 'Vide : projets approuvés de l’expertise, mis en avant d’abord. Un projet déjà montré plus haut n’est pas répété.' },
        },
        {
          name: 'visuals',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          label: 'Preuves (captures Google Ads, Meta Ads, Search Console, Ahrefs, visibilité IA)',
          admin: { description: 'Captures authentiques uniquement, autorisées à l’unité dans la médiathèque ; légende = titre de la carte. Indiquez période et source dans la légende.' },
        },
        { name: 'caseStudy', type: 'relationship', relationTo: 'case-studies', label: 'Étude de cas liée (conservé)', admin: { hidden: true } },
      ],
    },
  ],
}
