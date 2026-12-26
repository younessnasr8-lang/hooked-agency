# Phase 2 — feuille de route unique (consolidée le 15/12/2026)

Regroupe toutes les consignes de phase 2 reçues le 15/12, en exigences permanentes. Chaque lot suit la même
procédure :
1. staging : CI, build, E2E Hooked OS et publics, verify-release ;
2. sauvegarde complète de la production ;
3. `update` uniquement, jamais `sync` ni `prepare` ;
4. scripts de contenu idempotents ;
5. comptages, verify-release, E2E en lecture seule sans lead ;
6. mise à jour de PROGRESS, CHANGELOG et SUIVI-GLOBAL.

## Cibles et critères d'acceptation

| Exigence | Cible | État au 15/12 |
|---|---|---|
| Services nationaux publiés | 77 | ✅ 77 en production (`46959c6`, 15/12) : 231 URL, 43 au menu, 34 hors menu (vérifié en base) |
| Hubs villes | 8 | ✅ 8 en production (`0eec13b`, 15/12) |
| Combinaisons suivies dans le Coverage Manager | 693 (77 + 616) | 266 (38 + 228), toutes documentées |
| URL localisées potentielles | 2 079 | 798 suivies |
| Pages service × ville publiées | toutes les combinaisons justifiées | 32 |
| Secteurs publiés | 18 | 17 (e-commerce : doublon de Retail & e-commerce, page désactivée) |
| Liens internes cassés | 0 | 0 (crawl du 15/12, 435 pages) |
| Pages commerciales orphelines | 0 | 0 |
| Profondeur des pages commerciales | 3 clics au plus | 2 au plus |
| Tags secteurs, villes, services et cartes de sous-services éligibles | tous cliquables | ✅ lot 3 en production (`3ed8bbe`) : 21 490 liens contextuels (+600), pages faibles 69 → 36, tarifs faibles 33 → 0 |

**Critère de publication.** Le volume de mots-clés n'est jamais le seul critère. Une combinaison est publiée quand
au moins une des conditions suivantes est remplie :
- demande mesurée ;
- adéquation entre le service et l'économie locale (secteurs présents dans la ville) ;
- prestation rendue sur place (tournage, ateliers) ;
- preuve ou projet réel ;
- valeur commerciale (potentiel de leads).

Dans tous les cas, la page doit avoir un contenu local réellement différencié, sans doublon ni page satellite.

## Lots

| Lot | Contenu | État |
|---|---|---|
| 1 | 13 pages locales, secteur BTP, méga-menu, élision, mots-clés EN | ✅ production `87a87eb` |
| 2 | Registre des décisions de couverture ; 196 combinaisons documentées | ✅ production `ea6847f` |
| 3 | Maillage par les modèles : cartes secteurs, badge et fil d'Ariane des villes, secteurs locaux, tarifs ; rotation des « autres tarifs » ; BTP rattaché à 4 services | ✅ production `3ed8bbe` |
| 4 | 39 services approuvés (4a à 4e), méga-menu exactement 43 / 34 | ✅ production `46959c6` |
| 5 | Hubs Mohammedia et Fès ; tarifs par slug et 8 pages tarifs ; 17 secteurs reliés aux services de l'architecture 77 ; matrice 77 × 8 documentée (616 locales + 77 nationales = 693) | ✅ production `0eec13b` |
| 6 | Réexamen des 616 combinaisons à critères séparés (demande mesurée ou non, intention, secteurs, potentiel local, différenciation, cannibalisation), export ; publication progressive des pages locales justifiées (4 au premier passage) | ✅ prod `b34d327` (16/12 09:09) ; 4 pages en revue humaine |
| 7 | Maillage contextuel : lien vers la page tarifs depuis tous les services qui en ont une (défaut constaté le 15/12), pages « Notre agence » et « Expertises », hubs Tarifs, Outils, Villes ; FAQ et contenus vers les pages commerciales | ✅ prod `b34d327` (lien tarifs) ; audit du maillage rendu au lot 8 (`c2e3a3f`), corrections à suivre |
| 7b | Couverture stratégique des mots-clés (77 × 8, vérifiée dans le HTML rendu par langue), file de recherche, audit du maillage rendu, contrôle de déploiement renforcé | ✅ production `634f788` puis correctif `8ba2fd7` (16/12) |
| 8 | Pages secteurs et tarifs : optimisation, éléments de conversion, preuves sociales vérifiées uniquement | ⏳ |
| 9 | 27 articles : préparation à la publication. Publication seulement après validation éditoriale, circuit distinct. | ⏳ |
| 10 | Outils gratuits et formulaires : conversion, qualification des leads | ⏳ |
| 11 | Hooked OS : contrôles qualité automatiques après chaque publication (liens rendus, orphelines, profondeur, mentions non liées, combinaisons non documentées) | ⏳ |
| 12 | Lots suivants de pages locales justifiées, selon l'export du lot 6 et les volumes mesurés | ⏳ |
| 13 | Ressources (méga-menu : articles et blog, guides pratiques, Hooked Academy, outils gratuits, études et Observatoire ; rubrique affichée seulement si son hub est publié et non vide) et présentation de Hooked Academy (« Learn. Build. Grow. », existant et prévu distingués, sans LMS) | ✅ production `e76cb4c` (16/12) |
| 14 | Audit éditorial des 27 brouillons (thèmes, langues, cannibalisation) : `reports/AUDIT-EDITORIAL.md` ; publication sur validation seulement | 🟡 audit fait |
| 15 | Médiathèque : optimisation et métadonnées des images (voir la section dédiée ci-dessous) | ✅ production `fe66335` (16/12) — rapport `reports/MEDIATHEQUE-AVANT-APRES.md` |
| 16 | Arabe : blog « مدونة هوكد » (Hooked Insights conservé en FR et EN), typographie arabe (interlignage, espacement, RTL) | ✅ production `0a77edb` (16/12) |
| 17 | Avis Google simplifiés (lecture seule) : note et nombre officiels, avis d'origine, synchro quotidienne et manuelle, accueil et services, attribution et lien vers la fiche, visibilité, mise en avant et ordre dans Hooked OS, libellés FR/EN/AR ; synchronisation réelle coupée jusqu'à l'approbation Google | ✅ production `14a13dc` (16/12), synchronisation coupée |
| 18 | Écosystème Autorité & Preuves (exigences du 16/12, voir la section dédiée) : Google Drive, Portfolio, Centre de preuves, études de cas, YouTube, distribution contextuelle, matrice de couverture | 🟡 phase 1 ✅ ; socle technique ✅ production `fff2eed` (droits de publication, Portfolio, vidéos YouTube, connecteur Drive en lecture seule, distribution contextuelle) ; distribution étendue, matrice de couverture et captures de sites ✅ `e9c4550` ; portfolio public à 8 catégories validé en staging (`ea7a26a`), production à lancer ; compte de service Google créé, import Drive en attente du partage du dossier et de la clé ; maillage service ↔ secteur ✅ production `b77beb3` (963/963 dans les deux sens) |
| 19 | Portfolio premium (11 sites web, planches de marque), 15 projets publics, accueil à 4 carrousels réglés dans Hooked OS | ✅ production `f33af02` puis `94d8d81` (18/12) |
| 20 | Phase 1 (stabilisation) : fuite mémoire de l'indexation, liens EN/AR, CTA IA, 11 meta descriptions, flèches RTL, plein écran mobile, cache, LCP mesurable ; carrousels sur les pages ville et agence de communication × ville. Phase 2 (SEO/GEO multilingue) et phase 3 (pilotage dans Hooked OS) : à faire, Search Console à brancher | 🔵 phase 1 ✅ production `73de10c` (19/12) |
| 21 | Indexation : 83 URL du rapport Search Console diagnostiquées dans Hooked OS ; robots.txt (images publiques), catégories vides non liées, tas Node ; plan d'enrichissement des 747 pages service × ville (P1 67, P2 185, P3 492) | 🔵 corrections ✅ production `5be8b5a` (22/12) ; enrichissement P1 à valider |
| 22 | Hooked OS V2 : menu en 8 modules (accordéon), Page Manager « Toutes les pages », éditeur de page SEO/GEO par langue (brouillon, aperçu, publication d'une langue, vérification du HTML public), priorités P1/P2/P3 importées | ✅ production `b2e8cb4` (22/12) ; lots 7, 10, 11 en production `6a81ca1` (22/12) ; contrôle visuel en production et réécriture des P1 en attente de validation |

## Méga-menu : cible tenue

43 au menu, 34 hors menu, vérifié en base de production le 15/12. Pour y parvenir, « Accompagnement marketing 360° »
est sorti du menu (publié, indexable, réversible ; voir `ARCHITECTURE-77-SERVICES.md`).

## Lot 15 — Médiathèque : optimisation et métadonnées (exigences du 16/12/2026)

Exigences enregistrées telles que demandées. La recette n'est acquise qu'après vérification de bout en bout de chaque
scénario, sur le staging puis en production.

### Périmètre

- **Optimisation automatique :**
  - conversion des JPG et PNG en WebP, compression et dimensions adaptées ;
  - SVG conservés en vectoriel et assainis ;
  - aucun doublon de stockage.
- **Métadonnées contextuelles :** texte alternatif et légende générés selon la page où l'image est utilisée, en FR,
  EN et AR. Les métadonnées modifiées à la main ne sont jamais écrasées.
- **Panneau « Optimisation des médias » dans Hooked OS :**
  - réglages : qualité, dimensions, génération automatique des métadonnées ;
  - état des traitements ;
  - optimisation en masse.

### Critères d'acceptation (tous à vérifier)

1. Image JPG ou PNG téléversée depuis un article : conversion WebP, compression et métadonnées contextuelles
   générées.
2. Image téléversée directement dans la médiathèque : optimisation automatique, puis métadonnées contextuelles dès
   qu'elle est associée à une page.
3. Logo ou icône SVG : qualité vectorielle conservée, fichier assaini.
4. Même image réutilisée sur plusieurs pages : aucun stockage en double, texte alternatif propre à chaque contexte.
5. Métadonnées FR, EN et AR vérifiées dans le HTML public réellement rendu.
6. Visiteurs mobiles et ordinateurs : images optimisées à la bonne taille.
7. URL des médias existants, métadonnées modifiées à la main et relations avec les pages intactes.
8. Reprise sûre après l'échec d'un traitement d'optimisation.
9. Aucun impact négatif du traitement des médias sur les performances du VPS, le CRM ou la disponibilité du site
   public.

### Livrable final

Rapport avant / après :
- économies de stockage et poids des images ;
- complétude des métadonnées et accessibilité ;
- performances du site mesurées : aucun chiffre sans mesure.

### Garde-fous

- Sauvegarde du volume des médias avant tout traitement en masse.
- Traitements en file, à faible priorité et reprenables.
- Aucune suppression d'original sans validation.
- Aucun service payant externe sans accord.

## Lot 18 — Écosystème Autorité & Preuves (exigences du 16/12/2026)

Phases, déployées chacune quand tous les contrôles passent :
1. Déployer le travail validé (lots 15 et 16, avis Google en lecture seule).
2. Google Drive comme source externe.
3. Portfolio et import des médias.
4. Centre de preuves et de performance.
5. Études de cas et YouTube.
6. Distribution contextuelle.
7. Matrice de couverture d'autorité et maillage service ↔ secteur.
8. Validation finale.

### Avis Google
- Seul objectif : afficher automatiquement les vrais avis Google de Hooked Digital.
- Fonctions :
  - note officielle et nombre total d'avis ;
  - avis d'origine ;
  - synchronisation quotidienne, plus manuelle si besoin ;
  - affichage sur l'accueil et les pages de services concernées ;
  - attribution Google et lien vers la fiche ;
  - dans Hooked OS : visibilité, mise en avant (quand c'est permis) et ordre ;
  - libellés FR, EN et AR.
- Exclus : réponses aux avis, réponses générées par IA, édition de la fiche, gestion de réputation, autres fiches.
- Synchronisation réelle coupée jusqu'à l'approbation de l'accès API par Google.
- Respecter les règles des API Google : affichage, attribution, conservation, sécurité.

### Google Drive
- Dossier : (identifiant conservé hors dépôt : variable serveur `DRIVE_ROOT_FOLDER_ID`), lecture seule, sous-dossiers explorés de façon récursive.
- Inventaire avant tout import. Classement :
  - clients et projets ;
  - identités de marque, logos, design graphique, chartes ;
  - présentations PDF ;
  - captures de sites, contenus sociaux, créations publicitaires, photos ;
  - captures de performance ;
  - preuves SEO et GEO ;
  - rapports Google Ads, Meta Ads, Shopify et e-commerce ;
  - témoignages, documents de projet, vidéos.
- Relations proposées avec les clients, services, secteurs et études de cas ; aucune relation ni aucun résultat inventé ;
  les classements incertains sont signalés.
- Stockage :
  - Drive : originaux lourds et documents confidentiels ;
  - YouTube : seule plateforme des vidéos publiques (dans Hooked OS : URL, identifiant, métadonnées, vignette) ;
  - VPS : uniquement les WebP optimisés, variantes, vignettes, aperçus PDF autorisés, captures assainies et
    métadonnées ;
  - pas de Drive comme CDN public ;
  - pas de vidéo complète sur le VPS ;
  - aucune publication YouTube sans autorisation.
- Connecteur Hooked OS, dans la médiathèque :
  - OAuth sécurisé, jetons chiffrés côté serveur, accès limité au dossier autorisé ;
  - navigation, recherche, filtres, aperçu ;
  - import unitaire et en masse ;
  - suggestions de classement ;
  - historique, état, erreurs ;
  - synchronisation incrémentale, manuelle et planifiable ;
  - détection des doublons.
- Métadonnées conservées : identifiant Drive, nom d'origine, dossier, type MIME, poids d'origine et optimisé, dates
  (modification, import), état, client, projet, services, secteurs, droits, état de publication.
- Changements détectés par identifiant, date de modification et empreinte :
  - fichier inchangé : jamais réimporté ;
  - fichier modifié : nouvelle version proposée en revue, une preuve publiée n'est jamais remplacée sans validation ;
  - fichier disparu : signalé, jamais supprimé automatiquement.
- Jamais supprimer, renommer, déplacer ni modifier un fichier Drive. Jamais rendre le dossier public.
- Optimisation (médiathèque du lot 15) :
  - WebP, transparence et proportions conservées ;
  - captures de performance : lisibilité d'abord ;
  - logos et chartes : identité conservée, aucune retouche par IA ;
  - PDF : aperçus des seules pages autorisées, original gardé dans Drive ;
  - noms de fichiers SEO, alt FR, EN et AR.

### Portfolio
- Types : sites, branding, design, social media, publicité, audiovisuel, e-commerce, SEO/GEO, CRM et automatisation.
- Import depuis Drive.
- Captures automatiques des sites autorisés : ordinateur, tablette et mobile ; accueil et pages internes ; page
  entière.
- Chaque projet est lié à son vrai client, ses services, secteurs et lieux. Jamais le travail d'une autre agence.

### Centre de preuves et de performance
- Sources : Search Console, GA4, Google Ads, fiche Google, Meta, TikTok et LinkedIn Ads, Shopify, CRM, YouTube
  Analytics, outils SEO, plateformes GEO et IA.
- Chaque preuve indique :
  - client, projet, plateforme, campagne ;
  - période, indicateur, devise, source ;
  - état de vérification, services, secteurs ;
  - autorisation de publication ;
  - contexte et limites.
- Originaux privés, jamais accessibles par une API, une URL ou le code public.
- Versions publiques caviardées de façon irréversible.
- Affichage avec zoom ou plein écran.
- Rien d'inventé.

### Études de cas (module existant à compléter)
- Contenu :
  - client, secteur, situation initiale, objectifs, défis ;
  - stratégie, solutions, services, calendrier, outils ;
  - preuves, avant / après, résultats vérifiés ;
  - galerie, vidéos YouTube, témoignages ;
  - méthode et limites ;
  - services, secteurs et lieux liés ;
  - appel à l'action.
- Une étude incomplète ou non vérifiée reste en brouillon ou masquée.

### Distribution contextuelle et matrice de couverture
- Proposer des références, logos, projets, captures, études, vidéos, témoignages et résultats pertinents.
- Pages concernées :
  - accueil, services, secteurs, villes, pages locales, tarifs ;
  - études de cas, articles, guides, Academy, outils, Observatoire ;
  - pages institutionnelles.
- Règles d'affichage :
  - uniquement du contenu approuvé et pertinent ; pas la même preuve partout ;
  - aucune relation artificielle ;
  - inclusion, exclusion, ordre et mise en avant réglables dans Hooked OS ;
  - section vide masquée.
- Matrice de couverture, page par page :
  - disponible, manquant, non vérifié, brouillon, publié ;
  - réellement affiché, à distinguer des simples relations en base ;
  - filtres par service, secteur, ville, client, projet et état ;
  - lacunes prioritaires.
- Maillage service ↔ secteur : relations bidirectionnelles justifiées uniquement. Les 4 pages locales non validées
  restent « à mesurer ».

### Sécurité, ressources, langues
- Contenu Drive traité comme non fiable : aucune instruction, macro ni script exécuté.
- Contrôle des types et des tailles ; PDF et SVG traités de façon sûre.
- Séparation public / privé ; journal d'audit ; fichiers temporaires nettoyés.
- Rôles administrateur ; aucun service payant.
- Traitements en arrière-plan, par lots, à faible concurrence.
- Le rendu public ne dépend jamais d'un appel en direct à Drive ou à la fiche Google.
- Rapport de stockage : poids Drive et VPS, économies, fichiers importés, doublons évités, échecs, en attente.
- FR, EN et AR (RTL, contenu mixte), sans écraser les traductions approuvées.

### Recette (18 points)
1. Accès au dossier.
2. Inventaire récursif.
3. Image importée et optimisée en WebP.
4. PDF avec aperçus optimisés.
5. Doublons détectés.
6. Synchronisation incrémentale sans double import.
7. Originaux Drive intacts.
8. Documents confidentiels sécurisés.
9. Bonne association client et projet.
10. Alt FR, EN et AR.
11. Intégration au Portfolio.
12. Intégration au Centre de preuves.
13. Intégration aux études de cas.
14. YouTube intégré.
15. Rendu public correct, avec du contenu approuvé ou isolé.
16. Aucune donnée synthétique ou confidentielle en production.
17. Aucun impact sur le CRM ni sur la stabilité.
18. Fichiers temporaires nettoyés.

Les données de test sont supprimées après la recette.

## 21/12/2026 — Programme 32 familles en production (`9a61bf6`)

864/864 pages-langue publiées (32 familles × Maroc + 8 villes × FR/EN/AR), 0 anomalie au contrôle public,
sitemap complet, pages gérées dans Hooked OS (Pages locales). Détails : PROGRESS.md, `reports/URLS-32-FAMILLES.md`.


## 21/12/2026 — Préparation de la migration VPS (aucune bascule)

- Audit en lecture seule : serveur, Docker, volumes, domaines, DNS (Hostinger, TTL 1 800 s), cron, sauvegardes,
  intégrations et secrets (noms uniquement). Constats de sécurité dans le dossier privé.
- Lot complet `deploy/migration/backup-bundle.sh` → `/srv/hooked-backups/migration/20261221-1902` (645 Mo).
  Sommes de contrôle OK ; restauration d'essai isolée sans erreur, comptages identiques à la production.
- Référence SEO `deploy/migration/seo-baseline.sh` : 1 274 URL (FR 432, EN 421, AR 421), toutes en 200,
  un seul H1, empreinte title/description/canonical/hreflang/robots par URL.
- `deploy/migration/restore-bundle.sh` (nouveau serveur uniquement, tâches coupées) et plan `docs/MIGRATION-VPS.md`
  (transfert, bascule DNS, retour arrière avec l'ancien serveur conservé 14 jours).
- En attente : IP du nouveau VPS, puis accords pour baisser le TTL et pour la bascule.

## 21/12/2026 — Search Console : connexion OAuth en lecture seule (`3f3476c` en production)

- Option 2 retenue par la direction : client OAuth « Hooked OS Search Console (lecture seule) » dans `hooked-indexation`.
  - Application Externe, publiée « En production » : le jeton n'expire pas au bout de 7 jours.
  - Portée unique `webmasters.readonly` (non sensible) ; domaine autorisé `hookeddigitalagency.com`.
  - Redirection unique : `os.hookeddigitalagency.com/api/search-performance/gsc-oauth/callback`.
- Hooked OS : bouton « Connecter Search Console (lecture seule) », réservé aux administrateurs.
  - Au retour de Google, le serveur vérifie le state, la portée exacte et l'accès à `sc-domain:hookeddigitalagency.com`.
  - Le jeton d'actualisation est chiffré en base et renouvelé automatiquement.
  - L'historique est importé à la connexion.
- Inspection d'URL réelle en production dès la connexion. IndexNow, Bing et la soumission de sitemap restent coupés.
- Staging : CI (108 tests), E2E os 6/6, publics 93/93 + 56/56, verify-release OK.
- Production `8e103d9 → 3f3476c` :
  - sauvegarde `avant-gsc-oauth-20261221-1439` restaurée à l'essai, comptages identiques ;
  - signature SEO identique sur 13 pages, médias 344 → 344, E2E 91/91 + 57/57, leads 1 → 1.
- En attente :
  1. la direction télécharge le JSON du client OAuth et le copie sur le serveur ;
  2. installation par `deploy/gsc-key-install.sh` ;
  3. consentement Google de la direction avec le compte propriétaire ;
  4. import et contrôle des données réelles.
- Plan de migration VPS : introuvable dans le dépôt et les sessions passées. La seule mention dit que la migration est
  « reportée ». Question posée à la direction.

## 21/12/2026 — Search Console dans Hooked OS (code ; accès Google en attente)

Module de lecture seule livré : synchronisation quotidienne, historique de 16 mois, tableau de bord FR/EN/AR
(`/admin/search-console`), cannibalisation, recommandations, sitemaps, panneau dans l'éditeur SEO.
Compte de service `hooked-search-console` créé sans rôle. Son ajout dans Search Console est bloqué par un bug Google.
Voir CHANGELOG 0.45.0 et `docs/SEARCH-CONSOLE.md`.
