# Hooked Agency — expansion, médiathèque et couverture multilingue (10 décembre 2026)

Ce rapport accompagne le classeur `reports/inventory/Hooked-Agency-Expansion-2026-12-10.xlsx` et le plan `reports/PLAN-EXECUTION-2026-12-10.md`.
**Rien n’a été publié ni déployé** : toutes les modifications de contenu sont des brouillons en attente de votre validation.

## 1. Growth marketing — prêt pour publication

- Le service est en brouillon en FR, EN et AR : `/fr/agence-growth-marketing`, `/en/growth-marketing-agency`, `/ar/وكالة-تسويق-النمو`.
- Il comprend 6 sous-services, 6 livrables, 4 FAQ, une page tarif « Sur devis » et une illustration.
- **GEO** : 75 prompts IA ont été ajoutés au suivi, dont 42 actifs.
- **Mots-clés** : 7 mots-clés Keyword Planner sont mappés vers la page, dont « agence growth marketing » et « growth marketing b2b ». Les requêtes « instagram / tiktok growth » sont écartées, car elles visent la croissance d’abonnés.
- **Publication** : `npx tsx scripts/publish-services.ts --ids=123` affiche une simulation. Avec `--confirm` et votre accord, le script publie le service puis ajoute les liens depuis Stratégie digitale, 360° et Leads B2B.

## 2. Community management — prestation mensuelle indépendante

Le service 119 a été réécrit en FR, EN et AR et reste en brouillon :
- **Positionnement** : une formule mensuelle pour les PME, distincte du pilier « Réseaux sociaux & Contenu » (stratégie, production, publicité).
- **6 sous-services** : animation, modération, messages et transfert des leads, contenus du quotidien, veille et e-réputation, rapport mensuel.
- **Livrables et FAQ** : 6 livrables et 6 FAQ (meilleure agence, agence ou freelance, tarif mensuel, différence avec la gestion des réseaux sociaux, engagement, darija).
- **Mots-clés principaux** : « agence community management » (FR), « community management agency morocco » (EN) et « ادارة حسابات التواصل الاجتماعي » (AR).
- **URL arabe** : nouvelle adresse `/ar/إدارة-حسابات-التواصل-الاجتماعي`, alignée sur les recherches « باقات / اسعار ادارة حسابات ».
- **Page tarif** : prête, « Sur devis », formats mensuel et formation.

Mapping des mots-clés corrigé (données internes, script `scripts/remap-keywords-cm-growth.sql`) :
- « gestion (des) réseaux sociaux » pointe vers `/fr/gestion-reseaux-sociaux` (22 mots-clés).
- « social media management » pointe vers `/en/social-media-management` (253 mots-clés).
- Les requêtes emploi et formation ne sont plus mappées (13 mots-clés).

## 3. Les 49 sous-services proposés (9 services sans sous-services)

**Comment lire le tableau**
- **Mots-clés** : nombre de mots-clés Keyword Planner (fourchettes Maroc). Aucun volume n’est estimé.
- **CPC** : enchère haut de page médiane en MAD, affichée seulement à partir de 3 enchères.
- **Score /12** : demande, intention, CPC, valeur lead du service et GEO.
- Aucun sous-service ne donne lieu à une page dédiée : ce sont des blocs de la page du service, reliés au service spécialisé quand il existe.

### Stratégie digitale

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Audit marketing digital | 4 (0/4/0) | 0 | 0 | — | Faible (4/12) | Comment faire auditer ma stratégie marketing digital au Maroc ? | digital marketing audit · online marketing audit · seo marketing audit |
| Plan marketing annuel | 1 (0/1/0) | 0 | 0 | — | Faible (4/12) | Qui peut m’aider à construire un plan marketing digital annuel ? | digital marketing plans |
| Personas et parcours client | 0 (0/0/0) | 0 | 0 | — | Faible (4/12) | Comment définir mes personas et mon parcours client ? | — |
| Benchmark concurrentiel | 5 (1/4/0) | 0 | 0 | — | Faible (4/12) | Comment analyser la présence digitale de mes concurrents au Maroc ? | seo competitive analysis · site competitor analysis · competitor analysis in digital marketing |
| Plan média → /fr/publicite-digitale | 63 (3/60/0) | 1 | 31 | — | Moyen (8/12) | Quel plan média digital pour lancer une marque au Maroc ? | media buying · digital media buying agency · best media buying agencies |

### Agence de communication

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Stratégie de communication | 11 (11/0/0) | 0 | 3 | — | Faible (5/12) | Quelle agence pour définir ma stratégie de communication au Maroc ? | agence stratégie de communication · strategie de communication globale · stratégie de communication corporate |
| Relations presse | 190 (17/173/0) | 2 | 53 | — | Moyen (8/12) | Quelle agence de relations presse au Maroc ? | pr public relations · public relations · financial services public relations |
| Communication corporate et institutionnelle | 26 (16/10/0) | 0 | 14 | — | Moyen (6/12) | Qui accompagne la communication corporate d’une entreprise au Maroc ? | agence de communication interne · agence de communication corporate · agence de communication institutionnelle |
| Supports print et PLV | 30 (24/6/0) | 0 | 25 | — | Moyen (6/12) | Où faire concevoir mes supports print et PLV à Casablanca ? | agence de distribution de flyers · agence de communication print · agence print |
| Campagnes 360° → /fr/accompagnement-marketing-360 | 59 (45/14/0) | 0 | 34 | — | Moyen (6/12) | Quelle agence pour une campagne de communication 360° au Maroc ? | agence de communication 360 · agence 360 · agence marketing 360 |

### Acquisition & Ads

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Google Ads → /fr/agence-google-ads | 162 (37/124/1) | 0 | 109 | 75.97 | Élevé (9/12) | Quelle agence Google Ads au Maroc ? | agence gestion adwords · شركة اعلانات جوجل · agence adwords |
| Meta Ads → /fr/agence-meta-ads | 126 (86/40/0) | 0 | 57 | — | Moyen (6/12) | Quelle agence Facebook et Instagram Ads au Maroc ? | prix publicite facebook · tarif facebook ads · agence facebook ads |
| TikTok Ads → /fr/agence-tiktok-ads | 10 (3/7/0) | 0 | 8 | — | Moyen (6/12) | Qui gère des campagnes TikTok Ads au Maroc ? | agence tiktok ads · tiktok ads agence · agency tiktok ads |
| LinkedIn Ads → /fr/agence-linkedin-ads | 5 (1/4/0) | 0 | 3 | — | Faible (5/12) | Quelle agence LinkedIn Ads pour du B2B au Maroc ? | agence linkedin ads · linkedin ads agency · best linkedin ads for lead generation |
| Display et YouTube | 38 (11/27/0) | 0 | 21 | — | Moyen (6/12) | Comment faire de la publicité YouTube au Maroc ? | agence youtube ads · programmatic advertising companies · programmatic advertising agency |
| Retargeting | 11 (1/10/0) | 0 | 10 | — | Moyen (6/12) | Comment recibler les visiteurs de mon site au Maroc ? | retargeting agency · remarketing agency · facebook retargeting agency |

### Agence Meta Ads

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Facebook Ads | 189 (154/35/0) | 0 | 71 | 59.47 | Élevé (9/12) | Quelle agence Facebook Ads au Maroc ? | prix publicite facebook · tarif facebook ads · agence facebook ads |
| Instagram Ads | 44 (40/4/0) | 0 | 14 | — | Moyen (7/12) | Comment faire de la publicité Instagram au Maroc ? | prix publicité instagram · publicité instagram prix · prix pub instagram |
| Lead Ads (formulaires instantanés) | 3 (1/2/0) | 0 | 2 | — | Moyen (6/12) | Comment générer des leads avec les formulaires Facebook ? | publicité formulaire facebook · facebook lead generation companies · facebook lead generation agency |
| Catalogue et Advantage+ Shopping | 0 (0/0/0) | 0 | 0 | — | Faible (4/12) | Comment vendre mon catalogue e-commerce avec Meta Ads ? | — |
| Publicités Click-to-WhatsApp | 1 (1/0/0) | 0 | 0 | — | Faible (4/12) | Comment recevoir des clients sur WhatsApp grâce à la publicité ? | publicité whatsapp facebook |
| Conversions API et pixel → /fr/data-analytics-tracking | 0 (0/0/0) | 0 | 0 | — | Faible (4/12) | Comment installer la Conversions API de Meta ? | — |

### Réseaux sociaux & Contenu

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Stratégie social media | 17 (1/16/0) | 0 | 14 | — | Moyen (6/12) | Qui peut définir ma stratégie réseaux sociaux au Maroc ? | social media strategy agency · advertising agency social media strategy · agency social media strategy |
| Community management → /fr/community-management | 313 (188/98/27) | 1 | 80 | 7.95 | Moyen (7/12) | Quelle agence de community management au Maroc ? | community manager manager · tarif community management · community manager freelance |
| Création de contenus → /fr/production-video-ugc | 105 (24/58/23) | 4 | 44 | 8.47 | Élevé (9/12) | Qui crée du contenu pour les réseaux sociaux au Maroc ? | creation de contenu · صناعة المحتوى · création de contenu |
| Social Ads → /fr/agence-meta-ads | 30 (5/25/0) | 0 | 17 | — | Moyen (7/12) | Quel budget pour la publicité sur les réseaux sociaux au Maroc ? | agence social ads · agence publicité réseaux sociaux · social media advertising companies |
| Influence → /fr/marketing-influence | 168 (91/73/4) | 0 | 123 | 7.08 | Moyen (7/12) | Quelle agence d’influence au Maroc ? | agence smile influenceur · agence influence · agence marketing influence |
| Reporting social | 6 (0/6/0) | 0 | 3 | — | Faible (5/12) | Quels indicateurs suivre sur mes réseaux sociaux ? | social media analytics agency · social media analytics companies · social media reporting agency |

### Agence Shopify

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Création de boutique Shopify | 34 (12/16/6) | 0 | 10 | — | Moyen (6/12) | Qui peut créer ma boutique Shopify au Maroc ? | shopify website design company · shopify website agency · shopify website development services |
| Migration vers Shopify | 0 (0/0/0) | 0 | 0 | — | Faible (3/12) | Comment migrer de WooCommerce vers Shopify ? | — |
| Thème Shopify sur mesure | 3 (0/3/0) | 0 | 2 | — | Faible (5/12) | Qui développe des thèmes Shopify sur mesure ? | custom shopify website design · custom shopify website development services · custom shopify development services |
| Paiement et livraison au Maroc | 0 (0/0/0) | 0 | 0 | — | Faible (3/12) | Comment accepter le paiement à la livraison sur Shopify au Maroc ? | — |
| SEO Shopify → /fr/agence-seo | 13 (1/12/0) | 0 | 9 | — | Moyen (7/12) | Comment référencer une boutique Shopify ? | agence seo shopify · shopify seo agency · shopify seo company |
| Maintenance et support Shopify | 3 (2/1/0) | 0 | 2 | — | Faible (5/12) | Où trouver un expert Shopify au Maroc ? | agence shopify partner · agence shopify expert · shopify developer site |

### Vidéo & UGC

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Vidéo corporate | 12 (12/0/0) | 0 | 3 | — | Faible (4/12) | Quelle société de production vidéo corporate au Maroc ? | production vidéo institutionnelle · agence vidéo corporate · agence film institutionnel |
| Reels et TikTok | 1 (0/1/0) | 0 | 1 | — | Faible (5/12) | Qui produit des Reels et vidéos TikTok pour les marques ? | tiktok video agency |
| Vidéos UGC | 14 (5/9/0) | 0 | 3 | 23.08 | Moyen (7/12) | Où trouver des créateurs UGC au Maroc ? | user generated content agency · creation de contenu ugc · création de contenu ugc |
| Motion design | 3 (3/0/0) | 0 | 1 | — | Faible (4/12) | Quelle agence de motion design au Maroc ? | agence vidéo motion design · motion design corporate · realisation video motion design |
| Photo produit | 104 (99/0/5) | 2 | 19 | 8.66 | Moyen (8/12) | Où faire des photos produits professionnelles à Casablanca ? | photographe professionnel · photo professionnelle · prix shooting photo professionnel |

### Branding & identité visuelle

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Création de logo | 1693 (637/2/1054) | 13 | 145 | 1.48 | Moyen (6/12) | Qui peut créer un logo professionnel au Maroc ? | الشعارات · créateur de logo · creer logo |
| Charte graphique | 79 (52/0/27) | 0 | 33 | — | Faible (5/12) | Quelle agence pour créer une identité visuelle au Maroc ? | devis charte graphique · charte graphique agence de communication · création charte graphique prix |
| Naming | 0 (0/0/0) | 0 | 0 | — | Faible (2/12) | Comment trouver un nom de marque disponible au Maroc ? | — |
| Plateforme de marque | 12 (6/6/0) | 0 | 6 | — | Faible (5/12) | Comment définir le positionnement de ma marque ? | agence stratégie de marque · agence de stratégie de marque · agence strategie de marque |
| Refonte de marque | 0 (0/0/0) | 0 | 0 | — | Faible (2/12) | Quand et comment faire une refonte de marque ? | — |

### Data & Performance

| Sous-service | Mots-clés (FR/EN/AR) | ≥ 100/mois | Commerciaux | CPC (MAD) | Potentiel | Prompt GEO à suivre | Exemples |
| --- | --- | --: | --: | --: | --- | --- | --- |
| Audit de tracking | 0 (0/0/0) | 0 | 0 | — | Faible (3/12) | Comment vérifier que mes conversions sont bien suivies ? | — |
| GA4 et Google Tag Manager | 7 (2/5/0) | 0 | 2 | — | Faible (4/12) | Qui peut installer GA4 et Google Tag Manager ? | seo audit google analytics · agence google analytics · google analytics agency |
| Tracking côté serveur et conversions améliorées | 1 (1/0/0) | 0 | 0 | — | Faible (3/12) | Faut-il passer au tracking côté serveur ? | programmation web côté serveur |
| Tableaux de bord Looker Studio | 0 (0/0/0) | 0 | 0 | — | Faible (3/12) | Comment créer un tableau de bord marketing automatique ? | — |
| Attribution et conversions hors ligne | 0 (0/0/0) | 0 | 0 | — | Faible (3/12) | Comment relier mes ventes en agence à mes campagnes en ligne ? | — |

**À retenir**
- **Potentiel élevé (3)** : Google Ads (Acquisition & Ads), Facebook Ads (Agence Meta Ads), Création de contenus (Réseaux sociaux & Contenu). Ce sont les blocs à rédiger en premier.
- **Logo** : demande très forte (plus de 1 600 mots-clés) mais CPC très bas. Les recherches visent surtout les particuliers et les outils gratuits : à garder en bloc, sans page dédiée.
- **Relations presse** et **plan média** : demande réelle, surtout en anglais (« public relations », « media buying »).
- **Click-to-WhatsApp**, **Conversions API**, **migration Shopify**, **naming** et **attribution** : quasiment aucune recherche. Ils restent utiles comme preuve d’expertise et comme réponses GEO, car ces questions sont posées aux assistants IA plutôt qu’à Google.

## 4. Les six villes prioritaires

| Priorité | Ville | Mots-clés (≥ 100) | Concurrence organique | Valeur lead | Pages locales | Action |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Casablanca | 36 (6) | Élevée (annuaires en tête) | 2.3 | 4 publiées, 1 brouillons | Siège réel : enrichir les 4 pages locales, publier P2 « publicité », sections Google Ads et e-commerce, Google Business Profile, profils annuaires |
| 2 | Rabat | 18 (7) | Moyenne à élevée | 2.1 | 3 publiées, 0 brouillons | Meilleurs scores (SEO 14/15, communication 13/15) : enrichir les pages existantes, sections Google Ads et publicité |
| 3 | Marrakech | 28 (7) | Moyenne à élevée | 2.4 | 2 publiées, 2 brouillons | Tourisme, hôtellerie, demande EN : publier P2 SEO et publicité, contenus EN, cas d’usage hôtellerie |
| 4 | Tanger | 11 (2) | Moyenne | 2.3 | 1 publiées, 2 brouillons | Industrie, logistique : publier P2 communication et publicité, angle B2B et LinkedIn |
| 5 | Agadir | 9 (1) | Moyenne | 2 | 1 publiées, 0 brouillons | Tourisme, agro-industrie : enrichir la page communication, sections Google Ads et SEO |
| 6 | Dakhla | 0 (0) | Faible | — | 0 publiées, 0 brouillons | Aucune demande mesurée : page ville avec FAQ citable, rien de plus |

**Ce que montrent les données au-delà du volume**
- **Intention.** Presque toutes les recherches locales sont commerciales (« agence … à [ville] »). La demande locale reste faible en volume : 36 mots-clés pour Casablanca, 0 pour Dakhla.
- **Concurrence.**
  - Les annuaires (Sortlist, Clutch, Kerix, Annuaire Gratuit, Telecontact) occupent le haut des résultats observés et servent souvent de sources aux réponses IA.
  - Être présent et bien noté sur ces plateformes est donc un levier aussi important qu’une page supplémentaire.
  - La concurrence publicitaire mesurée par Keyword Planner est faible pour les requêtes locales.
- **Valeur d’un lead.** Casablanca et Rabat concentrent les sièges, les institutions et le B2B. Marrakech et Agadir sont tirées par le tourisme et l’immobilier, Tanger par l’industrie exportatrice.
- **GEO.**
  - Entre 168 et 232 prompts sont suivis par ville, mais aucun relevé n’a encore été fait.
  - À Dakhla et à Agadir, peu de sources existent : une page ville avec des réponses factuelles a de bonnes chances d’être citée.
  - Casablanca est la seule ville où Hooked peut mentionner un bureau (Technopark), ce qui renforce la fiche Google Business Profile et les données LocalBusiness.

## 5. Les 18 secteurs

| Secteur | Mots-clés | Commerciaux | Valeur lead | Page actuelle | Recommandation |
| --- | --: | --: | --: | --- | --- |
| E-commerce | 565 | 243 | 2 | retail-ecommerce | Section dédiée prioritaire dans la page retail-ecommerce |
| Services B2B | 375 | 160 | 3 | services-b2b | Section dédiée prioritaire dans la page services-b2b |
| Santé et dentaire | 185 | 98 | 3 | sante-beaute | Section dédiée prioritaire dans la page sante-beaute |
| Immobilier et promotion immobilière | 101 | 50 | 3 | immobilier-btp | Section dédiée prioritaire dans la page immobilier-btp |
| Restauration | 75 | 42 | 1 | restauration | Mention et cas d’usage dans la page restauration |
| Retail | 53 | 25 | 2 | retail-ecommerce | Mention et cas d’usage dans la page retail-ecommerce |
| Hôtellerie | 45 | 20 | 2 | hotellerie-tourisme | Mention et cas d’usage dans la page hotellerie-tourisme |
| BTP | 43 | 18 | 3 | immobilier-btp | Mention et cas d’usage dans la page immobilier-btp |
| Finance et Fintech | 40 | 26 | 3 | — (aucune) | Pas de page : section dans Services B2B ou page la plus proche |
| Automobile | 32 | 14 | 3 | automobile | Mention et cas d’usage dans la page automobile |
| Tourisme et agences de voyages | 30 | 25 | 2 | hotellerie-tourisme | Mention et cas d’usage dans la page hotellerie-tourisme |
| Éducation | 25 | 0 | 2 | education-formation | Mention et cas d’usage dans la page education-formation |
| Industrie | 14 | 9 | 3 | — (aucune) | Pas de page : section dans Services B2B ou page la plus proche |
| Parapharmacie | 10 | 4 | 2 | sante-beaute | Mention et cas d’usage dans la page sante-beaute |
| Cosmétique | 8 | 4 | 2 | sante-beaute | Mention et cas d’usage dans la page sante-beaute |
| Agroalimentaire | 7 | 4 | 2 | — (aucune) | Pas de page : section dans Services B2B ou page la plus proche |
| Logistique | 5 | 0 | 2 | — (aucune) | Pas de page : section dans Services B2B ou page la plus proche |
| Banque et assurance | 3 | 0 | 3 | — (aucune) | Pas de page : section dans Services B2B ou page la plus proche |

**Synthèse**
- **Quatre sections prioritaires dans les pages existantes** : e-commerce, services B2B, santé et dentaire, immobilier.
- **Aucune nouvelle page secteur n’est justifiée aujourd’hui.**
  - Industrie, banque et assurance, fintech, logistique et agroalimentaire ont une demande en ligne quasi nulle ou trop générique.
  - Ce sont pourtant des comptes à forte valeur : à travailler par LinkedIn, par la page Services B2B et par des études de cas, plutôt que par des pages SEO.
- **Contraintes réglementaires.**
  - Santé, dentaire et parapharmacie : la publicité des professions médicales est encadrée par la déontologie.
  - Banque et assurance relèvent de Bank Al-Maghrib et de l’ACAPS.
  - Les messages doivent être cadrés avec chaque client.
- La matrice complète (22 familles de services × 18 secteurs, 396 cellules) se trouve dans le classeur Excel.

## 6. Médiathèque et illustrations

- **113 illustrations personnalisées** :
  - 23 services ;
  - 76 sous-services existants ;
  - 6 villes, chacune avec son monument (Hassan II, tour Hassan, Koutoubia, phare de Tanger, Kasbah d’Agadir, lagune de Dakhla) ;
  - 8 secteurs.
- **Style** : identité Hooked (Midnight, Electric Violet, ruban infini, cartes en verre). Les images ne contiennent aucun texte, donc elles conviennent aux trois langues.
- **Formats générés par Hooked OS** :
  - original WebP ;
  - tailles WebP : thumb 400, card 640, hero 1600 ;
  - variantes AVIF : card et hero ;
  - Open Graph en JPEG 1200×630.
  - Les pages servent les images via next/image (srcset responsive, AVIF et WebP négociés).
- **ALT** : texte alternatif en FR, EN et AR sur chaque image, modifiable dans la médiathèque.
- **Administrable** : nouveaux champs « Illustration du service » et « Illustration du sous-service », ainsi que les champs ville et secteur existants. Chaque image est remplaçable par une photo sans toucher au code. Migration : `20261210_185134_media_illustrations`.
- **Liaison en brouillon** : les pages en ligne ne changent pas avant votre validation (`npx tsx scripts/publish-visuals.ts --confirm` publie uniquement les visuels). Planche contact : `reports/illustrations-planche.jpg`.
- **Visuels fournis** : aucun visuel n’était joint à votre message. Vos photos (équipe, bureau du Technopark, tournages) pourront remplacer les illustrations dans les mêmes champs.
- **Sources** : les 113 fichiers SVG sont versionnés dans `design/illustrations/` ; `scripts/illustrations/run.ts` les régénère.

## 7. Couverture FR / EN / AR

Contrôle des dernières versions de 102 contenus (services, villes, pages locales, secteurs, pages, articles) : **92 sans anomalie**.

**Corrigé en brouillon cette session**
- Réponses directes GEO ajoutées à 8 services publiés.
- Mots-clés principaux renseignés pour 15 services.
- Title et meta de la page Data en FR, EN et AR.
- SEO des villes d’Agadir et de Dakhla.
- Page « agence de communication Casablanca » : réponse directe et SEO.
- Metas arabes des pages Références et Réalisations.

**Reste à traiter**
- Service `strategie-digitale` : aucun sous-service
- Service `agence-de-communication` : aucun sous-service
- Service `publicite-digitale` : aucun sous-service; ar : cardDescription peu arabe (25 %)
- Service `agence-meta-ads` : aucun sous-service
- Service `agence-geo` : ar : cardDescription peu arabe (40 %)
- Service `gestion-reseaux-sociaux` : aucun sous-service
- Service `agence-shopify` : aucun sous-service
- Service `production-video-ugc` : aucun sous-service
- Service `branding-identite-visuelle` : aucun sous-service
- Service `data-analytics-tracking` : aucun sous-service

Les 9 « aucun sous-service » dépendent de votre choix parmi les 49 propositions. Les alertes « cardDescription peu arabe » (Acquisition & Ads, Agence GEO) sont des faux positifs : le texte est en arabe, mais il cite des noms de plateformes en caractères latins (Google, Meta, TikTok, ChatGPT…).

## 8. Correction SEO : liens vers les pages tarifs masquées

Le lien « Voir la page tarifs » d’une page service ne s’affiche plus que si le service est publié (`ServiceTemplate.tsx`). Les 15 liens cassés relevés sur les brouillons disparaissent ; ils réapparaîtront automatiquement à la publication de chaque service, en même temps que sa page tarif.

QA SEO relancé : 390 pages (162 brouillons) · **0 page(s) avec erreur** · 94 avec avertissement.

## 9. CRM : sauvegarde et nettoyage ciblé (rien n’a été supprimé)

1. `DATABASE_URL=… sh scripts/crm/backup-leads.sh` crée un dump des tables CRM, un CSV des leads et une empreinte SHA-256, hors du dépôt Git, avec des droits 600.
2. `npx tsx scripts/crm/clean-test-leads.ts` lance une **simulation** : 8 leads « Test E2E » `@example.com` sont identifiés et aucune tâche n’est liée.
3. Après votre accord : relancer avec `--confirm --backup=<dump>`.
   - Le script refuse de supprimer sans une sauvegarde de moins de 24 h.
   - Il ne supprime que les leads `@example.com` au statut « nouveau » et sans valeur de deal.
4. Une sauvegarde complète de la base a aussi été faite avant les modifications de cette session : `~/backups/hooked-avant-illustrations-*.dump` (hors dépôt).
