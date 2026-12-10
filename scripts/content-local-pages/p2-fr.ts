import { commonFaqs, FACTS, type LocalePage } from './types'

/**
 * Pages locales P2 (FR) — sélectionnées par la matrice d’opportunités (reports/opportunities-matrix.md) :
 * demande Keyword Planner réelle à intention commerciale et contenu local distinctif possible.
 * Brouillons : publication seulement après relecture et case « Contenu local vérifié ».
 * Clé : `${serviceId}-${cityId}`.
 */
const about = (city: string, what: string, office = false) =>
  office
    ? `Hooked Agency est une agence marketing digital 360° installée au ${FACTS.fr.hq}. Elle accompagne les entreprises de Casablanca et de tout le Maroc en ${what}, avec une équipe interne qui réunit stratégie, création, production vidéo, media buying, web et suivi des données. Les rendez-vous peuvent se tenir dans nos bureaux du Technopark ou chez vous.`
    : `Hooked Agency est une agence marketing digital 360° basée au Technopark de Casablanca. Elle accompagne les entreprises de ${city} et de tout le Maroc en ${what}, avec une équipe interne qui réunit stratégie, création, production vidéo, media buying, web et suivi des données. Pas de bureau à ${city} : un interlocuteur dédié, un travail à distance au quotidien et des déplacements quand le projet le demande.`

const officeFaq = {
  question: 'Hooked Agency a-t-elle un bureau à Casablanca ?',
  answer: `Oui. Hooked Agency est installée au ${FACTS.fr.hq}. Les rendez-vous, ateliers et tournages peuvent se faire dans nos locaux, chez vous à Casablanca ou à distance, selon ce qui convient le mieux au projet.`,
}

const casaFaqs = () => {
  const f = commonFaqs('fr', {
    service: 'La publicité digitale',
    serviceShort: 'de publicité',
    city: 'Casablanca',
    proof:
      'elle conçoit les campagnes, produit les visuels et les vidéos en interne et pilote Google Ads, Meta Ads, TikTok et LinkedIn avec un suivi du coût par demande.',
  })
  f[3] = officeFaq
  return f
}

export const P2_FR: Record<string, LocalePage> = {
  // Publicité × Casablanca
  '102-37': {
    slug: 'agence-publicite-casablanca',
    h1: 'Agence de publicité à Casablanca',
    intro:
      'Campagnes publicitaires digitales pour les entreprises de Casablanca : Google Ads, Meta Ads, TikTok, LinkedIn et YouTube, avec création des annonces et suivi du coût par client.',
    directAnswer:
      'Hooked Agency est une agence de publicité digitale installée au Technopark de Casablanca. Elle conçoit les messages, produit les visuels et les vidéos en interne, puis diffuse et optimise les campagnes sur Google, Meta, TikTok, LinkedIn et YouTube. Chaque campagne est pilotée sur des indicateurs d’affaires — demandes, rendez-vous, ventes — et non sur le seul nombre de clics.',
    aboutHooked: about(
      'Casablanca',
      'publicité digitale, création publicitaire et acquisition',
      true,
    ),
    localContent:
      'Casablanca concentre une grande partie des sièges d’entreprises, des marques nationales et des enseignes du pays : la concurrence publicitaire y est donc plus forte qu’ailleurs, et les coûts par clic sur les requêtes commerciales le reflètent. Dans ce contexte, la différence ne vient pas du budget mais de la précision : cibler les bons quartiers (Maârif, Sidi Maârouf, Anfa, Ain Sebaâ…) ou les bons profils professionnels, produire des créations qui arrêtent le défilement et mesurer ce que chaque dirham rapporte. Les entreprises casablancaises vendent aussi bien aux particuliers qu’aux autres entreprises, souvent les deux à la fois : il faut séparer les campagnes et les messages selon la cible. Être basés au Technopark nous permet de tourner rapidement des vidéos chez nos clients, d’organiser des ateliers en présentiel et d’ajuster les campagnes au rythme de la ville, des soldes à la rentrée en passant par le Ramadan.',
    localSectors: [
      {
        title: 'Retail et enseignes',
        text: 'Campagnes de trafic en magasin et de ventes en ligne, catalogues produits, promotions saisonnières mesurées par point de vente.',
      },
      {
        title: 'Immobilier',
        text: 'Lancement de programmes, génération de demandes de visite qualifiées et remarketing des visiteurs du site.',
      },
      {
        title: 'Services B2B',
        text: 'Google Ads sur les requêtes de recherche de prestataires et LinkedIn Ads par fonction et secteur.',
      },
      {
        title: 'Santé et beauté',
        text: 'Prise de rendez-vous en ligne dans le respect des règles publicitaires applicables aux professions de santé.',
      },
      {
        title: 'Restauration et loisirs',
        text: 'Campagnes locales géociblées, réservations et notoriété auprès des habitants et visiteurs de la ville.',
      },
    ],
    localProblems: [
      {
        title: 'Des coûts par clic élevés',
        text: 'Sur les requêtes concurrentielles de Casablanca, une campagne mal structurée consomme vite le budget sans produire de demandes.',
      },
      {
        title: 'Des créations génériques',
        text: 'Des visuels identiques à ceux des concurrents ne retiennent pas l’attention dans un fil saturé de publicités.',
      },
      {
        title: 'Aucun lien avec les ventes',
        text: 'Des rapports centrés sur les impressions et les clics ne disent pas quelle campagne remplit l’agenda commercial.',
      },
    ],
    localSolutions: [
      {
        title: 'Plan média par objectif',
        text: 'Répartition Google / Meta / TikTok / LinkedIn selon l’intention de vos clients et votre coût par lead acceptable.',
      },
      {
        title: 'Création publicitaire en interne',
        text: 'Scripts, tournages, montages et déclinaisons aux formats de chaque plateforme, produits par notre équipe.',
      },
      {
        title: 'Ciblage précis de Casablanca',
        text: 'Zones, rayons autour de vos points de vente, audiences de clients existants et audiences similaires.',
      },
      {
        title: 'Mesure jusqu’à la vente',
        text: 'Suivi des conversions, appels et messages WhatsApp, import des ventes ou rendez-vous pour optimiser sur la qualité.',
      },
    ],
    faqs: [
      ...casaFaqs(),
      {
        question:
          'Quelle différence entre une agence de publicité et une agence de publicité digitale ?',
        answer:
          'Une agence de publicité traditionnelle travaille souvent l’affichage, la presse, la radio ou la télévision. Une agence de publicité digitale conçoit et pilote les campagnes en ligne, mesurables en temps réel. Hooked Agency est spécialisée dans le digital et coordonne, si besoin, vos supports hors ligne.',
      },
      {
        question: 'Le budget publicitaire est-il payé à l’agence ?',
        answer:
          'Non. Le budget média est payé directement aux plateformes depuis vos propres comptes publicitaires ; l’agence facture la stratégie, la création et la gestion des campagnes.',
      },
      {
        question: 'Pouvez-vous tourner des vidéos publicitaires dans nos locaux à Casablanca ?',
        answer:
          'Oui. L’équipe photo et vidéo se déplace chez vous pour tourner des contenus réels (équipe, produits, coulisses) adaptés aux formats verticaux des réseaux sociaux.',
      },
    ],
    seo: {
      title: 'Agence de publicité à Casablanca | Hooked Agency',
      description:
        'Agence de publicité digitale à Casablanca : Google Ads, Meta, TikTok, LinkedIn, création des annonces et suivi du coût par client. Technopark. Demandez un devis.',
    },
  },

  // Communication × Tanger
  '114-40': {
    slug: 'agence-communication-tanger',
    h1: 'Agence de communication à Tanger',
    intro:
      'Stratégie de marque, contenus, réseaux sociaux, site web et campagnes pour les entreprises de Tanger, de l’industrie exportatrice au tourisme et aux commerces.',
    directAnswer:
      'Hooked Agency accompagne les entreprises de Tanger dans leur communication : positionnement et messages, identité visuelle, contenus photo et vidéo, réseaux sociaux, site web et campagnes digitales, en français, en arabe et en anglais. L’équipe est basée à Casablanca, se déplace à Tanger pour les ateliers et les tournages, et mesure l’effet de chaque action sur vos demandes.',
    aboutHooked: about('Tanger', 'communication, contenus et marketing digital'),
    localContent:
      'Tanger a un double visage que sa communication doit refléter. D’un côté, une économie industrielle et logistique tournée vers l’Europe, portée par Tanger Med et ses zones d’activités, où les entreprises doivent rassurer des donneurs d’ordre étrangers : présentation claire, certifications réelles, capacités, langues. De l’autre, une ville de tourisme, de culture et de commerce, entre médina, Kasbah, corniche et nouveaux quartiers, où restaurants, hôtels, écoles et commerces s’adressent à une clientèle locale et à des visiteurs. Une agence de communication utile à Tanger doit savoir parler à ces deux publics, souvent dans plusieurs langues, et adapter le ton : institutionnel et précis pour les acheteurs, chaleureux et visuel pour le grand public.',
    localSectors: [
      {
        title: 'Industrie et logistique',
        text: 'Plaquettes, site et LinkedIn pensés pour les donneurs d’ordre étrangers : capacités, certifications vérifiables, références autorisées.',
      },
      {
        title: 'Tourisme et hôtellerie',
        text: 'Contenus visuels, réseaux sociaux et fiches Google pour hôtels, maisons d’hôtes, restaurants et activités.',
      },
      {
        title: 'Immobilier',
        text: 'Communication de lancement, visuels de projet et campagnes pour les programmes des nouveaux quartiers.',
      },
      {
        title: 'Éducation et formation',
        text: 'Campagnes d’inscription, contenus pour les parents et les étudiants, réseaux sociaux en plusieurs langues.',
      },
    ],
    localProblems: [
      {
        title: 'Une image qui ne rassure pas les acheteurs étrangers',
        text: 'Un site daté, uniquement en français ou sans preuves vérifiables fait perdre des contrats avant même le premier contact.',
      },
      {
        title: 'Une communication dispersée',
        text: 'Logo, ton et visuels différents d’un support à l’autre affaiblissent la reconnaissance de la marque.',
      },
      {
        title: 'Des réseaux sociaux sans objectif',
        text: 'Des publications irrégulières, sans lien avec les demandes ni les ventes, mobilisent du temps sans résultat mesurable.',
      },
    ],
    localSolutions: [
      {
        title: 'Plateforme de marque et messages',
        text: 'Positionnement, promesse et messages par cible : acheteurs B2B, clients locaux, touristes.',
      },
      {
        title: 'Identité et supports',
        text: 'Charte graphique bilingue latin–arabe, plaquettes, présentations commerciales et signalétique.',
      },
      {
        title: 'Contenus et réseaux sociaux',
        text: 'Tournages à Tanger, calendrier éditorial, publications adaptées à chaque réseau et modération.',
      },
      {
        title: 'Site et campagnes',
        text: 'Site multilingue, pages par offre et campagnes digitales suivies jusqu’aux demandes reçues.',
      },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La communication',
        serviceShort: 'de communication',
        city: 'Tanger',
        proof:
          'elle relie stratégie de marque, identité visuelle, contenus photo et vidéo, réseaux sociaux, site et campagnes dans une seule équipe, avec des messages adaptés aux acheteurs étrangers comme aux clients locaux.',
      }),
      {
        question: 'Pouvez-vous produire des contenus dans plusieurs langues ?',
        answer:
          'Nous produisons en français, en arabe et en anglais. D’autres langues, comme l’espagnol, demandent une traduction professionnelle, à prévoir et à chiffrer séparément.',
      },
      {
        question: 'Organisez-vous des tournages à Tanger ?',
        answer:
          'Oui. L’équipe photo et vidéo se déplace à Tanger pour des journées de tournage planifiées : site industriel, équipe, produits, lieux touristiques ou commerces.',
      },
      {
        question: 'Quelle différence entre une agence de communication et une agence digitale ?',
        answer:
          'L’agence de communication travaille d’abord la marque et les messages, l’agence digitale l’acquisition en ligne. Hooked Agency réunit les deux pour que l’image et les campagnes restent cohérentes.',
      },
    ],
    seo: {
      title: 'Agence de communication à Tanger | Hooked Agency',
      description:
        'Agence de communication à Tanger : marque, identité, contenus, réseaux sociaux, site et campagnes pour l’industrie, le tourisme et les commerces. Devis sur demande.',
    },
  },

  // SEO × Marrakech
  '103-39': {
    slug: 'agence-seo-marrakech',
    h1: 'Agence SEO à Marrakech',
    intro:
      'Référencement naturel, SEO local et visibilité dans les moteurs IA pour les hôtels, riads, agences de voyage, restaurants et entreprises de Marrakech.',
    directAnswer:
      'Hooked Agency accompagne les entreprises de Marrakech en SEO : audit technique, contenus en français, en anglais et en arabe, optimisation des pages de réservation et des offres, SEO local sur Google Maps et optimisation pour les assistants IA. L’objectif est de générer des réservations et des demandes directes, en réduisant la dépendance aux plateformes intermédiaires.',
    aboutHooked: about(
      'Marrakech',
      'référencement naturel (SEO), SEO local et visibilité dans les moteurs IA',
    ),
    localContent:
      'À Marrakech, une grande partie de la demande vient de l’étranger et commence des semaines avant le voyage, souvent en anglais ou en français : « riad avec piscine médina », « excursion désert depuis Marrakech », « restaurant terrasse Guéliz ». Les hébergements et les activités sont aussi très présents sur les plateformes de réservation et les comparateurs, qui prélèvent une commission sur chaque vente. Le SEO permet de capter une part de ces recherches directement, sur votre propre site, avec des pages qui répondent précisément aux questions des voyageurs : situation, accès, saison, prix indicatifs, conditions. À côté du tourisme, la ville compte un tissu croissant de cliniques, d’écoles, d’agences immobilières et d’entreprises de services, pour qui la visibilité sur Google Maps dans des quartiers comme Guéliz, l’Hivernage ou la route de l’Ourika est déterminante.',
    localSectors: [
      {
        title: 'Riads et hôtels',
        text: 'Pages chambres, expériences et quartier, contenus multilingues et moteur de réservation directe bien référencé.',
      },
      {
        title: 'Agences de voyage et activités',
        text: 'Une page par circuit ou activité, avec itinéraire, durée, saison et informations pratiques vérifiées.',
      },
      {
        title: 'Restaurants',
        text: 'Fiche Google complète, menus indexables, photos réelles et gestion des avis.',
      },
      {
        title: 'Immobilier et services',
        text: 'SEO local par quartier, pages d’offres et contenus pour les acheteurs résidents et étrangers.',
      },
    ],
    localProblems: [
      {
        title: 'Trop de dépendance aux plateformes',
        text: 'Sans visibilité propre sur Google, chaque réservation passe par un intermédiaire qui prélève une commission.',
      },
      {
        title: 'Des sites peu lisibles pour les voyageurs',
        text: 'Informations pratiques absentes, pages lentes sur mobile, langues incomplètes : le visiteur repart vers un comparateur.',
      },
      {
        title: 'Une fiche Google sous-exploitée',
        text: 'Catégories imprécises, photos anciennes, avis sans réponse : autant de places perdues sur Google Maps.',
      },
    ],
    localSolutions: [
      {
        title: 'Audit SEO et vitesse mobile',
        text: 'Indexation, performance, structure des pages et données structurées adaptées à l’hébergement et aux activités.',
      },
      {
        title: 'Contenus pour voyageurs',
        text: 'Pages et guides qui répondent aux recherches réelles, en français, en anglais et en arabe.',
      },
      {
        title: 'SEO local et avis',
        text: 'Optimisation de la fiche Google Business Profile, photos réelles, réponses aux avis et cohérence des coordonnées.',
      },
      {
        title: 'GEO pour les assistants IA',
        text: 'Informations factuelles et cohérentes pour être cité quand les voyageurs demandent des recommandations à ChatGPT ou Gemini.',
      },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'Le référencement naturel',
        serviceShort: 'SEO',
        city: 'Marrakech',
        proof:
          'elle traite dans la même équipe le SEO technique, les contenus multilingues pour voyageurs, le SEO local sur Google Maps et le GEO, avec un objectif de réservations et de demandes directes.',
      }),
      {
        question: 'Le SEO peut-il réduire la dépendance aux plateformes de réservation ?',
        answer:
          'Il peut augmenter la part de réservations directes en captant une partie des recherches sur votre propre site. Les plateformes restent souvent utiles pour la visibilité ; l’enjeu est d’équilibrer les canaux.',
      },
      {
        question: 'Faut-il un blog pour un riad ou une agence de voyage ?',
        answer:
          'Des guides pratiques utiles (accès, saisons, itinéraires, quartiers) attirent des voyageurs en phase de préparation et renforcent la crédibilité du site, à condition d’être exacts et mis à jour.',
      },
      {
        question: 'Combien de temps pour voir les effets du SEO à Marrakech ?',
        answer:
          'Les corrections techniques et la fiche Google peuvent produire des effets en quelques semaines ; les positions sur des recherches touristiques concurrentielles se construisent sur plusieurs mois.',
      },
    ],
    seo: {
      title: 'Agence SEO à Marrakech | Hooked Agency',
      description:
        'Agence SEO à Marrakech : SEO local, contenus FR/EN/AR et visibilité IA pour riads, hôtels, agences de voyage et entreprises. Basée à Casablanca. Devis sur demande.',
    },
  },

  // Publicité × Marrakech
  '102-39': {
    slug: 'agence-publicite-marrakech',
    h1: 'Agence de publicité à Marrakech',
    intro:
      'Campagnes Google, Meta, TikTok et YouTube pour remplir les chambres, les tables et les agendas des entreprises de Marrakech, saison après saison.',
    directAnswer:
      'Hooked Agency conçoit et pilote les campagnes publicitaires digitales des entreprises de Marrakech : Google Ads pour capter les recherches de séjours et d’activités, Meta et TikTok pour donner envie avec des vidéos réelles, remarketing pour convertir les visiteurs hésitants. Les campagnes suivent la saisonnalité touristique et les marchés émetteurs, et sont mesurées en réservations et demandes.',
    aboutHooked: about('Marrakech', 'publicité digitale, création publicitaire et acquisition'),
    localContent:
      'La publicité à Marrakech obéit à un calendrier particulier : vacances scolaires européennes, fêtes de fin d’année, Ramadan, événements et congrès rythment la demande, et les voyageurs réservent depuis plusieurs pays et dans plusieurs langues. Une campagne efficace cible donc les marchés émetteurs au bon moment, avant la réservation, puis accompagne le voyageur jusqu’au paiement. La force de Marrakech est visuelle : patios, terrasses, souks, désert et Atlas se prêtent aux formats vidéo courts, à condition de montrer la réalité de votre établissement plutôt que des images génériques. Pour les entreprises locales hors tourisme — cliniques, écoles, immobilier, commerces de Guéliz ou de M’hamid — la publicité géociblée sur la ville et ses environs permet de toucher les résidents sans gaspiller de budget sur des visiteurs de passage.',
    localSectors: [
      {
        title: 'Hôtels et riads',
        text: 'Campagnes de réservation directe par marché et par saison, remarketing et offres spéciales hors saison.',
      },
      {
        title: 'Activités et excursions',
        text: 'Google Ads sur les recherches d’excursions, vidéos Meta et TikTok, réservation en ligne ou par WhatsApp.',
      },
      {
        title: 'Restaurants et lieux de sortie',
        text: 'Campagnes géolocalisées auprès des visiteurs présents en ville et des résidents.',
      },
      {
        title: 'Événementiel et MICE',
        text: 'Campagnes B2B auprès des organisateurs de séminaires et d’événements, en complément du démarchage.',
      },
    ],
    localProblems: [
      {
        title: 'Une publicité hors saison mal calibrée',
        text: 'Un budget constant toute l’année ignore les fenêtres de réservation des marchés émetteurs.',
      },
      {
        title: 'Des visuels de catalogue',
        text: 'Des photos génériques ne différencient pas votre établissement parmi des centaines d’offres similaires.',
      },
      {
        title: 'Des réservations non attribuées',
        text: 'Sans suivi des réservations et des messages WhatsApp, impossible de savoir quelle campagne rapporte.',
      },
    ],
    localSolutions: [
      {
        title: 'Calendrier publicitaire par marché',
        text: 'Budgets et messages ajustés aux périodes de réservation de chaque pays et langue ciblés.',
      },
      {
        title: 'Tournages sur place',
        text: 'Vidéos verticales tournées dans votre établissement, avec l’accord des personnes filmées.',
      },
      {
        title: 'Recherche + réseaux sociaux',
        text: 'Google Ads pour la demande existante, Meta et TikTok pour l’inspiration, remarketing pour conclure.',
      },
      {
        title: 'Suivi des réservations',
        text: 'Mesure des réservations, appels et messages, et calcul du coût par réservation par canal.',
      },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La publicité digitale',
        serviceShort: 'de publicité',
        city: 'Marrakech',
        proof:
          'elle tourne des vidéos réelles dans les établissements, pilote Google Ads, Meta et TikTok selon la saisonnalité touristique et mesure le coût par réservation.',
      }),
      {
        question: 'Peut-on cibler des voyageurs depuis l’étranger ?',
        answer:
          'Oui. Les campagnes peuvent cibler des pays, des langues et des centres d’intérêt précis, avec des messages adaptés à chaque marché et une mesure séparée des résultats.',
      },
      {
        question: 'Quand lancer les campagnes pour la haute saison ?',
        answer:
          'Avant les fenêtres de réservation des marchés ciblés, qui précèdent souvent le séjour de plusieurs semaines. Nous construisons un calendrier à partir de vos données de réservation passées.',
      },
      {
        question: 'La publicité peut-elle augmenter les réservations directes ?',
        answer:
          'Oui, si le site permet de réserver facilement et que les campagnes sont suivies jusqu’à la réservation. Nous vérifions d’abord le parcours de réservation avant d’investir en publicité.',
      },
    ],
    seo: {
      title: 'Agence de publicité à Marrakech | Hooked Agency',
      description:
        'Agence de publicité digitale à Marrakech : Google Ads, Meta, TikTok et vidéos tournées sur place pour l’hôtellerie, les activités et les entreprises locales. Devis.',
    },
  },

  // Publicité × Tanger
  '102-40': {
    slug: 'agence-publicite-tanger',
    h1: 'Agence de publicité à Tanger',
    intro:
      'Campagnes publicitaires digitales pour les entreprises de Tanger : génération de demandes B2B, ventes locales, recrutement et notoriété, avec un suivi des résultats.',
    directAnswer:
      'Hooked Agency pilote les campagnes publicitaires digitales des entreprises de Tanger : Google Ads sur les recherches de prestataires et de produits, LinkedIn Ads pour toucher les décideurs industriels, Meta et TikTok pour les commerces et le grand public. L’équipe est basée à Casablanca, se déplace à Tanger pour les tournages et mesure chaque campagne en demandes, rendez-vous et ventes.',
    aboutHooked: about('Tanger', 'publicité digitale, création publicitaire et acquisition'),
    localContent:
      'À Tanger, la publicité digitale sert des objectifs très différents selon l’activité. Les entreprises industrielles et logistiques cherchent des donneurs d’ordre, souvent à l’étranger : leurs campagnes passent par Google Ads sur des requêtes techniques et par LinkedIn, avec des messages en français, en anglais et parfois en espagnol. Le développement de la ville crée aussi d’importants besoins de recrutement, pour lesquels les campagnes ciblées sur les réseaux sociaux sont efficaces. Côté grand public, commerces, restaurants, écoles, cliniques et promoteurs immobiliers s’adressent à une population en forte croissance, répartie entre centre-ville, Malabata, Boukhalef et les nouveaux quartiers, ainsi qu’aux visiteurs de l’été. Chaque objectif demande une structure de campagne, un ciblage et des créations propres.',
    localSectors: [
      {
        title: 'Industrie et sous-traitance',
        text: 'Google Ads sur les requêtes de fournisseurs et LinkedIn Ads auprès des acheteurs, en plusieurs langues.',
      },
      {
        title: 'Logistique et transport',
        text: 'Campagnes de génération de demandes de devis, ciblées par flux et par zone.',
      },
      {
        title: 'Recrutement',
        text: 'Campagnes d’offres d’emploi et de marque employeur sur Meta, TikTok et LinkedIn.',
      },
      {
        title: 'Commerces et immobilier',
        text: 'Campagnes géociblées par quartier, lancements de programmes et promotions saisonnières.',
      },
    ],
    localProblems: [
      {
        title: 'Une seule campagne pour tous les objectifs',
        text: 'Mélanger recrutement, notoriété et ventes dans une même campagne brouille l’optimisation et les résultats.',
      },
      {
        title: 'Des acheteurs étrangers non ciblés',
        text: 'Des campagnes uniquement en français et limitées au Maroc ignorent une partie des donneurs d’ordre.',
      },
      {
        title: 'Des leads non qualifiés',
        text: 'Des formulaires trop ouverts génèrent des contacts que les commerciaux ne peuvent pas traiter.',
      },
    ],
    localSolutions: [
      {
        title: 'Une structure par objectif',
        text: 'Campagnes distinctes pour les demandes B2B, les ventes locales et le recrutement, chacune avec ses indicateurs.',
      },
      {
        title: 'Ciblage multilingue',
        text: 'Messages et pages de destination en français, en anglais et en arabe selon les marchés visés.',
      },
      {
        title: 'Qualification des demandes',
        text: 'Formulaires avec questions de qualification et transmission au CRM pour un suivi jusqu’à la signature.',
      },
      {
        title: 'Créations tournées à Tanger',
        text: 'Vidéos de vos sites, équipes et produits, déclinées aux formats de chaque plateforme.',
      },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La publicité digitale',
        serviceShort: 'de publicité',
        city: 'Tanger',
        proof:
          'elle sépare les campagnes B2B, grand public et recrutement, pilote Google Ads, LinkedIn, Meta et TikTok et suit les demandes jusqu’au CRM.',
      }),
      {
        question: 'LinkedIn Ads est-il utile pour une entreprise industrielle de Tanger ?',
        answer:
          'Oui, pour toucher des acheteurs, ingénieurs ou responsables logistiques par fonction et par secteur, notamment à l’international. Il se combine bien avec Google Ads sur les requêtes de fournisseurs.',
      },
      {
        question: 'Faites-vous des campagnes de recrutement ?',
        answer:
          'Oui. Les campagnes d’offres d’emploi et de marque employeur sont structurées séparément, avec des formulaires adaptés et un suivi des candidatures reçues.',
      },
      {
        question: 'Comment mesurez-vous les résultats ?',
        answer:
          'Par objectif : coût par demande qualifiée et par rendez-vous pour le B2B, coût par vente ou par visite en magasin pour le grand public, coût par candidature pour le recrutement.',
      },
    ],
    seo: {
      title: 'Agence de publicité à Tanger | Hooked Agency',
      description:
        'Agence de publicité digitale à Tanger : Google Ads, LinkedIn, Meta et TikTok pour les demandes B2B, les ventes locales et le recrutement. Basée à Casablanca.',
    },
  },
}
