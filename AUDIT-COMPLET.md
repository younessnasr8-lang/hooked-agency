# Hooked Agency — Audit complet avant finalisation locale (12/12/2026)

Point de départ : commit **c54fa90** (v0.15.0). Audit réalisé en local : base de développement `hooked` (lecture seule
pour l'audit), base de test isolée `hooked_qa` (copie), build de production. Rien n'a été publié ni déployé. Aucune donnée
supprimée, aucune dépense engagée, hookeddigital.net non touché. L'hébergement est reporté à la dernière étape.

Livrables associés :
- `reports/audit/INVENTAIRE-FONCTIONNALITES.xlsx` : 38 fonctionnalités, avec statut, tests, preuves, anomalies et actions.
- `reports/audit/INVENTAIRE-SEO-GEO.xlsx` : 528 URL, cannibalisation, pages tarifs, demande non couverte, GEO.
- `ROADMAP-FINALISATION.md`, `BLOCKERS.md` et `SECURITY-AUDIT.md`.
- Planches : `reports/audit/planche-dashboard-1.jpg`, `planche-dashboard-2.jpg` et `planche-site.jpg` (64 captures, dossier `reports/audit/captures/`).

---

## 1. Synthèse

**État réel.** La plateforme est techniquement solide :
- 447 pages rendues sans erreur, 96/96 tests de bout en bout et 28/28 contrôles de rôles ;
- migrations rejouables sur une base vide ;
- restauration testée.

Les vrais manques sont surtout du **contenu validé** (preuves, équipe, tarifs, 219 brouillons à relire) et des **données de mesure**, qui n'existeront qu'après la mise en ligne (Search Console, Bing, GA4, visibilité IA).

**Ce que l'audit a trouvé, et qui n'était pas connu :**

| # | Constat | Gravité | État |
| --- | --- | --- | --- |
| 1 | Dépôt GitHub **public**, et un compte admin de test au mot de passe lisible dans les tests | P0 sécurité | Export neutralisé ; **passer le dépôt en privé (vous)** |
| 2 | Menu, logo et fil d'Ariane **invisibles** (blanc sur blanc) sur toutes les pages Page Builder : Contact, Notre agence, Expertises, À propos, pages légales (depuis la v0.7) | P0 visuel | **Corrigé**, 96/96 E2E |
| 3 | **Publication programmée non exécutée** après un redémarrage sans aucune visite : prouvé par test, corrigé, puis reprouvé | P0 fonctionnel | **Corrigé** (`src/instrumentation.ts`) |
| 4 | **Keyword Intelligence ne voyait qu'1 service publié sur 15** : 10 922 mots-clés classés à tort « page manquante », opportunités faussées | P0 données | **Corrigé dans le code** ; recalcul à lancer sur votre accord |
| 5 | **CI GitHub rouge** depuis plusieurs versions (seed incompatible avec la catégorie obligatoire ; serveur bloqué par une question interactive de Payload) | P1 | **Corrigé**, cycle complet rejoué sur base vide : 2/2 |
| 6 | 8 profils d'experts publiés **sans contrôle d'accord** : ils seraient visibles en production | P0 données personnelles | Décision requise |
| 7 | Limitation anti-spam du formulaire contournable (IP falsifiable) | P0 sécurité | **Corrigé** |
| 8 | Aucune page ne balise de date de mise à jour ni ne cite de source externe | P1 GEO | À traiter pendant la relecture |
| 9 | Champ « intention de recherche » vide partout ; mot-clé principal déclaré sur 44 URL indexables sur 228 | P1 SEO | À compléter dans le CMS |

---

## 2. Audit technique

### 2.1 Arrêts brutaux de PostgreSQL : cause identifiée
- **Cause.** Ce n'est pas PostgreSQL qui plante. C'est la machine de travail (microVM Firecracker) qui est suspendue ou redémarrée, ce qui coupe tous les processus sans signal. La machine a redémarré aujourd'hui à 10:06, et le journal s'arrête net (aucune ligne d'arrêt).
- **Preuves.**
  - 22 démarrages dans le journal, dont 7 récupérations automatiques (« not properly shut down »). Toutes se sont terminées sans erreur, en moins de 21 s.
  - Aucun manque de mémoire (7,5 Go libres), aucune erreur PANIC ou FATAL.
  - 1 531 index B-tree vérifiés par `amcheck` : 0 anomalie. 0 séquence en retard sur `hooked` et `hooked_qa`.
  - `fsync`, `full_page_writes` et `synchronous_commit` sont actifs : aucune perte de transaction validée.
- **Ce qui change pour le serveur.** Docker coupe PostgreSQL au bout de 10 s par défaut, ce qui reproduirait ce même arrêt brutal. Corrections :
  - `stop_grace_period: 60s` ;
  - sommes de contrôle des pages (`POSTGRES_INITDB_ARGS=--data-checksums`) à la création du volume.
- **Bases annexes trouvées.** `hooked_t` (306 tables, 09/12) et `hooked_prod` (83 tables, 09/12), anciennes copies de travail. Je ne les ai pas supprimées : à confirmer.

### 2.2 Écart 528 URL inventoriées / 447 pages auditées
| | URL |
| --- | ---: |
| Inventoriées (176 par langue) | 528 |
| − catégories de blog vides (non routées, hors sitemap) | 54 |
| − pages tarifs masquées (service encore en brouillon : 404) | 21 |
| − Académie (en noindex tant que moins de 3 guides sont publiés) | 3 |
| − Observatoire (staging uniquement, `OBSERVATORY_PUBLIC`) | 3 |
| **= auditées en rendu réel** | **447** |

Le contrôle a été relancé aujourd'hui sur le nouveau build : 447 pages, 0 erreur, 94 avertissements, tous des « contenus courts » déjà analysés le 11/12.

### 2.3 Les 219 brouillons, statut par statut
| Type | URL | Par langue | Relecture | Mots (min, moy., max) | Ce qui bloque la publication |
| --- | ---: | ---: | --- | --- | --- |
| Guides (Academy) | 75 | 25 | à relire | 555, 733, 1 144 | Relecture humaine |
| Secteurs | 54 | 18 | non suivi | 116, 218, 409 | Pages **désactivées** (aperçu) ; contenu court ; doublons de périmètre |
| Comparatifs | 27 | 9 | à relire | 294, 418, 601 | Relecture ; publier en même temps l'article « Comment choisir une agence » |
| Services | 27 | 9 | à relire | 647, 802, 1 042 | Relecture (Growth marketing, Référencement local, Automatisation, Leads B2B, Influence, Community management, LinkedIn Ads, TikTok Ads, 360°) |
| Pages institutionnelles | 15 | 5 | premier jet | 38, 57, 87 | **Coquilles vides** en attente d'informations réelles (§5.2) |
| Pages locales | 15 | 5 | à relire | 1 163, 1 406, 1 695 | Case « contenu local vérifié » non cochée (blocage volontaire du hook) |
| Articles commerciaux | 6 | 2 | à relire | 443, 573, 728 | Relecture |

### 2.4 Nginx ou Caddy : harmonisé
La pile est **Nginx + certbot** partout : `setup-vps.sh`, `docker-compose.yml`, `DEPLOYMENT.md`, `SECURITY.md` et la checklist. La seule mention de Caddy était une erreur dans mon rapport du 11/12 ; elle est corrigée.

Autres incohérences corrigées :
- le vhost d'exemple `deploy/nginx.conf` pointait sur le port 3000, alors que le vhost réel est généré sur 3010 (staging) / 3020 (production) ;
- le commentaire de port dans `docker-compose.yml` était faux.

### 2.5 Publications programmées sans aucune visite : prouvé, corrigé, reprouvé
- **Test 1 (avant correctif).** Job programmé à +60 s sur la base de test, serveur de production démarré, **aucune requête HTTP**. Résultat 2 min 30 après l'échéance : non exécuté (`completedAt: null`), page toujours en brouillon.
- **Cause.** Payload ne s'initialisait qu'à la première requête. Sous Docker, la sonde `/healthz` le réveille ; avec un simple `node server.js`, la file ne démarrait jamais.
- **Correctif.** `src/instrumentation.ts` initialise Payload au démarrage (respecte `JOBS_AUTORUN=false` pour le worker).
- **Test 2 (après correctif).** Le job en retard s'exécute 10 s après le démarrage, et le nouveau job s'exécute exactement à son échéance (10:15:00). Page publiée et maillage reconstruit, sans aucune visite. La base de test a ensuite été recopiée depuis la base de développement.

### 2.6 Persistance, migrations, restaurations
- **Migrations.** 15 migrations rejouées sur une base vide (11/12 et 12/12, CI locale), schéma identique à la base de développement (3 402 colonnes, 0 écart).
- **Restauration.** Export, restauration sur base neuve, démarrage : aucune migration rejouée, `/healthz` 200. Testé le 11/12, et rejoué le 12/12 avec la neutralisation des comptes.
- **Persistance.** Volumes Docker nommés `pgdata` et `media`, politique `unless-stopped`, sauvegarde avant chaque déploiement. **Non testé sous Docker** dans cet environnement : à confirmer au staging (redémarrage du conteneur, puis contrôle des données).
- **CI GitHub (rouge depuis la v0.13).**
  - Cause 1 : le seed ne renseignait pas la catégorie de service, devenue obligatoire.
  - Cause 2 : le seed, lancé en mode développement, marquait la base comme « poussée en dev ». Le serveur de production attendait alors une réponse interactive, et les tests échouaient.
  - Correctifs : seed (catégories), CI (`NODE_ENV=production` pour le seed).
  - Vérification : base vide, migrations, seed, serveur de production, `lead.spec.ts` **2/2**.

### 2.7 Architecture portable, indépendante de l'hébergeur
Ce qui est déjà portable :
- tout tourne en conteneurs (application, worker, PostgreSQL ; services partagés LibreTranslate, Valkey, Uptime Kuma) ;
- configuration par variables d'environnement ;
- médias dans un volume ;
- sauvegardes vers n'importe quel stockage compatible `rclone`.

Seules dépendances à la machine hôte : Nginx + certbot et le script d'installation (Ubuntu/Debian, `apt`).

Pour rester indépendant de l'hébergeur (P2, sans urgence) :
- prévoir un reverse-proxy optionnel dans Compose pour un hôte sans Nginx ;
- ajouter un adaptateur de stockage S3-compatible pour les médias, pour une éventuelle mise à l'échelle ;
- documenter les besoins minimaux : staging seul 2 vCPU / 4 Go ; staging, production et LibreTranslate 4 vCPU / 8 Go (16 Go confortable).

Aucun achat n'est nécessaire maintenant.

### 2.8 LibreTranslate en local
Les ressources suffisent : il faut 2 à 3 Go de RAM, et 7,5 Go sont libres. Mais **les modèles FR↔EN et EN↔AR ne sont téléchargeables que depuis des domaines bloqués** par le réseau de cet environnement (`argos-net.com`, IPFS, `data.argosopentech.com`).

Deux options :
- autoriser ces domaines dans les réglages de Claude ;
- lancer le conteneur prévu (`deploy/compose.shared.yml`) sur votre propre ordinateur.

Aucun service payant n'est concerné.

---

## 3. Audit fonctionnel du dashboard

Inventaire détaillé avec statut, tests, preuves, dépendances, anomalies et actions dans `INVENTAIRE-FONCTIONNALITES.xlsx`. Aucun module existant n'a été reconstruit.

| Module demandé | Statut réel | Données réelles | Captures |
| --- | --- | --- | --- |
| CMS et Page Builder | **Opérationnel** (17 blocs, modèles, textes du site, navigation, versions, programmation) | 22 pages (8 publiées) | a02–a04, a37, a38 |
| Services, sous-services, villes, secteurs | **Opérationnel** ; secteurs tous désactivés | 24 services (15 publiés), 147 sous-services, 6 villes, 16 pages locales, 18 secteurs | a05–a10 |
| Études de cas et références | Structure opérationnelle, **aucun contenu réel** | 3 exemples non vérifiés, 17 logos à vérifier, 0 témoignage, 0 avis | a11–a16 |
| SEO et GEO Intelligence | **Opérationnel** ; mesures externes vides | 184 opportunités (à recalculer), 23 concurrents, 1 466 prompts IA, 0 observation, 0 donnée GSC/Bing | a17–a27 |
| Mots-clés | **Partiel** : défaut de mapping corrigé, recalcul à lancer | 22 954 (Keyword Planner, fourchettes) | a19 |
| Maillage interne | **Opérationnel** | 903 liens, 0 orphelin | a24 |
| Traductions FR/EN/AR | **Partiel** : moteur absent, glossaire vide | 6 180 champs suivis | a28, a29 |
| CRM et pipeline | **Opérationnel** | 8 leads de test (conservés) | a30–a33 |
| Marketing Automation | **Partiel** : rappels CRM, webhook, Meta CAPI, publications programmées ; pas de séquences e-mail | — | a45, a46 |
| Tracking Center | **Prêt**, IDs manquants (onglet des paramètres, pas de vue dédiée) | 0 ID renseigné | a34 |
| Security Center | **Absent** comme module ; fonctions présentes (rôles, verrouillage, limitation, en-têtes, sauvegardes) | — | a41 |
| Formulaires et SMTP | Formulaire **opérationnel** ; **aucun e-mail envoyé** (pas d'adaptateur SMTP) | 8 leads de test | s11 |
| Médias | **Opérationnel** (WebP, AVIF, OG, ALT trilingue, droits) | 179 médias | a39, a40 |
| Utilisateurs | **Opérationnel** (7 rôles, 28/28) ; pas de double authentification | 2 comptes | a41 |
| Analytics et reporting | **Partiel** : indicateurs CRM, avancement 3/14, tableau Intelligence ; pas de rapport client | — | a01, a17 |

Recommandation : ne pas créer de « Security Center » ni de « Marketing Automation » maintenant. Les besoins réels sont couverts par les correctifs P0/P1 et par un webhook vers n8n (gratuit) après la mise en ligne.

---

## 4. SEO et GEO

Le détail page par page est dans `INVENTAIRE-SEO-GEO.xlsx`. Trois notions y sont **volontairement séparées**.

### 4.1 Conformité technique (228 URL indexables visées)
- **195 conformes, 33 à corriger.** Ce sont des title ou meta descriptions hors plage (pages légales, système, outils AR, 2 villes EN/AR) ; aucune erreur bloquante.
- Canonical = URL sur 100 %, hreflang complet (fr-MA, en, ar-MA, x-default), un seul H1 par page, données structurées attendues présentes.
- **Indexabilité visée.** 228 URL indexables. Les autres sont en noindex volontaire (aperçu, Academy) ou non routées. Le staging et la QA sont en noindex : c'est normal.

### 4.2 Potentiel de visibilité (demande Keyword Planner, Maroc, import du 10/12/2026)
| Potentiel | URL indexables |
| --- | ---: |
| Élevé (demande cumulée ≥ 5 000) | 19 |
| Moyen (500 à 5 000) | 21 |
| Faible (< 500) | 37 |
| Non mesuré (aucun mot-clé affecté : outils, tarifs, pages locales, institutionnelles) | 124 |
| Non applicable (légal, système) | 27 |

- **Mot-clé principal.** Déclaré dans le CMS sur 44 URL, déduit du mapping sur 34, **absent sur 123**. L'intention n'est déclarée nulle part.
- **Volumes.** Ce sont des **fourchettes** Keyword Planner, et non des volumes exacts. Aucun volume n'a été inventé.

### 4.3 Positionnement réel : **non mesuré**
Aucune donnée Search Console, Bing ou de suivi de positions n'existe : le site n'est pas en ligne. Aucune position n'est estimée.

### 4.4 Cannibalisation (15 cas)
- **11 articles** (6 FR, 2 EN, 3 AR) ciblent une requête commerciale portée par une page service (« génération de leads », « agence création site ecommerce », « gestion réseaux sociaux entreprise », « إنشاء متجر إلكتروني »…). Risque réel. Action : donner à chaque article un mot-clé informationnel et un lien vers la page service.
- **3 cas AR** viennent du mapping, pas du contenu : le mot-clé est affecté à l'accueil alors qu'une page dédiée existe. Ils se corrigent avec le recalcul du mapping.
- **1 cas AR** : deux pages réseaux sociaux (service national et community management mensuel, en brouillon) visent des requêtes proches. Il faut choisir la page principale.
- Aucune paire de pages n'a plus de 45 % de similarité de contenu.

### 4.5 Mapping des mots-clés : défaut corrigé
- **Symptôme.** 10 922 mots-clés pointent vers une page **publiée** mais restent classés « page manquante ».
- **Cause.** La lecture des services en version brouillon : un service publié avec des modifications en cours apparaissait non publié. Vérifié : 1 service reconnu publié sur 15 avant, 15 sur 15 après.
- **Ce qui reste vraiment à couvrir.**
  - 1 395 mots-clés pointent vers des pages encore en brouillon : publier ces pages les couvre.
  - 5 763 mots-clés ne sont pas affectés, dont beaucoup hors cible (« iman gadzhi smma », « photographe de mariage »). Il faut les trier avant toute création de page.
  - Conformément à vos règles, aucune page ne sera créée automatiquement pour un mot-clé.

### 4.6 Crédibilité et GEO (Google, Bing, ChatGPT, Gemini, Perplexity)
- **Conforme :**
  - `robots.txt` de production : robots de recherche IA autorisés (OAI-SearchBot, ChatGPT-User, PerplexityBot, Google-Extended, ClaudeBot), robots d'entraînement bloqués ;
  - `llms.txt` ;
  - entité de marque cohérente (NAP identique partout) ;
  - réponse directe en tête de page (226/228) ;
  - structure en H2 et listes.
- **Manquant :**
  - date de mise à jour balisée (0/228) ;
  - sources externes citées (0/228) ;
  - FAQ balisées sur 102/228 seulement. C'est normal pour les outils et les tarifs.
- **Score moyen de préparation GEO : 3,9/7.** C'est une **préparation**, pas une visibilité mesurée.
- Les pourcentages visibles sur le staging sont les exemples non vérifiés (masqués en production) et les exemples de calcul des outils. **Aucune affirmation chiffrée non vérifiée n'est publiée en production.**

### 4.7 Pages tarifs (décision : noindex temporaire des pages réellement insuffisantes)
Aucune page n'affiche de prix. Chaque page a environ 50 % de texte propre : ce ne sont pas des doublons. Le critère retenu est la demande de requêtes de prix :

| Garder indexées (demande de prix mesurable) | Noindex temporaire (demande négligeable, aucun prix) |
| --- | --- |
| Création de site web (≈ 10 200 FR), Meta Ads (3 150), Branding (2 100), SEO (1 400), E-commerce (1 450), Réseaux sociaux (900) | Stratégie digitale, Data & tracking, IA, GEO, Google Ads, Shopify, Communication, Vidéo/UGC (8 pages × 3 langues = 24 URL) |

Il n'existe aujourd'hui **aucun réglage noindex pour une page tarif**. Il faut ajouter une case dans le CMS, avec exclusion du sitemap. Ce petit développement avec migration est prêt à être fait sur votre accord.

---

## 5. Contenus

### 5.1 Brouillons, visuels, langues
- **Parité FR/EN/AR.** 176 URL par langue. Statut de relecture : 7 contenus validés dans les 3 langues, 58 à relire, 30 en premier jet.
- **Visuels.**
  - 141 URL ont une image dédiée (CMS) ; 48 outils affichent leur interface ;
  - 339 URL utilisent le **visuel générique de marque**. Ce n'est pas bloquant, mais c'est à améliorer en priorité sur les services et les villes.
- **Arabe (RTL).** Vérifié en capture (accueil, contact, mobile).

### 5.2 Les 9 pages institutionnelles restantes

Je ne peux pas les rédiger sans informations réelles : ce serait inventer.

| Page | État | Informations réelles nécessaires |
| --- | --- | --- |
| Équipe | Brouillon, 59 mots | Pour chaque personne : prénom, fonction, bio courte, photo, **accord écrit de publication** |
| Références | Brouillon, 52 mots | Liste des clients **de Hooked Agency**, avec accord écrit et logo fourni |
| Réalisations | Brouillon, 49 mots | Projets livrés : client (ou anonymisé), date, prestations, visuels autorisés |
| Études de cas | Brouillon, 87 mots | Voir §5.3 |
| Grille tarifaire | Brouillon, 70 mots | Vos fourchettes HT par formule, ou maintien de « Sur devis » |
| Notre agence | Publiée, 252 mots | Date de création, histoire, valeurs, méthode réelle, photos des locaux |
| Expertises | Publiée, 295 mots | Certifications **réellement obtenues** (Google Partner, Meta…), avec preuve |
| Contact | Publiée, 218 mots | Horaires réels, délai de réponse que vous garantissez, plan d'accès |
| À propos | Publiée, 547 mots | Relecture (statut « à relire ») ; les chiffres clés du site (+400 projets, +100 clients, 98 %) restent masqués tant qu'ils ne sont pas confirmés |

### 5.3 Les 15 études de cas prioritaires
Il n'existe aujourd'hui que 3 **exemples du seed** (« Exemple à remplacer », non vérifiés, visibles seulement en staging) et 17 logos « à vérifier ». Aucune étude de cas ne peut être rédigée sans données réelles.

Ce que je prépare : un **questionnaire par étude** (en annexe de la ROADMAP) avec client, secteur, ville, problème, actions, période, résultats chiffrés avec leur source (capture GA4, Ads ou CRM), citation et accord écrit. Critères de priorité proposés :
1. couvrir les 6 services à plus forte demande ;
2. couvrir les 6 villes ;
3. couvrir les secteurs à activer.

### 5.4 Pages tarifs sans prix inventé
- **Garder « Sur devis ».**
- Afficher une fourchette uniquement quand la case « Fourchettes validées par la direction » est cochée (le mécanisme existe déjà).
- Noindex temporaire pour les 8 pages listées au §4.7.

---

## 6. Corrections appliquées le 12/12 (petites, testées)

| Correction | Fichiers | Test |
| --- | --- | --- |
| En-tête et fil d'Ariane visibles sur les pages Page Builder | `PageTemplate.tsx`, `RenderBlocks.tsx` | Captures FR / légal / AR, E2E 96/96 |
| File de tâches démarrée au boot | `src/instrumentation.ts` | Publication programmée sans visite : OK |
| Statut « publié » réel dans Keyword Intelligence | `src/lib/keywords/importer.ts` | 15/15 services reconnus (contre 1/15) |
| IP fiable pour la limitation du formulaire | `actions.ts` | Typecheck, E2E formulaire |
| Comptes locaux neutralisés dans l'export initial | `deploy/export-dev-data.sh` | Export, restauration, vérification des hachages |
| Formats de médias restreints (sans SVG), `sharp` 0.35.6 | `Media.ts`, `package.json` | Build, 179 médias WebP compatibles |
| Arrêt propre de PostgreSQL, sommes de contrôle | `docker-compose.yml` | `docker compose config` valide |
| CI : seed avec catégories, seed en mode production | `scripts/seed.ts`, `ci.yml` | Base vide, migrations, seed, serveur, 2/2 |
| Nginx/Caddy, ports | `nginx.conf`, `docker-compose.yml`, rapport du 11/12 | Relecture |

Résultats après corrections :
- tests : typecheck propre, build OK, unitaires 12/12, E2E **96/96**, rôles 28/28 ;
- contrôles : aucune page publiée perdue, QA SEO 447 pages / 0 erreur.

---

## 7. Décisions du 12/12 : où on en est

| Décision | État |
| --- | --- |
| Noindex temporaire des pages tarifs insuffisantes | Liste établie (8 pages × 3) ; la case CMS est à ajouter, **sur votre accord** |
| LibreTranslate gratuit en local | Impossible ici (modèles sur des domaines bloqués) ; à faire sur votre machine ou après autorisation des domaines |
| Aucune API payante | Respecté (GEO API, DeepL, Anthropic désactivés) |
| Sauvegardes externes et monitoring préparés, non activés | Scripts prêts (`backup-offsite.sh`, `monitor.sh`, Uptime Kuma) ; rien d'activé |
| Conserver les 8 leads de test | Respecté |
| Valider la navigation en local | Brouillon prêt ; publication dans la base locale proposée en P1 |
| Aucun hébergement acheté | Respecté |
