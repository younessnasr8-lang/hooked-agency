# Progression — 21 décembre 2026

## 31/12/2026 — Répartition des requêtes entre les deux domaines, marque « Hooked Agency »

- Search Console 28 j : 237 requêtes communes à hookeddigital.net et hookeddigitalagency.com ; .net mieux classé sur
  174. Feuille « répartition des mots-clés » (126 requêtes, site recommandé) : https://claude.ai/artifact/PP98me4XfkCHxcmRPGhyXd
- Validé par Youness : « Hooked Agency » partout sur .com et dans les annuaires. Code 0.50.2 (non déployé).
- À vérifier dans le CMS (Hooked OS > Réglages du site) : nom de marque, textes llms, réseaux — rien de modifié.

## 30/12/2026 — Diagnostic indexation Search Console (237 pages non indexées)

- 404 (23) : traduction EN/AR de réalisations FR seules + `/ar/المرصد`. Les 22 redirections du 25/12 n'étaient pas
  déployées (vérifié en direct : 404). Correctif code 0.50.1 (301 automatique vers FR), à déployer staging puis prod.
- Détectée non indexée (188) : 178 pages service × ville (FR 77, AR 79, EN 32). Textes partagés à 58–77 % entre
  villes d'un même service (5-grammes, 3 paires testées). 747 URL local-services dans le sitemap. Décision de
  périmètre demandée à Youness avant toute désindexation.
- 5 pages villes faibles toujours `index, follow` en production (noindex du 25/12 non appliqué).
- Noindex (19) : catégories de blog vides, voulu ; `/ar/الاكاديمية` est désormais indexable.
- Redirection (4) : racine et variantes www/http → `/fr`, normal. robots.txt (2) : images avif d'un article, robots
  désormais `Allow: /api/media/file/`.

## 22/12/2026 — Bandeau « Ils nous font confiance » publié (noms seuls)

- Décision de la direction : les 18 fiches clients dont les droits de publication sont « accordé » (saisis le 18/12
  dans Hooked OS) sont cochées « vérifié ».
- Les noms s'affichent sur l'accueil, les services, les villes et les pages locales, en FR, EN et AR. Les logos
  seront ajoutés plus tard dans Hooked OS (Preuves → Clients) et remplaceront automatiquement le nom.
- Script `scripts/proof/publish-client-names.ts` (simulation par défaut) ; sauvegarde
  `clients-avant-publication-20261222-1444.dump`. Aucune autre donnée modifiée.

## 22/12/2026 (après-midi) — Hooked OS V2 : lots 7, 10, 11 (`6a81ca1`)

- Voir CHANGELOG 0.49.0.
- **Staging** :
  - CI verte ; E2E Hooked OS 6/6, dont la traduction simulée, la référence FR, les compteurs, la simulation GEO en
    masse, ainsi que le brouillon, la publication AR et le HTML public ;
  - E2E publics 93/93 et 56/56.
  - Un premier essai a révélé 2 défauts, corrigés : délai de vérification du HTML public trop court, et statut
    « brouillon plus récent » erroné après publication d'une seule langue.
- **Opportunités resynchronisées sur staging** : 83 nouvelles propositions (données réelles, à valider), 11 types
  corrigés, 1 rejetée, aucune supprimée.
- **Production `6a81ca1`** :
  - sauvegarde complète et restauration d'essai identique ; E2E 91/91 et 57/57 ; leads 1 → 1 ;
  - signature SEO de 13 pages identique ; URL inchangées.
- **Opportunités resynchronisées** comme sur staging ; sauvegarde ciblée préalable.
- **Contrôle du Page Manager en production** :
  - 1 271 / 1 271 URL publiées reliées à leur source ;
  - 1 086 s'ouvrent dans l'éditeur de page et 185 dans leur fiche ou global d'origine ;
  - 1 271 / 1 271 en HTTP 200, vérifiées une par une.

## 22/12/2026 — Hooked OS V2 : lots 1 à 6 et 9 en production (`b2e8cb4`)

- **Lot 1** (fait) :
  - validation Search Console lancée pour le motif robots.txt ;
  - 7 demandes d'indexation (blog, Académie, catégories EN), enregistrées dans Hooked OS. Une demande n'est pas
    une indexation.
- **Lot 2** : audit `reports/AUDIT-HOOKED-OS-V2-2026-12-22.md` ; couverture 864/864 confirmée sur la base de
  production.
- **Lot 3** : menu en 8 modules avec accordéon et sous-entrées. Tests unitaires de navigation : 8 modules,
  sous-entrées, permissions (une sous-entrée autorisée remonte), fil d'Ariane, vues déclarées.
- **Lot 4** : Page Manager `/admin/pages`.
- **Lots 5-6** : éditeur de page (SEO, GEO, contenu, aperçu, brouillon, publication d'une seule langue,
  vérification du HTML public).
- **Lot 9** : priorités P1/P2/P3 dans `index-urls`, avec un script d'import en simulation par défaut. Il n'est pas
  encore lancé en production.
- **CI** : typecheck OK, 111/111 tests unitaires, lint OK.
- **Staging** :
  - CI verte ;
  - E2E Hooked OS 6/6, dont le parcours brouillon, publication AR et HTML public 200 ;
  - E2E publics 93/93 (ordinateur) et 56/56 (mobile) ; verify-release OK.
- **Production** (`5be8b5a` → `b2e8cb4`) :
  - sauvegarde `avant-os-v2-20261222-1008`, restaurée à l'essai avec des comptages identiques ;
  - migration appliquée ; signature SEO de 13 pages identique ;
  - E2E 91/91 et 57/57 ; leads 1 → 1 ; 249 services × villes publiés ;
  - 328 médias autorisés sur 328 en 200, après un échec transitoire au redémarrage ;
  - les nouvelles API refusent les accès anonymes (403).
- **Plan importé** dans `index-urls` : P1 67, P2 185, P3 492, protégées 3. Aucune page modifiée.
- **Reste** :
  - lots 7, 10 et 11 (traduction assistée dans l'éditeur, SEO en masse depuis le plan, harmonisation des
    compteurs du tableau de bord).

## 21-22/12/2026 — Indexation : 83 URL du rapport Search Console analysées, corrections en production (`5be8b5a`)

- **Méthode** : rapport « Indexation des pages » relevé dans Search Console via Chrome, en lecture seule.
  - 550 URL indexées, dont 549 retrouvées dans le sitemap, et 83 non indexées.
  - Statistiques d'exploration : 98 % de réponses 200, moins de 1 % d'erreurs 5xx, hôte sans problème. La
    non-indexation ne vient donc pas de pannes.
  - Exploration complète de staging (1 363 pages, 2 requêtes à la fois) et contrôles ciblés en production
    (séquentiels, pages en cache).
- **Résultats URL par URL** : diagnostic écrit dans Hooked OS (Indexation : URL, section « Audit »).
  - **Exclue par noindex (25)** : 7 corrigées. Il s'agit du blog FR/EN/AR, de l'Académie EN/AR et de 2 catégories
    EN, désormais en « index » ; à valider dans Search Console.
    Les 18 autres sont des catégories vides, en noindex légitime. **Cause trouvée** : chaque page du blog les liait
    (48 catégories vides). La navigation ne lie plus que les catégories non vides.
  - **404 (7)** : légitimes, sans aucun lien interne en production. 6 anciennes adresses EN/AR de projets qui
    n'existent qu'en français, et l'Observatoire non publié.
  - **robots.txt (1)** : une image publique d'article. Corrigé par `Allow: /api/media/file/` ; les médias non
    autorisés restent en 403.
  - **Redirections (3)** : variantes http et www, légitimes.
  - **Détectées (25) et explorées (22), non indexées** : techniquement saines (200, index, canonique
    auto-référente, hreflang FR/EN/AR et x-default réciproques, un seul H1, 12 à 460 liens entrants).
    La cause est la proximité des contenus : 55 à 58 % de paragraphes communs entre les villes d'un même service, et
    des pages tarifs d'environ 300 mots. Elles sont reprises dans le plan d'enrichissement.
- **Contrôle des 1 267 URL du sitemap (staging)** : 0 canonique en défaut, 0 H1 différent de 1, 0 hreflang non
  réciproque ou sans x-default, 0 page orpheline, 0 lien interne cassé. Catégories indexables : hreflang vers des
  pages indexables uniquement (vérifié en production).
- **Plan d'enrichissement** (`reports/PLAN-ENRICHISSEMENT-LOCAL-2026-12-21.md`) : 747 pages service × ville
  priorisées selon l'état Google, la demande Keyword Planner, le CPC et la faiblesse du contenu local.
  - P1 : 67 pages ; P2 : 185 ; P3 : 492.
  - 3 pages performantes sont protégées (position ≤ 10).
  - Aucune réécriture n'a été faite. Détail page par page dans `/srv/hooked-private/seo/`.
- **Mémoire** :
  - Le 21/12 vers 21:50 UTC, mon exploration à 6 requêtes simultanées a fait planter la production (« heap out of
    memory », tas Node par défaut de 524 Mo) : 3 redémarrages, environ 5 minutes de 502/503.
  - Correctif : tas réglé (production 2 Go et 1 536 Mo, staging 768 Mo et 576 Mo) et exploration à 1 requête par
    défaut.
  - Test sur staging à 2, 4 et 6 rendus simultanés non mis en cache : 108 sur 108 en 200, pic de 626 Mo sur
    768 Mo, 0 redémarrage. La production est restée saine pendant le test.
- **Staging `5be8b5a`** : CI verte (TS 0, 108/108 tests, lint), E2E 6/6, 93/93 et 56/56, verify-release OK,
  migration appliquée (5 colonnes).
- **Production `3f3476c` → `5be8b5a`** (`/root/prod-indexation.sh`).
  - Sauvegarde : `avant-indexation-20261222-0639` (base et médias), restaurée à l'essai avec des comptages
    identiques.
  - Mémoire : 2 Go, `--max-old-space-size=1536`.
  - Migration appliquée. Signature SEO identique sur 13 pages ; médias 344 → 344, URL inchangées ; 328 médias
    autorisés sur 328 en 200.
  - robots.txt : `Allow /api/media/file/`, avec `Disallow /api/` conservé ; l'image signalée répond 200.
  - Blog : 2 catégories liées par langue, au lieu de 18.
  - verify-release OK ; E2E en lecture seule 91/91 et 57/57 ; leads 1 → 1.
  - Retour arrière : `bash /root/pq-run.sh rollback`.
- **À faire (humain)** :
  - dans Search Console, « Valider la correction » pour les motifs noindex et robots.txt, puis demander
    l'indexation des 7 pages corrigées et des P1 (10 par jour) ;
  - valider le plan d'enrichissement P1.
- **En pause** : connexion OAuth Search Console (un nouveau secret client sera à créer ; le fichier JSON n'a jamais
  été téléchargé) et migration VPS.

## 21/12/2026 (après-midi) — Search Console branchée dans Hooked OS (code)

- **Accès Google, au strict nécessaire**. Dans le projet Google Cloud existant `hooked-indexation`, le compte de
  service `hooked-search-console` a été créé sans aucun rôle IAM, et seule l'API Search Console est activée.
  Aucun autre accès n'a été modifié, Drive compris. Ajout dans Search Console tenté depuis le compte propriétaire,
  avec l'accès « limité » (Restreint) : refusé trois fois (« adresse e-mail introuvable »). C'est un bug Google
  connu sur les comptes de service créés depuis avril 2026. Nouvel essai prévu ; un jeton OAuth en lecture seule
  est prêt en repli, sous réserve d'accord.
- **Code** (`35f822a`, `c83b3fb`, `a2d0361`). Synchronisation quotidienne, historique 16 mois, tableau de bord
  `/admin/search-console` (FR/EN/AR, page, service, ville, langue, pays, requêtes, positions). Il affiche aussi la
  cannibalisation, des recommandations, les sitemaps et l'indexation par langue. Panneau dans l'éditeur de chaque
  page ; positions reportées sur les mots-clés. Détails : `docs/SEARCH-CONSOLE.md`.
- **Secret** : `/srv/hooked-secrets/gsc/`, dossier 500 et fichier 400, propriétaire uid 1001 (utilisateur de
  l'application). Le fichier est monté en lecture seule et n'est ni dans Git, ni dans `.env`, ni dans les journaux.
  Pas encore de clé déposée.
- **Staging `8e103d9`** : CI verte (TS 0, 106/106 tests unitaires, lint), E2E 6/6, 93/93 et 56/56, verify-release OK, migration appliquée (9 colonnes), sans clé.
- **Production `9a61bf6` → `8e103d9`** (`/root/prod-gsc.sh`) : sauvegarde `avant-gsc-20261221-1326` restaurée à l’essai avec des comptages identiques ; signature SEO identique ; médias 344 → 344 ; E2E en lecture seule 91/91 et 57/57 ; leads 1 → 1. Routes Search Console refusées aux anonymes (403) ; dossier de clé lisible par l’application ; `gsc-sync check` : « aucune clé lisible », comme attendu. Retour arrière : `bash /root/pq-run.sh rollback`.
  Synchronisation testée : « skipped » journalisé, aucun appel à Google.

## 20-21/12/2026 — Programme « 32 familles » publié en production (`9a61bf6`)

- **Couverture réelle : 864 / 864 pages-langue** (32 familles × Maroc + 8 villes × FR/EN/AR), toutes en 200 sur
  hookeddigitalagency.com. Pages service × ville publiées : 32 → 249 (217 créées, 651 pages-langue ; les 31 pages
  existantes des 32 familles et e-réputation × Marrakech inchangées, empreinte vérifiée à chaque lot). Service national
  **Agence SEA** créé (`/fr/agence-sea`, `/en/sea-agency`, `/ar/وكالة-sea`). Liste complète : `reports/URLS-32-FAMILLES.md`.
- **Qualité** : 0 anomalie au contrôle (longueurs, FAQ, aucune allégation, aucun bureau revendiqué hors Casablanca) ;
  paragraphe propre à chaque couple service × ville ; similarité maximale 0,56 (plafond bloquant 0,6) ; mots-clés
  principal et secondaires ; intention `local-commercial`. Mot-clé principal complété (déduit du H1) sur 6 pages
  existantes, 16 langues, sans autre changement.
- **Maillage** : page ville → toutes ses prestations, rangées par les 8 catégories du dashboard ; page locale → service
  national, page ville, mêmes service dans les autres villes, 12 prestations de la ville (complémentaires d’abord),
  secteurs, réalisations, articles, contact ; page nationale → ses 8 versions locales. Contrôle public : 0 lien cassé
  ou redirigé (363 cibles), hreflang réciproques, canonical sur soi, un seul H1, JSON-LD valide (Service, FAQPage,
  BreadcrumbList), `lang`/`dir="rtl"` corrects.
- **Sitemaps** : 1 274 adresses, 864/864 pages du programme présentes. **Hooked OS** : 249 pages dans Pages locales,
  toutes « Contrôle qualité validé » ; décision de la direction consignée (217 cellules manuelles et verrouillées).
- Production `b200eda` → `9a61bf6` : sauvegarde restaurée à l’essai, signature SEO identique, médias 344 → 344,
  E2E en lecture seule 91/91 et 57/57, verify-release OK ; sauvegarde avant chaque lot ; leads 1 → 1 ; 0 redémarrage ;
  tâche `indexationDaily` des 20 et 21/12 terminées sans erreur. hookeddigital.net non touché.
- Risque assumé à suivre dans Search Console (non branché) : volume de pages locales proches par intention ; conflits
  surveillés dans `reports/PROGRAMME-32-FAMILLES.md`.

## 19/12 (midi) — Articles de l'accueil cliquables (`b200eda` en production)

- Cartes d'articles entièrement cliquables (accueil, blog, articles associés des services), 3 derniers articles
  publiés dans la langue, CTA vers le blog. 1 seul article publié par langue : les autres attendent la validation
  éditoriale. E2E production 89/89 et 55/55 ; PageSpeed 100 / 100 maintenu.

## 19/12 — Lot 20, phase 1 en production (`73de10c`)

- **Stabilité** : fuite mémoire de la tâche `indexationDaily` corrigée à la source (`parsePage` ne retient plus le HTML
  des ~625 pages). Avant : arrêt du serveur toutes les ~2 h 10 depuis le 13/12. Après : staging sans redémarrage depuis
  le 18/12 23:20 ; production : tâche n° 98 (bloquée depuis le 15/12) terminée le 19/12 à 09:20, pic 560 Mio, retour à
  283 Mio, 0 redémarrage. Prochaine exécution : 20/12 04:40 (à vérifier).
- **Corrections** : 31 liens EN/AR cassés → 0 (projets non traduits : page française, `hreflang="fr"`, mention de
  langue) ; bandeau IA → page pilier IA dans les 3 langues ; 11 meta descriptions factuelles ; flèches RTL ; plein écran
  mobile sur la capture mobile avec indicateur ; `stale-while-revalidate` ~1 jour.
- **PageSpeed** : « NO_LCP » expliqué et corrigé (défilement d'aimantation de 4 px des carrousels au premier affichage) ;
  LCP = H1 sur tous les essais en production. PageSpeed Insights du 19/12 10:01 : Performances 100 mobile (LCP 1,2 s)
  et 100 ordinateur (LCP 0,3 s), Accessibilité 93, Bonnes pratiques 100, SEO 100 (mesures par
  pagespeed.web.dev).
- **Carrousels sur les pages locales** : 8 pages ville + 5 agence de communication × ville (FR/EN/AR), sans doublon.
  Agence digitale × ville : aucune page publiée, aucune créée.
- Sauvegardes restaurées à l'essai avant chaque passage (`/root/restore-test.sh`), signature SEO identique, leads 1 → 1.
  Captures : dossier privé `captures-revue/2026-12-19-carrousels-pages-locales`.
- **Phase 2 bloquée sur une action de la direction** : Search Console non branché en production (clé du compte de
  service à déposer sur le serveur, voir docs/INDEXATION-MANAGER.md) ; Keyword Planner : export manuel par la direction.
  Constat de l'audit : champs SEO complets dans les 3 langues pour les contenus publiés ; mot-clé principal absent des
  10 pages et de l'article ; mémoire de traduction 3 090 segments par langue (EN, AR) ; 30 450 mots-clés, aucune
  position mesurée.

## 18/12 — Lot 19 en production (`f33af02`)

- **Accueil, 4 carrousels (`94d8d81` en production, 18/12 soir)** : publicité, SEO & GEO, sites web, branding ;
  seuls sites web et branding visibles (aucune preuve publicitaire ou SEO autorisée). Réglage : Hooked OS → Accueil —
  carrousels de réalisations. Sauvegarde restaurée à l'essai : comptages identiques. 15 projets publics (Mawa approuvé).
  À faire : ouvrir la version mobile en premier dans le plein écran sur téléphone (page complète ordinateur lourde).
- **Publication (18/12, instruction écrite de la direction)** par `scripts/portfolio-publish.ts` (staging puis
  production, sauvegarde `avant-publication-20261218-1458`) : 14 projets publics (10 sites web, 4 identités), 147 médias
  autorisés à l'unité. Premier accès anonyme après publication : 200 (invalidation du cache vérifiée), sitemap
  18 pages projet, leads 1 → 1. Restent privés : MO BRAIN (signature uzen.agency, enfants), page « cas clinique »
  de Zoubid (patients), Mawa Electric (en attente du correctif `0055697`), 26 projets sans visuel. Accueil : 2 blocs
  d'expertise sur 8 (seuls web et branding ont une preuve approuvée).
- Staging `f33af02` validé : CI 0, Hooked OS 6/6, E2E 86/86 et 49/49, verify-release.
- Production `f33af02` : voir CHANGELOG 0.40.0. 42 projets (31 + 11 sites), tous en attente ; 161 médias importés
  en attente ; 0 projet public (pages portfolio 404, sitemap 0, API 0).
- Leads staging vérifiés après la restauration : n° 116 et 117 présents avant et après, aucun manquant.
- Staging restauré une fois (import sans volume média) : `--no-owner` avait rendu `hooked` propriétaire des tables
  (erreur 500) ; propriétaire `hooked_app` rétabli. Ne jamais restaurer avec `--no-owner`.
- Concurrence : rhillane.com analysé (`reports/competitors/rhillane-portfolio-2026-12-17.md`).
- Reste : approbation des projets dans Hooked OS (par la direction), animations et finitions visuelles, test
  d'invalidation du cache, matrice de couverture jusqu'au HTML rendu, médias n° 447/448 (fichiers absents).

## 17/12 (soir) — Portfolio en production et premiers projets réels

- Production `e9c4550` → `ea7a26a` (portfolio à 8 catégories) par `/root/prod-l18c.sh` :
  - vérifié avant migration : `portfolio_projects` vide ;
  - sauvegardes `avant-portfolio-20261217-1935` (base et médias) lisibles ;
  - migration `portfolio_categories` appliquée ; signature SEO des 13 pages identique ;
  - médias 183 → 183, URL inchangées ; leads 1 → 1 ;
  - `/fr/realisations`, `/en/portfolio`, `/ar/اعمالنا` : 404 et hors sitemap (aucun projet approuvé) ;
  - verify-release OK ; E2E publics 80/80 desktop et 46/46 mobile.
- **Portfolio peuplé** : 31 projets réels proposés depuis l'inventaire Drive (6 branding, 7 photo, 13 vidéo,
  5 reels), créés en staging puis en production par `scripts/portfolio-from-inventory.ts` :
  - tous « en attente de vérification », travail non confirmé, aucun texte ni résultat inventé ;
  - 2 projets santé marqués sensibles ; 1 client existant rattaché ; services liés par slug ;
  - API publique : 0 projet visible ; liste privée : `/srv/hooked-private/portfolio-propositions.json` ;
  - sauvegarde des tables avant import : `portfolio-avant-import-20261217-1950.dump`.
- À vérifier : une modification faite hors runtime Next (script, SQL) ne purge pas le cache ISR. Sur le staging,
  l'ancien rendu 200 du projet de test a été servi une fois avant le 404. Vérifier qu'un refus de publication dans
  Hooked OS purge la page projet immédiatement.
- Google Drive : toujours pas partagé au compte de service (contrôle du 17/12 au soir) ; aucune clé.

## 17/12 — Point d'étape avant nouvelle session (voir RESUME.md)

- Production `e9c4550` ; staging `ea7a26a`, validé (CI 0, Hooked OS 6/6, E2E 86/86 et 49/49).
- Portfolio à 8 catégories : en recette. La mise en production n'a pas été lancée.
  - La migration supprime la colonne `type`, vide : 0 projet en production.
- Contrôle visuel du portfolio interrompu par la fin de session. Le projet de test n° 6 du staging a été supprimé
  le 17/12 (0 projet).
- Contenu publiable : aucun pour l'instant.
  - Production : 0 projet, 0 vidéo, 0 fichier Drive, 0 témoignage, 0 avis Google ; 9 études de cas et 17 clients non
    vérifiés ou non autorisés (26 éléments en attente) ; 183 médias, 1 lead.
- Google Drive :
  - Fait : projet `hooked-drive-integration`, API activée, compte de service `hooked-drive-reader` (sans rôle).
  - Manque :
    - le partage du dossier au compte de service (pas encore fait ; seuls le lien public en lecture et la
      propriétaire apparaissent) ;
    - la clé JSON (absente de `/root/secrets`) ;
    - les variables `DRIVE_*` (absentes).
- Avis Google : API non approuvée par Google ; synchronisation coupée (aucune variable `GBP_*`).


## 16/12 (nuit, suite) — Lot 18 : distribution, matrice, captures ; Google Cloud prêt

- Production `e9c4550` (depuis `479834d`) : voir CHANGELOG 0.38.0. Staging : CI 0, OS 6/6, E2E 85/85 et 48/48.
- Matrice de couverture en production : **aucune preuve publiable** aujourd'hui (0/77 services) ; 26 éléments
  attendent une vérification ou une autorisation (études de cas et références existantes non vérifiées).
- Google Cloud : projet `hooked-drive-integration`, API Drive activée, compte de service `hooked-drive-reader` créé
  (aucun rôle, aucune clé, aucune facturation). Le compte de la direction n'est que lecteur du dossier.
- **Bloquant** : partage du dossier par sa propriétaire (Lecteur) et dépôt de la clé JSON sur le serveur.

## 16/12 (nuit) — Lot 18 : socle Autorité & Preuves en production

- Production `fff2eed` : droits de publication, Portfolio, vidéos YouTube, connecteur Drive en lecture seule,
  distribution contextuelle (vide tant que rien n'est approuvé). Détails : CHANGELOG 0.37.0.
- Staging : rendu vérifié avec un projet et une playlist temporaires approuvés, supprimés ensuite.
- Correctif tablette paysage (menu Secteurs, débordement de 67 à 154 px sur toutes les pages entre 1024 et 1279 px) et test E2E tablette : production `479834d` (E2E 79/79 et 45/45, leads 1 → 1).
- Inventaire Drive détaillé déplacé hors du dépôt (dossier privé local et `/srv/hooked-private`, accès root).
- Médias :
  - 447 et 448 (même image Galaxy Voyage) : fichiers absents du stockage, fiches conservées et signalées
    (« échec ») ; original introuvable dans le dossier Drive autorisé.
  - 449 et 450 : copies identiques au octet près (image et image de partage de l'article 1). Aucune suppression ;
    fusion possible plus tard en pointant l'image de partage sur 450 (sans effet sur les URL).
- Chaînes de services : complètes dans les deux sens, en FR, EN et AR (audit du staging).
- 4 pages locales du lot 6 : toujours « à mesurer ».
- **Bloquant (authentification)** : création du compte de service Google Drive par la direction (`docs/GOOGLE-DRIVE.md`).

## 16/12 (soir) — Avis Google en production ; lot 18 lancé

- **Phase 1** : avis Google en lecture seule en production (`14a13dc`, 17:00).
  - Correctif CI préalable sur le code de l'autre session (date calculée hors du rendu).
  - 2 migrations appliquées ; synchronisation coupée ; signature SEO identique (13 pages) ; API anonymes en 403 ;
    E2E 77/77 et 43/43 ; leads 1 → 1.
- **Phase 2** : inventaire Drive en lecture seule (`reports/DRIVE-INVENTAIRE.md`).
  - Environ 245 fichiers, plus de 5,4 Go : identités, photos, 26 vidéos.
  - **Aucune preuve de performance** dans le dossier.
  - Le dossier appartient à un compte personnel tiers.
  - Import bloqué en attente des droits, des consentements (vidéos santé) et d'un accès serveur au Drive.
- **Phase 7** (anticipée) : maillage service ↔ secteur.
  - Cause : les secteurs affichés sur une page service n'étaient pas des liens ; la page secteur ignorait les services
    qui la citent.
  - Corrigé et en production (`b77beb3`) : service ↔ secteur dans les deux sens 19 → 963/963.

## 16/12 — Lots 13, 16 et 15 en production

- **Lot 13** (`e76cb4c`, 15:05) : Ressources, Hooked Academy, maillage bidirectionnel. Seul échec E2E en production :
  le test « écosystème », devenu obsolète parce que l'Academy est désormais indexable ; corrigé dans le lot 16.
- **Lot 16** (`0a77edb`, 15:20) : blog arabe « مدونة هوكد » (Hooked Insights conservé en FR et EN) et typographie arabe.
  E2E 77/77 et 43/43 ; leads 1 → 1.
- **Lot 15** (`fe66335`, 16:20) : médiathèque optimisée.
  - Recette staging des 9 critères ✔.
  - Production : sauvegardes base + volume des médias ; 181 médias contrôlés sans réécriture ; 4 alt EN/AR
    complétés ; E2E 77/77 et 43/43 ; leads 1 → 1.
  - Rapport : `reports/MEDIATHEQUE-AVANT-APRES.md`.
- **À décider (humain) :**
  - média n° 448 : fichier absent, étude de cas « galaxy-voyage » non vérifiée ;
  - médias n° 449 et 450 : doublon de l'article n° 1 ;
  - 4 pages du lot 6 « à mesurer » (Meta Ads, Branding et Social Media à Casablanca ; Google Ads à Rabat).
- **Reste à faire :**
  - maillage service ↔ secteur (19 liaisons dans les deux sens sur 963) et 1 segment de chaîne à une seule direction ;
  - message précis pour un PNG corrompu ;
  - relecture arabophone humaine.

## 16/12 — Lot 8 en production (`634f788`, 11:20), puis correctif du chargement (`8ba2fd7`)

- **Staging (3 passes) :**
  - passe 1 : arrêtée par une erreur SQL de synchronisation, corrigée ;
  - passe 2 : a révélé un en-tête CSV plus court que les lignes (69 colonnes contre 72), corrigé avec un contrôle
    bloquant ;
  - passe 3 sur `634f788` : tout passe. CI 0 ; E2E 6/6, 79/79 et 42/42 ; réexamen et file de recherche idempotents ;
    0 volume inventé ; pages locales 36 → 36 ; CSV 693 combinaisons, 69 = 69 colonnes.
- **Production `634f788` :**
  - sauvegarde `avant-phase2-lot8-20261216-1108.dump` ; migration additive `keyword_research` ; comptages identiques
    après le code ;
  - aucune page dépubliée ; leads 1 → 1 ; 77 services (43 au menu, 34 hors menu) ;
  - crawl de 642 pages ;
  - couverture des mots-clés vérifiée dans le HTML rendu : 99 ciblages vérifiés (page dédiée), 10 à renforcer, 7 pages
    dédiées justifiées, 533 à mesurer, 44 couvertures manquantes ;
  - CSV 694 lignes, 693 uniques ; exports protégés (403) ; verify-release OK.
- **Incident détecté par les E2E de production** (le staging ne l'avait pas vu) : le `loading.tsx` global servait tout
  le contenu dans un bloc Suspense masqué (`<div hidden id="S:0">`) derrière le loader. Cela touchait les visiteurs et
  tous les robots : Googlebot, GPTBot, PerplexityBot et ClaudeBot. Google exécute JavaScript, mais pas tous les
  moteurs IA.
  - Correctif `8ba2fd7` : `loading.tsx` retiré ; le loader reste dans Hooked OS.
  - Nouveau test E2E : H1 servi hors bloc masqué avec un user-agent de robot.
  - Exposition : environ 40 minutes.
- **Contenu :** l'article n° 1 « Comment choisir une agence marketing digital au Maroc » est passé en `published`
  entre 10:16 et 10:19 UTC (3 versions successives, saisie dans le CMS). Ce n'est ni le déploiement ni ses scripts.
  Le test Academy présumait 0 guide publié ; il vérifie désormais que chaque guide lié répond 200. La page Academy
  reste en noindex tant qu'il y a moins de 3 guides.
- **En attente de décision humaine :** les 4 pages du lot 6 (Meta Ads, branding et réseaux sociaux à Casablanca ;
  Google Ads à Rabat) sont « à mesurer ». Aucune donnée locale n'a été collectée. Une approbation stratégique
  documentée est possible dans le Coverage Manager (décision manuelle, motif obligatoire).

## 16/12 — Lots 6 et 7 en production (`b34d327`, 09:09)

- **Production** : code et migration en place, données identiques après le code. Réexamen appliqué et idempotent :
  0 promotion, 0 rétrogradation, 7 justifiées, 510 à mesurer. Les 92 combinaisons promues en v1 sur des candidats
  générés sont « à mesurer » : décision conservée, aucune publication.
  - Le contrôle a refusé les 4 pages locales du lot 6 (réseaux sociaux, Meta Ads et branding à Casablanca, Google
    Ads à Rabat) : aucune demande locale observée. Contenu conservé ; aucune page publiée n'a été dépubliée.
  - Audit : 74 publiées et optimisées, 35 à améliorer (dont 12 pages locales sans relecture FR, EN et AR validée).
  - Crawl de 582 pages ; exports de 693 combinaisons uniques ; verify-release ; E2E en lecture seule 73/73 et 39/39 ;
    leads 1 → 1.
  - Sauvegarde : `avant-phase2-lot67-20261216-0907.dump` ; retour arrière : `bash /root/pq-run.sh rollback`.
- **Incident** : le contrôle public de `update` accepte un 503 pendant la migration au démarrage (environ 1 min).
  La production a ensuite répondu 200. Le contrôle doit attendre un 200 : à corriger.

### Validation sur le staging

- **Écart majeur corrigé.** En production, 565 des 630 mots-clés service × ville sont des candidats du générateur Hooked
  (source « generator »), jamais observés ; seuls 65 viennent de Keyword Planner. Ils étaient comptés comme une demande
  « non mesurée » (+1 point, confiance moyenne). Ils sont désormais exclus de tout score et affichés à part.
- **Réexamen v2 sur le staging, appliqué et idempotent :**
  - 0 promotion et 0 rétrogradation ;
  - 7 combinaisons sans page justifiées, toutes par une demande mesurée : agence digitale × Casablanca et Marrakech,
    publicité digitale × Rabat et Agadir, agence web × Rabat et Marrakech, community management × Rabat ;
  - 504 « à mesurer » (aucune requête observée : décision inchangée, aucune publication avant mesure) ;
  - 69 non justifiées ; 36 publiées (staging).
- **Revue des services stratégiques à Casablanca.**
  - Community management (4/10) et chatbot IA (3/10) : « à mesurer », plus rétrogradés.
  - Community management présente une intention déclarée proche de la page « gestion des réseaux sociaux »
    Casablanca : recouvrement à examiner, pas une preuve.
  - Meta Ads (6/10) et branding (5/10) : aucune requête locale observée ; en production, le contrôle ne les publiera
    pas sans mesure ou décision manuelle. Sur le staging, ils restent publiés depuis le passage précédent.
- **Garde-fous vérifiés sur le staging** (sonde contre la vraie base) :
  - publication refusée après un réexamen interrompu (« started ») et après un réexamen en échec ;
  - décision modifiée par un utilisateur : manuelle, verrouillée, auteur enregistré ; le réexamen ne la modifie pas ;
  - exports : TSV et CSV de 694 lignes, 693 combinaisons uniques, sans troncature ni doublon ;
  - crawl de 687 pages enregistré en 2 parties et relu ; export CSV et règles protégés (403 sans session).
- **Tests** : CI 59/59, TypeScript 0 erreur, lint propre ; E2E Hooked OS 6/6, publics 79/79 et 42/42.
- **Incidents.**
  - Un premier passage E2E Hooked OS a échoué : une CI lancée en parallèle a changé le réseau Docker et chargé le
    processeur. Relancé seul : 6/6.
  - Le test 2FA dépendait d'un sélecteur ambigu (annonceur de route Next.js) : corrigé.
- **Audit du staging** :
  - 113 publiées à améliorer, dont 339 constats « noindex » attendus sur le staging ;
  - 12 pages locales publiées sans relecture FR, EN et AR validée.

## 15/12 nuit — Lot 5 en production (`0eec13b`), lot 6 sur le staging (`0637cc6`)

- **Lot 5 en production à 22:56.**
  - 8 villes publiées, dont Mohammedia et Fès.
  - 29 pages tarifs ; 17 secteurs reliés.
  - Matrice : 616 combinaisons locales (32 publiées + 584 décisions) + 77 nationales = 693.
  - 11 URL conformes ; E2E 73/73 et 39/39 ; 0 lead.
  - Retour arrière : `bash /root/pq-run.sh rollback` ; base : `avant-phase2-lot5-20261215-2256.dump`.
- **Écart constaté.** Le réexamen appliqué au lot 5 comptait un mot-clé sans volume comme une demande (2/2) et
  ignorait les secteurs qui recommandent le service. 92 combinaisons ont ainsi été marquées « en préparation ».
  Le lot 6 les recalcule avec des critères séparés :
  - demande mesurée 2, non mesurée 1 ;
  - intention, secteurs, potentiel local, différenciation ;
  - cannibalisation négative.
- **Défaut trouvé.** Les services sans facteurs de budget saisis dans le CMS n'affichaient pas le lien vers leur
  page tarifs : le bloc « Tarifs » de `ServiceTemplate` utilise désormais la définition de la page tarifs (lot 7).

## 15/12 soir — Phase 2 : 77 services en production (`46959c6`), lot 5 sur le staging (`3f59ba9`)

- **Architecture des 77 services, vérifiée en base de production.**
  - 77 services publiés, soit 231 URL nationales FR/EN/AR.
  - Méga-menu : 43 au menu, 34 hors menu ; 8 catégories.
- **Lots livrés.**
  - 4a et 4b en production (`a52cf63`).
  - 4c, 4d et 4e en production (`46959c6`, 20:01). Sauvegarde `avant-phase2-lot4c-20261215-2001.dump` ;
    retour arrière : `bash /root/pq-run.sh rollback`.
- **Contrôles de production.**
  - 79 URL conformes ; second passage : 0 écriture.
  - E2E 73/73 et 39/39 ; 0 lead ; comptages : seuls services et mots-clés évoluent.
- **Décision appliquée.** Pour tenir exactement 43 / 34, « Accompagnement marketing 360° » sort du menu. La page
  reste publiée et indexable. Le choix est réversible.
- **Lot 5, sur le staging.**
  - Hubs Mohammedia et Fès en FR/EN/AR, sans bureau local revendiqué.
  - Nouvelles villes intégrées à la classification des mots-clés, au scoring CRM, à l’assistant SEO et aux prompts
    GEO.
  - Tarifs indexés par slug FR (plus d’identifiant numérique) ; 8 pages tarifs ajoutées pour les nouveaux services
    du menu, sans montant.
  - Secteurs reliés aux services pertinents de l’architecture 77.
  - Réexamen multicritère de la couverture (`scripts/reassess-coverage.ts`) : potentiel de leads, mots-clés
    présents, secteurs communs, part sur place, demande nationale. La concurrence locale n’est pas mesurée et c’est
    indiqué.

## 15/12 — Hooked OS 0.26 sur staging (finalisation et nouvelle interface)
- **Finalisation.** Inventaire complet. Les tâches planifiées interrompues sont libérées : `indexationDaily` #63,
  bloquée depuis le 14/12, a été relancée sur staging.
- **Nouvelle interface, backend inchangé.**
  - Système de design clair et sombre ; barre latérale en 12 groupes selon les droits ; Ctrl+K ; notifications.
  - Tableau de bord exécutif sur données réelles.
  - 7 nouvelles vues : système, actions et approbations, activité, pipeline, attribution, maillage interne, agents.
  - Aucune URL ni donnée modifiée ; correspondance des routes testée.
- **Validation staging.**
  - tsc, 42/42 tests unitaires, lint.
  - E2E Hooked OS 6/6 ; E2E publics 77/77 et 42/42 ; `verify-release`.
  - 60 captures.
- **Dernière passe (`879e381`, staging).**
  - Formulaire « Textes — blog, outils, ressources » réparé : limite PostgreSQL, migration `ui_texts_cases`.
  - Menu transmis une seule fois ; tableau de bord en parallèle ; corrections mobiles.
  - Validation : E2E Hooked OS 6/6 ; publics 77/77 et 42/42 ; `verify-release` ; 105/105 routes.
  - Rapport : `reports/HOOKED-OS-0.26-RAPPORT-FINAL.md`.
- **Audit staging ↔ production en lecture seule** (`reports/AUDIT-CONTENU-STAGING-PRODUCTION-2026-12-15.md`).
  - 7 services reclassés seulement sur le staging ; le reste est identique.
  - 237 URL publiques en 200 ; 17 URL non publiques en 404.
- **Production 0.26 (15/12, 09:51 UTC, accord écrit).**
  - `a476971` → `879e381` par `update` uniquement, jamais `sync` ni `prepare`.
  - Sauvegarde `avant-v026-complet-20261215-0951.dump` (360 tables), plus les volumes media et proofs.
  - Migration `ui_texts_cases` appliquée : 73 colonnes, 6 formulaires en 200.
  - Comptages identiques ; 2FA lisible ; `verify-release` ; E2E en lecture seule 71/71 et 39/39 ; 0 lead créé.
  - Retour arrière : image `a476971` conservée.
- **Phase 2, lot 1 en production (`87a87eb`, 15/12).**
  - 13 pages locales et secteur BTP publiés (42 URL conformes).
  - Méga-menu refait.
  - Sauvegarde `avant-phase2-lot1-20261215-1040.dump`.
  - E2E 73/73 et 39/39 ; 0 lead créé.
  - 1 redirection 301 créée automatiquement (ancien slug AR d’un brouillon jamais publié).
- **Registre de couverture** (`coverage-decisions`, plan `reports/PHASE2-COUVERTURE-SERVICE-VILLE.md`).
  - En production (`ea6847f`, 15/12, migration additive) : 196 combinaisons documentées (3 en préparation,
    124 consolidées, 69 différées) ; 0 non documentée.
  - Sauvegarde `avant-phase2-lot2-20261215-1130.dump`.
  - E2E 73/73 et 39/39 ; 0 lead créé.
- **Phase 2, lot 3 : maillage par les modèles, en production (`3ed8bbe`, 15/12 14:46).**
  - Sont maintenant des liens : les cartes secteurs des pages villes, le badge et le fil d’Ariane des pages
    locales (ville), les secteurs locaux homonymes d’un secteur publié et le service des pages tarifs.
  - Les « autres tarifs » tournent, en commençant par la même catégorie. Le secteur BTP est rattaché à 4 services.
  - Crawl de production (435 pages, toutes en 200) :
    - liens contextuels : 20 890 → 21 490 ;
    - liens dans le texte : 1 329 → 1 392 ;
    - pages faibles : 69 → 36, dont tarifs 33 → 0 ;
    - 0 orpheline, profondeur 2 au plus.
  - Sauvegarde `avant-phase2-lot3-20261215-1446.dump`. verify-release ; E2E 73/73 et 39/39 ; 0 lead créé.
- **Architecture de référence** : `reports/ARCHITECTURE-77-SERVICES.md`.
  - Contenu : 8 catégories, 8 marchés, 18 secteurs, 38 services existants et 13 services manquants nommés par
    le client, avec la source de chacun.
  - Restent à recevoir : 26 noms, et la place au menu des 39 services manquants.
  - Feuille de route unique : `reports/PHASE2-FEUILLE-DE-ROUTE.md`. Lot 4 = création des 13 services nommés.
- **Ancien point de suite** (plan maître commercial en 37 sections, à recevoir). Il inclura :
  - les 13 brouillons de pages locales et le secteur BTP ;
  - la revue de la page e-commerce désactivée ;
  - la classification finale des 77 services. Les 7 reclassements temporaires du staging ne sont pas reportés.

## 14/12 nuit — 0.25.1 en production (a476971), graphe de maillage recalculé
- **Mise en production de `a476971`.**
  - Ancêtre vérifié (`a1a64f8`), sauvegarde complète, données identiques ; `verify-release` passe.
  - Tests publics : 71 sur desktop et 39 sur mobile, aucun échec ; 0 lead créé.
  - Outils de nouveau liés depuis l'accueil FR, EN et AR.
- **Graphe recalculé.** +636 / −12 liens (2 718 → 3 342).
  - Répété et validé sur une copie, puis appliqué, avec des différences identiques.
  - 0 problème : URL valides et indexables, langues cohérentes, 0 doublon, 0 nouvelle orpheline.
  - Seule `internal_links` a changé.
  - Sauvegarde `internal-links-avant-recalcul-20261214-2304.dump`.
- **Crawl final.**
  - 393 pages, 0 lien vers une 404 ou une page noindex, 0 lien cassé, 0 page inatteignable, profondeur ≤ 2.
  - Liens contextuels : 17 944 → 18 417 ; pages à 1 clic : 228 → 243.
- **Articles.**
  - Correction : les 27 brouillons sont rédigés en FR, EN et AR dans leur dernière version. Seule la table
    principale contenait les plans d'origine.
  - Dossiers de relecture préparés pour les 2 articles commerciaux. Rien n'est publié.
- **En attente.** Plan maître client en 37 sections avant la phase 2.

## 14/12 soir — production a1a64f8 (maillage), guide corrigé, architecture validée
- **Mise en production de `a1a64f8`.**
  - Production `2e85395` → `a1a64f8` : ancêtre vérifié, aucune migration, sauvegarde complète.
  - Données identiques (19 tables) ; `verify-release` passe.
  - 2FA lisible, `os.` fonctionnel, API privées en 403, tracking inchangé, 0 lead créé.
- **Crawl avant / après.** 0 lien vers une 404 (456 avant), 0 vers une page noindex (2 052 avant), 0 lien cassé,
  0 page inatteignable.
- **Guide « Choisir une agence SEO ».** Lien vers l'article non publié remplacé par le service 360° ; lié depuis
  Agence SEO et Agence GEO (6 liens ciblés).
- **0.25.1 sur develop, production sur accord.** Correctif de régression : les outils restent liés depuis
  l'accueil.
- **À décider.** Reconstruction du graphe de production (+642 / −12 liens, mesuré sur une copie).
- **Articles.** 2 articles rédigés à relire ; 25 guides ne sont que des plans (`reports/AUDIT-ARTICLES-2026-12-14.md`).
- **Architecture validée par le client.**
  - 77 familles commerciales : 43 au méga-menu, 34 hors menu. La répartition 37 / 40 est obsolète.
  - 8 catégories, 18 secteurs, FR / EN / AR.
  - 8 marchés prioritaires (Maroc, Casablanca, Rabat, Marrakech, Tanger, Agadir, Mohammedia, Fès), plus Dakhla
    conservée.
  - Mohammedia et Fès sont approuvées : villes à créer dans le CMS, sans page publiée avant contenu réel.
  - Plan maître détaillé (37 sections) à recevoir après validation de cette version.

## 14/12 — audit du maillage interne (phase 1)
- **Crawl réel de la production.** 453 pages, 0 page à plus de 2 clics, 0 orpheline, 0 erreur hreflang.
- **Défauts relevés.**
  - 453 liens vers l'Observatory (404).
  - 2 052 liens vers Insights et l'Academy (noindex).
  - 1 guide inatteignable depuis l'accueil, avec un lien vers un article non publié.
- Rapport : `reports/AUDIT-MAILLAGE-2026-12-14.md`.
- Le correctif des liens vers les hubs non publiés est validé sur le staging ; production sur accord.
- **À arbitrer.** Liste des 77 familles (37 ou 43 au menu), villes Mohammedia et Fès, publication des 27 articles.

## 13/12 soir — mise en production v0.22 + v0.23 + v0.24, Hooked OS sur os.hookeddigitalagency.com
- **2FA de production réparée (21:35).**
  - Cause : secret TOTP chiffré avec la clé du staging (copie `sync` d'avant le lancement).
  - Correction : rechiffrement avec la clé de production après sauvegarde. Même application d'authentification,
    sans réenrôlement.
  - Les anciens codes de secours sont inutilisables : en générer de nouveaux via Security Center →
    « Générer de nouveaux codes de secours ».
- **14/12 14:17 — production en 2e85395** (v0.22 + v0.23 + v0.24), données identiques, verify-release OK.
- **Sous-domaine Hooked OS.**
  - Code (routage par hôte, CSRF, aperçu, noindex, Traefik) validé en staging, avec un E2E réel : mot de passe + 2FA,
    modules, API, isolation, en desktop et en mobile.
  - Redirection des anciennes URL /admin activée après les contrôles de production.
- **Stabilité.** Deux saturations mémoire existantes corrigées : couverture et mots-clés.
- **Marketing, Tracking & Scripts (v0.23).** 39/39 contrôles du selftest staging ; E2E publics desktop et mobile OK.
- **Ensuite.** Refonte de l'interface Hooked OS (navigation, design, animations, tableau de bord exécutif) sur le
  staging, puis demande d'accord avant la production.


## v0.22.0 — Indexation Manager (sur develop et sur le staging en simulation ; production en attente de validation)
- 13/12 18:52 : fusion dans develop (73bab00), staging déployé, données conservées, verify-release OK, passage complet en simulation (396 URL, 0 soumission). ESLint réparé (0 erreur).
- Décision : toutes les intégrations sur le compte Google principal (guide mis à jour, migration du Drive préparée sans perte).
- Fait : code, 8 tests unitaires, typecheck, migration ; contrôle en lecture seule de la production (393 URL, 391 sans anomalie) ; 2 passages en simulation sur une base temporaire (396 URL du staging, 0 soumission, empreinte stable).
- En attente : accord de déploiement, accès Search Console (compte de service, autorisation Complète), clé IndexNow, Bing Webmaster.

## Production en ligne (13/12/2026, 11:20) — https://hookeddigitalagency.com
- 13/12 17:31 : production mise à jour f2c75c4 → d402cab (menu 8 catégories, GEO offensif, robots IA vérifiés par IP) ; `verify-release.sh production` : tous les contrôles passent.
- Mises à jour de code : `prod-quick.sh update` uniquement (jamais `prepare` ni `sync` après le lancement).

## v0.20.0 — GEO offensif, lot 1
- Fait : robots IA ouverts, llms-full.txt, Schema.org enrichi, suivi robots/visites/leads IA, tableau de bord /admin/geo, déploiement sûr.
- Déployé : staging (`content`) puis production (`update`) le 13/12 à 17:31 (d402cab, v0.20.0 + v0.21.0), contrôles `verify-release` staging et production OK, leads et CRM conservés.
- Suivant : profils sameAs, relevés GEO hebdomadaires, Observatory, études de cas vérifiées, contenus réponses, citations externes.

## v0.19.1 — préparation du lancement
- Fait : scripts de production et de retour arrière, sauvegardes externes Google Drive, supervision, avis Google, pages publicité à demande confirmée, secteurs complétés, rapport GO/NO-GO.
- 13/12 (session locale) : offsite chiffré + restore-test --offsite OK (125 s), test formulaire + CRM OK sur le staging, production préparée, copiée et contrôlée (`prepare`, `sync`, `check` OK) sur le VPS, invisible tant que le DNS n’est pas modifié. Suivi : `reports/SUIVI-TACHES.md`.
- 13/12 : rotation complète de la sauvegarde Google Drive (ancien jeton révoqué, nouveau jeton `drive.file`, nouvelles clés, restore-test --offsite OK en 68 s).
- **13/12 11:01 UTC : site EN PRODUCTION** sur https://hookeddigitalagency.com (DNS A → 189.105.62.228, HTTPS Let's Encrypt, indexable, sauvegardes et surveillance de production planifiées).
- Prochaines actions direction : Search Console + sitemap, Bing Webmaster Tools, fiche Google Business Profile.
- Restant (plusieurs semaines, après lancement) : refonte Hooked OS, CRM, méga-menu 8 catégories, agents, Observatoire, Académie, backlinks.

## v0.19.0 — lot 1 du cahier des charges global (P0)
- Fait : maillage contextuel, matrice de couverture, module études de cas + Galaxy Voyage, 11 brouillons locaux, traductions secteurs, nettoyage des chiffres non vérifiés, crawl d'audit.
- Lots suivants : P0 restants (SEO technique détaillé, sécurité), puis P1 (design Hooked OS, homepage, méga-menu par 8 catégories, images, avis Google, CRO, agents, analytics), puis P2.
- Attendu de la direction : preuves et autorisations clients, note et lien de la fiche Google, photos du bureau, accès GSC/GA4, mesure des 549 mots-clés.

## v0.18.0 — offre élargie (staging)
- 38 services publiés sur le staging (15 + 9 brouillons + 14 nouveaux), 5 pages Casablanca ; testés en local : 200, un H1, hreflang FR/EN/AR, RTL, sitemap.
- À valider par la direction : contenus des nouvelles pages ; capacité réelle en développement web/mobile ; transferts de mots-clés entre pages ; brouillons EN/AR en attente sur 102, 105, 106, 108 (maillage retour non appliqué tant qu'ils ne sont pas validés) ; mots-clés WhatsApp/e-réputation/AR à mesurer.

## v0.17.4 — staging en ligne
- Fait : pare-feu Hostinger, clé SSH testée, Coolify (2FA), DNS `coolify` et `staging`, staging déployé, contenus importés, admin défini, accès protégé.
- Reste avant production : 2FA admin à enrôler, adresse admin réelle ; Coolify (domaine d'instance, inscriptions fermées, mot de passe) ; durcissement serveur (Fail2ban, mises à jour, rotation du mot de passe root, verrouillage SSH après confirmation) ; sauvegardes quotidiennes + copie externe chiffrée + test de restauration ; tests de sécurité du staging, HSTS, CSP ; dépôt privé ; CNDP. Ne pas lancer `do-release-upgrade`.

## v0.17.1 — lancement : seule priorité (gel des nouveaux modules)
| Élément | Statut |
| --- | --- |
| Contrôles bloquants | 11 restants sur 12 (analyses GitHub fermées) — détail : `DEPLOYMENT-CHECKLIST-FINAL.md` |
| Scripts serveur (installation, vérification, restauration, tests de sécurité) | Prêts, testés hors serveur |
| Staging / production | En attente des actions A1–A9 (vous), puis installation guidée |

## v0.17.0 — Hooked AI OS (agents préparés, activation après lancement)
| Élément | Statut |
| --- | --- |
| 14 agents + Hooked AI Director (Claude Code) | Prêts dans `.claude/agents/` |
| Registre, règles, contrat de sortie, garde-fou | Prêts, 170/170 contrôles (`npm run agents:test`, CI) |
| Instantané lecture seule + rapport du lundi | Fonctionnels sur la base locale |
| Pilote réel | Local SEO & Expansion — Dakhla (demande non mesurée) |
| Données réelles (GSC, Bing, GA4, relevés GEO) | Après lancement |
| Vue « Agents » dans Hooked OS, tâche planifiée du lundi | Après lancement |

## v0.16.0 — sécurité et finalisation commerciale
| Élément | Statut |
| --- | --- |
| Audit de sécurité outillé + 80 attaques contrôlées | Terminé — 25 vulnérabilités traitées, 80/80 |
| 2FA, sessions, journal, Security Center | Terminé et testé |
| Rotation des identifiants exposés | Faite en local ; dépôt GitHub à passer en privé (vous) |
| Recalcul mots-clés / opportunités, mapping final en brouillon | Terminé |
| Audit CRO (153 pages), outils, parcours de conversion | Terminé — freins principaux : preuves, prix, promesses |
| Hébergement, tests de sécurité sur staging | Reporté (dernière étape) |

## v0.15.1 — audit complet (hébergement reporté à la dernière étape)
| Élément | Statut |
| --- | --- |
| Audit technique (PostgreSQL, 528/447, 219 brouillons, Nginx, tâches planifiées, migrations, portabilité) | Terminé — 9 corrections appliquées et testées |
| Audit fonctionnel (15 modules, 64 captures) | Terminé — `INVENTAIRE-FONCTIONNALITES.xlsx` |
| Audit SEO / GEO (528 URL) | Terminé — `INVENTAIRE-SEO-GEO.xlsx` |
| Audit contenus et sécurité | Terminé — `AUDIT-COMPLET.md`, `SECURITY-AUDIT.md` |
| P0 restants (dépôt privé, experts, noindex tarifs, recalcul mapping) | En attente de vos décisions |

## v0.15.0
| Fonctionnalité | Statut |
| --- | --- |
| Admin sans code (textes, menus, pied de page, catégories, SEO global, admin FR) | Terminée et testée — brouillon Navigation à publier |
| Traduction intelligente (mémoire, retraduction ciblée, glossaire, comparaison) | Terminée — moteur LibreTranslate à installer sur le VPS |
| SEO en masse (simulation, aperçu, application en brouillon) | Terminée et testée |
| Import/export, filtres, historique, publication programmée, rôles | Terminée et testée (base isolée) |
| Scripts staging + checklist | Prêts — en attente des accès VPS |
| Rapport final (E2E 96/96, QA 0 erreur) | Terminé — GO staging / NO-GO production |

## v0.14.0
| Fonctionnalité | Statut |
| --- | --- |
| Service Référencement local FR/EN/AR (6 sous-services) | En attente de validation éditoriale (brouillon) |
| Test complet Hooked OS (16 étapes, 42 captures) | Terminé — 6 défauts corrigés |
| Traduction automatique (fournisseurs, glossaire, Page Builder, évaluation) | Prête — moteur à installer sur le VPS |
| Configuration VPS complète + test de charge | Préparée — en attente d'accès et d'accord |
| Contrôle final (528 URL, QA 447 pages, 0 erreur) | Terminé — GO staging / NO-GO production |

## v0.13.0
| Fonctionnalité | Statut |
| --- | --- |
| 49 sous-services FR/EN/AR (9 services) + mot-clé / intention sur 125 | En attente de validation éditoriale (brouillon) |
| 10 nouveaux secteurs (18 au total) | En attente de validation (brouillon, pages désactivées) |
| Illustrations v2 (172) | Terminée — publication en attente de validation |
| 12 automatisations SEO / GEO dans Hooked OS | Terminée et testée (traduction : moteur à installer) |
| Audit d'architecture + dimensionnement VPS | Terminée — test de charge en attente d'autorisation |
| Contrôle final (525 URL, QA 0 erreur) | Terminée — GO staging / NO-GO production |

## v0.12.0
| Fonctionnalité | Statut |
| --- | --- |
| Growth marketing prêt (prompts GEO, mapping, script de publication) | En attente de validation |
| Community management mensuel + page tarif | En attente de validation (brouillon) |
| Médiathèque administrable (WebP, AVIF, OG JPEG, ALT FR/EN/AR) + 113 illustrations | Terminée — publication des visuels en attente de validation |
| Analyse 49 sous-services / 6 villes / 18 secteurs | Terminée |
| Couverture FR/EN/AR (compléments en brouillon) | Terminée — reste : sous-services de 9 services |
| Liens tarifs conditionnés au statut de publication | Terminée et testée |
| Sauvegarde et nettoyage ciblé du CRM | Terminée (procédure) — exécution en attente de validation |

## v0.11.0
| Fonctionnalité | Statut |
| --- | --- |
| Inventaire exhaustif (Excel 14 onglets + rapport) | Terminée |
| Growth marketing FR/EN/AR (service + page tarif) | En attente de validation (brouillon) |
| Analyse des opportunités par valeur commerciale / leads / GEO | Terminée (reports/commercial-value.json) |
| Repositionnement Community management | En attente de validation (recommandation, section 7 du rapport) |
| Sous-services des 9 services sans détail | À développer (propositions dans l'Excel) |
| Illustrations personnalisées | À développer (0 image) |
| QA SEO 390 pages | Terminée — 0 erreur sur les pages publiées |

## v0.10.0
| Fonctionnalité | Statut |
| --- | --- |
| Vérification CRM / FAQ / différenciation / maillage (HTML rendu) | Terminée et testée |
| Page d’accueil complète FR/EN/AR | Terminée et testée (staging) |
| 25 guides × 3 langues (34 opportunités KP) | En attente de validation (brouillons) |
| 9 comparatifs × 3 langues | En attente de validation (brouillons) |
| 19 pages tarifs + hub (« Sur devis ») | Terminée et testée (staging) — montants en attente de validation |
| Matrice Service × Ville × Secteur × Langue | Terminée (reports/opportunities-matrix.md) |
| 5 pages locales P2 | En attente de validation (brouillons) |
| Écosystème outils ↔ guides ↔ Academy ↔ Observatory | Terminée et testée |
| Tests unitaires des outils | Terminée (12 tests) |
| Hébergement / VPS | Reporté à la fin (décision client) |

## v0.9.0
| Fonctionnalité | Statut |
| --- | --- |
| CRM (pipeline, score, attribution, tâches, dépenses Ads, rapport, relances) | Terminée et testée — relances en attente du webhook |
| FAQ centrales (moteur + 45 FAQ services × 3 langues) | Terminée et testée (publiées staging) |
| Pages locales Casablanca enrichies (4) | Terminée et testée (publiées staging) |
| 16 outils gratuits FR/EN/AR + hub | Terminée et testée |
| Hooked Academy (5 parcours) | Terminée et testée — noindex tant que < 3 guides publiés |
| Hooked Observatory (données Keyword Planner) | Terminée et testée — en attente de validation (`OBSERVATORY_PUBLIC`) |
| 34 guides (rédaction) | À développer |
| Pages comparatifs, pages tarifs, 5 pages locales P2 | À développer |
| Hébergement / VPS | Reporté à la fin (décision client) |

## v0.8.0
| Fonctionnalité | Statut |
| --- | --- |
| Garde anti-dépublication + tests de régression | Terminée et testée |
| Page Builder : modèles réutilisables, duplication, enregistrer comme modèle | Terminée et testée |
| Moteur de maillage intégré aux templates (service, local, ville, secteur) | Terminée et testée |
| 9 titres restants | Terminée et testée (publiés) |
| Différenciation des 6 villes FR/EN/AR | Terminée et testée (publiée en staging) |
| 7 services manquants FR/EN/AR | En attente de validation (brouillons QA) |
| 8 pages secteurs FR/EN/AR | En attente de validation (désactivées, aperçu) |
| Blog Hooked Insights (module) | Terminée et testée |
| 2 articles commerciaux FR/EN/AR | En attente de validation |
| 34 guides | À développer (plans en brouillon, rédaction à faire) |
| SEO & GEO Intelligence (tableau de bord, imports, connecteurs) | Terminée et testée — en attente des accès API |
| Suivi GEO par API | Terminée — bloquée sans autorisation de dépense |
| PageSpeed / Core Web Vitals | Terminée — en attente du staging en ligne |
| Accès et configurations | Voir ACCESS-CHECKLIST.md |

## v0.7.0

## v0.7.0 — Phase 1 (infrastructure et conformité) + début des phases 2 et 3
| Fonctionnalité | Statut |
| --- | --- |
| Informations officielles centralisées (Paramètres du site → en-tête, pied de page, contact, mentions légales, JSON-LD, CTA) | Terminée et testée |
| Radio et organisation d'événements retirées de l'offre (masquées, réactivables : case « Proposé actuellement ») | Terminée et testée |
| Page Builder : collection Pages, 18 blocs, liens internes réels, SEO / canonical / schema / fil d'Ariane, aperçu live mobile-tablette-desktop, versions + restauration, autosave, publication programmée | Terminée et testée (socle) |
| Page Builder : duplication en un clic, modèles de pages, glisser-déposer entre pages | À développer |
| Pages institutionnelles FR/EN/AR : À propos, Notre agence, Expertises, Contact (publiées staging) | Terminée et testée |
| Équipe, Références, Réalisations, Études de cas, Tarifs (brouillons, blocs dynamiques prêts) | En attente d'informations |
| Pages légales FR/EN/AR : mentions légales, confidentialité (loi 09-08), cookies, gestion du consentement | En attente de validation (juridique) — publication production bloquée par le CMS |
| Bandeau cookies + Consent Mode v2 (refus par défaut, mode basique), GTM / GA4 / Google Ads / Meta Pixel chargés après accord | Terminée et testée |
| Événements : formulaire (generate_lead), téléphone, WhatsApp, e-mail, téléchargement, consentement ; attribution UTM + gclid + fbclid | Terminée et testée |
| Meta Conversions API (serveur, haché, dédupliqué avec le Pixel, seulement avec consentement) | Terminée — en attente du jeton |
| Bouton WhatsApp flottant, liens légaux réels dans le pied de page, colonne Agence | Terminée et testée |
| FAQ centrales, Offres tarifaires (« Sur devis » tant que non validé), Avis (Google / Clutch, aucun transfert Hooked Digital) | Terminée (collections) — à alimenter |
| Internal Linking Engine : règles approuvées, insertion auto, statuts auto / suggéré / manuel / désactivé, analyse orphelines / cassés / excessifs par langue, historique | Terminée et testée — intégration aux templates service/ville : En cours |
| 7 pages locales : QA automatique (FAQ de recommandation 80–180 mots, siège, allégations) puis publication staging | Terminée et testée |
| 17 pages × 3 langues : titles / metas optimisés et publiés (historique conservé) | Terminée et testée |
| Déploiement VPS : setup durci (UFW, fail2ban, SSH, basic auth + noindex staging), /healthz, sauvegardes quotidiennes, restauration, rollback automatique, workflow production manuel | Terminée — en attente d'accès VPS |
| E-mails automatiques | Bloquée techniquement (SMTP) |

Détails : CHANGELOG.md · blocages : BLOCKERS.md · audit : SEO-AUDIT.md · déploiement : DEPLOYMENT.md.

## Historique

## Terminé
- Projet Next.js 16.5 + Payload 3.95 + PostgreSQL 16, TypeScript strict, Tailwind v4.
- CMS Hooked OS : services, villes, secteurs, services × villes, études de cas, clients, témoignages, articles,
  médias, leads, utilisateurs (7 rôles), paramètres du site. Brouillons, versions, localisation FR/EN/AR.
- Templates : homepage, page ville (maquette Casablanca/Marrakech), page service (sections activables),
  service × ville, devis, index services, index villes, 404.
- Design system fidèle aux maquettes ; arabe RTL complet ; responsive 1440 / 768 / 390.
- SEO/GEO : metadata, hreflang réciproque, sitemaps segmentés, robots.txt + robots IA pilotés par le CMS,
  llms.txt, JSON-LD (Organization, ProfessionalService, WebSite, Breadcrumb, Service, FAQ).
- Formulaire de devis → lead avec attribution (page, ville, service, UTM, gclid), anti-spam, webhook optionnel.
- Garde-fous : contenus non vérifiés invisibles en production ; services × villes non publiables sans contrôle qualité ;
  staging en noindex.
- Migration initiale, seed, Dockerfile, docker-compose, vhost Nginx, CI GitHub Actions, documentation.

- v0.2.0 : service Agence de communication, page Communication × Casablanca (brouillon), contenus enrichis
  (14 services, 6 villes), sections Pourquoi Hooked / méthode / secteurs / cas liés, maillage géographique.

- v0.3.0 : master prompt « Page architecture » — voir AUDIT-MASTER-PROMPT.md (état bloc par bloc) et CHANGELOG.
  Les 4 pages service × ville sont publiées **en staging** pour revue : à relire avant la production.

- v0.4.0 : informations entreprise, références, équipe, tarifs en brouillon, médiathèque, relecture par langue,
  Keyword Intelligence + GEO Intelligence, dashboard d’avancement. Voir CHANGELOG.

- v0.5.0 : base Keyword Planner consolidée importée (22 255 mots-clés : FR 8 647, EN 11 548, AR 2 060), nettoyage et
  classification trilingues, Opportunity Engine (172 groupes d'intention avec briefs, maillage, questions GEO, priorités),
  brouillons de pages pré-remplis après validation. Aucune page créée ni publiée automatiquement.
  Réimport : `npm run import:keywords -- --authoritative --reclassify --opportunities hooked-keywords-FR-AR-EN.csv`
  (le fichier n'est pas versionné : à rejouer sur le staging après déploiement).

## En attente de la direction
- Téléphone officiel (identique à Google Business Profile) · droits de publication des 17 références
- Validation de la grille tarifaire · photos (équipe, bureau, villes, secteurs) · relecture FR/EN/AR
- Autoriser une mesure de performance mobile (Lighthouse en local ou PageSpeed Insights sur le staging)
- Relevés manuels Google / Maps / IA des requêtes P1 ; profils annuaires (voir COMPETITOR-INTELLIGENCE.md)
- Validation des opportunités P2 (98 opportunités encore « Proposée »)
- Confirmer la zone utilisée dans Keyword Planner (Maroc) ; exports par ville si possible (volumes locaux plus fins)

## En cours / restant
Voir TASKS.md et ROADMAP.md (semaines 2 à 8).

## Tests effectués
Voir TESTING.md (typecheck, build, migrations, prod standalone, E2E formulaire + SEO, 18 captures).

## Bugs connus / limites
- Visuels hero et villes : compositions de marque en attendant les photos.
- Menus « Agence », « Références », « Ressources » des maquettes non affichés (pages pas encore créées).
- Mot de passe oublié : pas d'adaptateur email (écrit en console).
- Image Docker non construite dans l'environnement de dev (accès Docker Hub indisponible).

## Blocages
Repo GitHub, NAP à confirmer, contenus de preuve à valider.

## Prochaines actions
Pousser sur GitHub dès réception du nom du repo, puis semaine 2.

## 2026-12-16
- Méthode de rédaction des articles (skill redaction-article-seo) : recommandations Google + flux Semrush en 4 étapes, référencée dans CLAUDE.md.
- Article « Shopify ou WordPress pour un site e-commerce au Maroc » (FR, brouillon à relire) + script générique scripts/apply-article.ts (contrôles de la méthode, liens internes vérifiés, brouillon uniquement, refuse la production sans ALLOW_PRODUCTION_DRAFT=1). Manque : image et auteur.
- Avis Google (API Business Profile) : intégration complète prête sur develop, non opérationnelle tant que Google n'a pas approuvé l'accès (ticket 5-4454000042340). Politique de confidentialité : section FR/EN/AR prête en brouillon (scripts/apply-privacy-gbp.ts), à valider par Youness. Doc : docs/GOOGLE-BUSINESS-PROFILE.md.
- Avis Google simplifiés à la demande de Youness : lecture seule (pas de réponses), accueil + pages services, ordre et visibilité dans Hooked OS, activation par GBP_SYNC_ENABLED après approbation de Google.

## 21/12/2026 — Audit SEO multilingue (lecture seule)

Rapport : `reports/AUDIT-SEO-MULTILINGUE-2026-12-21.md`. Search Console, Bing et IndexNow non branchés (indexation en
simulation) : aucune donnée Google, indexation et positionnement indiscernables. Technique et langues sains.
Demande commerciale locale : FR ≈ 500/mois par requête, EN ≈ 50, AR ≈ 0 avec ville. Stratégie par langue et
corrections prioritaires proposées ; rien n’a été modifié.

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

