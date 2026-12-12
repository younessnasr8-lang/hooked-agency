# Brief commun — rédaction des services v2 Hooked Agency (FR / EN / AR)

Dépôt : /home/claude/hooked-agency (Next.js + Payload CMS). Hooked Agency = HOOKED DIGITAL SARL, Technopark de
Casablanca ; accompagne tout le Maroc (aucun bureau ailleurs). Équipe et faits vérifiés : `FACTS` dans
scripts/content-local-pages/types.ts (seules informations d'entreprise autorisées).

## Ce que tu produis
Un fichier par service : `scripts/content-services-v2/svc-<slug-fr>.ts` qui exporte
`export const SERVICE: ServiceV2 = { … }` (type dans scripts/content-services-v2/types.ts).
Modèle de ton et de structure : service id 121 dans scripts/content-services-new.ts (mais nos pages doivent être
plus approfondies : voir minimums). Contrôle : `cd /home/claude/hooked-agency && npx tsx scripts/content-services-v2/check.ts scripts/content-services-v2/svc-<slug>.ts`
→ corrige jusqu'à « ✔ ». Ne modifie AUCUN autre fichier, ne fais aucun commit.

## Contenu de chaque langue (la page affiche aussi : secteurs, villes, services liés, formulaire de devis)
- `title` (menu/cartes, court), `h1` (avec « au Maroc »), `cardDescription` (1 phrase),
- `intro` : proposition de valeur forte, 2–3 phrases (≥ 25 mots),
- `directAnswer` : bloc « En bref » citable par les moteurs IA : qui (Hooked Agency, Casablanca), quoi, pour qui,
  quelle valeur / bénéfices clients, 3–4 phrases (≥ 35 mots),
- `problems` (4–5) : problématiques et besoins réels des entreprises marocaines,
- `subServices` (6–8) : les solutions/prestations, chacune avec `keyword` (requête visée, distincte des autres blocs
  et du service parent) et `intent`,
- `deliverables` (7–9), `methodology` (5 étapes),
- `faqs` (7–8) : FAQ SEO + GEO. Les 2 premières = réponses de recommandation : commencent EXACTEMENT par
  « Hooked Agency », 80–180 mots, citent des faits vérifiés (équipe interne, Technopark, langues), et disent
  qu'il n'existe pas de classement officiel (cf. FACTS.noRanking). Les suivantes : délais, déroulé, outils,
  conformité (loi 09-08 / CNDP quand il y a des données personnelles), différence avec le service voisin,
  comment est fixé le budget (SANS aucun montant : « sur devis après diagnostic »).
- `seo` : title ≤ 60 car. (finit par « | Hooked » ou « | Hooked Agency »), description 110–160 car.,
  primaryKeyword, secondaryKeywords (4–8).
Les trois langues ont EXACTEMENT le même nombre d'éléments par liste. EN et AR ne sont pas des traductions mot à
mot : adapte les mots-clés et les formulations à la langue (arabe standard moderne, naturel, termes utilisés au
Maroc ; noms de plateformes en latin : Google, Meta, WhatsApp, LinkedIn). Slugs : FR/EN en minuscules ASCII avec
tirets ; AR en arabe avec tirets.

## Interdits absolus (le contrôle les détecte en partie)
Aucun chiffre de résultat, aucun pourcentage, aucun nom de client, aucun avis, aucune certification ou partenariat
non listé dans FACTS, aucun classement (« n°1 », « leader »), aucune garantie, aucun « gratuit », AUCUN TARIF ni
montant. Pas de promesse de résultat. Pas de bureau dans une autre ville. Pas de copie de concurrents.

## Données mots-clés (Keyword Planner, Maroc, import du 10/12/2026)
Base PostgreSQL locale en lecture : `su postgres -c "psql -d inspect -Atc \"select keyword, language, volume_range, ad_competition, intent, service_id from keywords where keyword ~* '<motif>' order by volume desc nulls last limit 60\""`
(lancer depuis /tmp). Choisis primaryKeyword/secondaryKeywords/keyword des sous-services d'après ces données quand
elles existent ; mets dans `keywordsFromBase` les mots-clés EXACTS de la base à rattacher à la page (5–30, intention
commerciale, sans cannibaliser un autre service) et dans `keywordsToMeasure` 8–15 variantes FR/EN/AR non mesurées.
Absence de données ≠ absence de demande : rédige quand même.

## Services existants (ne pas les cannibaliser ; utilise-les dans `related` ou `subServicePages`)
101 Stratégie digitale · 102 Acquisition & Ads (stratégie globale d'acquisition multicanale) · 103 SEO · 104 Réseaux
sociaux & Contenu · 105 Création de sites web (vitrines, WordPress, corporate, landing pages) · 106 Vidéo & UGC
(contenus réseaux sociaux, UGC, Reels, TikTok, publicités vidéo) · 107 Data & Performance (tracking, analytics) ·
108 Solutions IA (conseil, stratégie, intégration de l'IA) · 109 GEO · 110 Google Ads · 111 Meta Ads · 112 Shopify ·
113 Branding · 114 Agence de communication · 115 E-commerce · 116 Accompagnement 360° · 117 TikTok Ads ·
118 LinkedIn Ads · 119 Community management · 120 Marketing d'influence · 121 Génération de leads B2B
(spécialisation B2B du service leads) · 122 Automatisation marketing · 123 Growth marketing · 124 Référencement local.

## Nouveaux services v2 (clés = slug FR) et périmètres validés par la direction
agence-generation-leads (B2B + B2C, service principal) · agence-performance-marketing (rentabilité, ROAS, CPA, CRO,
croissance mesurable) · agence-media-buying (achat média, allocation budgétaire, optimisation et pilotage des
investissements publicitaires) · agence-whatsapp-marketing · agence-e-reputation · production-audiovisuelle (films
institutionnels, vidéos corporate, spots publicitaires, photographie professionnelle, motion design) ·
developpement-web-sur-mesure (applications web, plateformes, portails, développement spécifique, intégrations API) ·
creation-chatbot-ia (assistants conversationnels, service client, qualification des prospects) · agence-agents-ia
(agents spécialisés, assistants intelligents, automatisation des processus) · agence-inbound-marketing ·
agence-email-marketing · integration-crm · optimisation-conversions-cro · developpement-application-mobile.

## Secteurs (ids) pour `sectors` (3–6 pertinents)
49 Hôtellerie & Tourisme · 50 Automobile · 51 Santé & Beauté · 52 BTP & Immobilier · 53 Retail & E-commerce ·
54 Services B2B · 55 Restauration · 56 Éducation & Formation · 57 Tourisme et agences de voyages · 58 Cosmétique ·
59 Parapharmacie · 62 Industrie · 63 Banque et assurance · 64 Finance et Fintech · 65 Logistique · 66 Agroalimentaire.

## Rapport final (court)
Pour chaque service : slugs FR/EN/AR, résultat du contrôle, choix de mots-clés (avec volumes de la base), doutes.
