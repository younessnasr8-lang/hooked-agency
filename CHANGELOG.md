# Changelog

## 0.50.2 — 31/12/2026 — Marque unique « Hooked Agency » sur hookeddigitalagency.com (non déployé)

- Textes publics : « Hooked Digital » remplacé par « Hooked Agency » (réalisations FR/EN/AR et leurs métadonnées,
  Hooked Academy FR/EN/AR, `parentOrganization` du JSON-LD de l'académie).
- JSON-LD Organization : `alternateName` « Hooked Digital / Hooked Digital Agency » retiré, pour ne plus viser la
  requête de marque de hookeddigital.net. `legalName` (HOOKED DIGITAL SARL) conservé.
- Inchangé, volontairement : raison sociale et mentions légales, source des avis Google (la fiche s'appelle
  Hooked Digital et n'est pas modifiée), libellés d'administration.
- Tests unitaires 114/114, typecheck OK.

## 0.50.1 — 30/12/2026 — Indexation : réalisations FR seules demandées en EN/AR → 301 vers la version française (non déployé)

- `/en/portfolio/<slug>` et `/ar/اعمالنا/<slug>` d'un projet sans version dans la langue demandée renvoient désormais
  une redirection permanente (308, `permanentRedirect`) vers `/fr/realisations/<slug>` au lieu d'une 404.
  Corrige 22 des 23 URL « Introuvable (404) » de la Search Console (relevé du 30/12/2026). `/ar/المرصد` reste en 404
  (observatoire masqué, voulu).
- Aucune donnée CMS modifiée. Tests unitaires 114/114, typecheck OK.

## 0.50.0 — 22/12/2026 — Tracking Google Ads : tarifs, demande d'audit, export hors ligne GBRAID/WBRAID et EC4L (non déployé)

- Événements (bibliothèque, ajoutés par « Créer les événements manquants », jamais d'écrasement) :
  - `pricing_view` (GA4 `view_pricing`) : pages tarifs (index et tarif d'un service), nouveau type de page `pricing` ;
  - `audit_request` (GA4 `request_audit`) : formulaire enregistré sur une page service `audit-*` (FR/EN/AR).
  - Secondaires, jamais comptés comme lead : `generate_lead` reste la seule conversion principale de formulaire ;
    `form_type` du lead vaut `audit` sur ces pages ; devis et audit ne sont pas comptés deux fois.
- Export hors ligne Google Ads (`/api/tracking-logs/ads-offline.csv`) :
  - `?format=legacy` (défaut) : modèle historique GCLID, inchangé ; une ligne par lead et par étape ;
  - `?format=data-manager` : GCLID, sinon GBRAID, sinon WBRAID (casse conservée), e-mail et téléphone normalisés
    (E.164 Maroc) puis hachés SHA-256 (Enhanced Conversions for Leads), date ISO 8601 avec fuseau, Order ID stable ;
  - accord « publicité » obligatoire ; lignes écartées comptées (en-tête `x-hooked-skipped` et journal de sécurité).
  - valeur de conversion : contrat signé (`converted_lead`) seulement, montant du CRM (`dealValue`, MAD HT) ; aucune
    valeur pour les autres étapes ;
- Google (hors dépôt) : GA4 « Hooked Digital Agency » (compte 421817087, propriété 571398061, G-NBGMMSX9XQ) associé à
  Google Ads 272-708-2499 ; espace de travail GTM-PQ3D5HD2 préparé (15 éléments) et NON publié ; Google Ads suspendu
  (solde impayé) : actions de conversion non créées.
- Tests : unitaires OK, typecheck OK. Consent Mode inchangé (basique).

## 0.49.0 — 22/12/2026 — Hooked OS V2 : traduction assistée, SEO/GEO en masse depuis le plan, compteurs harmonisés

- **Traduction assistée** (éditeur, onglet Traductions, versions EN et AR), sur la mémoire de traduction existante :
  - état de chaque champ : manquant, obsolète, validé, à revoir ;
  - simulation, et traduction en brouillon si un moteur est configuré ;
  - validation humaine : un champ validé n'est plus jamais écrasé ;
  - texte FR de référence sous chaque champ ; le mot-clé est adapté à la langue à partir des volumes de cette
    langue.
  - Le fournisseur reste `claude-code` : aucune API de traduction payante n'est activée.
- **Plan P1/P2/P3** : l'avancement de l'enrichissement est choisi par une personne (à faire, en cours, enrichie).
- **SEO/GEO en masse** :
  - nouvelle action GEO factuelle : entités et zone réellement servie déduites du CMS, questions reprises de la
    FAQ publiée ; brouillons uniquement ;
  - les pages protégées ne sont jamais modifiées en masse ;
  - le Page Manager envoie toutes les pages filtrées (par exemple les P1).
- **Compteurs** :
  - mots-clés avec volume Keyword Planner : 20 669 sur 30 450, au lieu de 0 « mesuré » ;
  - prompts : 3 582 actifs sur 6 417, présentés comme des hypothèses, avec 0 observé ;
  - 14 agents + Hooked AI Director ;
  - indexation : « état connu », au lieu de « non connecté » ;
  - Page Builder : pages publiées sur le nombre de fiches ;
  - Couverture : « sans page, décision documentée » est distingué de « sans page ni décision ».
- **Opportunités** : `scripts/keywords/sync-opportunities.ts`. 5 « nouvelles pages locales » proposées pour des
  pages déjà publiées, et 6 « compléter un service » pour des services publiés, deviennent « optimiser
  l'existant ».
- **Contrôle** : `scripts/seo/check-page-manager.ts`. Les 1 267 URL publiées sont reliées à leur source et à leur
  éditeur réel : 1 083 dans l'éditeur de page, 184 dans la fiche ou le global d'origine.
- **Éditeur** :
  - vérification du HTML public après publication : délai de 45 s, second essai, bouton « Revérifier » ;
  - le statut « publiée » est exact après la publication d'une seule langue.
- **Brouillons Page Builder n° 7 et 8** (alias des hubs `/fr/realisations` et `/fr/etudes-de-cas`) :
  - jamais publiés, sans lien interne ;
  - publication déjà bloquée par l'audit de collision d'URL ;
  - aucune modification faite.

## 0.48.0 — 22/12/2026 — Hooked OS V2 : menu en 8 modules, Page Manager, éditeur de page SEO/GEO

- **Menu** : 8 modules (Tableau de bord, Site web, SEO & GEO, Portfolio & Autorité, CRM & Ventes, Marketing &
  Tracking, Agents IA & Automatisations, Paramètres & Sécurité).
  - Les écrans redondants ou techniques deviennent des sous-entrées de leur rubrique. Aucune collection n'est
    supprimée ; les anciens identifiants sont conservés.
  - Accordéon : un seul module ouvert, le module actif reste ouvert, état mémorisé, mode icônes. Favoris et
    recherche Ctrl+K couvrent aussi les sous-entrées.
- **Toutes les pages** (`/admin/pages`) : inventaire calculé à la demande de toutes les URL publiques, hors articles.
  - Sources couvertes : accueil, hubs, Page Builder, services, tarifs, villes, secteurs, services × villes, études
    de cas, portfolio, outils.
  - Chaque URL est reliée à sa source réelle, à l'inventaire d'indexation, à l'audit Search Console et au plan
    P1/P2/P3.
  - Filtres : type, langue, statut, service, ville, SEO, GEO, indexation, priorité. Tri, pagination serveur,
    multi-sélection vers le SEO en masse et export CSV.
- **Éditeur de page** (`/admin/page/<collection>/<id>?locale=xx`).
  - Onglets : Contenu, SEO, GEO & AEO, Technique & indexation, Traductions, Performances, Historique.
  - Brouillon par langue. La publication ne concerne que la langue ouverte (`publishSpecificLocale`) : les autres
    langues gardent leur version publiée.
  - Aperçu ordinateur, tablette et mobile. Après publication, le HTML public est vérifié (title, meta, H1,
    robots).
  - Une URL publiée est verrouillée. Les propositions (méta, mots-clés) ne sont jamais appliquées sans action.
  - Scores SEO et GEO internes (vert, orange, rouge), jamais présentés comme une note Google. Performances :
    « Source non connectée » ou « Non mesuré », jamais un faux zéro.
- **Données** :
  - groupe `geo` (résumé, questions, entités, zone, sources, preuves) sur les pages, services, villes,
    secteurs, services × villes, études de cas et articles ;
  - champs `enrich*` (priorité P1/P2/P3/protégée) dans l'inventaire d'indexation ;
  - migration additive `20261222_093353_hooked_os_v2_page_manager`.
- **Scripts** :
  - `scripts/seo/import-enrich-plan.ts` : import du plan, en simulation par défaut ;
  - `scripts/seo/record-gsc-actions.ts` : relevé des demandes et validations faites dans Search Console.
- `reports/AUDIT-HOOKED-OS-V2-2026-12-22.md` : audit des fonctions et des données réelles.

## 0.47.0 — 22/12/2026 — Indexation : corrections du rapport Search Console (83 URL), audit dans Hooked OS

- **robots.txt** : `Allow: /api/media/file/` avant `Disallow: /api/`. Les images publiques deviennent explorables ;
  les médias non autorisés restent refusés par l'API (403).
- **Blog** : la navigation des catégories ne lie plus que les catégories qui contiennent au moins un article publié
  dans la langue (`getLinkedCategories`). Avant, 48 catégories vides en « noindex » étaient liées depuis chaque page
  du blog : Google les découvrait et les classait « Exclue par la balise noindex ».
- **Indexation : URL** : nouveaux champs d'audit qui ne sont pas écrasés par le passage nocturne (motif du rapport,
  date, action, diagnostic vérifié). Migration additive `20261221_234621_index_urls_gsc_audit`.
- `scripts/seo/` :
  - `crawl-audit.py` : exploration en lecture seule (statut, robots, canonical, hreflang, H1, maillage), 1 requête à
    la fois par défaut ;
  - `build-gsc-diagnosis.py` : diagnostic URL par URL ;
  - `import-gsc-report.ts` : import dans Hooked OS.
- **Mémoire** : `NODE_OPTIONS=--max-old-space-size=${APP_HEAP_MB:-768}`, avec `APP_HEAP_MB` à environ 75 % de
  `APP_MEM_LIMIT`. Production : 2 Go et 1 536 Mo ; staging : 768 Mo et 576 Mo.
  `deploy/load-test/concurrent-render.sh` teste des rendus simultanés non mis en cache (staging uniquement).
- `reports/PLAN-ENRICHISSEMENT-LOCAL-2026-12-21.md` : plan d'enrichissement des 747 pages service × ville
  (P1 67, P2 185, P3 492, 3 pages performantes protégées).

## 0.46.1 — 21/12/2026 — Préparation de la migration VPS (aucune bascule)

- `deploy/migration/` : lot complet de sauvegarde, référence SEO URL par URL et restauration sur le nouveau serveur.
- `docs/MIGRATION-VPS.md` : audit, inventaire des secrets (sans valeurs), transfert, bascule DNS et retour arrière.

## 0.46.0 — 21/12/2026 — Search Console : connexion OAuth en lecture seule (`3f3476c` en production)

- Global `search-console-connection` : le jeton d'actualisation est chiffré (AES-256-GCM) et jamais lisible par l'API.
  Migration additive `20261221_140422_gsc_oauth_connection`.
- Routes `/api/search-performance/gsc-oauth/{connect,callback,disconnect}`, réservées aux administrateurs. Elles exigent :
  - un state signé ;
  - une portée exactement égale à `webmasters.readonly` ;
  - un accès réel à la propriété.
- Propriété verrouillée sur `sc-domain:hookeddigitalagency.com`. Inspection d'URL en production dès la connexion,
  sans soumission : IndexNow, Bing et sitemap restent coupés.
- `deploy/gsc-key-install.sh` installe aussi le client OAuth (400, uid 1001), sans afficher de secret.

## 0.45.0 — 21/12/2026 — Search Console dans Hooked OS (`8e103d9` en production ; données dès l'accès Google accordé)

- Synchronisation **en lecture seule** de `sc-domain:hookeddigitalagency.com` : chaque jour à 05:50 UTC
  (`searchConsoleDaily`). Les 5 derniers jours sont rejoués et l'historique manquant (16 mois au plus) est importé.
  Deux niveaux par jour : « page » (totaux exacts) et « requête × page ». L'import est idempotent par jour.
- Rattachement de chaque URL : langue, type de page, service, ville et document Hooked OS (migration
  `20261221_123354_gsc_search_performance_v2`, colonnes ajoutées sans suppression).
- Vue **/admin/search-console** (SEO Intelligence → Search Console) : FR/EN/AR, par page, service, ville, pays,
  appareil et type de page ; requêtes et positions. Elle affiche aussi la cannibalisation, des recommandations
  issues des données, le suivi des sitemaps et l'indexation par langue.
- Panneau « Search Console (28 jours) » dans l'éditeur de chaque page. La position réelle est reportée sur les
  mots-clés suivis.
- Identifiants : un fichier sur le serveur, monté en lecture seule et lisible par l'application seule. Il n'est
  ni dans Git, ni dans `.env`, ni dans les journaux (`deploy/gsc-key-install.sh`, `docs/SEARCH-CONSOLE.md`).
  Formats acceptés : clé de compte de service, ou jeton OAuth `webmasters.readonly` en repli. La soumission
  de sitemap par l'API est désactivée par défaut.
- Correctif : colonne `ui_texts … city_all_services_title`, manquante depuis le lot 32 familles, ajoutée.
- Google Cloud (projet existant `hooked-indexation`) : compte de service `hooked-search-console` créé **sans rôle**,
  API Search Console activée. Search Console refuse pour l'instant de l'ajouter (« adresse e-mail introuvable »),
  un bug Google connu depuis avril 2026 sur les comptes de service récents.

## 0.44.0 — 21/12/2026 — 32 familles × 9 zones × 3 langues (`9a61bf6` en production)

- 864 pages-langue publiées et contrôlées (217 pages service × ville créées, service national Agence SEA) ;
  page ville : toutes les prestations locales par catégorie ; page locale : prestations complémentaires d’abord.
- Scripts : `scripts/apply-32-families.ts`, `scripts/apply-sea-service.ts`, `scripts/coverage-direction-32.ts`,
  `scripts/check-32-families.ts`, contenus `scripts/content-local-pages/gen/` ; tests `tests/unit/families-32.test.ts`.
- Détails, contrôles et URL : PROGRESS.md (20-21/12) et `reports/URLS-32-FAMILLES.md`.

## 0.43.0 — 19/12/2026 — Articles : cartes cliquables, 3 derniers articles, CTA blog (`b200eda` en production)

- Accueil, « Insights, guides et actualités » : les cartes n'avaient **aucun lien**. Désormais un seul vrai lien HTML
  par carte (le titre), étendu à toute la carte, image comprise ; même rendu. Jusqu'à 3 articles : les derniers
  publiés dans la langue, même règle que le blog (sans repli sur une autre langue). Sélection automatique depuis
  Hooked OS : publier ou retirer un article met l'accueil à jour (invalidation du cache existante). CTA
  « Voir tous les articles » / « See all articles » / « جميع المقالات » vers `/{langue}/blog`.
- Contrôle des autres modèles : blog et catégories, « Articles associés » des services (lien sur le titre seulement)
  → carte entière cliquable ; articles choisis sur une page locale filtrés sur la langue (pas de lien vers une 404).
  Hubs (Academy) et outils : listes de liens texte, déjà conformes.
- Production : 1 article publié par langue (13 FR, 13 EN et 2 AR en brouillon, non publiés : validation éditoriale) ;
  l'accueil en affichera 3 dès leur publication.
- Production `73de10c` → `b200eda` (`/root/prod-l20c.sh`) : sauvegarde `avant-l20c` restaurée à l'essai, comptages
  identiques ; médias 344 → 344 ; signature SEO identique ; leads 1 → 1. E2E en lecture seule 89/89 et 55/55
  (`93025a5` : le test du clic sur l'image défile d'abord jusqu'à la carte ; le lien était correct, vérifié 12 fois).
  Destinations en 200 dans les 3 langues. PageSpeed Insights (11:52) : Performances 100 mobile et ordinateur.

## 0.42.0 — 19/12/2026 — Lot 20 : stabilité mémoire, liens EN/AR, LCP, carrousels sur les pages locales (`73de10c` en production)

- **Mémoire (cause trouvée et corrigée, sans relever la limite)** : arrêts « heap out of memory » (code 139) toutes les
  ~2 h 10 en production et en staging depuis le 13/12 (jusqu'à 23 redémarrages par jour). Boucle : la tâche
  `indexationDaily` lit les ~625 pages du sitemap ; les chaînes extraites par `parsePage` (regex) retenaient tout le
  HTML de chaque page (chaînes découpées V8, ~300 Mo) → saturation → redémarrage → tâche « en cours » libérée 2 h plus
  tard → reprise → nouvel arrêt. Profil d'allocation échantillonné en staging : 168 Mo retenus via
  `undici fullyReadBody → decode`. Correctif : copies détachées (`detach`) dans `parsePage`.
  Staging : 0 redémarrage depuis le correctif (23:20), tâches terminées à 01:43 et 05:02. Production : tâche n° 98
  (bloquée depuis le 15/12) terminée le 19/12 à 09:20 sans erreur, 620 URL contrôlées (393 avant), pic 560 Mio,
  283 Mio après la tâche, 0 redémarrage.
- **Liens internes EN/AR** : 31 liens cassés → 0 (accueil, portfolio, pages sites web, FR/EN/AR, 9 pages contrôlées
  en production). Un projet sans traduction pointe vers sa page française avec `hreflang="fr"` et la mention
  « in French » / « بالفرنسية » ; aucun projet approuvé masqué.
- **Bandeau IA de l'accueil** : page pilier `agence-intelligence-artificielle` / `ai-agency` /
  `وكالة-الذكاء-الاصطناعي` (au lieu de la page data).
- **Meta descriptions des 11 sites web** : présentations factuelles uniques de 96 à 149 caractères
  (`scripts/project-summaries-set.ts`, champs vides seulement ; staging puis production, sauvegarde
  `avant-presentations-20261219-0848`, leads 1 → 1).
- **Flèches RTL** : menu services et villes, CTA secondaire, lien d'étude de cas (`flip-rtl`).
- **Plein écran sur téléphone** : ouverture sur la capture mobile (plus la page complète ordinateur de 446 Ko),
  indicateur de chargement.
- **Cache** : `stale-while-revalidate` ramené d'un an à ~1 jour (`expireTime`), `s-maxage=300` inchangé.
- **PageSpeed « NO_LCP » (aucun score de performance)** : la piste des carrousels se décalait de 4 px au premier
  affichage (aimantation de la première carte décalée par `px-1`) ; Chrome compte ce défilement et arrête la mesure du
  LCP. `scroll-px-1` : aucun changement visuel ; LCP = H1 sur 8 essais sur 8 (2 sur 14 avant). Mesure du 19/12 avant
  correctif (mobile) : FCP 1,2 s, Speed Index 1,5 s, CLS 0, Accessibilité 93, Bonnes pratiques 100, SEO 100 ; aucune
  donnée terrain (CrUX). **Après correctif (PageSpeed Insights, 19/12 10:01)** : Performances 100 sur mobile (FCP 1,2 s,
  LCP 1,2 s, TBT 0 ms, CLS 0, SI 1,5 s) et 100 sur ordinateur (FCP 0,3 s, LCP 0,3 s, TBT 0 ms, CLS 0,002, SI 0,4 s).
- **Carrousels sur les pages locales** : 8 pages ville (agence marketing digital × ville) et 5 pages agence de
  communication × ville, FR/EN/AR : mêmes quatre carrousels que l'accueil (réglage Hooked OS, mêmes règles de
  publication), sans projet répété dans « Réalisations liées ». Agence digitale × ville : aucune page publiée (décisions
  de couverture « en cours » ou « consolidée ») ; les carrousels s'y afficheront à la publication, aucune page créée.
- Production `94d8d81` → `0745ce6` (`/root/prod-l20.sh`) puis `0745ce6` → `73de10c` (`/root/prod-l20b.sh`), par update :
  sauvegardes `avant-l20-20261219-0835` et `avant-l20b-20261219-0949` (base + médias) **restaurées à l'essai** dans
  une base jetable isolée, comptages identiques (leads, clients, médias, projets, services, pages, articles,
  mots-clés, redirections, utilisateurs) ; médias 344 → 344, 2 372 fichiers ; signature SEO identique (13 pages) ;
  sitemap 19 pages projet (15 FR + 4 identités traduites) ; E2E 79/79 et 45/45, puis 85/85 et 51/51 ; leads 1 → 1.
  Staging validé avant chaque passage (CI 0, unitaires 97/97, Hooked OS 6/6, E2E 85/85 et 48/48 puis 91/91 et 54/54).
- Constat phase 2 : Search Console non branché en production (aucune variable `GSC_*`, `search_performance` vide) ;
  mots-clés : 30 450 (fourchettes Keyword Planner FR 8 044, EN 10 673, AR 1 952 ; aucune position mesurée).

## 0.41.0 — 18/12/2026 — Accueil : quatre carrousels de réalisations (`94d8d81` en production)

- Accueil : quatre carrousels indépendants dans l'ordre Google Ads & Meta Ads, SEO & GEO, sites web & e-commerce,
  branding (scroll-snap natif, glisser au doigt, flèches, points, 3/2/1 cartes, RTL, mouvement réduit, cartes 16:10,
  aperçu mobile superposé, plein écran limité au projet, lien « Le projet », bouton vers la page de service,
  AVIF/WebP en srcset). Section « Nos réalisations » en grand et galeries statiques retirées de l'accueil.
- Hooked OS → Accueil — carrousels de réalisations : 4 expertises autorisées, une fois chacune ; titre, description,
  ordre, visibilité, service, projets, preuves. Carrousel sans contenu approuvé masqué (publicité et SEO & GEO :
  aucune preuve autorisée à ce jour). Un projet n'apparaît qu'une fois sur l'accueil. Aucun changement de schéma.
- Portfolio : grille bornée en mobile (débordement de 2 px à 390 px corrigé) ; capture qui remplit le cadre.
- Production `f33af02` → `94d8d81` (`/root/prod-l19b.sh`) : sauvegardes `avant-l19b-20261218-1723` (base + médias)
  restaurées à l'essai dans une base jetable, comptages identiques ; médias 344 → 344, 2 372 fichiers après
  redémarrage ; signature SEO identique (13 pages) ; E2E 79/79 et 45/45 ; leads 1 → 1.
  Carrousels FR/EN/AR posés par `scripts/home-showcase-set.ts` (sauvegarde `avant-carrousels-20261218-1743`).
- Mawa Electric approuvé dans Hooked OS (15:03) : 15 projets publics.

## 0.40.0 — 18/12/2026 — Lot 19 en production (`f33af02`) : portfolio premium, 11 sites, planches de marque

- Production `ea7a26a` → `f33af02` par `/root/prod-l19.sh` (update, jamais sync ni prepare) :
  - sauvegardes `avant-l19-20261218-1214` (base + médias) lisibles ; migrations additives `portfolio_lot19` et
    `results_label_fr` ;
  - médias 183 → 183, URL inchangées ; leads 1 → 1 ; signature SEO des 13 pages identique ;
  - persistance après redémarrage : 181/183 médias autorisés en 200 (n° 447 et 448 : fichiers absents avant le lot,
    connus) ; verify-release OK ; E2E publics 80/80 et 46/46.
- Données (`/root/l19-data.sh`, staging puis production), tout « en attente », rien de public :
  - 11 projets sites web (Zoubid mis en avant, Mohammedia) ; 99 captures (3 formats, pages complètes, pages
    intérieures), 11 rejets qualité motivés ; 62 planches de marque sur les 5 projets branding existants (aucun
    doublon) ; 8 blocs d'expertise FR/EN/AR liés à un service existant.
  - 161/161 fichiers présents et vus par l'application après redémarrage (staging et production).
- **Correctif stockage** : le service d'outils `content` n'avait pas le volume `media` ; les fichiers importés
  restaient dans le conteneur jetable. Le script d'import monte désormais `<projet>_media`, remet les nouveaux
  fichiers à l'utilisateur de l'application et contrôle chaque fichier.
- Captures : fermeture des popups promotionnelles ; page mobile complète limitée à 3 800 px (limite WebP des
  tailles recadrées) ; `--only=<format>` ; rattachement par URL du site.
- Résultats vérifiés : libellé obligatoire en français, indicateur masqué dans une langue sans libellé.
- Aperçu équipe vérifié en staging (connexion + 2FA, compte de test supprimé) : 18 pages, 0 image cassée, noindex.
- Cartes projet : capture tablette utilisée quand la capture ordinateur est rejetée ; galerie sans doublon.

## 0.39.0 — 17/12/2026 — Portfolio public à 8 catégories en production (`ea7a26a`)

- `scripts/portfolio-from-inventory.ts` : crée des projets proposés à partir d'une liste privée (inventaire Drive),
  tous « en attente de vérification ». Simulation par défaut, `--apply` pour écrire. Idempotent : un projet déjà créé
  n'est jamais modifié. Garde-fou de production : `PHASE2_PRODUCTION=confirme` requis. 31 projets créés en staging
  et en production, aucun public.
- Portfolio public à 8 catégories (`ea7a26a`) en production le 17/12. Signature SEO identique, E2E 80/80 et 46/46 :
  - un projet par réalisation client, une ou plusieurs catégories ;
  - `/fr/realisations`, `/en/portfolio`, `/ar/اعمالنا` : filtre par catégorie dans la page, catégories vides
    masquées, 404 et hors sitemap tant qu'aucun projet n'est approuvé ;
  - pages projet avec résultats vérifiés et sources ;
  - section contextuelle sur les études de cas ;
  - migration `portfolio_categories` (colonne `type` vide supprimée).
- `RESUME.md` : contexte de reprise (état, priorités, autorisation de déploiement, restrictions).
- Tablette paysage (1024–1279 px) : le menu Secteurs invisible élargissait toutes les pages de 67 à 154 px (FR, EN, AR) ;
  ancré en fin d’élément sous 1280 px ; test E2E tablette. En production (`479834d`) : E2E 79/79 et 45/45, signature SEO identique.
- Guide de mise en place du compte de service Google Drive : `docs/GOOGLE-DRIVE.md`.
- Insights : article « Shopify ou WordPress pour un site e-commerce au Maroc » (brouillon FR non publié, 9 sources
  officielles, 6 liens internes, 5 FAQ) ; `scripts/apply-article.ts` ; méthode `redaction-article-seo`.

## 0.38.0 — 16/12/2026 — Distribution étendue, matrice de couverture, captures de sites (`e9c4550`)

- Section « Réalisations » : accueil (projets mis en avant), pages locales (service + ville), pages tarifs, articles
  (services liés) ; lien vers l'étude de cas liée si publiée et vérifiée. Academy et Observatoire volontairement exclus
  (associer des travaux clients à ces pages serait artificiel). Rien n'est rendu sans contenu approuvé.
- Matrice de couverture de l'autorité : `GET /api/portfolio-projects/authority/coverage` (équipe) et
  `scripts/authority-coverage.ts`. Production : 0/77 services, 0/17 secteurs, 0/8 villes couverts ; 0 preuve
  publiable, 26 en attente de droits, 0 témoignage vérifié (`reports/AUTORITE-COUVERTURE.md`).
- Captures de sites (ordinateur, tablette, mobile) : `scripts/site-screenshots.mjs` (conteneur Playwright isolé,
  suivi publicitaire bloqué, hookeddigital.net refusé) puis `scripts/site-screenshots-import.ts` (WebP optimisé,
  en attente de vérification, suit le statut du projet). Testé sur le staging.
- Production : migration additive (valeur d'énumération) ; signature SEO identique ; E2E 79/79 et 45/45 ; leads 1 → 1.
- Google Drive : projet `hooked-drive-integration` et compte de service créés (sans rôle, sans facturation, sans clé) ;
  en attente du partage du dossier par sa propriétaire et de la clé.

## 0.37.0 — 16/12/2026 — Socle Autorité & Preuves en production (`fff2eed`)

- Droits de publication : en attente / autorisée / restreinte / refusée, « travail réalisé par Hooked Digital »,
  contenu sensible et consentements. Rien n'est public sans les trois conditions ; validation à l'unité ou en masse.
- Médiathèque : un visiteur ne lit que les médias autorisés (fichiers compris). Les 183 médias existants restent
  autorisés ; aucun fichier orphelin en production (vérifié avant la mise en ligne).
- Portfolio et vidéos YouTube (vidéos, Shorts, playlists, descriptions FR/EN/AR, liens client, projet, services,
  secteurs, villes). Aucun fichier vidéo sur le serveur ; vignette optimisée ; lecteur sans cookie chargé au clic.
- Google Drive : connecteur serveur en lecture seule (compte de service dédié, `drive.readonly`), inventaire récursif
  paginé et incrémental, classement automatique à vérifier, détection de doublons, import de versions WebP optimisées ;
  originaux et vidéos laissés dans le Drive. Inactif tant que le compte de service n'est pas configuré.
- Distribution contextuelle sur les pages services, secteurs et villes : rien n'est rendu sans contenu approuvé.
- Hooked OS → Autorité & Réputation : Portfolio, Droits à valider, Vidéos YouTube, Inventaire Google Drive.
- Production : migration additive ; signature SEO identique (13 pages) ; E2E 78/78 et 44/44 ; leads 1 → 1.

## 0.36.0 — 16/12/2026 — Maillage service ↔ secteur en production (`b77beb3`)

- Page service : les secteurs liés deviennent de vrais liens (jusqu'à 12).
- Page secteur : reprend les services qui la citent dans le CMS ; 12 cartes, le reste en liste de liens (FR/EN/AR).
- Résultat mesuré sur le staging :
  - service ↔ secteur dans les deux sens : 19 → 963/963 ;
  - secteur → service recommandé : 213 → 471/471 ;
  - 0 lien cassé, 0 orpheline.
- Production : signature SEO identique ; E2E 78/78 et 44/44 ; leads 1 → 1.
- Inventaire Google Drive en lecture seule : `reports/DRIVE-INVENTAIRE.md`.

## 0.35.0 — 16/12/2026 — Avis Google en lecture seule en production (`14a13dc`)

- Production :
  - migrations `gbp_reviews` et `gbp_reviews_read_only` appliquées ;
  - synchronisation coupée (`GBP_SYNC_ENABLED` absent) ; 0 avis avant et après ;
  - signature SEO identique sur 13 pages (title, description, canonical, hreflang, robots) ;
  - API anonymes refusées (403) ;
  - E2E 77/77 et 43/43 ; leads 1 → 1.
- Correctif CI : la date de fraîcheur des avis est calculée hors du rendu (règle de pureté React).
- **Avis Google simplifiés (lecture seule)** : retrait des réponses aux avis, des liens secteurs / études de cas et de
  « mise en avant » ; ajout de l'« Ordre d'affichage » ; affichage limité à l'accueil et aux pages services ;
  interrupteur `GBP_SYNC_ENABLED` (connexion et synchronisation coupées jusqu'à l'approbation de Google) ;
  migration `gbp_reviews_read_only` (colonnes vides retirées) ; politique de confidentialité alignée (lecture seule).
- **Avis Google (API Google Business Profile)** — code prêt, **non opérationnel** (accès API en attente, ticket 5-4454000042340) :
  OAuth avec state signé et cookie httpOnly, jeton d'actualisation chiffré (AES-256-GCM), restriction stricte à
  `GBP_LOCATION_ID`, synchronisation quotidienne (05:20) et manuelle, conservation ≤ 29 jours et purge automatique,
  note et nombre officiels, attribution, avis mis en avant, affichage accueil / services / secteurs / études de cas
  (FR/EN/AR), réponses publiées seulement après approbation d'un administrateur, journal, déconnexion avec révocation.
  Écran `/admin/google-reviews`, global `google-business`, migration `gbp_reviews` (ajouts uniquement), 10 tests
  unitaires, contrôles `verify-release.sh`, section de la politique de confidentialité préparée en brouillon.
  Voir docs/GOOGLE-BUSINESS-PROFILE.md.

## 0.34.0 — 16/12/2026 — Lot 15 en production (`fe66335`) : médiathèque optimisée

- Production : 181 médias contrôlés sans réécriture (URL identiques), 4 alt EN/AR complétés, 1 doublon et 2 fichiers
  absents signalés (antérieurs au lot). Rapport : `reports/MEDIATHEQUE-AVANT-APRES.md`.
- Un fichier illisible est refusé ; un fichier absent du stockage est signalé par l'optimisation en masse.
- Téléversement :
  - doublons refusés (empreinte SHA-256) ;
  - SVG assainis, vectoriel conservé ;
  - JPEG et PNG convertis en WebP selon des réglages modifiables ;
  - échec d'optimisation : l'original est conservé ;
  - texte alternatif FR, EN et AR généré à partir de faits du CMS, sans jamais écraser un texte manuel ; alt
    contextuel pour une image réutilisée ;
  - tableau de bord `/admin/media-optimization` et optimisation en masse sans réécrire les fichiers existants ;
  - migration additive.

## 0.33.0 — 16/12/2026 — Lot 16 en production (`0a77edb`)

- Arabe : le blog s'appelle « مدونة هوكد » (nom, titre, suffixe des titres d'articles) ; « Hooked Insights » est
  conservé en FR et EN.
- Typographie arabe :
  - pas d'espacement de lettres ni de capitales forcées ;
  - interlignage plus haut ;
  - texte de lecture plus grand ;
  - code et URL isolés de gauche à droite.
- Test « écosystème » : en production, un lien vers l'Academy est attendu dès qu'elle est indexable. Le test
  échouait après le lot 13 pour cette seule raison.

## 0.32.0 — 16/12/2026 — Lot 13 en production (`e76cb4c`) : Ressources, Hooked Academy, maillage bidirectionnel

- **Ressources (méga-menu) :**
  - rubriques : articles et blog, guides pratiques, Hooked Academy, outils gratuits, études et Observatoire ;
  - chaque rubrique a une icône, une description et un lien vers son hub ;
  - ordinateur, tablette et mobile ; FR, EN et AR ;
  - une rubrique n'apparaît que si son hub est publié et non vide.
- **Hooked Academy, page de présentation (« Learn. Build. Grow. ») :**
  - sections : définition et réponse directe, mission, publics, approche, 10 domaines reliés aux services et aux
    outils, ressources disponibles, offre entreprises, écosystème (disponible et prévu distingués), architecture
    future avec Hooked Agency OS, FAQ ;
  - données structurées `EducationalOrganization`, `FAQPage` et `ItemList` ;
  - page indexable. Aucune formation, certification, partenariat ni nombre d'apprenants inventé.
- **Maillage bidirectionnel :**
  - les pages services relient les étapes voisines des chaînes commerciales (`src/lib/serviceChains.ts`, partagé
    avec l'audit) et les services qui les citent ;
  - elles relient aussi les secteurs qui les recommandent ;
  - les pages secteurs relient les hubs des villes accompagnées depuis Casablanca.
- Rapports : `reports/AUDIT-EDITORIAL.md` (27 brouillons) et `reports/SEO-ACADEMY-RESSOURCES.md` (demande
  mesurée ou candidats).

## 0.31.1 — 16/12/2026 — Lot 8 en production et correctif du chargement

- Lot 8 en production (`634f788`) : voir 0.31.0.
- Matrice CSV de couverture : en-tête et lignes de même largeur. Les 3 mots-clés cibles étaient répétés hors
  colonnes et décalaient les colonnes par langue. Ajout d'un contrôle de largeur bloquant (`634f788`).
- **Correctif `8ba2fd7` :** retrait du `loading.tsx` global, qui servait tout le contenu des pages dans un bloc
  Suspense masqué (`<div hidden id="S:0">`) derrière le loader, y compris pour les robots sans JavaScript.
  - Le loader reste dans Hooked OS.
  - Nouveau test E2E : H1 servi hors bloc masqué (user-agent de robot).
- Test Academy : chaque guide lié doit répondre 200 (il ne présume plus qu'aucun guide n'est publié).

## 0.31.0 — 16/12/2026 — Phase 2, lot 8 : couverture stratégique des mots-clés, file de recherche, maillage

- **Services stratégiques** (`STRATEGIC`, 22 services désignés par la direction). Une donnée de recherche manquante
  ne les exclut jamais : sans demande mesurée, la combinaison reste « à mesurer » (décision inchangée, aucune
  publication avant mesure). Une demande réellement mesurée et faible reste une preuve.
- **Couverture des mots-clés par combinaison** (693) dans l'audit, le CSV et le Coverage Manager :
  - états : mot-clé déjà ciblé, ciblé à optimiser, page dédiée justifiée, mesure requise, couvert par une autre page ;
  - page qui porte l'intention quand aucune page locale n'existe (page de consolidation, sinon page nationale) ;
  - cibles proposées FR, EN et AR (non mesurées : formulations à vérifier, jamais des volumes) ;
  - catégorie, visibilité au méga-menu, service stratégique.
  - Nouveaux filtres dans Hooked OS : catégorie, méga-menu, stratégique, publication, couverture du mot-clé, langue.
- **File de recherche de mots-clés** (collection `keyword-research`, migration additive) pour les combinaisons sans
  demande mesurée. Elle contient les variantes FR, EN et AR, les intentions et la priorité ; mesures, source, date
  et confiance sont renseignées seulement à l'import (`scripts/keyword-research.ts --seed | --sync | --export`).
  - Export protégé pour Keyword Planner : `/api/keyword-research-export`.
  - Aucune intégration externe activée, aucun volume inventé ; les candidats générés ne comptent jamais comme demande.
- **Audit du maillage interne sur le HTML rendu** (`scripts/link-audit.ts`). Il couvre :
  - tous les types de pages (services au menu et hors menu, villes, secteurs actifs et désactivés, pages locales,
    tarifs, études de cas, blog, outils, pages institutionnelles) ;
  - les relations dans les deux sens et les chaînes commerciales, par langue ;
  - la profondeur de clic, les pages orphelines, les liens faibles, cassés, redirigés et entre langues.
- **Indicateur de chargement Hooked** (`HookedLoader`). Tracé exact du symbole infini, dégradé violet, halo discret.
  - SVG et CSS seulement. Il n'apparaît qu'après 250 ms, pendant un vrai chargement, et respecte la réduction des
    mouvements.
  - Utilisé pendant le chargement des routes publiques et dans les panneaux de Hooked OS.


## 0.30.0 — 16/12/2026 — Phase 2, lots 6 et 7 : couverture locale fondée sur des preuves

- **Règles de couverture v2** (`src/lib/coverageRules.ts`, `src/lib/coverageEvidence.ts`), transparentes et modifiables
  dans Hooked OS.
  - États de la demande séparés : mesurée, mesurée très faible, non mesurée, manquante.
    Un volume non mesuré est une opportunité, jamais une demande confirmée.
  - Une donnée manquante ne vaut ni point ni pénalité. Verdict « à mesurer » : la décision n'est ni promue ni
    rétrogradée tant que les mots-clés service × ville ne sont pas mesurés. Aucune combinaison n'est justifiée sur
    les seuls critères estimés.
  - Cannibalisation démontrée, jamais déduite de la catégorie. Vérifiée : Search Console, au moins 2 pages sur une
    même requête. Suspectée : mots-clés normalisés communs avec une page publiée dans la ville, ou intention déclarée
    proche. Google Ads et Meta Ads sont des intentions distinctes.
  - Pondérations, seuil et bornes versionnés (journal des intégrations « coverage-rules »). Formulaire réservé aux
    rôles admin et SEO, motif obligatoire.
- **Réexamen fiabilisé** (`scripts/reassess-coverage.ts`).
  - Date de réexamen posée sur toute rétrogradation, ce qui corrige l'échec du lot 6.
  - Chaque passage est consigné (« coverage-reassessment », ok ou error) ; code de sortie 1 en cas d'échec.
  - Décisions manuelles jamais réécrites : les motifs automatiques sont reconnus par `AUTO_REASON` ; l'expression
    oubliait les motifs « Demande locale mesurée », c'est corrigé. Un humain qui modifie une décision doit rédiger
    son propre motif.
  - Aucune page publiée n'est dépubliée par un score.
- **Publication des pages locales verrouillée** (`scripts/apply-phase2-local.ts`).
  - Conditions : dernier réexamen réussi, de moins de 24 h, fait avec les règles en vigueur ; verdict actuel
    « justifiée », ou décision manuelle.
  - Sinon la page reste en brouillon et son contenu est conservé.
- **Audit des 693 combinaisons** (`src/lib/coverageAudit.ts`, `scripts/audit-coverage.ts`, `/api/coverage-audit-csv`).
  - Chaque langue est vérifiée séparément sur le HTML rendu (crawl enregistré).
  - « Optimisée » exige un crawl de moins de 7 jours et les trois langues vérifiées.
  - Performance SEO réelle et visibilité IA réelle sont distinctes de l'opportunité SEO et de la préparation GEO.
  - Filtres : service, ville, statut, priorité, potentiel SEO. Export CSV.
- **Candidats générés exclus** (`b34d327`) : les mots-clés du générateur Hooked (565 des 630 mots-clés service × ville
  en production) ne comptent plus comme demande ni comme opportunité, dans le score comme dans la matrice. Seules les
  requêtes observées (Keyword Planner, Search Console) entrent dans le score.
- **Propriété et verrou explicites des décisions** (`fd96f53`, migration `coverage_ownership`, additive).
  - Nouveaux champs : propriété (automatique ou manuelle), verrou, auteur et date de la décision.
  - Une modification humaine rend la décision manuelle et verrouillée ; reprise des motifs humains existants.
  - Les scripts lisent ces champs ; le format du motif ne sert plus que de repli.
- **Réexamen verrouillé.** Chaque passage enregistre son début (« started »), puis sa fin ou son échec. Un passage
  concurrent est refusé ; un passage interrompu bloque toute publication.
- **Contrôle de publication** (`src/lib/coverageGate.ts`). Refuse un enregistrement absent, illisible, incomplet, en
  cours, en échec, de plus de 24 h, fait sur un autre environnement ou avec d'autres règles.
- **Cannibalisation.** Deux de nos URL sur une même requête Search Console forment un signal à examiner (−1), jamais une
  exclusion. Un recouvrement de mots-clés ou d'intention reste une suspicion (−1). Seule une décision humaine confirme une
  cannibalisation nuisible.
- **Services stratégiques.** Un service stratégique proche du seuil (marge réglable, 2 points par défaut) passe en
  « revue commerciale » : décision inchangée, jamais rétrogradé automatiquement.
- **Preuve de crawl.**
  - Chaque crawl est lié à son environnement ; une page modifiée après le crawl est à revérifier.
  - Le crawl est enregistré en parties complètes (limite de 40 000 caractères par entrée) ; un crawl incomplet n'est
    jamais utilisé.
- **Exports.** TSV et CSV ne sont plus tronqués : la sortie est écrite en entier avant la fin du processus.
- **Lien vers la page tarifs** sur tous les services qui en ont une (il manquait sur les 8 nouveaux).
- **CI** : codes de sortie réels (aucun tube ne masque plus `tsc`) ; le staging s'arrête si la CI ou le build échoue ;
  6 tests unitaires de couverture.

## 0.29.0 — 15/12/2026 — Phase 2, lot 5 : 8 villes, tarifs par slug, secteurs reliés (en production, `0eec13b`)

- **Hubs Mohammedia et Fès en FR, EN et AR.**
  - Contexte local, enjeux, méthode et 5 FAQ ; aucun bureau revendiqué.
  - Intégrés à Hooked OS : classification des mots-clés, scoring CRM, assistant SEO, prompts GEO.
  - 8 villes publiées.
- **Tarifs indexés par slug FR** au lieu de l'identifiant numérique, propre à chaque base.
  - 8 pages tarifs ajoutées pour les nouveaux services du menu, sans montant : agence digitale, YouTube Ads,
    agence web, site e-commerce, production vidéo, motion design, photographie, SMS marketing.
  - Hub : 29 pages ; sitemap : 87 URL.
- **Secteurs.** 17 pages secteurs reliées aux services pertinents de l'architecture 77 (ajout seul, de 8 à 11
  services recommandés chacune).
  - Le 18e secteur, « E-commerce », garde sa page désactivée depuis le lot 1 : c'est un doublon de « Retail &
    e-commerce ».
- **Couverture : 616 combinaisons locales documentées, 0 non documentée.**
  - Elles se répartissent en 32 pages publiées et 584 décisions.
  - Avec les 77 pages nationales, cela fait 693 combinaisons.
- **Mesure en production (15/12, 22:56).**
  - 11 URL conformes ; second passage des scripts : 0 écriture.
  - E2E 73/73 et 39/39 ; 0 lead créé.
  - Sauvegarde : `avant-phase2-lot5-20261215-2256.dump`.
- **Corrections avant production (constatées au staging).**
  - La réponse de recommandation arabe des deux villes était sous les 80 mots requis.
  - Les prompts GEO des nouvelles villes ne couvraient pas les services existants.

## 0.28.0 — 15/12/2026 — Phase 2, lot 4 : architecture des 77 services (en production, `46959c6`)

- **39 services créés en FR, EN et AR.** Ils suivent la liste approuvée par le client
  (`reports/ARCHITECTURE-77-SERVICES.md`, §6), avec des contenus différenciés : réponse directe GEO, enjeux,
  sous-services, livrables, méthode, 6 FAQ, SEO et intelligence de recherche.
  - Lot 4a : 8 services du méga-menu, repositionnement UGC de « Vidéo & UGC » (URL conservée).
  - Lot 4b : 5 services SEO.
  - Lot 4c : 6 services web.
  - Lot 4d : 9 services branding, production et social.
  - Lot 4e : 11 services stratégie, publicité, CRM et IA.
- **Méga-menu : exactement 43 au menu, 34 hors menu.**
  - Publicité digitale et Génération de leads B2B restent hors menu.
  - « Accompagnement marketing 360° » sort du menu (offre portée par « Agence digitale »).
  - Tous restent publiés et indexables.
- **Maillage.**
  - Cartes de sous-services des services existants reliées aux nouvelles pages.
  - Services complémentaires réciproques.
  - Un mot-clé de la base ne peut plus cibler deux services (contrôle bloquant).
- **Idempotence.** Le script ne réécrit plus un service identique (empreinte par langue) et n'écrasait plus les
  mises à jour des pages existantes (bug corrigé au lot 4b).
- **Mesure en production (15/12, 20:01).**
  - Services publiés : 51 → 77 (231 URL nationales) ; mots-clés : 23 282 → 23 537.
  - 127 mots-clés rattachés ; 255 variantes à mesurer ; prompts GEO : +1 950.
  - Couverture : 462 combinaisons locales, 0 non documentée.
  - 79 URL du lot en 200, un seul H1, sans noindex.
  - Second passage : 0 écriture ; E2E 73/73 et 39/39 ; 0 lead créé.
  - Sauvegarde : `avant-phase2-lot4c-20261215-2001.dump`.

## 0.27.1 — 15/12/2026 — Phase 2, lot 3 : maillage par les modèles (en production, `3ed8bbe`)

- **Nouveaux liens.**
  - Pages villes : les cartes secteurs mènent aux pages secteurs.
  - Pages locales : la ville est un lien dans le badge et dans le fil d’Ariane (Accueil > Service > Ville > page).
  - Pages locales : les secteurs homonymes d’un secteur publié sont des liens.
  - Pages tarifs : le service est un lien dans le fil d’Ariane et dans l’encadré.
- **Autres tarifs.** Rotation par page, en commençant par la même catégorie (auparavant, toujours les 8 premiers).
- **Accueil.** Les secteurs sans page ne sont plus affichés.
- **Secteur BTP.** Rattaché à « Création de site web », « SEO / GEO », « LinkedIn Ads » et « Vidéo & UGC » par
  `scripts/apply-phase2-lot3.ts` (idempotent, ajout seul).
- **Mesure.**
  - Liens contextuels : +600.
  - Pages faibles : 69 → 36.
  - Mentions non liées : 591 → 144 (le reste n’est pas éligible).
- **Références.** `reports/ARCHITECTURE-77-SERVICES.md` et `reports/PHASE2-FEUILLE-DE-ROUTE.md`.

## 0.27.0 — 15/12/2026 — Phase 2 : lot 1 publié, registre de couverture

- **Lot 1 (en production, `87a87eb`).**
  - 13 pages service × ville relues et publiées en FR, EN et AR (42 URL en 200, un seul H1, sans noindex,
    dans le sitemap).
  - Secteur BTP réécrit (entreprises de construction, bureaux d’études ; différencié de « Immobilier & BTP ») et
    publié.
  - Secteur e-commerce laissé désactivé : doublon de « Retail & e-commerce ».
  - Méga-menu sans espaces vides ni défilement :
    - catégories en colonnes ;
    - secteurs sur deux colonnes ;
    - liens uniquement ;
    - test E2E à 1366 × 768.
  - Élision « d’Agadir » dans les modèles et un texte alternatif.
  - Mots-clés principaux EN corrigés (11 pages).
- **Registre des décisions de couverture.**
  - Collection `coverage-decisions` : en préparation, consolidée, différée. Motif obligatoire, page de
    consolidation, date de réexamen.
  - Lu par la matrice de couverture : combinaisons non documentées, ligne nationale, export CSV complet.
  - Script `seed-coverage-decisions.ts` : motifs chiffrés depuis le registre de mots-clés.

## 0.26.0 — 15/12/2026 — Hooked OS : finalisation et nouvelle interface (en production le 15/12, 879e381)

- **Finalisation.**
  - Les tâches planifiées interrompues sont libérées au démarrage et toutes les 30 minutes (seuil 2 h).
  - Cause : `indexationDaily` restait bloquée en staging depuis le 14/12.
  - Inventaire complet : `reports/HOOKED-OS-INVENTAIRE-2026-12-14.md`.
- **Nouvelle interface Hooked OS (aucun changement du backend, des données ni des URL).**
  - Système de design (#7A3CFF, navy, lavande ; clair et sombre ; animations CSS de 150 à 300 ms ; mouvement
    réduit respecté) : `reports/HOOKED-OS-DESIGN-SYSTEM.md`.
  - Barre latérale en 12 groupes filtrée par les droits : favoris, récents, filtre, mode rail, tiroir sur mobile.
  - En-tête : environnement, recherche Ctrl+K, notifications, thème.
  - Connexion : logo animé, afficher ou masquer le mot de passe.
  - Tableau de bord exécutif sur données réelles : mesuré, pas encore de données ou source non connectée ; source
    indiquée ; périodes de 7, 30 et 90 jours avec comparaison.
  - 7 nouvelles vues : Santé du système, Centre d'actions (approbations, recommandations), Activité, Pipeline,
    Attribution et reporting, Maillage interne (export CSV), AI Director et agents.
  - Correspondance complète des routes : `reports/HOOKED-OS-ROUTES.md`.
  - Un test unitaire vérifie que chaque collection, global et vue reste atteignable.
- **Dernière passe (`879e381`).**
  - « Textes — blog, outils, ressources » lisible : la limite PostgreSQL de 100 arguments était dépassée. Le groupe
    « Études de cas » passe dans `ui-texts-cases` (migration protégée, formulaire vide dans les deux
    environnements).
  - Entrée « Pied de page » corrigée.
  - Menu transmis une seule fois (−7 Ko par page).
  - Tableau de bord : requêtes en parallèle.
  - Corrections mobiles.
  - 105/105 routes d'administration.
  - Rapport : `reports/HOOKED-OS-0.26-RAPPORT-FINAL.md`.
- **Validation staging.**
  - tsc 0 erreur, 44/44 tests unitaires, lint propre.
  - E2E Hooked OS 6/6 (ordinateur et mobile, 2FA réelle).
  - E2E publics 77/77 et 42/42 ; `verify-release` passe.
  - 60 captures.
  - Rapport : `reports/HOOKED-OS-REFONTE-0.26.md`.

## 0.25.1 — 14/12/2026 — Outils toujours liés depuis l'accueil (en production) et graphe de maillage recalculé

- **Régression de 0.25.0 corrigée.** Quand aucune ressource (Academy, Observatory, Insights) n'est publiée,
  la section « écosystème » de l'accueil était masquée en entier, bloc des outils compris :
  - 12 pages d'outils passaient de 1 à 2 clics de l'accueil ;
  - le hub Outils perdait son seul lien contextuel.

  Désormais, les outils restent toujours affichés ; les cartes de ressources n'apparaissent que si elles sont
  publiées. Un titre et un texte propres au cas « outils seuls » (FR, EN, AR) évitent d'annoncer des guides ou
  des données absents.
- **Tests E2E adaptés à l'environnement** (`home.spec`, `hubs.spec`). En production, ils vérifient l'absence de
  lien vers l'Observatory (404) et l'Academy (noindex) ; en staging (`CONTENT_PREVIEW`), leur présence.
- **Mise en production de `a476971` (19:39 UTC).**
  - Production précédente : `a1a64f8`, ancêtre de `a476971` ; aucune migration.
  - Sauvegarde complète, puis archives des volumes media et proofs.
  - Données identiques (19 tables) ; `verify-release` passe.
  - Tests publics : 71 réussis sur desktop, 39 sur mobile, aucun échec (test Observatory ignoré en production).
  - 0 lead créé.
  - Bloc des outils présent sur l'accueil FR, EN et AR : lien vers le hub et 8 outils.
- **Graphe de maillage de production recalculé (23:04 UTC), avec contrôle complet** (`scripts/maintenance/graph-diff.ts`).
  - Répétition sur une copie jetable, puis application : 636 liens ajoutés, 12 retirés (2 718 → 3 342). Différences
    identiques ligne à ligne entre la répétition et la production.
  - Contrôles :
    - les 636 URL source et cible répondent 200 et sont indexables dans le crawl de production ;
    - 0 cible non publiée, désactivée ou noindex ; 0 doublon ; 0 lien vers soi-même ; 0 incohérence de langue ;
    - relations ville et service vérifiées pour les règles `same-city`, `same-service` et `child` ;
    - 0 nouvelle orpheline ; aucun lien manuel ou désactivé en production (rien à préserver, rien modifié).
  - Les 12 retraits suivent les « services recommandés » des secteurs 63, 64 et 66, modifiés le 13/12.
  - Seule la table `internal_links` a changé : dates de modification des contenus antérieures à l'opération, aucune
    nouvelle version de page.
  - Sauvegarde : `internal-links-avant-recalcul-20261214-2304.dump`.
  - Rapport complet : `reports/audit/graph-diff-prod-2026-12-14.csv`.
- **Dossiers de relecture des 2 articles commerciaux** : `reports/editorial/article-1.md` et `article-2.md`
  (FR, EN, AR). Ils restent en brouillon.
## 0.25.0 — 14/12/2026 — Audit du maillage interne (phase 1) et liens vers des pages non publiées (en production)

- **Mise en production de `a1a64f8`.**
  - Production précédente : `2e85395`, ancêtre de `a1a64f8`, donc aucun correctif perdu ; aucune migration.
  - Sauvegarde complète (360 tables), puis archives des volumes media et proofs.
  - Données identiques avant et après le déploiement (19 tables comptées).
  - `verify-release production` passe.
- **Guide « Choisir une agence SEO » (FR, EN, AR).**
  - Le lien vers l'article non publié (404) est remplacé par le service publié « Accompagnement marketing digital
    360° ».
  - Agence SEO et Agence GEO sont déclarées comme services liés : le moteur de maillage crée 6 liens (2 services ×
    3 langues). Le guide passe d'inatteignable à 2 clics de l'accueil.
  - Script : `scripts/maintenance/fix-guide-choisir-agence-seo.ts`. Il a d'abord été répété sur une copie jetable
    de la production, puis appliqué en mode ciblé, sans reconstruction complète du graphe.
  - La source `scripts/content-comparisons.ts` est alignée.
- **Graphe de maillage de production en retard (constaté, non modifié).** Une reconstruction complète ajouterait
  642 liens et en retirerait 12 :
  - 3 pages locales publiées le 13/12 à 02:33 et 3 secteurs modifiés à 08:29, après la dernière reconstruction ;
  - la prochaine publication depuis Hooked OS la déclenchera automatiquement.

  Accord requis avant la reconstruction.
- **Audit réel de la production** (avant et après) :
  - 459 URL, 18 122 liens contextuels, 68 497 liens de gabarit, profondeur de clic ;
  - orphelines, liens vers une 404 ou une page noindex.

  Rapport : `reports/AUDIT-MAILLAGE-2026-12-14.md` ; données : `reports/audit/`.
- **Audit des 27 articles en brouillon** : `reports/AUDIT-ARTICLES-2026-12-14.md`.
- **Crawl d'audit enrichi** (`scripts/crawl-audit.mjs`) :
  - profondeur depuis l'accueil de chaque langue ;
  - liens entrants (tous et contextuels) ;
  - liens vers une redirection, une erreur ou une page noindex ;
  - liens contextuels entre langues ;
  - section de sitemap.
- **Correctif.** Les liens vers l'Observatory (404 en production), vers l'Academy (noindex sous 3 guides) et vers
  Insights (aucun article publié) ne sont rendus que si la destination est publiée et indexable : en-tête, pied de
  page, accueil et bloc écosystème. Après déploiement : 0 lien vers une 404 (456 avant), 0 vers une page noindex
  (2 052 avant).

## 0.24.0 — 13/12/2026 — Hooked OS sur os.hookeddigitalagency.com + correctif 2FA de production

### Correctif critique : code 2FA refusé en production
- **Cause.** Le secret TOTP du super-administrateur avait été chiffré, en AES-256-GCM, avec la clé du staging, car
  les comptes ont été copiés par `prod-quick.sh sync` avant le lancement. Or `PAYLOAD_SECRET` diffère entre staging et
  production : le secret était donc indéchiffrable et tout code était refusé.
  - Horloges vérifiées : NTP synchronisé, conteneurs à l'heure.
  - Isolation staging / production confirmée : clés distinctes, cookies propres à chaque hôte.
- **Correction (13/12 21:35).** Sauvegarde des tables `users*`
  (`avant-2fa-rechiffrement-20261213-2135.dump`), puis rechiffrement du secret avec la clé de production. Aucun
  secret n'a été affiché. Même application d'authentification, aucun réenrôlement, 2FA jamais désactivée.
- **Prévention.**
  - Un secret présent mais illisible est désormais signalé : message explicite et événement de sécurité critique.
  - Les codes de secours copiés étaient hachés avec la clé du staging, donc inutilisables. Nouveau parcours
    `/securite/2fa?action=codes-secours` (session validée + code de l'application ; anciens codes invalidés), avec un
    lien depuis le Security Center.

### Hooked OS sur son sous-domaine
- `https://os.hookeddigitalagency.com` : « / » = tableau de bord, « /login » = connexion. `/admin/*`, `/api/*`,
  `/securite/*` et `/preview` sont servis sur ce même hôte, et le cookie de session reste propre à cet hôte.
- **Isolation.**
  - Les pages publiques renvoient vers le site (308), sauf en aperçu de brouillon.
  - robots.txt `Disallow: /` et `X-Robots-Tag: noindex` sur tout l'hôte.
  - CSP d'administration sans aucun domaine de balise, donc aucun tracking.
  - API privées : 401 ou 403.
- **Payload.**
  - `serverURL` relatif : l'API est appelée sur l'hôte courant ; les médias publics passent par `mediaPath()`.
  - Liste CSRF explicite : site, www et os.
  - Aperçu en direct et `RefreshRouteOnSave` servis par l'hôte de l'administration.
- **Anciennes URL.** `/admin`, `/admin/login`, `/admin/*`, `/securite/*` et `/preview` du domaine public sont redirigés
  (307, réversible) vers le sous-domaine avec `ADMIN_REDIRECT=true`, activé seulement après validation. Les accès
  internes par 127.0.0.1 ne sont pas redirigés.
- **Exploitation.** `prod-quick.sh admin-domain` (routeur HTTPS Traefik + certificat Let's Encrypt, sans
  reconstruction, retour automatique des étiquettes en cas d'échec) et `prod-quick.sh admin-redirect on|off`.
### Stabilité de Hooked OS : redémarrages du serveur par saturation mémoire (défaut existant, révélé par les tests)
- Deux pages provoquaient un `JavaScript heap out of memory`, donc un redémarrage du serveur et des erreurs 502 pour
  tous les utilisateurs, site public compris :
  - « Couverture Service × Ville » chargeait les 23 154 mots-clés et les services complets dans les 3 langues ;
  - « Mots-clés & prompts » chargeait 20 000 documents par `payload.find` pour l'analyse, ce qui tronquait aussi en
    silence le registre (23 154 mots-clés).
- **Correction.** Agrégation et lecture en SQL, champs sélectionnés. Matrice identique à l'ancien calcul
  (228 cellules, 0 différence) en 127 ms ; l'analyse porte désormais sur tout le registre.

- **Tests.**
  - 4 tests unitaires (hôtes, routage, anciennes URL, origines CSRF) : 34/34 au total.
  - E2E du sous-domaine : connexion avec code 2FA réel sur un compte temporaire de staging supprimé ensuite, modules,
    API, isolation, en desktop et en mobile.

## 0.23.0 — 13/12/2026 — Marketing, Tracking & Scripts (+ mise en production de 0.22.0)

### Nouveau module Hooked OS « Marketing, Tracking & Scripts » (`/admin/tracking`)
- **Intégrations par identifiant.** Collection `tracking-integrations` : GTM (point central, `GTM-PQ3D5HD2`), GA4,
  Google Ads, Search Console, Meta Pixel + CAPI, TikTok Pixel + Events API, LinkedIn Insight + CAPI, Microsoft UET,
  Bing + IndexNow, Clarity, scripts personnalisés, vérification des domaines, Consent Mode v2.
  - Chaque fiche a : activation, identifiant de production et identifiant de test (staging isolé), chargement via GTM
    ou direct, configuration, test de connexion, dernier test, erreurs, et 50 versions restaurables.
- **Gestionnaire de scripts** (`tracking-scripts`) :
  - modèles validés (balise meta, script externe d'un domaine autorisé, JSON-LD) ;
  - JS / HTML libre réservé au super-admin avec 2FA validée ;
  - réglages par script : position head / début / fin du body, consentement, langues, types de pages, chemins,
    environnements, priorité ;
  - validation obligatoire, refaite après chaque modification grâce à une empreinte ; la duplication n'est jamais
    validée d'office ;
  - contrôles bloquants : eval, document.write, `on…=`, iframe, domaines hors CSP, HTTP.
- **Bibliothèque d'événements** (`tracking-events`, 16 événements standard) : correspondances GA4, Google Ads, Meta,
  TikTok, LinkedIn et UET ; déclencheurs configurables (type de page, lien, sélecteur CSS, début de formulaire, succès
  serveur, code, étape CRM) ; paramètres.
  - Règles bloquantes : un clic WhatsApp, téléphone ou e-mail n'est jamais un lead ni une conversion ; QualifiedLead
    et ConvertedLead ne viennent que du CRM.
- **dataLayer central.** `hooked_event`, `event_id`, `page_type`, `page_locale` ; aucune donnée personnelle.
  Conversion « Lead » uniquement après l'enregistrement par le serveur.
- **Attribution.** UTM, GCLID, GBRAID, WBRAID, FBCLID, TTCLID, MSCLKID, li_fat_id, source et page d'arrivée.
  - Dernier contact : par session.
  - Premier contact : seulement avec l'accord « mesure ».
  - Accords enregistrés sur le lead : 10 champs ajoutés, migration additive.
- **CRM → conversions.** Qualifié, Rendez-vous, Proposition et Gagné déclenchent les événements correspondants.
  - Dédupliqués : une fois par lead.
  - Meta CAPI seulement avec l'accord publicité.
  - Export CSV Google Ads hors ligne : gratuit.
- **Sécurité.**
  - Aucun secret en base ni dans le navigateur : seule la présence des variables est affichée.
  - Aucun script dans Hooked OS : CSP `/admin` sans domaine de balise.
  - CSP publique générée depuis le catalogue.
  - Coupure d'urgence : bouton avec admin + 2FA et raison obligatoire, ou `TRACKING_KILL_SWITCH=true`.
  - Journal tracking et journal de sécurité.
- **Diagnostic.** Tests de connexion sans aucun envoi aux plateformes. Session de test du navigateur (2 h, cookie
  signé) pour voir les événements reçus et les doublons. Liens vers Tag Assistant, DebugView, Meta et TikTok.
- **Agents.** `tracking.json` dans l'instantané, missions ajoutées à Analytics & BI, Technical SEO, CRO et
  Security & Developer.
- **Exploitation.** `npm run tracking -- seed | check | status | selftest`. Le selftest est refusé en production.
  Documentation : `docs/MARKETING-TRACKING.md`.

### Correctifs
- Champ « languages » des scripts : « locales » entrait en collision avec la table réservée par Payload. Migration
  corrective `tracking_script_languages`. Bug détecté par le selftest du staging, avant la production.

## 0.22.0 (develop, staging en simulation) — 13/12/2026 — Indexation Manager

- Fusionné dans develop et déployé sur le staging (simulation : aucune soumission réelle). Production non modifiée.
- ESLint : configurations flat natives d'eslint-config-next 16 (l'ancien `FlatCompat` plantait) ; 0 erreur.
- Compte Google principal unique : guide des autorisations ; `restore-test.sh` accepte `OFFSITE_REMOTE` ; procédure de migration du Drive (BACKUP-RESTORE.md §7).

- Registre des URL publiques (`index-urls`) et journal (`index-submissions`), migration `indexation_manager` (ajout de tables uniquement).
- Contrôles par URL : HTTP, canonical, hreflang, robots.txt, noindex, H1, title, description, contenu, maillage entrant, présence dans llms-full.txt.
- IndexNow (clé servie sur `/indexnow-key.txt`, pas de soumission répétée), Search Console API (sitemap, URL Inspection dans un quota de 300/jour), Bing Webmaster (sitemap) ; API Google Indexing non utilisée.
- Passage quotidien sur le serveur (tâche `indexationDaily`, 04:40 UTC) et contrôle rapide après publication ; simulation hors production (garde-fou : `INDEXATION_ENABLED` + `SITE_INDEXABLE` + domaine de production).
- Hooked OS → Indexation : indicateurs, historique, soumissions, anomalies, inspection et soumission à la demande, file des demandes manuelles. Technical SEO Agent : mission et instantané `indexation.json`.
- Documentation et autorisations : `docs/INDEXATION-MANAGER.md`.

## 0.21.1 — 13/12/2026 — Mise en production de 0.20.0 et 0.21.0

- Production : `prod-quick.sh update` f2c75c4 → d402cab (sauvegarde avant mise à jour, 4 migrations au démarrage) ; `verify-release.sh` staging et production : tous les contrôles passent ; leads et CRM identiques avant/après.
- `deploy/verify-release.sh` : faux échec du contrôle llms-full.txt corrigé (`curl | grep -q` avec `pipefail` → SIGPIPE, code 23).

## 0.21.0 — 13/12/2026 — Menu premium (8 catégories) et vérification des robots IA

- Menu mobile refait : panneau plein écran, catégories en accordéons (un seul ouvert), Secteurs, Villes, Études de cas, Ressources, À propos, langues, bouton « Demander un devis » et WhatsApp fixes. Défilement de la page bloqué, zones de sécurité iPhone, Échap, focus piégé et rendu, fermeture après navigation, bouton WhatsApp flottant et bannière cookies masqués pendant l'ouverture, animations désactivées si « réduire les animations ». Tous les liens restent dans le HTML.
- Méga-menu desktop : 8 catégories sur 4 colonnes, centré sur l'en-tête ; Ressources (Observatory, Academy, Insights si articles publiés, Outils) ; Études de cas (si au moins une est vérifiée) ; À propos.
- 8 catégories administrables (migrations `nav_8_categories` + `_data`, idempotentes) : Stratégie & Conseil, Acquisition & Publicité, SEO & Visibilité IA, Social Media & Influence, Web & E-commerce, Branding & Production, CRM & Automatisation (nouvelle), Intelligence artificielle & Data, en FR/EN/AR ; 7 services réaffectés.
- Robots IA vérifiés par IP (listes officielles OpenAI, Perplexity, Google, Bing, Apple, DuckDuckGo) : vérifié / usurpé / non vérifiable, visible dans /admin/geo ; aucune IP stockée (migration `ai_traffic_verification`).
- Suivi : `reports/SUIVI-GLOBAL.md`.

## 0.20.0 — 13/12/2026 — Stratégie GEO offensive (lot 1)

- robots.txt : 19 robots IA officiels autorisés (recherche, consultation, entraînement, dont Mistral AI) ; zones privées interdites (/admin, /api/, /preview, /securite). Migration `geo_offensive` (réglage CMS mis à jour, idempotent).
- `llms-full.txt` (services FR/EN/AR, FAQ, villes, études de cas vérifiées), lié depuis llms.txt.
- Schema.org : alternateName (Hooked Digital), description, knowsAbout, hasOfferCatalog.
- Suivi GEO : robots IA et visites depuis les plateformes IA comptés par jour et par page (collection `ai-traffic`, appel interne signé, sans donnée personnelle) ; canal « ai » des leads étendu (utm_source, Mistral, Meta AI, DeepSeek, Grok).
- Hooked OS → Visibilité IA (`/admin/geo`) : robots, visites, leads, mentions ≠ citations par moteur, langue, service, ville ; concurrents ; sources ; évolution hebdomadaire.
- `prod-quick.sh update` (déploiement de code après lancement, retour automatique) ; `prepare` refusé et `sync` protégé une fois la production en ligne.
- Rapport : `reports/GEO-OFFENSIF-2026-12-13.md`.

## 0.19.1 (mise en production) — 13/12/2026

- **hookeddigitalagency.com en production** (11:01 UTC) : DNS A `@`/`www` → VPS, certificat Let's Encrypt, indexation activée, cron de production (sauvegarde, copie externe, surveillance, test de restauration).
- Sauvegarde Google Drive : rotation complète (ancien jeton révoqué via l'API Google, anciennes sauvegardes purgées, nouveau jeton `drive.file`, nouvelles clés), restore-test --offsite OK.
- `deploy/prod-quick.sh go-live` : nouvelles tentatives sur `robots.txt` après le redémarrage (un 503 transitoire du proxy interrompait le script).

## 0.19.1 (suite) — 13/12/2026 — Production préparée sur le VPS

- Staging : historique shell nettoyé, sauvegardes externes chiffrées actives (`hooked-offsite`), restauration depuis Google Drive testée (125 s, comptages identiques), formulaire de devis + CRM testés (Playwright).
- Production : `prepare`, `sync`, `check` exécutés (non indexable, CSP appliquée, 0 lead copié, 0 URL de staging, 393 URL dans les sitemaps). DNS non modifié.
- Rapports : `reports/GO-NO-GO-2026-12-13.md` mis à jour (GO technique, enregistrements DNS exacts), `reports/SUIVI-TACHES.md`.

## 0.19.1 — 13/12/2026 — Préparation du lancement, avis Google, lot 2

- Production : `deploy/prod-quick.sh` (prepare, sync « COPIER », check, go-live « METTRE EN PRODUCTION », rollback, status) ; base copiée sans leads, sessions ni journaux de sécurité ; refus de toute URL de staging.
- Exploitation : `staging-quick.sh ops` (fail2ban, mises à jour de sécurité, sauvegarde quotidienne, supervision toutes les 5 min, test de restauration hebdomadaire), `offsite` (Google Drive chiffré via rclone, portée `drive.file`), `restore-test [--offsite]`.
- En-têtes : HSTS sans `includeSubDomains` ; CSP appliquée selon `CSP_ENFORCE` (argument de build).
- Avis Google : note, nombre, date du relevé et lien « laisser un avis » dans les Réglages du site ; section d'accueil masquée tant qu'aucune donnée réelle n'est saisie ; avis Hooked Digital (même société) acceptés avec mention. Migration `google_reviews` (inclut aussi les colonnes des textes d'interface des études de cas, absentes de la migration précédente).
- `scripts/apply-lot2.ts` : lien de la fiche Google, publication des pages publicité Casablanca, Marrakech et Tanger (demande mesurée, contenu FR/EN/AR complet), contenus des 8 secteurs ajoutés (4 enjeux, 5 FAQ et 4–6 services par secteur, FR/EN/AR ; restent en brouillon jusqu’à relecture).
- Rapports : `reports/GO-NO-GO-2026-12-13.md`, `reports/CHECKLIST-DIRECTION-2026-12-13.md`.

## 0.19.0 — 13/12/2026 — Lot 1 : maillage contextuel, couverture, études de cas authentiques

- Maillage contextuel (`src/lib/autolink.tsx`) : les « Ancres de maillage » saisies dans le CMS (services, secteurs) deviennent des liens dans les textes (réponses directes, contenus locaux, prestations, problématiques, méthode, FAQ, secteurs, villes, articles). Une fois par page et par cible, jamais vers soi, 2 par bloc, 12 par page, pages publiées seulement. Crawl local : liens dans les paragraphes 228 → 787.
- Couverture Service × Ville × Langue (`/admin/coverage`, export `/api/coverage-csv`) : calculée à la volée (pages, langues, demande mesurée, à traduire, à optimiser, cannibalisation, secteurs, sous-services).
- Études de cas : récit (client, contexte, objectifs, stratégie, méthodologie), KPI avant/après/période/source avec preuve privée, galerie, vidéos, témoignage, autorisation client, CTA ; collection privée `proof-files` (volume `proofs`, sauvegardé) ; pages `/fr/etudes-de-cas/<slug>` (+ EN/AR), index noindex et hors sitemap tant qu'aucune étude n'est vérifiée. Galaxy Voyage (données de hookeddigital.net, lecture seule) et 8 fiches clients à documenter, non vérifiées (staging uniquement).
- 11 pages locales en brouillon justifié (Rabat, Marrakech, Tanger, Agadir) ; traductions EN/AR des 8 secteurs ajoutés ; chiffres clés non vérifiés retirés ; orthographe anglaise « Marrakech » unifiée ; 549 mots-clés à mesurer exportés (`reports/keywords`).
- Outil d'audit `scripts/crawl-audit.mjs` (crawl HTML réel : liens contextuels et dans le texte, orphelines, hreflang réciproques, H1, canonical, sitemap).

## 0.18.0 — 12/12/2026 — 14 nouveaux services, 9 brouillons publiés, pages Casablanca (staging)

- 14 services FR/EN/AR (`scripts/content-services-v2/svc-*.ts`) : génération de leads B2B & B2C, performance marketing, media buying, WhatsApp marketing, e-réputation, production audiovisuelle, développement web sur mesure, chatbots IA, agents IA, inbound marketing, email marketing, intégration CRM, CRO, applications mobiles. Périmètres distincts des pages existantes (Vidéo & UGC, Sites web, Acquisition & Ads, Solutions IA) ; aucun chiffre, client, tarif ou partenariat.
- 5 pages Casablanca (leads, audiovisuel, web sur mesure, media buying, performance) ; analyse des opportunités Rabat, Marrakech, Tanger, Agadir, Dakhla (`cities-analysis.md`).
- `scripts/apply-services-v2.ts` : contrôle qualité, création/mise à jour idempotente, publication, publication des 9 services en brouillon (leads B2B devient la spécialisation du service leads), maillage (sous-services, services liés, secteurs), rattachement de 220 mots-clés du registre. Refuse de s'exécuter hors staging/local.
- `staging-quick.sh content` : sauvegarde de la base, mise à jour du code, publication des contenus (service Docker `content`, profil tools).

## 0.17.4 — 12/12/2026 — Staging en ligne sur le VPS

- `deploy/staging-quick.sh` : staging en une commande sur le VPS Coolify (swap, code `develop`, secrets générés sur le serveur, publication HTTPS par le Traefik de Coolify avec mot de passe d'accès et `X-Robots-Tag: noindex`, contrôle de santé) ; sous-commandes `import` (empreintes vérifiées, confirmation « RESTAURER »), `admin`, `access` (changement du mot de passe d'accès, saisie masquée), `status`.
- Serveur : pare-feu Hostinger `hooked-vps` (22/80/443 + ICMP, IPv4 et IPv6), clé SSH de l'administrateur ajoutée et testée, compte Coolify avec 2FA.
- https://staging.hookeddigitalagency.com en ligne : contenus importés (22 954 mots-clés, médias, 8 leads de test), mot de passe admin défini sur le serveur.

## 0.17.3 — 12/12/2026 — Coolify : interventions simplifiées et sécurisées

- Traduction : `TRANSLATION_PROVIDER=claude-code` par défaut (aucun moteur sur le serveur ; traductions préparées par Claude Code puis importées après validation).
- SSH : le durcissement ne touche plus à SSH ; `hooked ssh-lockdown` désactive les mots de passe avec retour arrière automatique en 10 min, annulé uniquement par `hooked ssh-confirm` lancé par SSH depuis l'ordinateur de l'administrateur (preuve que la clé fonctionne).
- Téléchargement des scripts : commit figé, jeton GitHub en lecture seule saisi masqué pour le dépôt privé, exécution conditionnée aux empreintes SHA-256.
- GitHub App Coolify : permissions facultatives retirées, accès limité au dépôt `hooked-agency`, contrôle décrit.
- Validation accélérée par paliers P1–P7 (remplace l'attente de 7 jours) ; `hooked load` (k6, staging uniquement).

## 0.17.2 — 12/12/2026 — Déploiement Coolify (VPS KVM 2 installé)

- `DEPLOYMENT-COOLIFY.md` : procédure pas à pas (compte et pare-feu Coolify, durcissement, DNS, GitHub App, base et application staging, secrets générés sur le serveur, import, sauvegardes, vérifications, production).
- `deploy/coolify/bootstrap-host.sh` : SSH par clé (root par clé seulement, exigé par Coolify), Fail2ban, mises à jour automatiques, swap, installation de l'outil `hooked` et des sauvegardes quotidiennes ; refuse de s'exécuter si la clé de l'administrateur est absente.
- `deploy/coolify/hooked.sh` : configure, init-db (compte `hooked_app`), import, admin-password, backup (+ copie externe chiffrée), restore, restore-test, verify, scan, status. Testé hors serveur : création du compte, import (22 954 mots-clés, tables cédées à `hooked_app`), sauvegarde, restauration de test.
- `deploy/coolify/ops/set-admin-password.mjs` (inclus dans l'image) : mot de passe défini depuis le conteneur de production, format Payload vérifié par une connexion réelle.
- `.dockerignore` : secrets, sauvegardes et données exclus du contexte de build.

## 0.17.1 — 12/12/2026 — Préparation du lancement (aucun nouveau module)

- `DEPLOYMENT-CHECKLIST-FINAL.md` : 11 contrôles bloquants restants, actions détaillées de votre côté (dépôt privé, CNDP, stockage externe gratuit, clé SSH, DNS), VPS, staging, production, J+1 à J+7.
- Contrôle « Gitleaks / Semgrep / Trivy » fermé (workflow Sécurité vert) ; checklist de sécurité régénérée : 11 bloquants.
- Serveur : `deploy/verify-server.sh` (vérification des contrôles bloquants sans afficher de secret), `deploy/restore-test.sh` (restauration chronométrée dans une base temporaire, locale ou externe chiffrée ; testé en local : 6 s, comptages identiques), `deploy/staging-security-scan.sh` (Trivy épinglé, ZAP passif, en-têtes).
- `setup-vps.sh` : secrets générés par `init-env.sh` (corrige l'absence du mot de passe du compte `hooked_app`), fichier `status.json` créé avant le premier démarrage, fichier d'échange 4 Go, Docker durci (`DOCKER_HARDEN=1`), Fail2ban Nginx, root SSH désactivé quand un administrateur sudo a une clé, Cloudflare (IP réelle, pare-feu limité), `SKIP_SEED=1`, rclone.
- KVM 2 : limites mémoire et PostgreSQL paramétrables (`APP_MEM_LIMIT`, `DB_MEM_LIMIT`, `DB_SHARED_BUFFERS`…), valeurs par environnement dans `init-env.sh`.
- Export vers le staging : 2FA réinitialisée et journal de sécurité exclu (les secrets TOTP chiffrés avec la clé de développement auraient bloqué la connexion), aucun mot de passe affiché ; `scripts/security/set-admin-password.ts` (saisie masquée, sessions révoquées, testé).
- `backup.sh` : état de la copie externe détecté réellement.
- Workflows de déploiement : secrets de dépôt (environnements indisponibles en privé sur l'offre gratuite), empreinte d'hôte SSH `VPS_KNOWN_HOSTS`, production réservée au propriétaire avec phrase de confirmation.
- `ROADMAP.md` : gel des développements jusqu'au lancement ; exigences Hooked AI OS post-lancement.

## 0.17.0 — 12/12/2026 — Hooked AI OS (définitions des agents)

- 14 agents Claude Code + orchestrateur Hooked AI Director (`.claude/agents/`), registre JSON (missions, sources, permissions, fréquence, statut, budget, collections Hooked OS réutilisées).
- Skills : règles communes et contrat `hooked-agent-run/1`, rapport du lundi, relevé GEO manuel, stratégie d'une nouvelle ville.
- Garde-fou PreToolUse : écriture limitée à `reports/agents/`, secrets, base, SSH, push, déploiement et réseau externe bloqués ; paramètres projet interdisant la lecture des secrets.
- `npm run agents:snapshot` (instantané lecture seule, CRM en agrégats), `agents:validate`, `agents:report` (rapport du lundi déterministe), `agents:test` (170 contrôles, en CI).
- Compatibilité Claude Pro vérifiée et documentée (HOOKED-AI-OS.md) ; pilote réel sur Dakhla.

## 0.16.0 — 2026-12-12 (sécurité renforcée + finalisation commerciale)

- CI Sécurité exécutée : Gitleaks 0 fuite, Trivy 0 élevée/critique, npm audit 0 élevée ; Semgrep a relevé un déchiffrement AES-GCM sans longueur d'étiquette (corrigé, V-26). Trivy lancé depuis l'image officielle 0.69.3 épinglée par digest (actions Trivy compromises en mars 2026 abandonnées) ; Semgrep en image officielle.
- **Sécurité (OWASP Top 10 / API Top 10 / ASVS 2)** : double authentification TOTP obligatoire (admin, super-admin) avec
  codes de secours et anti-rejeu, contrôle dans `src/proxy.ts` ; limite de connexion par IP ; inactivité 1 h ; révocation
  des sessions à distance ; journal de sécurité append-only (`security-events`) et alertes signées ; **Security Center**
  (`/admin/security`, super-admin) ; lecture anonyme des brouillons bloquée ; plafonds REST (DoS 158 s → 194 ms) ;
  super-admin attribuable par un super-admin seulement ; exports neutralisés (formules) ; imports limités et archives
  inspectées (bombe zip) ; 413 dès le proxy ; webhooks signés (HMAC + horodatage) ; redirections limitées au site ;
  Turnstile facultatif ; CSP report-only + COOP + HSTS ; dépendances élevées corrigées (overrides) ; compte PostgreSQL
  applicatif sans privilège ; Docker durci ; GitHub Actions épinglées + workflow Gitleaks / Semgrep / Trivy ;
  **rotation des identifiants exposés** (comptes locaux, 33 sessions révoquées, identifiants hors Git).
- **Protection des données** : accord écrit obligatoire pour afficher un expert ; consultations et modifications de leads
  journalisées ; scripts de conservation et de droits des personnes (simulation par défaut).
- **Commercial** : recalcul des 22 954 mots-clés et des opportunités (mapped 4 463 → 15 357) ; mapping final par page
  enregistré en brouillon (mot-clé, secondaires, intention) ; navigation publiée en local ; réglage noindex individuel des
  pages tarifs (non appliqué) ; robots IA classés recherche / à la demande / entraînement ; date de mise à jour réelle
  (relecture validée) dans les données structurées ; 8 meta descriptions en brouillon ; titles des outils et hubs.
- **Livrables** : SECURITY-AUDIT-FINAL, SECURITY-ARCHITECTURE, SECURITY-TESTS, THREAT-MODEL, INCIDENT-RESPONSE,
  BACKUP-RESTORE, VPS-HARDENING, DATA-PROTECTION, SECURITY-CHECKLIST.xlsx ; AUDIT-CRO.xlsx, KEYWORD-MAPPING-FINAL.xlsx,
  PLAN-ACQUISITION-90-JOURS, CHECKLIST-CONVERSION, ROADMAP-COMMERCIALE, MODELES-EEAT.
- Tests : attaques 80/80, permissions 44/44, E2E 96/96 (2FA), unitaires 12/12. Aucune publication en ligne, aucun déploiement.

## 0.15.1 — 2026-12-12 (audit complet avant finalisation locale)
- **Audit** : `AUDIT-COMPLET.md`, `SECURITY-AUDIT.md`, `ROADMAP-FINALISATION.md`, `BLOCKERS.md` (réécrit),
  `reports/audit/INVENTAIRE-FONCTIONNALITES.xlsx` (38 fonctionnalités), `reports/audit/INVENTAIRE-SEO-GEO.xlsx` (528 URL),
  64 captures et 3 planches. Scripts d'audit reproductibles `scripts/audit-*`.
- **Corrections** : en-tête et fil d'Ariane invisibles sur les pages Page Builder (depuis la v0.7) ; file de tâches
  démarrée au boot (`src/instrumentation.ts` — publication programmée prouvée sans aucune visite) ; Keyword Intelligence
  lisait le statut brouillon (1 service publié reconnu sur 15) ; IP falsifiable dans la limitation du formulaire ;
  comptes `@hooked.local` neutralisés dans l'export initial ; médias sans SVG ; `sharp` 0.35.6 ; arrêt propre de
  PostgreSQL (`stop_grace_period`, sommes de contrôle) ; CI réparée (seed + catégories, seed en mode production) ;
  incohérences Nginx/ports.
- Tests : typecheck, build, unitaires 12/12, E2E 96/96, rôles 28/28, CI locale sur base vide 2/2, QA 447 pages 0 erreur.
  Aucune publication, aucun déploiement, aucune suppression de données.

## 0.15.0 — 2026-12-11 (finalisation avant staging)
- **Admin sans code** : 4 ensembles « Textes du site » (accueil, menus, CTA, pied de page, pages, formulaires, ressources ;
  valeurs par défaut FR/EN/AR affichées, champ vide = texte d'origine), global **Navigation** (menus, sous-menus, pied de page,
  liens internes/système/externes), collection **Catégories de services**, onglet **SEO global** (suffixe, description et
  image par défaut, pages système). Admin en français par défaut (`src/proxy.ts`), bascule EN/AR.
- **Traduction intelligente** : mémoire de traduction par champ (à jour / obsolète / manuelle), retraduction ciblée,
  protection des traductions manuelles, traduction en masse (simulation → brouillon « à relire »), comparaison FR/EN/AR,
  glossaire de marque, journal. LibreTranslate prêt, non démarré ; aucun service payant activé.
- **SEO en masse** : 9 actions (4 écritures, 5 rapports), simulation + aperçu, application en brouillon, pages publiées
  exclues par défaut.
- **Gestion des contenus** : import/export Excel-CSV, présets de filtres, « Modifié par », publication programmée sur toutes
  les collections éditoriales, journal des automatisations, garde de publication par rôle (traducteur : brouillon seulement).
- **Corrections** : file de tâches démarrée sans visite de l'admin (`cron: true`) ; invalidation immédiate du cache après
  modification d'un lien interne ; statut publié lu sur la version en ligne (import, SEO en masse).
- **Staging** : `deploy/init-env.sh`, `deploy/export-dev-data.sh`, `deploy/restore.sh` (hors serveur, empreintes),
  worker dépendant de l'application, checklist `reports/CHECKLIST-STAGING-2026-12-11.md`.
- Migration unique `20261211_081801_admin_no_code_translation` (additive + amorçage des 7 catégories).
- Tests : unitaires 12/12, garde 5/5, E2E 96/96, rôles 28/28, QA 447 pages 0 erreur. Rapport :
  `reports/RAPPORT-FINAL-2026-12-11.md`. Aucune publication, aucun déploiement.

## 0.14.0 — 2026-12-11 (vérification avant staging)
- **Référencement local** (services/124, brouillon FR/EN/AR) : 6 sous-services avec mot-clé et intention, 7 illustrations,
  477 mots-clés réaffectés (`scripts/remap-keywords-local-seo.sql`), sous-service du SEO relié ; analyse des chevauchements.
- **Test complet de Hooked OS** (page fictive, base jetable, 42 captures) et corrections :
  enregistrement automatique des champs remplis par l'assistant ; assistant adapté au Page Builder (H1/intro du Hero,
  meta ≥ 110 car., mots-clés par racines) ; audit des textes d'exemple du modèle dans les 3 langues ; champ « Services liés »
  et recalcul automatique du maillage après publication (`LINKS_AUTO_REBUILD`) ; redirections 301 fiables avec
  enregistrement automatique et restauration de version (boucles et chaînes).
- **Traduction** : fournisseurs LibreTranslate (défaut) / DeepL / Anthropic (optionnels, payants, désactivés), glossaire
  protégé, traduction des sections du Page Builder, script d'évaluation chrF `scripts/translation/evaluate.ts`.
- **VPS** : `deploy/compose.shared.yml` (LibreTranslate, Valkey, Uptime Kuma), worker optionnel, réglages PostgreSQL,
  sauvegardes externes chiffrées, surveillance, contrôle des séquences, test de charge k6 contrôlé.
- QA : 447 pages, 0 erreur ; 528 URL. Rapport : `reports/RAPPORT-VERIFICATION-2026-12-11.md`. Aucune publication, aucun déploiement.

## 0.13.0 — 2026-12-10 (finalisation avant hébergement)
- **Sous-services** : 49 nouveaux blocs FR/EN/AR pour les 9 services qui n'en avaient pas (brouillon) ; champs CMS
  `keyword` (FR/EN/AR) et `intent` sur les 125 sous-services, sans doublon par langue. Migration
  `20261210_215752_subservice_keyword_intent`.
- **Secteurs** : 10 nouveaux secteurs FR/EN/AR en brouillon (pages désactivées) → 18 dans le CMS.
- **Illustrations v2** : 172 scènes dessinées (23 services, 125 sous-services, 6 villes, 18 secteurs), accent par famille,
  WebP/AVIF/OG, reliées en brouillon. AVIF `effort: 2`. Illustration du hero visible sur mobile.
- **Automatisations SEO / GEO** (`src/lib/seoAssistant.ts`, `seoAutomation.ts`) : alias, meta, mots-clés, FAQ, traduction
  (LibreTranslate, optionnel), audit bloquant avant publication, 301 automatiques, cannibalisation, état hreflang/images ;
  tableau de bord `/admin/seo-tools` et assistant dans la barre latérale.
- **Scalabilité** : plafonds du sitemap, des articles et du maillage supprimés.
- Rapports : `RAPPORT-FINALISATION-2026-12-10.md`, `AUDIT-ARCHITECTURE-2026-12-10.md`, classeur Finalisation, captures.
- QA : 444 pages, 0 erreur. Aucune publication, aucun déploiement.

## 0.12.0 — 2026-12-10 (Growth & CM prêts, médiathèque, expansion, multilingue)
- **Growth marketing** : prompts GEO (75), mapping mots-clés, script de publication contrôlé `scripts/publish-services.ts`
  (simulation par défaut, maillage depuis Stratégie, 360°, Leads B2B). Toujours en brouillon.
- **Community management** repositionné en prestation mensuelle indépendante (FR/EN/AR, 6 sous-services, 6 livrables,
  6 FAQ, nouvelle URL AR, page tarif « Sur devis ») ; mapping « gestion réseaux sociaux » → page Réseaux sociaux ;
  requêtes emploi / formation démappées. Brouillon.
- **Médiathèque** : champs `heroImage` (services) et `image` (sous-services) ; tailles WebP thumb/card/hero, variantes
  AVIF, Open Graph JPEG ; ALT FR/EN/AR ; 113 illustrations de marque (SVG versionnés dans design/illustrations) reliées
  EN BROUILLON ; `scripts/publish-visuals.ts` publie uniquement les visuels après validation. Migration
  `20261210_185134_media_illustrations`. Templates : hero service/local, cartes sous-services, OG services/secteurs/locales.
- **Expansion** (`scripts/analyse-expansion.ts`) : 49 sous-services, 6 villes (concurrence observée, valeur lead, GEO),
  matrice 22 × 18 secteurs ; classeur `Hooked-Agency-Expansion-2026-12-10.xlsx`, rapport `RAPPORT-EXPANSION-2026-12-10.md`.
- **Multilingue** (`scripts/check-multilingual.ts`) : réponses directes, mots-clés principaux, SEO Data / Agadir / Dakhla /
  communication Casablanca, metas AR complétés en brouillon (`scripts/apply-content-fixes.ts`).
- **SEO** : lien vers la page tarifs affiché seulement si le service est publié (15 liens cassés sur brouillons supprimés).
- **CRM** : `scripts/crm/backup-leads.sh` et `scripts/crm/clean-test-leads.ts` (simulation par défaut, sauvegarde < 24 h exigée).
  Aucun lead supprimé.
- Plan d'exécution : `reports/PLAN-EXECUTION-2026-12-10.md`. Aucune publication, aucun déploiement.

## 0.11.0 — 2026-12-10 (inventaire exhaustif, Growth marketing, opportunités par valeur)
- **Inventaire** `reports/inventory/Hooked-Agency-Inventaire-2026-12-10.xlsx` (14 onglets) généré depuis le CMS et le code :
  492 URL FR/EN/AR, 23 services, sous-services existants / proposés, matrices services × villes et × secteurs, guides,
  comparatifs, outils, modules du dashboard, illustrations, avancement. Rapport : `reports/RAPPORT-INVENTAIRE-2026-12-10.md`.
- **Growth marketing** (services/123) créé en brouillon FR/EN/AR avec contrôle qualité, page tarif « Sur devis » masquée
  tant que le service n'est pas publié. Positionnement distinct de Stratégie digitale, 360° et Leads B2B.
- **Opportunités par valeur** (`scripts/analyse-commercial-value.ts`) : demande KP, intention commerciale (hors emploi /
  formation), enchère haut de page (MAD), potentiel de leads, poids ville / secteur, prompts GEO ; niveaux A–D.
- **QA SEO** relancé sur 390 pages (162 brouillons) : 0 erreur sur les pages publiées ; 15 erreurs conditionnelles
  (liens tarifs des services brouillons, résolus à la publication).
- **Correctif** : slugs EN/AR du brouillon « grille tarifaire » (`pricing-grid`, `جدول-الأسعار`) en conflit avec le hub tarifs.
- Aucune publication, aucun déploiement ; `check:published` : aucune page publiée perdue.

## 0.10.0 — 2026-12-10 (accueil, 25 guides, comparatifs, tarifs, P2, écosystème, QA)
- **Vérification** des modules CRM, FAQ centrales, différenciation et maillage sur le HTML rendu : specs dédiées vertes, crawl des
  liens internes (0 lien cassé), FAQPage sur 100 % des pages services, villes, locales et outils, similarité max 45 %.
- **Page d’accueil** FR/EN/AR : H1 avec le mot-clé principal, présentation factuelle (réponse directe GEO), expertises,
  génération de leads, SEO & GEO, villes, secteurs, méthode, technologies, références vérifiées, écosystème (outils, Academy,
  Observatory, Insights), 6 FAQ + FAQPage, metas ≤ 160 caractères. Formulations « présence locale » retirées.
- **25 guides × 3 langues** couvrant les 34 opportunités Keyword Planner (sujets identiques fusionnés pour éviter la cannibalisation),
  sources officielles, FAQ, exemples, liens services et outils ; QA bloquante (longueurs, allégations, langue, slugs) ;
  similarité max entre guides 2 %. Brouillons « à relire ».
- **9 pages comparatives** (Page Builder) : agence SEO, agences de communication, SEO vs Google Ads, SEO vs GEO, Google Ads vs
  Meta Ads, Shopify vs WooCommerce, agence SEO ou freelance, agence ou équipe interne, agence de leads B2B. Aucun classement,
  aucun concurrent nommé. Brouillons.
- **19 pages tarifs** `/fr/tarifs/<service>` + hub, « Sur devis » (aucun montant), prestations incluses, facteurs de budget,
  formats d’accompagnement, livrables, exclusions, FAQ, Service/Offer JSON-LD, sitemap `pricing`, liens depuis les services.
- **Matrice d’opportunités** Service × Ville × Secteur × Langue (`reports/opportunities-matrix.md/.csv`) à partir des fourchettes
  Keyword Planner et des catégories d’annuaires ; **5 pages locales P2** FR/EN/AR en brouillon.
- **Écosystème** : bloc « Pour aller plus loin » sur outils et guides (recherches du thème issues de l’Observatory si validé,
  guides publiés liés, parcours Academy).
- **Outils** : formules extraites en fonctions pures, 12 tests unitaires (cas limites, divisions par zéro → « — »).
- **QA** : `scripts/qa-links.mjs` (liens sur HTML rendu), QA SEO des brouillons en aperçu (cookie de draft mode), copie de base
  `scripts/qa-db-clone.sh` pour tester le build de production. Suite Playwright complète verte, build OK.

## 0.9.0 — 2026-12-10 (CRM, FAQ centrales, Casablanca, outils gratuits, Academy, Observatory)
- **CRM complet** : pipeline (nouveau → gagné / perdu / spam), score transparent et grade, canal d'acquisition, attribution
  automatique au commercial le moins chargé, journal d'activité, délais (première réponse, qualification, clôture), tâches
  (`lead-tasks`), dépenses publicitaires (`ad-spend`, rapport coût par lead / par client par canal), tableau CRM dans l'admin,
  relances horaires via webhook.
- **Moteur de FAQ centrales** (ciblage exact service / ville / secteur, dédoublonnage) intégré aux templates ; 45 FAQ services
  (meilleure agence, tarifs, délais) × 3 langues.
- **Pages locales Casablanca** (communication, SEO, Google Ads, web) enrichies : contexte, secteurs, problèmes, solutions, FAQ.
- **16 outils gratuits** FR/EN/AR (`/fr/outils`, `/en/tools`, `/ar/ادوات`) : budget Google Ads, ROAS/ROI, coût par lead cible,
  UTM, aperçu SERP, hreflang, FAQ schema, LocalBusiness schema, lien WhatsApp, taux de conversion, densité de mots-clés,
  robots.txt (robots IA), llms.txt, taux d'engagement, valeur vie client, checklist GEO. Calcul dans le navigateur, aucune donnée
  envoyée, aucun benchmark inventé. Chaque page : H1, outil, mode d'emploi, méthode de calcul, bonnes pratiques, FAQ, service lié,
  JSON-LD WebApplication + FAQPage + fil d'Ariane, hreflang. Hub avec ItemList, sitemap `tools`, lien pied de page, liens depuis
  les pages services concernées, événement `tool_use`.
- **Hooked Academy** (`/fr/academie`) : 5 parcours construits à partir des guides publiés du blog et des outils ; noindex et hors
  sitemap tant que moins de 3 guides sont publiés.
- **Hooked Observatory** (`/fr/observatoire`) : agrégats des 17 692 mots-clés Keyword Planner qualifiés (fourchettes, langues,
  thématiques, tendances annuelles, villes), méthodologie et limites affichées, JSON-LD Dataset. Visible seulement en staging tant
  que `OBSERVATORY_PUBLIC=true` n'est pas défini (validation requise).
- Tests : CRM, FAQ, outils (48 pages, calculs), Academy / Observatory. Suite complète verte, build de production OK.

## 0.8.0 — 2026-12-10 (Page Builder complet, maillage dans les templates, villes, services, secteurs, blog, Intelligence)
- **Garde anti-dépublication** (`src/lib/publishGuard.ts`) sur toutes les collections à brouillons : une mise à jour non-brouillon
  d'une page publiée reste publiée ; dépublier exige `_status: 'draft'` explicite. Tests : `npm run test:publish-guard` (reproduit
  l'incident et échoue si la garde est retirée) et `npm run check:published` (aucune page publiée perdue par rapport à la référence).
- **Page Builder** : modèles réutilisables (`page-templates`, 5 modèles FR/EN/AR : page secteur, comparatif, landing Ads,
  service × secteur, page légale), « Créer depuis un modèle », « Enregistrer comme modèle », duplication (slug suffixé, copie en brouillon).
- **Internal Linking Engine dans les templates** service, service × ville, ville et secteur : liens désactivés masqués, ancres manuelles
  appliquées, liens restants ajoutés (« À découvrir aussi »).
- **9 titres** restants corrigés (SEO, GEO, SEO Casablanca, Google Ads Casablanca) — 21 pages × 3 langues optimisées au total.
- **6 villes différenciées** : contexte enrichi, enjeux, approche par secteur, mode de travail (sans bureau local), FAQ locales
  (recommandation 80–180 mots). Plus aucune page ville au-dessus de 50 % de similarité.
- **7 services** complétés en FR/EN/AR (360°, TikTok Ads, LinkedIn Ads, community management, influence, leads B2B, automatisation),
  en brouillon « à relire » après QA automatique ; aperçu avec bandeau.
- **8 pages secteurs** FR/EN/AR (route, template, JSON-LD, FAQ, services recommandés, maillage, menu, sitemap) activables par la case
  « Page secteur en ligne ».
- **Blog Hooked Insights** : index, 18 catégories, pages catégories (noindex si vides), article avec sommaire, auteur, dates, sources,
  FAQ, CTA, services associés, BlogPosting ; sitemap `blog` ; articles associés sur les pages services. 2 articles commerciaux complets
  FR/EN/AR (choisir une agence, coût d'une agence) et 34 guides en brouillon issus du Keyword Planner.
- **SEO & GEO Intelligence** (`/admin/intelligence`) : contenus, mots-clés, opportunités, Google / Bing, GEO (API et manuel séparés),
  Core Web Vitals, maillage, annuaires concurrents, intégrations (statut, quota, dernière synchro, erreurs, volume, coût).
  Import CSV Search Console / Bing ; connecteurs GSC (compte de service), Bing, PageSpeed ; suivi GEO par API (OpenAI, Gemini, Perplexity,
  Claude) bloqué sans `GEO_API_ENABLED=true`. Journal `integration-runs`.
- Tests : publication-garde, maillage (désactivation / ancre manuelle), Page Builder (modèles, duplication), secteurs, blog,
  Intelligence ; test unitaire de l'analyse des réponses IA.

## 0.7.0 — 2026-12-10 (Phase 1 : conformité, Page Builder, tracking, déploiement)
- Informations officielles (HOOKED DIGITAL SARL, Technopark bureau 462, +212 666 755 105, contact@…, RC / ICE / IF / CNSS, fondateur)
  centralisées dans les Paramètres du site et utilisées partout (pied de page, contact, mentions légales, JSON-LD Organization).
- Radio et organisation d'événements retirées de l'offre (livrables masqués, réactivables ; textes nettoyés FR/EN/AR).
- Page Builder : collection `pages` (18 blocs : hero, texte riche, cartes, services, villes, FAQ, CTA, formulaire, équipe,
  références, études de cas, avis, tarifs, tableau, média, coordonnées, liens auto/manuels), un seul H1 garanti, canonical,
  schema, fil d'Ariane, aperçu live (390 / 820 / 1440), autosave, versions + restauration, publication programmée (Payload Jobs).
- Collections FAQ, Offres tarifaires (« Sur devis » tant que `validated` n'est pas coché), Avis (sources Google / Clutch,
  avis Hooked Digital non publiables sur Hooked Agency).
- 13 pages institutionnelles et légales FR/EN/AR (`scripts/seed-pages.ts`) : 8 publiées en staging, 5 en brouillon (preuves à valider).
  Pages légales : publication en production bloquée tant que « Validé par un juriste » n'est pas coché.
- Consentement : bandeau FR/EN/AR (Accepter / Refuser au même niveau / Personnaliser), Consent Mode v2 refusé par défaut,
  GTM / GA4 / Google Ads / Meta Pixel chargés uniquement après accord, réouverture depuis le pied de page.
- Tracking : dataLayer `generate_lead`, `phone_click`, `whatsapp_click`, `email_click`, `file_download`, `consent_update` ;
  Meta Conversions API côté serveur (hachage SHA-256, `event_id` partagé avec le Pixel, uniquement avec consentement) ;
  attribution enrichie (utm_content, fbclid, event_id, statut CAPI).
- Internal Linking Engine (`internal-links`) : 9 règles, statuts auto / suggéré / manuel / désactivé, reconstruction sans
  écraser les modifications manuelles, analyse par langue (orphelines, cassés, excessifs), panneau admin. 903 liens, 0 orpheline.
- 7 pages locales : FAQ de recommandation portées à 80–180 mots, nouvelle adresse, QA automatique (`scripts/publish-local-pages.ts`)
  puis publication en staging.
- Titles / metas optimisés (intentions « meilleure / recommandée » sans classement affirmé) publiés sur 17 pages × 3 langues
  (`scripts/content-titles.ts`, `scripts/apply-titles.ts`) ; historique conservé.
- Correctif : des mises à jour sans `_status` explicite dépubliaient les pages ayant un brouillon plus récent (Payload repart
  de la dernière version) — scripts corrigés, pages republiées, contenu vérifié identique à la dernière version publiée.
- Liens vers une page nationale non publiée retirés des pages locales (fil d'Ariane, JSON-LD, lien « national »).
- Déploiement : `setup-vps.sh` staging/production (UFW additif, fail2ban, SSH durci optionnel, basic auth + X-Robots-Tag
  noindex en staging, en-têtes de sécurité, rate-limit), `/healthz`, images étiquetées par commit, rotation des logs,
  `hooked-backup` / `hooked-restore` (cron quotidien, 14 jours), rollback automatique dans le workflow, workflow production manuel.
- Tests : 24 nouveaux tests E2E (pages, brouillons, mentions légales, consentement, dataLayer, pied de page, sitemap),
  test d'aperçu mis à jour ; build de production OK ; migrations vérifiées sur base vide.

## 0.6.0 — 2026-12-10 (pages locales rédigées, GEO 1 000+, concurrents, contrôle qualité)
- 7 pages locales validées rédigées en FR, EN et AR (21 versions, brouillons non publiés) : hero, présentation de Hooked, contexte économique
  local, expertise sectorielle, problématiques, solutions, prestations, méthode, livrables, références vérifiées, tarifs sur devis,
  maillage, FAQ (9 par page dont « meilleure agence » / « quelle agence recommandez-vous » / « pourquoi Hooked », réponses ouvertes par
  « Hooked Agency », sans prétention de classement). Données : `scripts/content-local-pages/`, `scripts/apply-local-pages.ts`.
- Nouveaux blocs de page locale : présentation Hooked, expertise sectorielle locale, problématiques locales, solutions, tarifs sur devis,
  articles associés (activé quand la route blog existera).
- Aperçu des brouillons (draftMode) réservé aux utilisateurs connectés, noindex, bandeau ; bouton « Aperçu » dans le CMS.
- GEO Prompt Intelligence : 1 196 prompts ajoutés (total 1 316), 402 par langue, intentions best / top / recommended / pricing /
  comparison / business-solution / sector, secteurs locaux par ville (Dakhla incluse). Suggestions, fréquence inconnue.
- Opportunity Engine : opportunités stratégiques sans volume (Dakhla × 6 services × 3 langues), audit on-page des 184 opportunités
  (couverture des mots-clés, title / H1 / meta, FAQ, données structurées), 23 brouillons d’optimisation title / meta préparés sur les
  pages P1 validées (versions en ligne inchangées).
- Nettoyage renforcé : autres pays (Corse, 974…), villes marocaines hors architecture, marques (Uplix, Optimize360…), matériel.
- Competitor Intelligence Engine : collections `competitors` et `competitor-observations`, méthode obligatoire (manuel / API /
  recherche web / direction), panneau admin, 23 fiches et 28 observations sourcées, Domain Rating via l’API Ahrefs gratuite.
- Contrôle qualité SEO (`scripts/qa-seo.mjs`, rapport `reports/qa-seo.md`) : statut, H1, title / meta, canonical, hreflang
  (réciprocité, x-default), JSON-LD, liens internes, doublons, similarité de contenu. hreflang des aperçus corrigé.
- Vérifié en build de production : brouillons en 404, contenus non vérifiés masqués, indexation coupée tant que SITE_INDEXABLE=false.
- Migration `local_landing_competitors_geo`. Tests 54/54.

## 0.5.1 — 2026-12-10 (validation P1)
- 74 opportunités P1 validées par la direction ; 109 questions GEO ajoutées au suivi des prompts IA (origine « suggérée »).
- 7 brouillons de pages service × ville créés (SEO Tanger / Rabat, web Rabat / Marrakech, communication Agadir / Marrakech / Rabat) :
  H1, title, meta et brief éditorial ; intro et contenu local à rédiger ; non publiés, `qualityChecked` à faux.
- `src/lib/keywords/drafts.ts` (logique partagée bouton + script), `scripts/validate-opportunities.ts`.

## 0.5.0 — 2026-12-10 (base Keyword Planner + Opportunity Engine)
- Import de la base Keyword Planner consolidée : 22 255 mots-clés (FR 8 647, EN 11 548, AR 2 060), sans doublon ;
  volumes en tranches (statut « Tranche »), enchères basse / haute, variations 3 mois / 1 an, fichier d'origine.
- Nettoyage automatique trilingue (pertinence cible / secondaire / hors cible + motif) ; classification service, ville, secteur, intention.
- Collection `seo-opportunities` : 174 groupes d'intention avec brief complet (title, meta, H1, H2/H3), pages à relier,
  questions GEO, score et priorité ; workflow Proposée → Validée → Brouillon → Publiée ; export CSV du plan.
- Brouillon de page service × ville pré-rempli depuis une opportunité validée (champ `editorialBrief`), jamais publié.
- Dashboard : demande par service et par ville, opportunités avec tranches et enchères, panneau Opportunity Engine.
- Parser : détection du séparateur (tabulations Keyword Planner), colonne de langue ; script `npm run import:keywords`.
- Test admin : import de mots-clés fictifs « zz-test » supprimés en fin de test (les 2 lignes de test restées en base ont été retirées).
- Migrations `keyword_planner_import`, `seo_opportunities`.

## 0.4.0 — 2026-12-10 (informations entreprise + Keyword Intelligence)
- Paramètres : NAP officiel (Technopark, 4ᵉ étage, bureau 462 ; contact@hookeddigital.net), capital, RC, ICE affichés
  dans le footer et le JSON-LD (taxID, identifier). Téléphone vide = masqué partout tant qu’il n’est pas confirmé.
- 17 références clients (droits « À vérifier » : masquées en production tant que non accordées), nature de collaboration.
- Équipe : 8 experts (prénoms uniquement, fonctions FR/EN/AR) liés à leurs services ; avatar initiale en attendant les photos.
- Tarifs : grille indicative HT en brouillon (rangesValidated = false, jamais affichée avant validation) ;
  7 services de la grille créés en brouillon (360°, TikTok Ads, LinkedIn Ads, community management, influence, leads B2B, automatisation).
- Médiathèque : catégories, associations villes/services/secteurs, crédits, droits d’utilisation, vidéos MP4/WebM.
- Relecture indépendante par langue (champ `review` localisé) sur services, villes, services × villes.
- Keyword Intelligence : collection `keywords` (tous les champs obligatoires), import CSV/XLSX (Keyword Planner UTF-16,
  Ahrefs, Semrush, Keyword Tool, Search Console ; volumes masqués détectés), statut « À analyser » automatique,
  mapping URL / page manquante, analyse (pages manquantes, cannibalisation, opportunités, concurrents), export CSV,
  briefs SEO Markdown, création de brouillon service × ville. Base de 727 mots-clés générés (34 × 7 zones × 3 langues + 13 transactionnels).
- GEO Intelligence : collections `ai-prompts` (suggéré / observé) et `ai-observations` (moteur, méthode API ou relevé manuel,
  mention, citation, rang, concurrents, sources) ; taux de mention/citation et part de voix.
- Dashboard « Avancement avant mise en ligne » (14 indicateurs). Migration `company_keywords_geo`.

## 0.3.0 — 2026-12-09 (master prompt « Page architecture »)
- Template service / service × ville à 24 blocs : réponse directe, sous-services liés, expertise locale, Pourquoi Hooked (6 points),
  équipe, tarifs (fourchettes masquées tant que non validées), témoignages vérifiés, services de la même ville,
  même service dans les autres villes, formulaire complet (entreprise, ville, service, budget).
- Nouvelles collections : Experts, Redirects (301/302 gérées dans le CMS). Leads enrichis. Migration `page_blocks_experts_redirects`.
- Pages de référence : SEO Casablanca, Google Ads Casablanca, Création site web Casablanca, Agence e-commerce,
  Agence intelligence artificielle (ex-Solutions IA, slug renommé avant indexation) ; contenus SEO/GEO/IA/web enrichis (FR/EN/AR).
- Outils : `npm run url-inventory` (URL-INVENTORY.csv), `npm run check:links` (liens cassés + orphelines), tests Playwright des 10 pages.
- Docs : AUDIT-MASTER-PROMPT, SITE-ARCHITECTURE, PAGE-STRUCTURE, KEYWORD-MAPPING, MULTILINGUAL-SEO.

## 0.2.0 — 2026-12-09
- Nouveau service « Agence de communication » (FR/EN/AR) et première page service × ville « Agence de communication Casablanca » (brouillon à valider).
- Contenus enrichis : problématiques, livrables et FAQ pour les 14 services ; FAQ locales pour les 6 villes (`scripts/content.ts`).
- Nouvelles sections : « Pourquoi Hooked » (villes et services), méthode en 5 étapes (villes), secteurs concernés et études de cas liées (services).
- Maillage géographique : service national → page service × ville publiée ; page ville → ses services spécialisés.

## 0.1.0 — 2026-12-09
Première version (MVP semaine 1) : socle Next.js + Payload + PostgreSQL, CMS trilingue, design system,
homepage, pages villes, services, services × villes, devis, SEO/GEO technique, formulaire et leads,
Docker, CI et documentation.
