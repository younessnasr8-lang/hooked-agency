/**
 * Premières données Competitor Intelligence (10 décembre 2026).
 * Méthodes :
 * - 'web-search' : recherche web effectuée le 10/12/2026 (moteur autre que Google) — le rang est celui de cette
 *   recherche, PAS une position Google ;
 * - 'api' : Domain Rating Ahrefs (endpoint gratuit), relevé le 10/12/2026 ;
 * - 'client-provided' : concurrents cités par la direction comme visibles sur Google.
 * Aucune position Google, aucun nombre de backlinks et aucune réponse ChatGPT/Gemini n'est inventé.
 */
export type CompetitorSeed = {
  name: string
  domain?: string
  kind: 'agency' | 'freelance' | 'directory' | 'media' | 'other'
  cities?: string[] // slug FR des pages villes
  services?: string[] // slug FR des services
  domainRating?: number
  strengths?: string
  contentGaps?: string
  differentiation?: string
  actions?: string
}
export type ObservationSeed = {
  query: string
  channel: 'google-organic' | 'google-maps' | 'google-ads' | 'llm' | 'web' | 'backlinks'
  method: 'manual-ui' | 'api' | 'web-search' | 'client-provided'
  engine: string
  competitor: string // nom
  position?: number
  language: 'fr' | 'en' | 'ar'
  city?: string
  service?: string
  url?: string
  sourcesCited?: string[]
  evidence: string
}

const DIRECTORY_ACTION =
  'Créer ou compléter le profil Hooked Agency : NAP identique au site (Technopark Casablanca, boulevard Dammam, bureau 462), services, villes couvertes, ' +
  'site hookeddigitalagency.com, visuels réels. Ajouter des avis clients uniquement s’ils sont authentiques et vérifiables.'

export const COMPETITORS: CompetitorSeed[] = [
  // Annuaires et comparateurs : sources externes dominantes sur les requêtes testées
  {
    name: 'Sortlist',
    domain: 'sortlist.com',
    kind: 'directory',
    domainRating: 81,
    strengths:
      'Pages « meilleures agences » par service et ville (SEO Maroc, Casablanca, Marrakech) qui remontent sur les requêtes commerciales.',
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'Clutch',
    domain: 'clutch.co',
    kind: 'directory',
    domainRating: 91,
    strengths:
      'Classements par pays et service avec avis vérifiés ; profils d’agences marocaines (ex. Digiseo).',
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'GoodFirms',
    domain: 'goodfirms.co',
    kind: 'directory',
    domainRating: 87,
    strengths: 'Listes « Top SEO / digital marketing companies in Morocco ».',
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'The Manifest',
    domain: 'themanifest.com',
    kind: 'directory',
    domainRating: 80,
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'TechBehemoths',
    domain: 'techbehemoths.com',
    kind: 'directory',
    domainRating: 81,
    strengths: 'Listes par ville (Marrakech, Tanger).',
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'Annuaire Gratuit Maroc',
    domain: 'annuaire-gratuit.ma',
    kind: 'directory',
    domainRating: 41,
    strengths:
      'Fiches d’agences par ville (Casablanca, Rabat, Marrakech, Tanger) très présentes sur les requêtes locales.',
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'Kerix',
    domain: 'kerix.net',
    kind: 'directory',
    domainRating: 43,
    strengths: 'Annuaire d’entreprises marocaines par activité et ville.',
    actions: DIRECTORY_ACTION,
  },
  {
    name: 'Telecontact',
    domain: 'telecontact.ma',
    kind: 'directory',
    domainRating: 52,
    strengths: 'Annuaire professionnel marocain (fiches Rabat, Tanger).',
    actions: DIRECTORY_ACTION,
  },

  // Agences repérées
  {
    name: 'Digiseo',
    domain: 'digiseo.ma',
    kind: 'agency',
    cities: ['agence-marketing-casablanca'],
    services: ['agence-seo', 'agence-google-ads'],
    domainRating: 22,
    strengths:
      'Positionnement « agence SEO Maroc » explicite ; profils Clutch, The Manifest et Sortlist avec avis ; mention dans la presse économique (FNH).',
    contentGaps:
      'Hooked n’a encore ni profil Clutch ni avis vérifiés publiés ; pas d’article de presse identifié.',
    differentiation:
      'Offre 360° (SEO + GEO + Ads + contenu + vidéo) et pages locales par ville ; contenus trilingues FR/EN/AR.',
    actions:
      'Profil Clutch + Sortlist complet ; récolter des avis clients réels ; une prise de parole presse sur le GEO au Maroc.',
  },
  {
    name: 'ANIMA',
    domain: 'anima.ma',
    kind: 'agency',
    cities: ['agence-marketing-casablanca'],
    domainRating: 21,
    strengths:
      'Fiche annuaire « agence de marketing digital à Casablanca » avec promesse de devis sous 24 h.',
  },
  {
    name: 'Akna Digital',
    domain: 'akna-digital.com',
    kind: 'agency',
    cities: ['agence-marketing-marrakech'],
    services: ['agence-de-communication', 'creation-site-web'],
    domainRating: 34,
    strengths:
      'Positionnement « agence de communication et marketing digital à Marrakech » repris par des annuaires.',
  },
  {
    name: 'Seocom',
    domain: 'seocom.ma',
    kind: 'agency',
    cities: ['agence-marketing-marrakech'],
    services: ['agence-de-communication', 'agence-seo'],
    domainRating: 45,
    strengths:
      'Agence de communication et SEO à Marrakech, Domain Rating le plus élevé parmi les agences locales relevées.',
  },
  {
    name: 'CreativeFriends',
    domain: 'creativefriends.ma',
    kind: 'agency',
    cities: ['agence-marketing-marrakech'],
    services: ['agence-de-communication'],
    domainRating: 40,
    strengths: 'Agence de communication à Guéliz (Marrakech), fiches annuaires détaillées.',
  },
  {
    name: 'SEO Morocco',
    domain: 'seo-morocco.ma',
    kind: 'agency',
    cities: ['agence-marketing-tanger'],
    services: ['agence-seo', 'agence-google-ads'],
    domainRating: 18,
    strengths: 'Agence SEO et Google Ads à Tanger (fiche annuaire).',
  },
  {
    name: 'Agence LAHZA',
    kind: 'agency',
    cities: ['agence-marketing-tanger'],
    services: ['agence-seo'],
    strengths: 'Agence SEO à Tanger, profils The Manifest et La Fabrique du Net.',
  },
  {
    name: 'Scaleo',
    kind: 'agency',
    cities: ['agence-marketing-tanger'],
    services: ['creation-site-web', 'agence-seo'],
    strengths: 'Agence créative et technologique à Tanger (Sortlist).',
  },
  {
    name: 'Digital Spread',
    kind: 'agency',
    cities: ['agence-marketing-tanger'],
    services: ['branding-identite-visuelle', 'agence-de-communication'],
    strengths: 'Agence de branding et marketing digital à Tanger (GoodFirms).',
  },
  {
    name: 'Energiedin',
    domain: 'energiedin.ma',
    kind: 'agency',
    services: ['agence-seo'],
    domainRating: 51,
    strengths: 'Cité parmi les agences SEO dans un rapport tiers de visibilité IA (llmrefs).',
  },
  {
    name: 'Ranket',
    domain: 'ranket.ma',
    kind: 'agency',
    services: ['agence-seo'],
    domainRating: 27,
    strengths: 'Cité parmi les agences SEO dans un rapport tiers de visibilité IA (llmrefs).',
  },
  {
    name: 'SEO.ma',
    domain: 'seo.ma',
    kind: 'agency',
    services: ['agence-seo'],
    domainRating: 11,
    strengths: 'Domaine exact « seo.ma », cité dans un rapport tiers de visibilité IA (llmrefs).',
  },
  {
    name: 'CAPOOD',
    kind: 'agency',
    cities: ['agence-marketing-casablanca'],
    strengths:
      'Profil Sortlist avec 10 avis et discours « meilleure agence marketing au Maroc » (auto-déclaré).',
  },
  {
    name: 'Market Media',
    kind: 'agency',
    cities: ['agence-marketing-casablanca'],
    strengths: 'Cité par la direction comme concurrent visible sur Google.',
  },
  {
    name: 'Webeuz',
    kind: 'agency',
    cities: ['agence-marketing-casablanca'],
    strengths: 'Cité par la direction comme concurrent visible sur Google.',
  },
]

const WS = 'Recherche web Claude, 10/12/2026 (moteur autre que Google)'
export const OBSERVATIONS: ObservationSeed[] = [
  // agence marketing digital Casablanca
  {
    query: 'agence marketing digital Casablanca',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Clutch',
    position: 1,
    language: 'fr',
    city: 'agence-marketing-casablanca',
    url: 'https://clutch.co/ma/agencies/digital-marketing/ecommerce-industry',
    evidence: 'Classement Clutch des agences digitales e-commerce au Maroc en 1er résultat.',
  },
  {
    query: 'agence marketing digital Casablanca',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Kerix',
    position: 2,
    language: 'fr',
    city: 'agence-marketing-casablanca',
    url: 'https://www.kerix.net/fr/annuaire-entreprise/web-marketing-digital-marketing.html',
    evidence: 'Annuaire Kerix (catégorie marketing digital) : plusieurs pages dans les résultats.',
  },
  {
    query: 'agence marketing digital Casablanca',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Sortlist',
    position: 3,
    language: 'fr',
    city: 'agence-marketing-casablanca',
    url: 'https://www.sortlist.com/seo/casablanca-grand-casablanca-ma',
    evidence: 'Profils et listes Sortlist (Riova Digital, CAPOOD, Kliyani, Radium Digital).',
  },
  {
    query: 'agence marketing digital Casablanca',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'CAPOOD',
    position: 5,
    language: 'fr',
    city: 'agence-marketing-casablanca',
    url: 'https://www.sortlist.com/seo/casablanca-grand-casablanca-ma',
    evidence: 'Mis en avant sur la liste Sortlist « SEO Consultants in Casablanca » (10 avis).',
  },
  {
    query: 'agence marketing digital Casablanca',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'GoodFirms',
    position: 6,
    language: 'fr',
    city: 'agence-marketing-casablanca',
    url: 'https://www.goodfirms.co/directory/country/top-digital-marketing-companies/morocco',
    evidence: 'Liste GoodFirms des agences digitales au Maroc.',
  },
  {
    query: 'agence marketing digital Casablanca',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'ANIMA',
    language: 'fr',
    city: 'agence-marketing-casablanca',
    url: 'https://www.annuaire-gratuit.ma/-s256803.html',
    evidence: 'Fiche Annuaire Gratuit « ANIMA · agence de marketing digital à Casablanca ».',
  },
  {
    query: 'agence marketing casablanca',
    channel: 'google-organic',
    method: 'client-provided',
    engine: 'Google (interface, relevé de la direction)',
    competitor: 'Market Media',
    language: 'fr',
    city: 'agence-marketing-casablanca',
    evidence:
      'Cité par la direction après consultation des résultats Google pour « agence marketing casablanca » (position non précisée).',
  },
  {
    query: 'agence marketing casablanca',
    channel: 'google-organic',
    method: 'client-provided',
    engine: 'Google (interface, relevé de la direction)',
    competitor: 'Webeuz',
    language: 'fr',
    city: 'agence-marketing-casablanca',
    evidence:
      'Cité par la direction après consultation des résultats Google pour « agence marketing casablanca » (position non précisée).',
  },
  // agence de communication Rabat
  {
    query: 'agence de communication Rabat',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Annuaire Gratuit Maroc',
    position: 2,
    language: 'fr',
    city: 'agence-marketing-rabat',
    service: 'agence-de-communication',
    url: 'https://www.annuaire-gratuit.ma/adresse/agence-de-communication-m739-pg27.html',
    evidence:
      'Les résultats sont majoritairement des pages d’annuaire (Annuaire Gratuit, Kerix, Telecontact, Kompass) listant des agences de Rabat.',
  },
  {
    query: 'agence de communication Rabat',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Telecontact',
    position: 11,
    language: 'fr',
    city: 'agence-marketing-rabat',
    service: 'agence-de-communication',
    url: 'https://www.telecontact.ma/annonceur/rabat-design/3167628/rabat.php',
    evidence: 'Fiche Telecontact d’une agence de communication à Agdal.',
  },
  {
    query: 'agence de communication Rabat',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Kerix',
    position: 7,
    language: 'fr',
    city: 'agence-marketing-rabat',
    service: 'agence-de-communication',
    url: 'https://www.kerix.net/fr/annuaire-entreprise/publicite-et-conseils-en-communication.html?page=2',
    evidence: 'Annuaire Kerix « publicité et conseils en communication ».',
  },
  // agence SEO Maroc
  {
    query: 'agence SEO Maroc',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Digiseo',
    position: 1,
    language: 'fr',
    service: 'agence-seo',
    url: 'https://clutch.co/profile/digiseo-seo-agency-morocco',
    evidence:
      'Profil Clutch de Digiseo (avis vérifiés) en 1er résultat ; également The Manifest, Sortlist et un article FNH.',
  },
  {
    query: 'agence SEO Maroc',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Sortlist',
    position: 3,
    language: 'fr',
    service: 'agence-seo',
    url: 'https://www.sortlist.com/fr/seo/maroc-ma',
    evidence: 'Page Sortlist « Les meilleures agences SEO au Maroc ».',
  },
  {
    query: 'agence SEO Maroc',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'GoodFirms',
    position: 4,
    language: 'fr',
    service: 'agence-seo',
    url: 'https://www.goodfirms.co/seo-agencies/morocco',
    evidence: 'Liste GoodFirms « Top SEO Companies in Morocco ».',
  },
  {
    query: 'agence seo maroc',
    channel: 'llm',
    method: 'web-search',
    engine: 'Rapport tiers llmrefs.com (mis à jour le 13/06/2025), trouvé par recherche web',
    competitor: 'Energiedin',
    language: 'fr',
    service: 'agence-seo',
    url: 'https://llmrefs.com/keywords/agence-seo-maroc',
    sourcesCited: [
      'https://rhillane.com/agence-seo-maroc-referencement-naturel/',
      'https://dokaweb.com/les-7-meilleures-agences-seo-au-maroc/',
      'https://pro24.ma/agence-seo/',
      'https://seo.ma/',
    ],
    evidence:
      'Rapport tiers de visibilité IA : agences citées (DigiMar, SEO Maroc, Inova, Sibseo, Zonidra, Energiedin, Ranket, Hnow) et sources reprises : articles de listes « meilleures agences SEO au Maroc ». Donnée tierce, non vérifiée par Hooked.',
  },
  {
    query: 'agence seo maroc',
    channel: 'llm',
    method: 'web-search',
    engine: 'Rapport tiers llmrefs.com (13/06/2025)',
    competitor: 'Ranket',
    language: 'fr',
    service: 'agence-seo',
    url: 'https://llmrefs.com/keywords/agence-seo-maroc',
    evidence: 'Cité dans le même rapport tiers de visibilité IA.',
  },
  {
    query: 'agence seo maroc',
    channel: 'llm',
    method: 'web-search',
    engine: 'Rapport tiers llmrefs.com (13/06/2025)',
    competitor: 'SEO.ma',
    language: 'fr',
    service: 'agence-seo',
    url: 'https://llmrefs.com/keywords/agence-seo-maroc',
    evidence: 'Cité dans le même rapport tiers de visibilité IA.',
  },
  // Marrakech
  {
    query: 'agence de communication Marrakech',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Annuaire Gratuit Maroc',
    position: 2,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'agence-de-communication',
    url: 'https://www.annuaire-gratuit.ma/adresse/agence-de-communication/marrakech-m739-pg1.html',
    evidence: 'Les résultats sont dominés par des fiches Annuaire Gratuit d’agences de Marrakech.',
  },
  {
    query: 'agence de communication Marrakech',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Akna Digital',
    position: 5,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'agence-de-communication',
    url: 'https://www.gralon.net/annuaire/internet-et-webmaster/creation-site-internet/page-web-agence-de-marketing-digital-a-marrakech-210554.htm',
    evidence:
      'Fiche annuaire Gralon présentant Akna Digital comme agence de communication à Marrakech.',
  },
  {
    query: 'agence de communication Marrakech',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'CreativeFriends',
    position: 9,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'agence-de-communication',
    url: 'https://www.annuaire-gratuit.ma/creativefriends-agence-de-communication-a-marrakech-s256057.html',
    evidence: 'Fiche Annuaire Gratuit (Guéliz).',
  },
  {
    query: 'agence de communication Marrakech',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Seocom',
    position: 6,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'agence-de-communication',
    url: 'https://www.annuaire-gratuit.ma/adresse/agence-de-communication/marrakech-m739-pg1.html',
    evidence: 'Listé sur la page annuaire des agences de communication de Marrakech.',
  },
  {
    query: 'création site web Marrakech agence',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Annuaire Gratuit Maroc',
    position: 3,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'creation-site-web',
    url: 'https://www.annuaire-gratuit.ma/internet/creation-de-site-web-a-marrakech-la360-communication-s253361.html',
    evidence: 'Fiches annuaires d’agences web de Marrakech dans la majorité des résultats.',
  },
  {
    query: 'création site web Marrakech agence',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Sortlist',
    position: 5,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'creation-site-web',
    url: 'https://www.sortlist.com/s/digital-strategy/marrakesh-ma',
    evidence: 'Liste Sortlist des agences de Marrakech.',
  },
  {
    query: 'création site web Marrakech agence',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'TechBehemoths',
    position: 14,
    language: 'fr',
    city: 'agence-marketing-marrakech',
    service: 'creation-site-web',
    url: 'https://techbehemoths.com/companies/web-development/marrakech',
    evidence: 'Liste TechBehemoths « web development companies in Marrakech ».',
  },
  // Tanger
  {
    query: 'agence SEO Tanger',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Agence LAHZA',
    position: 1,
    language: 'fr',
    city: 'agence-marketing-tanger',
    service: 'agence-seo',
    url: 'https://themanifest.com/company/agence-lahza',
    evidence: 'Profil The Manifest d’Agence LAHZA (SEO, Tanger) en 1er résultat.',
  },
  {
    query: 'agence SEO Tanger',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Scaleo',
    position: 2,
    language: 'fr',
    city: 'agence-marketing-tanger',
    service: 'agence-seo',
    url: 'https://www.sortlist.fr/agency/scaleo',
    evidence: 'Profil Sortlist de Scaleo (Tanger).',
  },
  {
    query: 'agence SEO Tanger',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'SEO Morocco',
    position: 6,
    language: 'fr',
    city: 'agence-marketing-tanger',
    service: 'agence-seo',
    url: 'https://www.annuaire-gratuit.ma/seo-morocco-agence-seo-&-google-ads-croissance-digitale-s253949.html',
    evidence: 'Fiche Annuaire Gratuit « SEO Morocco : agence SEO & Google Ads » à Tanger.',
  },
  {
    query: 'agence SEO Tanger',
    channel: 'web',
    method: 'web-search',
    engine: WS,
    competitor: 'Digital Spread',
    position: 10,
    language: 'fr',
    city: 'agence-marketing-tanger',
    service: 'agence-seo',
    url: 'https://www.goodfirms.co/seo-agencies/morocco',
    evidence:
      'Présenté sur GoodFirms comme agence de branding et marketing digital basée à Tanger.',
  },
]
