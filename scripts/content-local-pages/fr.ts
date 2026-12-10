import { commonFaqs, type LocalePage } from './types'

/**
 * Pages locales FR (brouillons). Contexte économique décrit en termes généraux et vérifiables :
 * les secteurs cités sont le tissu économique local, jamais des références clients.
 */
const about = (city: string, what: string) =>
  `Hooked Agency est une agence marketing digital 360° basée au Technopark de Casablanca. Elle accompagne les entreprises de ${city} et de tout le Maroc en ${what}, avec une équipe interne qui réunit stratégie, design, développement web, SEO, production vidéo, publicité et community management. Pas de bureau à ${city} : un interlocuteur dédié, un travail à distance au quotidien et des déplacements quand le projet le demande.`

export const FR: Record<number, LocalePage> = {
  // SEO × Tanger
  19: {
    slug: 'agence-seo-tanger',
    h1: 'Agence SEO à Tanger',
    intro:
      'Référencement naturel, SEO local et visibilité dans les moteurs IA pour les entreprises de Tanger : industrie, logistique, import-export, commerce et services.',
    directAnswer:
      'Hooked Agency accompagne les entreprises de Tanger en SEO : audit technique, stratégie de mots-clés en français, en anglais et en arabe, contenus orientés acheteurs B2B, fiche Google Business Profile et optimisation pour les réponses de ChatGPT, Gemini et Perplexity. L’équipe est basée à Casablanca et pilote chaque projet avec des objectifs mesurés dans Search Console.',
    aboutHooked: about('Tanger', 'référencement naturel (SEO), visibilité dans les moteurs IA (GEO) et acquisition'),
    localContent:
      'Tanger s’est imposée comme une plateforme industrielle et logistique tournée vers l’export, portée par le port de Tanger Med, ses zones d’activités et la filière automobile. Une grande partie des décisions d’achat y commence pourtant par une recherche : un acheteur européen qui cherche un sous-traitant, un transitaire, un fournisseur d’emballage ou un prestataire logistique compare d’abord les sites qui apparaissent sur Google. Pour une entreprise tangéroise, le SEO consiste donc à être trouvée sur des requêtes précises, souvent en anglais, par des interlocuteurs qui ne connaissent pas encore la marque. À côté de ce marché B2B, la ville compte un tissu dense de commerces, de cliniques, d’écoles et de services qui se jouent sur Google Maps, de Malabata au centre-ville. Notre travail relie les deux : pages d’offres structurées par métier pour les acheteurs, et SEO local pour les clients de proximité.',
    localSectors: [
      { title: 'Industrie et sous-traitance', text: 'Pages par procédé, capacité et certification, pensées pour les requêtes techniques des acheteurs et des bureaux d’achat.' },
      { title: 'Automobile', text: 'Visibilité des équipementiers et prestataires de la filière sur les requêtes fournisseurs, en français et en anglais.' },
      { title: 'Logistique et transport', text: 'SEO des offres de transit, d’entreposage et de transport : une page par service, par flux et par zone desservie.' },
      { title: 'Import-export et négoce', text: 'Contenus multilingues qui répondent aux questions des clients étrangers : délais, incoterms, documents, conditionnement.' },
      { title: 'Commerces et services locaux', text: 'Fiche Google Business Profile, avis et pages locales pour capter la recherche de proximité à Tanger.' },
    ],
    localProblems: [
      { title: 'Un site vitrine que les acheteurs ne trouvent pas', text: 'Une page « Nos services » générique ne se positionne sur aucune requête précise : les acheteurs tombent sur des concurrents mieux structurés.' },
      { title: 'Des contenus uniquement en français', text: 'Une partie des donneurs d’ordre cherche en anglais. Sans pages dédiées, l’entreprise reste invisible sur ces requêtes.' },
      { title: 'Aucune mesure du retour', text: 'Sans Search Console ni suivi des formulaires, impossible de savoir quelles requêtes amènent des demandes de devis.' },
    ],
    localSolutions: [
      { title: 'Audit SEO technique et sémantique', text: 'Indexation, vitesse mobile, structure, balisage et cannibalisation : une liste d’actions classée par impact.' },
      { title: 'Architecture par offre et par langue', text: 'Une page par service et par langue, avec les questions des acheteurs, les spécifications et les preuves vérifiables.' },
      { title: 'SEO local et Google Business Profile', text: 'Fiche complète, catégories, photos réelles, avis clients et cohérence des coordonnées sur les annuaires.' },
      { title: 'GEO : être cité par les moteurs IA', text: 'Réponses directes, données structurées et informations d’entreprise cohérentes pour être repris par ChatGPT, Gemini et Perplexity.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'Le référencement naturel',
        serviceShort: 'SEO',
        city: 'Tanger',
        proof:
          'elle traite le SEO technique, les contenus multilingues, le SEO local et le GEO dans la même équipe, avec une développeuse web experte SEO qui intervient directement sur le code du site.',
      }),
      {
        question: 'Combien de temps faut-il pour voir les résultats du SEO à Tanger ?',
        answer:
          'Les corrections techniques produisent souvent leurs premiers effets en quelques semaines. Les positions sur des requêtes concurrentielles se construisent généralement sur plusieurs mois, selon l’historique du site, la concurrence et le rythme de publication. Nous suivons chaque mois les impressions, les clics et les demandes générées dans Search Console et Analytics.',
      },
      {
        question: 'Faut-il des pages en anglais pour toucher les acheteurs étrangers ?',
        answer:
          'Si vos clients ou donneurs d’ordre sont à l’étranger, oui : ils cherchent dans leur langue. Nous créons des pages réellement rédigées pour ces requêtes, reliées entre elles par des balises hreflang, plutôt qu’une traduction automatique.',
      },
      {
        question: 'Combien coûte une agence SEO à Tanger ?',
        answer:
          'Le budget dépend de la taille du site, du nombre de langues, de la concurrence et du volume de contenus à produire. Après un diagnostic, Hooked Agency vous remet un devis détaillé par livrable. Demandez votre proposition via le formulaire de cette page.',
      },
      {
        question: 'Le SEO aide-t-il à apparaître dans ChatGPT et Gemini ?',
        answer:
          'En partie : les moteurs IA s’appuient sur des pages bien structurées, des informations d’entreprise cohérentes et des sources tierces qui vous citent. Nous ajoutons au SEO un travail GEO dédié : réponses directes, FAQ, données structurées et suivi de vos mentions dans ces assistants.',
      },
    ],
    seo: {
      title: 'Agence SEO à Tanger | Hooked Agency',
      description:
        'Agence SEO à Tanger : audit, SEO local, contenus FR/EN/AR et visibilité IA pour l’industrie, la logistique et l’export. Basée à Casablanca. Demandez un devis.',
    },
  },

  // SEO × Rabat
  20: {
    slug: 'agence-seo-rabat',
    h1: 'Agence SEO à Rabat',
    intro:
      'Référencement naturel, SEO local et visibilité dans les moteurs IA pour les entreprises, établissements et organisations de Rabat.',
    directAnswer:
      'Hooked Agency accompagne les organisations de Rabat en SEO : audit technique, contenus en français, en arabe et en anglais, SEO local sur Google Maps et optimisation pour les assistants IA. Nous travaillons pour des cabinets de conseil, des établissements de santé, des écoles et des entreprises de services, avec des objectifs suivis dans Search Console et un reporting mensuel.',
    aboutHooked: about('Rabat', 'référencement naturel (SEO), visibilité dans les moteurs IA (GEO) et acquisition'),
    localContent:
      'Capitale administrative du Royaume, Rabat concentre les ministères, les institutions publiques, les représentations diplomatiques et de nombreuses organisations internationales. Autour de ce cœur institutionnel s’est développé un marché de services exigeant : cabinets de conseil et d’études, établissements d’enseignement supérieur, cliniques et centres médicaux, sociétés de services et prestataires du secteur public, très présents à Agdal, Hay Riad et Souissi. Ici, la recherche Google sert autant à trouver un prestataire qu’à vérifier sa crédibilité : un décideur consulte les pages d’expertise, les auteurs, les publications et les avis avant tout contact. Le public est souvent trilingue, et une même organisation doit répondre en français, en arabe et parfois en anglais. Le SEO à Rabat repose donc sur des contenus d’expertise sérieux, une structure claire par service et une présence locale soignée.',
    localSectors: [
      { title: 'Institutions et organisations', text: 'Sites d’information accessibles et bien indexés, contenus bilingues français-arabe et pages faciles à citer.' },
      { title: 'Éducation et enseignement supérieur', text: 'Pages formations, admissions et campus optimisées pour les requêtes des étudiants et des parents.' },
      { title: 'Conseil et services aux entreprises', text: 'Pages d’expertise, études de cas autorisées et articles qui installent l’autorité sur des requêtes B2B.' },
      { title: 'Santé', text: 'SEO local des cliniques et cabinets, pages spécialités et informations pratiques, dans le respect des règles de communication médicale.' },
      { title: 'Services et commerces de proximité', text: 'Google Business Profile, avis et pages par quartier pour capter la recherche locale.' },
    ],
    localProblems: [
      { title: 'Une expertise réelle, peu visible en ligne', text: 'Les compétences existent mais les pages ne répondent pas aux questions que posent les décideurs sur Google.' },
      { title: 'Le bilinguisme mal géré', text: 'Versions arabes incomplètes, traductions automatiques ou absence de hreflang : Google affiche la mauvaise langue, ou aucune.' },
      { title: 'Une fiche Google négligée', text: 'Horaires, catégories et photos non à jour : la fiche fait perdre des contacts au lieu d’en générer.' },
    ],
    localSolutions: [
      { title: 'Audit et plan d’action SEO', text: 'Technique, contenus, concurrence et opportunités de mots-clés, avec une feuille de route trimestrielle.' },
      { title: 'Contenus d’expertise en FR, AR et EN', text: 'Pages services, guides et FAQ rédigés pour chaque langue, reliés par hreflang et un maillage interne logique.' },
      { title: 'SEO local à Rabat', text: 'Optimisation de la fiche Google Business Profile, gestion des avis et pages locales cohérentes.' },
      { title: 'GEO et données structurées', text: 'Balisage Organization, Service et FAQ, réponses directes et suivi des mentions dans les assistants IA.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'Le référencement naturel',
        serviceShort: 'SEO',
        city: 'Rabat',
        proof:
          'elle couvre le SEO technique, les contenus en français, en arabe et en anglais, le SEO local et le GEO, avec une développeuse web experte SEO qui intervient directement sur les sites.',
      }),
      {
        question: 'Comment référencer un site en français et en arabe à Rabat ?',
        answer:
          'Chaque langue doit avoir ses propres URL, des contenus rédigés pour ses requêtes et des balises hreflang qui relient les versions. L’arabe demande aussi une mise en page de droite à gauche soignée. Nous auditons ces points et corrigeons la structure avant de produire les contenus.',
      },
      {
        question: 'Le SEO convient-il aux établissements de santé et d’enseignement ?',
        answer:
          'Oui, à condition de respecter leurs règles : informations exactes, pas de promesses de résultats médicaux, contenus validés par l’établissement. Le SEO local et les pages pratiques (spécialités, formations, admissions, accès) apportent souvent les premiers gains.',
      },
      {
        question: 'Quel budget prévoir pour le SEO à Rabat ?',
        answer:
          'Le budget dépend du nombre de pages, de langues et du niveau de concurrence. Hooked Agency réalise d’abord un diagnostic, puis propose un devis détaillé par livrable. Les tarifs sont communiqués sur devis.',
      },
      {
        question: 'Comment mesurez-vous les résultats ?',
        answer:
          'Avec Google Search Console, Google Analytics 4 et le suivi des formulaires et appels : impressions, clics, positions sur les requêtes cibles et contacts générés. Vous avez accès aux mêmes outils que nous.',
      },
    ],
    seo: {
      title: 'Agence SEO à Rabat | Hooked Agency',
      description:
        'Agence SEO à Rabat : audit, contenus FR/AR/EN, SEO local et visibilité IA pour conseil, santé, éducation et services. Basée à Casablanca. Devis sur demande.',
    },
  },

  // Création de site web × Rabat
  21: {
    slug: 'creation-site-web-rabat',
    h1: 'Création de site web à Rabat',
    intro:
      'Sites vitrines, sites institutionnels et plateformes sur mesure pour les organisations et les entreprises de Rabat : rapides, bilingues et prêts pour le SEO.',
    directAnswer:
      'Hooked Agency conçoit et développe des sites web pour les entreprises et organisations de Rabat : sites institutionnels bilingues français-arabe, sites de services, plateformes de formation ou de prise de rendez-vous. Chaque site est pensé pour le mobile, l’accessibilité, la sécurité et le référencement dès la maquette, puis livré avec un CMS que vos équipes administrent.',
    aboutHooked: about('Rabat', 'création de sites web, référencement et acquisition'),
    localContent:
      'À Rabat, un site web est souvent le premier point de contact avec une institution, une école, une clinique ou un cabinet. Il doit inspirer confiance, présenter une information exacte et rester simple à mettre à jour par des équipes qui ne sont pas techniques. Le public est trilingue et consulte majoritairement depuis un smartphone : une version arabe lisible de droite à gauche, des pages légères et des formulaires clairs font la différence. Les organisations de la capitale ont aussi des exigences spécifiques : accessibilité, protection des données personnelles, hébergement fiable et capacité à publier rapidement des actualités ou des appels à candidatures. Notre équipe conçoit ces sites avec ces contraintes dès le départ, de l’arborescence à la mise en ligne, pour les organisations d’Agdal, de Hay Riad, du centre-ville et de toute la région Rabat-Salé.',
    localSectors: [
      { title: 'Institutions et associations', text: 'Sites d’information bilingues, publication d’actualités et de documents, structure claire et accessible.' },
      { title: 'Écoles et universités privées', text: 'Pages formations, demandes d’information et candidatures en ligne, pensées pour les parents et les étudiants.' },
      { title: 'Santé', text: 'Présentation des spécialités et des praticiens, informations pratiques et demande de rendez-vous.' },
      { title: 'Conseil et cabinets', text: 'Sites d’expertise sobres, publications et prise de contact qualifiée.' },
      { title: 'Services aux entreprises', text: 'Sites de génération de demandes, avec pages par offre et suivi des formulaires.' },
    ],
    localProblems: [
      { title: 'Un site ancien difficile à mettre à jour', text: 'Chaque modification passe par un prestataire, l’information vieillit et le site perd en crédibilité.' },
      { title: 'Une version arabe absente ou bâclée', text: 'Traduction partielle, mise en page cassée en RTL : une partie du public ne trouve pas l’information.' },
      { title: 'Lent et mal référencé', text: 'Pages lourdes sur mobile, pas de structure SEO : le site n’apparaît pas sur les recherches qui comptent.' },
    ],
    localSolutions: [
      { title: 'Atelier, arborescence et maquettes', text: 'Objectifs, publics, contenus et parcours définis avant le design, maquettes validées écran par écran.' },
      { title: 'Développement multilingue FR, AR, EN', text: 'URL par langue, mise en page RTL native, balises hreflang et contenus adaptés à chaque public.' },
      { title: 'CMS simple et formation', text: 'Vos équipes publient actualités, pages et documents sans compétence technique, après une formation dédiée.' },
      { title: 'Performance, sécurité et SEO', text: 'Pages rapides sur mobile, HTTPS, sauvegardes, données structurées et suivi Analytics dès la mise en ligne.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La création de sites web',
        serviceShort: 'de création de site web',
        city: 'Rabat',
        proof:
          'le design, le développement, le référencement et la production de contenus visuels sont faits par la même équipe interne, et chaque site est livré avec un CMS administrable et une structure SEO.',
      }),
      {
        question: 'Combien coûte la création d’un site web à Rabat ?',
        answer:
          'Le prix dépend du type de site (vitrine, institutionnel, e-commerce, plateforme), du nombre de langues, des fonctionnalités et des contenus à produire. Hooked Agency établit un devis détaillé après un atelier de cadrage. Les tarifs sont communiqués sur devis.',
      },
      {
        question: 'Quel est le délai de réalisation d’un site ?',
        answer:
          'Un site vitrine demande généralement quelques semaines, un site institutionnel multilingue ou une plateforme davantage. Le délai réel dépend surtout de la disponibilité des contenus et des validations. Le calendrier est fixé dans la proposition.',
      },
      {
        question: 'Pourrons-nous modifier le site nous-mêmes ?',
        answer:
          'Oui. Le site est livré avec un CMS en français et une formation pour vos équipes. Vous êtes propriétaire du site, du nom de domaine et des contenus.',
      },
      {
        question: 'Le site sera-t-il disponible en arabe ?',
        answer:
          'Oui si vous le souhaitez : nous développons des versions arabes natives, avec une mise en page de droite à gauche, des URL dédiées et une rédaction adaptée, pas une simple traduction automatique.',
      },
    ],
    seo: {
      title: 'Création de site web à Rabat | Hooked Agency',
      description:
        'Création de site web à Rabat : sites institutionnels et vitrines bilingues FR/AR, rapides, accessibles et prêts pour le SEO. Basée à Casablanca. Demandez un devis.',
    },
  },

  // Création de site web × Marrakech
  22: {
    slug: 'creation-site-web-marrakech',
    h1: 'Création de site web à Marrakech',
    intro:
      'Sites web pour l’hôtellerie, les riads, la restauration, l’immobilier et les marques de luxe à Marrakech : visuels, multilingues et conçus pour convertir.',
    directAnswer:
      'Hooked Agency crée des sites web pour les acteurs de Marrakech : hôtels, riads, restaurants, agences immobilières et marques haut de gamme. Nous combinons design premium, photo et vidéo produites par notre équipe, versions française, anglaise et arabe, et parcours de réservation ou de contact directs, avec une structure prête pour le référencement local et international.',
    aboutHooked: about('Marrakech', 'création de sites web, production visuelle et acquisition'),
    localContent:
      'L’économie de Marrakech repose largement sur une clientèle internationale : voyageurs, investisseurs, organisateurs d’événements professionnels et acheteurs de résidences. Ces visiteurs découvrent un établissement ou un programme immobilier en ligne, souvent depuis l’étranger, et décident sur la qualité des images, la clarté de l’offre et la facilité de réservation. Pour un hôtel ou un riad, le site est aussi le principal levier pour développer les réservations directes, face à la dépendance aux plateformes de réservation. Pour une agence immobilière ou une marque de luxe, il doit refléter un positionnement haut de gamme sans sacrifier la vitesse sur mobile. Les quartiers comme Guéliz, l’Hivernage, la Médina ou la Palmeraie portent chacun une image différente, et le site doit la traduire. Notre équipe réunit design, développement, photo et vidéo pour construire des sites qui donnent envie et qui convertissent, en français, en anglais et en arabe.',
    localSectors: [
      { title: 'Hôtellerie et riads', text: 'Sites multilingues orientés réservation directe, galeries photo et vidéo, intégration du moteur de réservation de l’établissement.' },
      { title: 'Tourisme et expériences', text: 'Pages d’activités, d’excursions et de circuits avec demandes de réservation et contenus pour la recherche internationale.' },
      { title: 'Restauration', text: 'Menus, ambiance, réservation de table et fiche Google cohérente avec le site.' },
      { title: 'Immobilier', text: 'Fiches programmes et biens, filtres de recherche, formulaires qualifiés pour les acheteurs résidents et étrangers.' },
      { title: 'Luxe et artisanat haut de gamme', text: 'Sites vitrines ou e-commerce à forte identité visuelle, pensés pour une clientèle exigeante.' },
    ],
    localProblems: [
      { title: 'Trop de dépendance aux plateformes', text: 'Sans site performant, les réservations passent par des intermédiaires et leurs commissions.' },
      { title: 'Des visuels qui ne rendent pas justice au lieu', text: 'Photos anciennes ou génériques : le site ne transmet pas l’expérience proposée.' },
      { title: 'Un site lent ou mal traduit', text: 'Pages lourdes sur mobile et traductions approximatives : les visiteurs internationaux repartent.' },
    ],
    localSolutions: [
      { title: 'Design premium et parcours de conversion', text: 'Arborescence pensée pour la réservation ou la demande de visite, appels à l’action clairs à chaque étape.' },
      { title: 'Production photo et vidéo', text: 'Shooting et vidéo réalisés par notre équipe pour montrer le lieu, les espaces et l’expérience.' },
      { title: 'Multilingue FR, EN, AR', text: 'Contenus adaptés à chaque marché, URL par langue et balises hreflang pour le référencement international.' },
      { title: 'Performance et SEO', text: 'Images optimisées, chargement rapide sur mobile, données structurées et suivi des réservations ou contacts.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La création de sites web',
        serviceShort: 'de création de site web',
        city: 'Marrakech',
        proof:
          'la même équipe interne réalise le design, le développement, le référencement et la production photo et vidéo, ce qui permet de livrer un site visuellement fort et techniquement solide.',
      }),
      {
        question: 'Pouvez-vous intégrer un moteur de réservation sur le site d’un riad ou d’un hôtel ?',
        answer:
          'Oui. Nous intégrons le moteur de réservation que vous utilisez déjà, ou vous aidons à en choisir un, afin que les visiteurs réservent directement sur votre site. Le parcours est testé sur mobile avant la mise en ligne.',
      },
      {
        question: 'Combien coûte un site web pour un établissement à Marrakech ?',
        answer:
          'Le budget dépend du nombre de langues, de la production photo et vidéo, des intégrations (réservation, paiement, CRM) et des contenus. Hooked Agency vous remet un devis détaillé après un atelier de cadrage.',
      },
      {
        question: 'Le site sera-t-il référencé à l’international ?',
        answer:
          'Le site est construit pour le référencement dès le départ : structure, vitesse, balisage, versions linguistiques et contenus. Une stratégie SEO dédiée peut ensuite cibler les recherches des voyageurs ou des acheteurs étrangers.',
      },
      {
        question: 'Réalisez-vous les photos et vidéos sur place ?',
        answer:
          'Oui. Notre photographe-vidéaste et notre monteur se déplacent à Marrakech pour les tournages planifiés dans le projet.',
      },
    ],
    seo: {
      title: 'Création de site web à Marrakech | Hooked Agency',
      description:
        'Création de site web à Marrakech pour hôtels, riads, restaurants, immobilier et luxe : design premium, photo/vidéo, FR/EN/AR et réservation directe. Devis.',
    },
  },

  // Communication × Agadir
  23: {
    slug: 'agence-de-communication-agadir',
    h1: 'Agence de communication à Agadir',
    intro:
      'Stratégie de communication, identité de marque, contenus et campagnes pour les entreprises d’Agadir : tourisme, hôtellerie, agriculture et agroalimentaire.',
    directAnswer:
      'Hooked Agency accompagne les entreprises d’Agadir dans leur communication : stratégie de marque, identité visuelle, contenus photo et vidéo, réseaux sociaux et campagnes digitales. Nous travaillons pour les acteurs du tourisme, de l’hôtellerie, de l’agriculture, de l’agroalimentaire et des services, en français, en arabe et en anglais, avec des objectifs mesurables.',
    aboutHooked: about('Agadir', 'communication de marque, création de contenus et campagnes digitales'),
    localContent:
      'Agadir et la région Souss-Massa combinent deux économies très différentes. D’un côté, une destination balnéaire qui attire des visiteurs marocains et internationaux tout au long de l’année, avec une offre hôtelière, de restauration et de loisirs concentrée entre le front de mer, Founty et le centre-ville. De l’autre, l’un des grands bassins agricoles du pays, avec des filières de production, de conditionnement et de transformation tournées vers le marché national et l’export, et une activité portuaire liée à la pêche. Une entreprise d’Agadir doit donc souvent parler à deux publics : des voyageurs et des familles qui choisissent sur des images et des avis, ou des acheteurs professionnels qui jugent le sérieux, la traçabilité et la régularité. Notre rôle est de construire une communication claire pour chacun : une marque cohérente, des contenus réels et des campagnes ciblées.',
    localSectors: [
      { title: 'Tourisme et loisirs', text: 'Contenus saisonniers, réseaux sociaux et campagnes pour attirer visiteurs marocains et internationaux.' },
      { title: 'Hôtellerie et restauration', text: 'Image de marque, photo et vidéo des lieux, gestion des avis et des réseaux sociaux.' },
      { title: 'Agriculture', text: 'Communication de marque pour les producteurs et coopératives : identité, supports commerciaux et présence en ligne.' },
      { title: 'Agroalimentaire', text: 'Branding, contenus produits et communication B2B pour la distribution et l’export.' },
      { title: 'Commerces et services', text: 'Présence locale, réseaux sociaux et campagnes géolocalisées à Agadir et dans le Souss.' },
    ],
    localProblems: [
      { title: 'Une activité très saisonnière', text: 'Des pics de demande et des creux difficiles à lisser sans calendrier de communication anticipé.' },
      { title: 'Une marque peu lisible', text: 'Logo, messages et visuels différents selon les supports : la marque ne se reconnaît pas.' },
      { title: 'Des produits de qualité mal valorisés', text: 'Pour l’agriculture et l’agroalimentaire, le savoir-faire existe mais n’est pas raconté aux acheteurs.' },
    ],
    localSolutions: [
      { title: 'Stratégie et plan de communication', text: 'Publics, messages, canaux et calendrier annuel calé sur vos saisons commerciales.' },
      { title: 'Identité et supports', text: 'Plateforme de marque, identité visuelle, présentations commerciales et supports digitaux.' },
      { title: 'Production photo et vidéo', text: 'Tournages réalisés par notre équipe : lieux, produits, équipes et coulisses.' },
      { title: 'Réseaux sociaux et campagnes', text: 'Community management et publicité Meta et Google ciblées, avec un suivi des demandes générées.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La communication',
        serviceShort: 'de communication',
        city: 'Agadir',
        proof:
          'stratégie, design graphique, photo, vidéo, réseaux sociaux et publicité sont réalisés par la même équipe interne, ce qui garantit une marque cohérente sur tous les supports.',
      }),
      {
        question: 'Accompagnez-vous les entreprises agricoles et agroalimentaires ?',
        answer:
          'Oui : identité de marque, supports commerciaux, contenus produits et présence en ligne pour les acheteurs professionnels. Nous ne publions aucune référence client sans accord et preuve de collaboration.',
      },
      {
        question: 'Comment gérer la saisonnalité touristique dans la communication ?',
        answer:
          'Avec un calendrier annuel : contenus et campagnes préparés avant les périodes fortes, actions ciblées pendant les périodes plus calmes et suivi des réservations ou demandes pour ajuster les budgets.',
      },
      {
        question: 'Combien coûte une agence de communication à Agadir ?',
        answer:
          'Le budget dépend du périmètre : stratégie seule, identité visuelle, production de contenus, gestion des réseaux sociaux ou campagnes. Hooked Agency propose un devis détaillé après un premier échange.',
      },
      {
        question: 'Quelle différence entre agence de communication et agence digitale ?',
        answer:
          'Une agence de communication définit la marque et ses messages ; une agence digitale les déploie en ligne. Hooked Agency fait les deux : stratégie de marque et exécution digitale (contenus, réseaux sociaux, site, publicité, SEO).',
      },
    ],
    seo: {
      title: 'Agence de communication à Agadir | Hooked Agency',
      description:
        'Agence de communication à Agadir : stratégie, identité visuelle, photo/vidéo, réseaux sociaux et campagnes pour tourisme, hôtellerie et agroalimentaire. Devis.',
    },
  },

  // Communication × Marrakech
  24: {
    slug: 'agence-de-communication-marrakech',
    h1: 'Agence de communication à Marrakech',
    intro:
      'Image de marque, contenus premium, réseaux sociaux et campagnes pour l’hôtellerie, le tourisme, la restauration, l’immobilier et le luxe à Marrakech.',
    directAnswer:
      'Hooked Agency accompagne les marques de Marrakech dans leur communication : positionnement, identité visuelle, production photo et vidéo, réseaux sociaux, marketing d’influence et campagnes digitales. Nous travaillons pour l’hôtellerie, les riads, la restauration, l’immobilier et les marques haut de gamme, en français, en anglais et en arabe.',
    aboutHooked: about('Marrakech', 'communication de marque, production de contenus et campagnes digitales'),
    localContent:
      'Marrakech est l’une des destinations les plus connues du Maroc à l’international. Hôtels, riads, restaurants, lieux de réception, agences immobilières et marques de luxe s’y adressent à des publics variés : voyageurs étrangers, clientèle marocaine, investisseurs et organisateurs d’événements professionnels. Dans ce marché très concurrentiel, l’image fait la décision : la qualité des photos, la cohérence de la marque sur Instagram, les avis et les contenus des créateurs pèsent autant que l’offre elle-même. Chaque quartier porte aussi une promesse différente, de l’effervescence de Guéliz au calme de la Palmeraie et de l’Hivernage. Une communication efficace à Marrakech doit donc être premium dans sa forme, multilingue, et reliée à des objectifs concrets : réservations directes, demandes de visite, privatisations ou ventes.',
    localSectors: [
      { title: 'Hôtellerie et riads', text: 'Positionnement, contenus photo et vidéo, réseaux sociaux et campagnes orientées réservation directe.' },
      { title: 'Tourisme et expériences', text: 'Storytelling des activités, contenus courts pour les réseaux et partenariats avec des créateurs.' },
      { title: 'Restauration et lieux de réception', text: 'Image de marque, lancement, réseaux sociaux et gestion des avis.' },
      { title: 'Immobilier', text: 'Communication de programmes, visuels, vidéos de biens et campagnes ciblées vers les acheteurs marocains et étrangers.' },
      { title: 'Luxe et artisanat', text: 'Identité haut de gamme, contenus éditoriaux et présence digitale cohérente avec le positionnement.' },
    ],
    localProblems: [
      { title: 'Se démarquer dans un marché saturé', text: 'Des centaines d’établissements montrent les mêmes piscines et terrasses : sans positionnement clair, l’offre se confond.' },
      { title: 'Des contenus irréguliers', text: 'Publications au coup par coup, visuels inégaux : la marque perd en désirabilité.' },
      { title: 'Une communication sans mesure', text: 'Influence et réseaux sociaux financés sans suivi des réservations ou demandes générées.' },
    ],
    localSolutions: [
      { title: 'Positionnement et identité', text: 'Promesse, ton, univers visuel et charte appliqués à tous les supports, en ligne et sur place.' },
      { title: 'Production photo et vidéo premium', text: 'Tournages planifiés par notre équipe : lieux, ambiance, équipes et expériences.' },
      { title: 'Réseaux sociaux et influence', text: 'Ligne éditoriale, community management et collaborations avec des créateurs, encadrées par des objectifs.' },
      { title: 'Campagnes et suivi', text: 'Publicité Meta et Google vers les marchés prioritaires, liens de suivi et reporting des demandes générées.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La communication',
        serviceShort: 'de communication',
        city: 'Marrakech',
        proof:
          'positionnement, design, photo, vidéo, réseaux sociaux, influence et publicité sont pris en charge par la même équipe interne, avec des contenus en français, en anglais et en arabe.',
      }),
      {
        question: 'Proposez-vous des shootings photo et vidéo à Marrakech ?',
        answer:
          'Oui. Notre photographe-vidéaste et notre monteur se déplacent pour des tournages planifiés : établissement, chambres, cuisine, équipes, expériences. Les contenus sont livrés aux formats adaptés au site, aux réseaux sociaux et à la publicité.',
      },
      {
        question: 'Travaillez-vous avec des influenceurs ?',
        answer:
          'Oui, dans le cadre de campagnes définies : choix des créateurs selon l’audience réelle, brief, mentions de partenariat claires et mesure des résultats. Nous ne garantissons pas de volume de réservations à l’avance.',
      },
      {
        question: 'Combien coûte une agence de communication à Marrakech ?',
        answer:
          'Le budget dépend du périmètre : stratégie, identité, production de contenus, gestion des réseaux sociaux, influence ou publicité. Hooked Agency vous remet un devis détaillé après un premier échange.',
      },
      {
        question: 'Communiquez-vous en anglais pour la clientèle internationale ?',
        answer:
          'Oui. Nous produisons les contenus en français, en anglais et en arabe selon vos marchés, avec des messages adaptés plutôt que de simples traductions.',
      },
    ],
    seo: {
      title: 'Agence de communication à Marrakech | Hooked Agency',
      description:
        'Agence de communication à Marrakech : image de marque, photo/vidéo, réseaux sociaux, influence et campagnes pour hôtellerie, immobilier et luxe. Devis.',
    },
  },

  // Communication × Rabat
  25: {
    slug: 'agence-de-communication-rabat',
    h1: 'Agence de communication à Rabat',
    intro:
      'Stratégie de communication, identité, contenus et campagnes digitales pour les organisations, établissements et entreprises de Rabat.',
    directAnswer:
      'Hooked Agency accompagne les organisations de Rabat dans leur communication : stratégie, identité visuelle, contenus éditoriaux, photo et vidéo, réseaux sociaux et campagnes digitales. Nous travaillons pour des institutions et associations, des établissements d’enseignement et de santé, des cabinets de conseil et des entreprises de services, en français, en arabe et en anglais.',
    aboutHooked: about('Rabat', 'communication institutionnelle et de marque, contenus et campagnes digitales'),
    localContent:
      'Rabat est le centre politique et administratif du Maroc. Ministères, établissements publics, ambassades, organisations internationales, universités et grandes écoles y côtoient un marché de services en croissance : conseil, santé, formation, technologies et prestataires du secteur public, notamment à Agdal, Hay Riad et Souissi. La communication y obéit à des codes particuliers : exactitude de l’information, sobriété du ton, respect des institutions et capacité à s’adresser à la fois au grand public, aux partenaires et aux décideurs. Les organisations doivent aussi communiquer en français et en arabe, parfois en anglais, et rendre compte de leurs actions de façon claire. Notre travail consiste à traduire ces exigences en une communication cohérente et vivante : une identité solide, des messages précis, des contenus réguliers et une présence digitale maîtrisée.',
    localSectors: [
      { title: 'Institutions et associations', text: 'Communication institutionnelle, rapports et contenus de sensibilisation, réseaux sociaux bilingues.' },
      { title: 'Éducation', text: 'Image de l’établissement, campagnes de recrutement d’étudiants, contenus pour les parents et les partenaires.' },
      { title: 'Conseil', text: 'Positionnement d’expertise, publications, présentations et présence LinkedIn des associés.' },
      { title: 'Santé', text: 'Communication responsable des cliniques et centres : informations pratiques, équipes et spécialités.' },
      { title: 'Services', text: 'Identité, supports commerciaux et campagnes digitales pour générer des demandes.' },
    ],
    localProblems: [
      { title: 'Des messages techniques ou trop institutionnels', text: 'Le public décroche face à un langage administratif ; l’action menée n’est pas comprise.' },
      { title: 'Une communication bilingue inégale', text: 'Contenus arabes publiés en retard ou incomplets, incohérences entre les versions.' },
      { title: 'Une présence digitale irrégulière', text: 'Comptes peu animés, visuels hétérogènes et absence de calendrier éditorial.' },
    ],
    localSolutions: [
      { title: 'Stratégie et plateforme de messages', text: 'Publics, messages clés, ton et calendrier, validés avec vos équipes et vos contraintes de validation.' },
      { title: 'Identité et chartes', text: 'Identité visuelle, gabarits et charte éditoriale pour des supports cohérents en français et en arabe.' },
      { title: 'Contenus et vidéo', text: 'Articles, infographies, photos et vidéos qui rendent vos actions concrètes et compréhensibles.' },
      { title: 'Réseaux sociaux et campagnes', text: 'Animation des comptes, LinkedIn pour les décideurs, campagnes digitales et rapports mensuels.' },
    ],
    faqs: [
      ...commonFaqs('fr', {
        service: 'La communication',
        serviceShort: 'de communication',
        city: 'Rabat',
        proof:
          'stratégie, identité visuelle, rédaction, photo, vidéo, réseaux sociaux et campagnes sont menés par la même équipe interne, en français et en arabe, avec un processus de validation adapté aux organisations.',
      }),
      {
        question: 'Accompagnez-vous les institutions et les associations ?',
        answer:
          'Oui : stratégie de communication, identité visuelle, contenus et réseaux sociaux, avec un circuit de validation adapté à votre organisation. Nous ne citons aucune organisation comme référence sans son accord écrit.',
      },
      {
        question: 'Pouvez-vous gérer notre communication en français et en arabe ?',
        answer:
          'Oui. Les contenus sont rédigés dans chaque langue et relus pour garantir la cohérence des messages, avec des visuels adaptés à la lecture de droite à gauche.',
      },
      {
        question: 'Combien coûte une agence de communication à Rabat ?',
        answer:
          'Le budget dépend du périmètre : stratégie, identité, production de contenus, réseaux sociaux ou campagnes, en ponctuel ou en accompagnement mensuel. Hooked Agency propose un devis détaillé après un premier échange.',
      },
      {
        question: 'Proposez-vous la communication sur LinkedIn pour les dirigeants ?',
        answer:
          'Oui : ligne éditoriale, rédaction de publications, visuels et accompagnement des dirigeants ou associés qui veulent développer leur visibilité auprès des décideurs.',
      },
    ],
    seo: {
      title: 'Agence de communication à Rabat | Hooked Agency',
      description:
        'Agence de communication à Rabat : stratégie, identité, contenus FR/AR, vidéo, réseaux sociaux et campagnes pour institutions, éducation, santé et conseil. Devis.',
    },
  },
}
