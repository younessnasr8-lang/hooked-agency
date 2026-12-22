# Suivi global — Hooked Agency (mis à jour le 19/12/2026 — production et staging `b200eda` ; reprise : RESUME.md)

Statuts : ✅ fait et testé · 🟡 prêt, déploiement en attente · 🔵 en cours · ⏳ à faire · ⛔ bloqué (cause indiquée)
« Agent » = agent Hooked AI OS qui prendra le suivi récurrent une fois activé (aucun agent n'est encore actif en production).

| Lot | Tâche | Prio | Statut | Agent | Dépendances | Résultat / preuve | Blocage | Prochaine action |
|---|---|---|---|---|---|---|---|---|
| Lancement | Production en ligne | P0 | ✅ | Security & Dev | — | hookeddigitalagency.com : HTTPS, index, follow, canonical OK (13/12 11:20) | — | Search Console, GBP (direction) |
| Lancement | Mise en production v0.22 + v0.23 + v0.24 | P0 | ✅ | Security & Dev | staging | 14/12 14:17 : d402cab → 2e85395 par `prod-quick.sh update` ; sauvegardes `avant-v024-complet-20261214-1417.dump` + volumes media et proofs ; 3 migrations additives ; 15 tables identiques à la sauvegarde (mots-clés 23 154, médias 181, clients 17, utilisateurs 2, leads 0) ; `verify-release production` OK ; E2E publics en lecture seule 71/72 desktop et 39/40 mobile (seul échec attendu : Observatory non publié en production) | — | — |
| Sécurité | 2FA de production : code refusé | P0 | ✅ | Security & Dev | — | Cause : secret TOTP chiffré avec la clé du staging (copie `sync`) ; rechiffré avec la clé de production le 13/12 21:35, sans réenrôlement ; vérifié lisible après déploiement | Anciens codes de secours inutilisables | Direction : se connecter sur os.… puis Security Center → nouveaux codes de secours |
| Hooked OS | Sous-domaine os.hookeddigitalagency.com | P0 | ✅ | Security & Dev | DNS A (fait) | Certificat Let's Encrypt (14/03/2027) ; /login 200 ; pages publiques → site (308) ; robots Disallow, noindex, CSP sans balise ; API privées 403 ; anciennes URL /admin → os (307, `prod-quick.sh admin-redirect off` pour annuler) ; staging : E2E connexion + 2FA réelle, 14 modules, desktop et mobile 6/6 | — | Confirmation de connexion par la direction |
| Sécurité | API publique : brouillons et références non vérifiées | P0 | ✅ | Security & Dev | — | Avant : /api/clients listait les références non vérifiées, ?draft=true les brouillons ; après : 0 non vérifiée, 0 brouillon pour un anonyme | — | — |
| Stabilité | Saturation mémoire (Couverture, Mots-clés) | P0 | ✅ | Security & Dev | — | Serveur redémarré par `heap out of memory` ; requêtes SQL agrégées : matrice identique (228 cellules, 0 différence) | — | Surveiller la mémoire |
| Stabilité | Fuite mémoire de la tâche d'indexation quotidienne (arrêts toutes les ~2 h 10 depuis le 13/12) | P0 | ✅ prod 73de10c | Security & Dev | — | Cause : chaînes extraites retenant le HTML de ~625 pages ; profil d'allocation en staging ; correctif `detach` ; tâche n° 98 terminée le 19/12 09:20 (620 URL), pic 560 Mio puis 283 Mio, 0 redémarrage | — | Vérifier l'exécution du 20/12 04:40 |
| Lot 20 | Phase 1 : liens EN/AR (31 → 0), CTA IA, 11 meta descriptions, flèches RTL, plein écran mobile, cache, LCP mesurable ; carrousels sur 13 pages locales | P0 | ✅ prod 73de10c (19/12) | Technical SEO | — | Sauvegardes restaurées à l'essai ; signature SEO identique ; E2E 85/85 et 51/51 ; leads 1 → 1 ; LCP = H1 en production | — | PSI 19/12 : Performances 100 mobile et ordinateur ; Accessibilité 93 à examiner |
| Lot 20 | Articles de l'accueil : cartes cliquables (vrai lien), 3 derniers articles par langue, CTA blog ; blog et services alignés | P1 | ✅ prod b200eda (19/12) | CRO | — | Destinations 200 FR/EN/AR ; E2E 89/89 et 55/55 ; PSI 100/100 | 1 article publié par langue | Validation éditoriale des brouillons (lot 9) |
| Lot 20 | Phases 2 et 3 : SEO/GEO multilingue, tableau de bord par langue dans Hooked OS | P0 | ⛔ | Analytics & BI + Translation | Search Console | Audit : champs SEO complets FR/EN/AR ; search_performance vide | Search Console non branché ; Keyword Planner à exporter | Direction : déposer la clé du compte de service sur le serveur |
| Tracking | Marketing, Tracking & Scripts en production | P0 | ✅ | Analytics & BI | identifiants | 13 intégrations, 16 événements ; GTM-PQ3D5HD2 actif (conteneur publié vide : aucun envoi) ; Consent Mode refusé par défaut ; GA4, Ads, Meta, TikTok, LinkedIn, UET, Clarity désactivées (identifiants absents) | Identifiants et jetons des plateformes | Direction : configurer les balises dans GTM, saisir les identifiants dans Hooked OS |
| Maillage | Audit du maillage interne (phase 1) | P0 | ✅ | Internal Linking | — | Crawl de production du 14/12 : 453 pages, profondeur ≤ 2, 0 orpheline, 0 erreur hreflang ; 453 liens vers une 404 (Observatory), 2 052 vers des pages noindex (Insights, Academy), 1 guide inatteignable ; services d'IA, stratégie et développement sous-maillés (4 à 8 liens entrants contre 35 à 44 pour SEO, Ads et Data). reports/AUDIT-MAILLAGE-2026-12-14.md | — | Correctif en production sur accord ; liste des 77 familles à valider |
| Phase 2 | Lot 4 : 39 services de l’architecture 77 (FR/EN/AR), méga-menu 43 / 34 | P0 | ✅ prod 46959c6 | Content Authority + Internal Linking | liste approuvée du 15/12 | Production 15/12 20:01 : 77 services publiés (231 URL), 43 au menu, 34 hors menu ; 79 URL conformes ; 0 écriture au second passage ; E2E 73/73 et 39/39 ; 0 lead ; 127 mots-clés rattachés, 255 variantes à mesurer, +1 950 prompts GEO | — | Lot 5 |
| Phase 2 | Lot 5 : hubs Mohammedia et Fès, tarifs par slug (+8 pages), secteurs reliés, réexamen multicritère de la couverture | P0 | ✅ prod 0eec13b | Local SEO Expansion + CRO | lot 4 | Production 15/12 22:56 : 8 villes publiées, 29 pages tarifs (87 URL au sitemap), 17 secteurs reliés, 616 combinaisons locales documentées ; 11 URL conformes ; E2E 73/73 et 39/39 ; 0 lead | Réexamen trop généreux (non mesuré compté comme demande) : recalculé au lot 6 | Lot 6 |
| Phase 2 | Lots 6 et 7 : couverture v2 fondée sur des preuves (règles modifiables dans Hooked OS, « à mesurer », cannibalisation démontrée), réexamen consigné, publication verrouillée, audit des 693 combinaisons par langue, lien tarifs, CI à codes réels | P0 | ✅ prod b34d327 | Local SEO Expansion + Technical SEO | lot 5 | Production 16/12 09:09 : migration additive, réexamen idempotent (7 justifiées, 510 à mesurer, 0 rétrogradation) ; candidats générés exclus ; 4 pages du lot 6 refusées par le contrôle (aucune demande locale observée), contenu conservé ; 0 page dépubliée ; crawl 582 pages ; exports 693 uniques ; E2E 73/73 et 39/39 ; leads 1 → 1 | Search Console, relevés IA, inspection Google et concurrence locale non mesurés | Revue humaine des 4 pages ; lot 8 |
| Phase 2 | Lot 8 : couverture des mots-clés vérifiée dans le HTML rendu par langue (693), file de recherche (573 combinaisons, candidats non comptés), services stratégiques jamais exclus faute de données, audit du maillage rendu, contrôle de déploiement renforcé ; correctif 8ba2fd7 (loading.tsx global retiré : contenu servi masqué aux robots) | P0 | ✅ prod 8ba2fd7 (16/12 12:05) | Keyword Intelligence + Internal Linking | lots 6 et 7 | Prod : 99 ciblages vérifiés, 533 à mesurer, CSV 693 ; E2E lecture seule 74/74 et 40/40 ; leads 1 → 1 ; robots : H1 servi hors bloc masqué | Volumes locaux à mesurer (Keyword Planner, import manuel) ; 4 pages du lot 6 en attente de décision humaine | Lots 13 à 15 |
| Phase 2 | Lot 13 : méga-menu Ressources (rubriques publiées et non vides seulement), page de présentation Hooked Academy indexable (existant et prévu distingués, aucune formation ni certification inventée), maillage bidirectionnel (chaînes commerciales, relations inverses, secteurs → villes), SEO/GEO de l'Academy (candidats non mesurés documentés) | P1 | ✅ prod e76cb4c (16/12 15:05) | Content + Internal Linking | lot 8 | Staging : CI 0, E2E 81/81 et 44/44 ; segments de chaîne 8/8 ; secteur ↔ ville 0 → 48/48 par langue ; service ↔ service dans les deux sens 795 → 1139 ; 0 lien cassé, 0 orpheline, profondeur ≤ 3. Prod : verify-release OK, robots servis sans bloc masqué, E2E 74/75 et 40/41 (test « écosystème » obsolète, corrigé) ; leads 1 → 1 | Mesurer les requêtes de formation ; service ↔ secteur à renforcer (19/963 dans les deux sens) | Lots 15 et 16 |
| Phase 2 | Lot 18, phase 7 (anticipée) : maillage service ↔ secteur bidirectionnel (secteurs cliquables sur les pages services ; page secteur reprenant les services qui la citent dans le CMS) | P1 | ✅ prod b77beb3 (16/12) | Internal Linking | — | Staging : CI 0, E2E 84/84 et 47/47, OS 6/6 au second passage (premier passage : délai dépassé sous charge, code identique), crawl 687 pages. Service ↔ secteur dans les deux sens : 19 → 963/963 ; secteur → service : 213 → 471/471 ; 0 lien cassé, 0 orpheline. Prod : signature SEO identique, E2E 78/78 et 44/44, leads 1 → 1 | — | 1 segment de chaîne de services encore à sens unique |
| Phase 2 | Lot 17 : avis Google simplifiés en lecture seule (note et nombre officiels, avis d'origine, synchro quotidienne et manuelle, accueil et services, attribution, ordre et visibilité dans Hooked OS, FR/EN/AR) | P1 | ✅ prod 14a13dc (16/12 17:00), synchro coupée | Authority & Proof | approbation Google | Staging : CI 0, E2E 6/6, 83/83, 46/46, verify-release (contrôles avis). Prod : 2 migrations, signature SEO identique (13 pages), API 403, E2E 77/77 et 43/43, leads 1 → 1 | Accès API Google (ticket en attente) | Poser GBP_* et GBP_SYNC_ENABLED=true après approbation |
| Phase 2 | Lot 18 : écosystème Autorité & Preuves (Drive, Portfolio, preuves, études de cas, YouTube, distribution, matrice) | P1 | 🟡 socle ✅ prod fff2eed, distribution + matrice + captures ✅ prod e9c4550, portfolio 8 catégories ✅ prod ea7a26a (17/12) ; 31 projets réels proposés, en attente de validation : droits de publication, Portfolio, vidéos YouTube, inventaire Drive, distribution contextuelle | Authority & Proof | compte de service Drive à créer | Staging : CI 0, E2E 84/84, 47/47, OS 6/6 ; rendu vérifié avec un projet et une playlist temporaires (supprimés). Prod : migration additive, signature SEO identique, 183/183 médias autorisés, 25 fichiers au hasard en 200, API Drive 403, portfolio et vidéos vides, E2E 78/78 et 44/44, leads 1 → 1 | Compte de service Drive (authentification Google), URL de la chaîne et des vidéos YouTube, validation des droits projet par projet ; contenus santé privés | docs/GOOGLE-DRIVE.md |
| Phase 2 | Lot 15 : médiathèque : doublons refusés, SVG assainis, JPEG/PNG → WebP selon réglages, alt FR/EN/AR générés sans écraser le manuel, alt contextuel, tableau de bord /admin/media-optimization, optimisation en masse sans réécriture | P1 | ✅ prod fe66335 (16/12 16:20) | Technical SEO | lot 16 | Staging : CI 0, E2E 6/6, 83/83, 46/46, recette des 9 critères ✔. Prod : sauvegardes base + volume médias, URL identiques, 4 alt complétés, E2E 77/77 et 43/43, leads 1 → 1. Rapport reports/MEDIATHEQUE-AVANT-APRES.md | Médias n° 448 (fichier absent) et 449/450 (doublon) : action humaine | — |
| Phase 2 | Lot 16 : arabe : blog « مدونة هوكد » (Hooked Insights conservé en FR et EN, suffixe des titres d'articles localisé), typographie arabe (pas d'espacement de lettres ni de capitales forcées, interlignage, taille de lecture, isolement LTR) | P1 | ✅ prod 0a77edb (16/12 15:20) | Translation & Multilingual | lot 13 | Staging : CI 0, E2E 83/83 et 46/46 (tests arabes ajoutés). Prod : verify-release OK, E2E 77/77 et 43/43, leads 1 → 1 | Relecture arabophone humaine des textes de l'Academy | — |
| Phase 2 | Lot 3 : maillage par les modèles (secteurs des villes, ville des pages locales, tarifs, BTP) | P0 | ✅ prod 3ed8bbe | Internal Linking | — | Crawl du 15/12 14:57 (435 pages, toutes en 200) : liens contextuels 20 890 → 21 490 ; pages faibles 69 → 36 (tarifs 33 → 0) ; mentions non liées 591 → 144 ; 0 orpheline ; profondeur ≤ 2 ; E2E 73/73 et 39/39 ; 0 lead | — | Lot 4 (services) ; lot 6 (Notre agence, Expertises : 0 lien contextuel entrant) |
| Phase 2 | Lots 1 et 2 : 13 pages locales, BTP, méga-menu ; registre des décisions de couverture | P0 | ✅ prod ea6847f | Local SEO Expansion | — | Pages locales publiées : 32 ; 196 combinaisons documentées (3 en préparation, 124 consolidées, 69 différées), 0 non documentée | — | Lot 5 : réexamen |
| Maillage | Liens vers des hubs non publiés | P0 | ✅ prod a1a64f8 | Technical SEO | — | Crawl après : 0 lien vers une 404 (456 avant), 0 vers noindex (2 052 avant), 0 cassé, 0 page inatteignable | — | — |
| Maillage | Outils toujours liés depuis l'accueil (régression de a1a64f8) | P1 | ✅ prod a476971 | Technical SEO | — | Bloc des outils sur l'accueil FR/EN/AR (hub + 8 outils) ; tests 71 + 39, aucun échec | — | — |
| Maillage | Guide « Choisir une agence SEO » | P1 | ✅ prod | Internal Linking | — | Lien 404 remplacé (service 360°) ; lié depuis Agence SEO et Agence GEO (FR/EN/AR) | — | — |
| Maillage | Reconstruction du graphe de production | P1 | ✅ prod | Internal Linking | — | +636 / −12 (2 718 → 3 342), répété sur copie, 0 problème ; crawl final : liens contextuels 17 944 → 18 417, pages à 1 clic 228 → 243 | — | reports/audit/graph-diff-prod-2026-12-14.csv |
| Contenu | Audit des 27 articles en brouillon | P1 | ✅ | Content Authority | — | 27 brouillons rédigés en FR/EN/AR (dernières versions) ; dossiers de relecture des 2 articles commerciaux | Relecture humaine, stratégie de contenu | reports/editorial/ — aucune publication |
| Maillage | Matrice des 77 familles, secteurs, villes ; extension du module Liens internes | P1 | 🔵 | Internal Linking + AI Director | — | 77 services publiés ; matrice de couverture 77 × 6 documentée (462 combinaisons, 0 non documentée) ; 77 × 8 avec le lot 5 | — | Lot 5 en production, puis pages locales justifiées |
| Hooked OS | Refonte de l'interface (navigation, design, animations, tableau de bord exécutif) | P1 | 🔵 | AI Director | accord | Staging 0.26 : 12 groupes, Ctrl+K, notifications, clair/sombre, tableau de bord sur données réelles, 7 nouvelles vues ; E2E os 6/6, publics 77/77 et 42/42, verify-release ; reports/HOOKED-OS-REFONTE-0.26.md | — | Accord de mise en production |
| SEO / GEO | Expansion commerciale, phase 1 (77 familles, 23 154 mots-clés, concurrents, 6 marchés, 3 langues) | P0 | ⏳ | Keyword Intelligence + AI Director | — | Phase 1 autorisée sur le staging le 14/12 | — | Analyse sur données réelles, puis résultats avant toute création de page |
| Lancement | Mise en production v0.21 (menu 8 catégories, GEO offensif, robots vérifiés) | P0 | ✅ | Security & Dev | staging | 13/12 17:31 : staging `content` + `verify-release staging` OK (0c9aa07 → d402cab sans rebuild), `prod-quick.sh update` f2c75c4 → d402cab, `verify-release production` : tous les contrôles passent ; leads et CRM identiques ; ni `sync` ni `prepare` | — | Search Console : soumettre sitemap et llms-full.txt |
| Lancement | Déploiement sûr `prod-quick.sh update` | P0 | ✅ | Security & Dev | — | 1er usage le 13/12 17:31 : f2c75c4 → d402cab, sauvegarde `avant-update-d402cab-20261213-1731.dump`, 4 migrations au démarrage, santé OK ; leads/CRM identiques avant/après (0 lead, 17 clients, 2 utilisateurs) | 503 du proxy quelques secondes après le redémarrage (transitoire) | Ajouter une nouvelle tentative aux contrôles publics de `update` |
| GEO | Robots IA ouverts (19) + zones privées | P0 | ✅ | GEO Domination | update | Prod : robots.txt 20 groupes, GPTBot/ClaudeBot/Google-Extended/MistralAI-User/PerplexityBot/CCBot autorisés, /admin /api/ /preview /securite interdits ; 8 robots IA → 200 (aucun blocage) | — | — |
| GEO | llms.txt + llms-full.txt automatiques | P0 | ✅ | GEO Domination | update | Prod : 200, llms.txt lie llms-full.txt (161 ko, entité HOOKED DIGITAL SARL) | — | — |
| GEO | Schema.org entité (alternateName, knowsAbout, hasOfferCatalog) | P1 | ✅ | Technical SEO | update | 38 services dans le catalogue | sameAs vide (profils sociaux non saisis) | Direction : saisir les profils |
| GEO | Suivi robots / visites / leads IA | P0 | ✅ | Analytics & BI | update | Prod : en ligne (migration ai_traffic_verification), appel non signé refusé (403) ; local : robots et referrers comptés, préchargements ignorés, appel non signé refusé (403) | — | Observer 7 jours en prod |
| GEO | Vérification des robots par IP (vrais / usurpés) | P1 | ✅ | Security & Dev | update | Prod : faux GPTBot classé « usurpé » ; test unitaire 6/6 (vérifié IPv4/IPv6, usurpé, non vérifiable) ; listes officielles OpenAI, Perplexity, Google, Bing, Apple, DuckDuckGo | Anthropic et Mistral : pas de liste exploitable → « non vérifiable » | Contrôler les premiers résultats en prod |
| GEO | Tableau de bord /admin/geo | P0 | ✅ | Analytics & BI | update | Prod : /admin/geo servi (Hooked OS), API protégée (403 sans session) ; mentions ≠ citations ≠ visites ≠ leads ; 12 semaines | Mentions et citations vides sans relevés | Relevés hebdomadaires |
| GEO | Bibliothèque de requêtes GEO | P1 | 🔵 | GEO Domination | — | 2 516 prompts en base (1 328 actifs) ; 20 requêtes prioritaires choisies (12 FR, 4 EN, 4 AR) | — | Ajouter potentiel commercial et secteur aux prompts |
| GEO | Relevés hebdomadaires 20 × 7 moteurs | P1 | 🟡 | GEO Domination | — | Protocole reproductible, modèle CSV de 140 lignes, import testé (création, doublon refusé, ligne invalide refusée) | Relevé manuel (API payantes non autorisées) : 5 à 7 h par relevé complet | Premier relevé par la direction ou l'équipe, puis import |
| GEO | Rapport GEO hebdomadaire | P1 | ⏳ | AI Director | relevés | — | — | Générer depuis /api/ai-traffic/dashboard |
| SEO technique | Indexation Manager v0.22 (Google Search Console, IndexNow, Bing, file des demandes manuelles, tableau de bord) | P0 | ✅ prod (0.25) — premier passage le 15/12 04:40 ; GSC et Bing 🔑 | Technical SEO (supervision AI Director) | accès Google, validation direction | 13/12 18:52 : fusion dans develop (73bab00) et déploiement staging ; migration indexation_manager appliquée ; données conservées (comptages identiques) ; `verify-release staging` OK ; lint 0 erreur, typecheck OK, 20/20 tests unitaires ; passage complet en **simulation** : 396 URL (132 FR / 132 EN / 132 AR), 0 bloquant, 2 avertissements (title), 0 soumission réelle (journal : `simulated = true` partout) ; API protégées (403 sans session), `/admin/indexation` → connexion | Accès Google (compte principal), validation de la mise en production | Direction : étapes du guide (compte principal) ; puis production sur validation |
| Comptes | Centralisation sur le compte Google principal (Cloud, Search Console, Drive, Bing, GA4, GTM, GBP, Ads) | P0 | 🔵 | Security & Dev | direction | Décision du 13/12 ; guide : docs/INDEXATION-MANAGER.md ; migration du Drive : BACKUP-RESTORE.md §7 et `/root/offsite-migration.sh` (mêmes clés, copie, comparaison, restauration avant bascule) | Actions de la direction (propriété Search Console, projet Cloud, jeton Drive) | Étape 1 : compte principal propriétaire de la propriété Search Console |
| Qualité | ESLint (config flat native eslint-config-next 16) | P1 | ✅ | Security & Dev | — | `FlatCompat` plantait (structure circulaire) ; 0 erreur, 283 avertissements ; 3 corrections de code sans effet fonctionnel | — | Réduire les avertissements par lots |
| UX | Menu mobile premium (8 catégories, accordéons) | P0 | ✅ | CRO & Acquisition | update | iPhone 14 / SE, Pixel 7, tablette : verrou du défilement, WhatsApp et cookies masqués, Échap, focus, fermeture après navigation, 0 débordement, 0 erreur console ; FR/EN/AR RTL ; liens présents dans le HTML | — | Vérifier sur un vrai iPhone en 4G |
| UX | Méga-menu desktop 4 × 2 catégories | P0 | ✅ | CRO & Acquisition | update | Prod : 8 catégories présentes dans le HTML FR ; 1024 / 1280 / 1440, FR/EN/AR : 0 débordement, menu centré, reste ouvert au survol | — | — |
| UX | Catégories et menu administrables | P0 | ✅ | Content Authority | update | Prod : migrations nav_8_categories(+_data) appliquées, 8 catégories en base ; migration de données idempotente (rejouée 2 fois sans doublon) ; Hooked OS → Catégories de services, Menus et pied de page | — | — |
| UX | Audit global automatique (345 URL FR/EN/AR) | P1 | ✅ | CRO & Acquisition | — | reports/AUDIT-SITE-2026-12-13.md : 345/345 en 200, 0 anomalie H1/canonical/hreflang/RTL/JSON-LD/alt, 0 débordement mobile | — | — |
| UX | Titles hors plage | P1 | 🔵 | Technical SEO | update | Titles des outils corrigés (plus aucune coupure au milieu d'un mot) ; il reste 2 pages légales EN de 28-29 caractères | — | Retoucher dans Hooked OS |
| UX | Cibles tactiles de moins de 24 px dans les cartes | P1 | ⏳ | CRO & Acquisition | — | 231 pages concernées | — | Agrandir la zone cliquable des cartes et des filtres |
| UX | Sélecteur de langue mobile | P0 | ✅ | CRO & Acquisition | update | Ancien sélecteur au survol, inutilisable au doigt ; remplacé par les boutons de langue du panneau. 18 types de pages testés au clic ; prod : /fr, /en, /ar, /fr/agence-seo, /en/seo-agency → liens fr-MA / en / ar-MA vers la page traduite (200), dir="rtl" en arabe, 1 H1 | — | Vérifier sur un vrai iPhone |
| Contenu | Publication des contenus après le lancement | P0 | ⏳ | Content Authority | — | Bases staging et production séparées ; `sync` bloqué | Les contenus relus sur le staging ne passent plus seuls en production | Publier dans Hooked OS en production, ou par un script d'application dédié avec accord |
| Contenu | 27 articles Insights | P1 | ⏳ | Content Authority | relecture | 27 brouillons, 0 publié | Relecture | Lots de 5 |
| Contenu | Pages institutionnelles (Équipe, Références, Réalisations, Grille tarifaire, comparatifs) | P1 | ⏳ | Content Authority | direction | 8 pages publiées sur 22 | Photos, accords et tarifs à valider | — |
| Leads | Notification des nouveaux leads | P0 | ⛔ | Security & Dev | direction | Leads visibles uniquement dans Hooked OS | Boîte d'envoi (SMTP Hostinger) à saisir sur le serveur par la direction | Brancher l'envoi de l'email + test |
| Hooked OS | Refonte SaaS (clair/sombre, 12 espaces validés) | P1 | 🔵 | AI Director | accord | Remplacée par la structure en 12 groupes de 0.26 (staging) ; veille de réputation de la marque prévue, non implémentée | — | Accord de production, puis veille de réputation |
| Cahier des charges | Reprise intégrale des 5 lots et 33 sections | P0 | ⛔ | AI Director | document | Le texte complet du cahier des charges ne figure pas dans le dépôt | Document à fournir à nouveau (pièce jointe) | Import ligne par ligne dans ce tableau et dans Hooked OS |
| Contenu | Secteurs dans le menu | P1 | ✅ | Content Authority | — | 16 pages secteurs publiées et présentes dans le menu (crawl du 14/12) | — | — |
| Contenu | Études de cas dans le menu | P1 | ⛔ | Content Authority | preuves | Affichée seulement s'il existe une étude vérifiée | Captures et autorisations clients manquantes | Direction : preuves Galaxy Voyage |
| Observatory | Études originales (marché, coûts Ads, tarifs, web, SEO/GEO, IA, e-commerce, leads, influence) | P1 | ⏳ | Analytics & BI | sources | — | Données de coûts réels : à fournir (comptes Ads) ou sources publiques datées | Méthodologie et 1re étude (demande de recherche, Keyword Planner) |
| Autorité | Plan de diffusion médias, annuaires, partenaires | P2 | ⏳ | Authority & Backlinks | 1re étude | — | — | Liste de cibles marocaines, sans achat de liens |
| Autorité | Avis Google officiels en lecture seule : note et nombre officiels, avis d'origine, sync quotidienne, accueil + services, ordre et visibilité dans Hooked OS | P1 | 🔵 | Authority & Proof | Approbation Google (ticket 5-4454000042340) | develop : typecheck OK, 83/83 tests unitaires, 37 migrations rejouées sur base vide, rendu local FR/EN/AR | Accès API non approuvé ; GBP_SYNC_ENABLED=false ; politique de confidentialité à valider | Staging : déploiement + variables ; après approbation : activation et tests réels |
| Hooked OS | 14 agents + AI Director : missions, sources, fréquence, historique, validation humaine | P1 | 🔵 | AI Director | — | Vue /admin/agents (staging 0.26) : missions, statut déclaré, sources, blocages, coût maîtrisé ; historique des exécutions non stocké sur le serveur | Aucun agent actif en production | Versement des rapports validés dans le Centre d'actions |
| Sécurité | Dépôt GitHub privé, SSH par mot de passe désactivé, phrase de passe sur la clé | P1 | ⏳ | Security & Dev | — | — | Décision de la direction | — |

## 22/12/2026 — Hooked OS V2 lots 7, 10, 11 en production (`6a81ca1`)

- **Traduction assistée** : FR → EN et AR, validation humaine, texte FR de référence ; aucune API payante.
- **GEO en masse** : action factuelle ; les pages protégées sont exclues.
- **Compteurs** : tirés des données réelles.
- **Opportunités** : resynchronisées avec les pages publiées.
- **Brouillons n° 7 et 8** : vérifiés, sans modification.
- **Validation** : staging, puis E2E 6/6 Hooked OS ; en production, 91/91 et 57/57, leads 1 → 1.

## 22/12/2026 — Hooked OS V2 en production (`b2e8cb4`)

- Menu en 8 modules avec accordéon ; « Toutes les pages » (inventaire de 1 313 URL) ; éditeur de page par langue :
  Contenu, SEO, GEO, Technique, Traductions, Performances et Historique ; publication d'une seule langue.
- Plan P1/P2/P3 importé : 67, 185, 492 et 3 protégées.
- Staging puis production validés : E2E 6/6 Hooked OS, 91/91 et 57/57 en production. Audit :
  `reports/AUDIT-HOOKED-OS-V2-2026-12-22.md`.

## 22/12/2026 — Indexation : 83 URL analysées, corrections en production (`5be8b5a`)

- Diagnostic URL par URL dans Hooked OS (Indexation : URL, section « Audit ») :
  - 8 corrigées : blog, Académie, 2 catégories, l'image bloquée par robots.txt ;
  - 28 légitimes : catégories vides, anciennes 404, redirections ;
  - 47 à enrichir : pages « détectées » et « explorées » non indexées.
- Cause du motif noindex : les catégories vides étaient liées depuis le blog ; corrigé.
- Sitemap, canonical, hreflang, H1 et maillage : 0 anomalie sur 1 267 URL.
- Mémoire stabilisée : tas Node réglé, 6 rendus simultanés testés sans plantage.
- Plan d'enrichissement des 747 pages service × ville : `reports/PLAN-ENRICHISSEMENT-LOCAL-2026-12-21.md`.
- Pause : OAuth Search Console, migration VPS.

## 21/12/2026 — Programme 32 familles en production (`9a61bf6`)

864/864 pages-langue publiées (32 familles × Maroc + 8 villes × FR/EN/AR), 0 anomalie au contrôle public,
sitemap complet, pages gérées dans Hooked OS (Pages locales). Détails : PROGRESS.md, `reports/URLS-32-FAMILLES.md`.

## 21/12/2026 — Audit SEO multilingue (lecture seule)

Rapport : `reports/AUDIT-SEO-MULTILINGUE-2026-12-21.md`. Search Console, Bing et IndexNow non branchés (indexation en
simulation) : aucune donnée Google, indexation et positionnement indiscernables. Technique et langues sains.
Demande commerciale locale : FR ≈ 500/mois par requête, EN ≈ 50, AR ≈ 0 avec ville. Stratégie par langue et
corrections prioritaires proposées ; rien n’a été modifié.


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
