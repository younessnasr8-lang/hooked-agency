/**
 * Catégories des annuaires d'agences (Sortlist, Clutch, GoodFirms…) observées publiquement (recherche web,
 * 10/12/2026) et rapprochées des services Hooked. Sert à décider sur quelles catégories créer / compléter le profil
 * Hooked Agency (action manuelle : création de compte par la direction). Aucun contenu concurrent n'est copié.
 */
export type DirectoryCategory = {
  directory: string
  category: string
  urlPattern: string
  serviceSlugFr: string | null
}

export const DIRECTORY_CATEGORIES: DirectoryCategory[] = [
  {
    directory: 'Sortlist',
    category: 'Digital marketing',
    urlPattern: 'sortlist.com/digital-marketing/<ville>-ma',
    serviceSlugFr: 'strategie-digitale',
  },
  {
    directory: 'Sortlist',
    category: 'SEO',
    urlPattern: 'sortlist.com/seo/<ville>-ma',
    serviceSlugFr: 'agence-seo',
  },
  {
    directory: 'Sortlist',
    category: 'Marketing (pays)',
    urlPattern: 'sortlist.com/fr/l/<ville>-ma',
    serviceSlugFr: 'accompagnement-marketing-360',
  },
  {
    directory: 'Sortlist',
    category: 'Animation / vidéo',
    urlPattern: 'sortlist.com/animation/<ville>-ma',
    serviceSlugFr: 'production-video-ugc',
  },
  {
    directory: 'Sortlist',
    category: 'Social media',
    urlPattern: 'sortlist.com/social-media/<ville>-ma',
    serviceSlugFr: 'gestion-reseaux-sociaux',
  },
  {
    directory: 'Sortlist',
    category: 'Advertising',
    urlPattern: 'sortlist.com/advertising/<ville>-ma',
    serviceSlugFr: 'publicite-digitale',
  },
  {
    directory: 'Sortlist',
    category: 'Web design',
    urlPattern: 'sortlist.com/web-design/<ville>-ma',
    serviceSlugFr: 'creation-site-web',
  },
  {
    directory: 'Sortlist',
    category: 'Branding',
    urlPattern: 'sortlist.com/branding/<ville>-ma',
    serviceSlugFr: 'branding-identite-visuelle',
  },
  {
    directory: 'Sortlist',
    category: 'Influencer marketing',
    urlPattern: 'sortlist.com/influencer-marketing/<ville>-ma',
    serviceSlugFr: 'marketing-influence',
  },
  {
    directory: 'Sortlist',
    category: 'E-commerce',
    urlPattern: 'sortlist.com/e-commerce/<ville>-ma',
    serviceSlugFr: 'agence-e-commerce',
  },
  {
    directory: 'Clutch',
    category: 'Digital marketing (Morocco)',
    urlPattern: 'clutch.co/ma/agencies/digital-marketing',
    serviceSlugFr: 'strategie-digitale',
  },
  {
    directory: 'Clutch',
    category: 'Full-service digital (Morocco)',
    urlPattern: 'clutch.co/ma/agencies/digital',
    serviceSlugFr: 'accompagnement-marketing-360',
  },
  {
    directory: 'GoodFirms',
    category: 'Digital marketing companies (Morocco)',
    urlPattern: 'goodfirms.co/directory/country/top-digital-marketing-companies/morocco',
    serviceSlugFr: 'strategie-digitale',
  },
  {
    directory: 'Kerix',
    category: 'Web marketing, digital marketing',
    urlPattern: 'kerix.net/fr/annuaire-entreprise/web-marketing-digital-marketing.html',
    serviceSlugFr: 'strategie-digitale',
  },
]
