# Hooked OS 0.26 — finalisation et refonte de l'interface (staging)

Date : 15/12/2026 · Environnement : **staging uniquement** (os-staging) · Production inchangée : 0.25.1 (`a476971`)

Livrables associés :

| Document | Contenu |
|---|---|
| `reports/HOOKED-OS-INVENTAIRE-2026-12-14.md` | Inventaire et statut de chaque fonction |
| `reports/HOOKED-OS-ROUTES.md` | Correspondance complète des routes, ancienne → nouvelle |
| `reports/HOOKED-OS-DESIGN-SYSTEM.md` | Système de design |
| `screenshots/hooked-os-0.26/` | 60 captures clair et sombre, ordinateur et mobile (hors Git) |

## 1. Finalisation technique (sans décision stratégique ni accès externe)

| Correctif | Constat | État |
|---|---|---|
| Tâches planifiées bloquées | `indexationDaily` (#63) restait « en cours » depuis le 14/12 04:40 après un redémarrage : la planification quotidienne de l'indexation était arrêtée. | ✅ Libération au démarrage (seuil 2 h) et contrôle toutes les 30 min. Vérifié sur staging : « Tâche planifiée libérée après interruption : indexationDaily (#63) ». |
| Suivi global | Deux lignes périmées (Indexation Manager, secteurs dans le menu). | ✅ Corrigées |
| Ancres de la navigation | Liens vers des sections sans identifiant (GEO, rôles). | ✅ `#mentions`, `#roles` |
| Actions d'en-tête | Absentes des 10 vues personnalisées existantes (Payload ne les ajoute qu'à ses propres écrans). | ✅ Ajoutées à toutes les vues |

Restent bloqués par un accès externe, sans simulation :

- Search Console et Bing (performances, inspection) ;
- GA4 (trafic) ;
- PageSpeed ;
- plateformes publicitaires ;
- SMTP ;
- IndexNow en production.

La liste figure en §9.

## 2. Ce qui est préservé

- Next.js 16.5.1, Payload 3.95, PostgreSQL 16, authentification et 2FA : **aucune modification du backend**.
- Aucune migration, aucune collection ni aucun champ modifié.
- 44 collections, 7 globals, toutes les API, relations, permissions, intégrations, enregistrements et flux de travail.
- **Toutes les URL d'administration existantes restent valides** : seule leur place dans la navigation change.
- Aucune fonction supprimée. Un test unitaire échoue si une collection, un global ou une vue n'est plus atteignable
  depuis la navigation.
- Site public : aucun fichier du site modifié ; tests publics 77/77 sur ordinateur et 42/42 sur mobile.

## 3. Interface livrée

### Coque applicative

- **Barre latérale navy**, 12 groupes numérotés et repliables, filtrée côté serveur par les permissions de lecture
  réelles.
  - Indicateur actif animé, favoris (étoile), 5 pages récentes, filtre du menu.
  - Mode rail (icônes seules) mémorisé.
  - Profil (nom et rôle), lien vers le site public, déconnexion.
  - Ordinateur : toujours visible ; en dessous de 1024 px : tiroir.
- **En-tête.**
  - Fil d'Ariane « Groupe › Page ».
  - Badge d'environnement (Production, Staging ou Local, déduit du serveur).
  - **Recherche Ctrl+K** : modules, actions rapides de création, et recherche dans 16 collections selon les droits
    de l'utilisateur.
  - **Centre de notifications** : alertes calculées à la demande, aucune donnée stockée.
  - Bascule clair / sombre.
- **Connexion.**
  - Logo officiel animé (tracé du symbole), variante claire ou sombre.
  - Bouton « Afficher / Masquer » le mot de passe, remasqué à l'envoi.
  - Écran 2FA et codes de secours inchangés : la sécurité n'est pas affaiblie.

### Navigation en 12 groupes

| # | Groupe | Entrées |
|---|---|---|
| 01 | Vue d'ensemble | 5 |
| 02 | CRM & Ventes | 6 |
| 03 | SEO Intelligence | 14 |
| 04 | GEO Intelligence | 7 |
| 05 | Indexation Manager | 7 |
| 06 | Marketing & Tracking | 13 |
| 07 | Site & Page Builder | 15 |
| 08 | Content Studio | 9 |
| 09 | Autorité & Réputation | 8 |
| 10 | Agents IA & Automatisations | 8 |
| 11 | Security Center | 8 |
| 12 | Paramètres | 6 |

- Une seule entrée est **prévue** et non cliquable : « Réputation de la marque » (veille des mentions non
  implémentée).
- Les entrées dont la source externe n'est pas connectée portent la mention « Accès requis » : GSC, Bing, GA4, Ads,
  Meta, TikTok, LinkedIn, PageSpeed, inspection Google.

### Tableau de bord exécutif (`/admin`)

- Période de 7, 30 ou 90 jours, avec comparaison à la période précédente (leads, qualifiés, échecs
  d'authentification).
- Chaque carte s'ouvre sur la liste ou la vue détaillée.
- **Trois états distincts** :
  - **Mesuré** : un 0 est affiché comme 0 ;
  - **Pas encore de données** : aucun relevé ;
  - **Source non connectée** : accès requis.
- Chaque carte indique sa source.
- Sections :
  - actions prioritaires ;
  - performance business ;
  - acquisition (trafic, impressions, clics, Bing, top 10) ;
  - SEO, GEO et indexation ;
  - couverture commerciale ;
  - santé du maillage ;
  - opportunités P1 ;
  - suivi des conversions ;
  - agents IA ;
  - santé du système ;
  - sécurité (super-administrateur) ;
  - tableau d'avancement d'origine, conservé.
- Valeurs relevées sur staging le 15/12 :
  - 28 leads, 0 qualifié, 106 opportunités SEO ouvertes (58 en P1) ;
  - 396 URL suivies, 38 services, 16 secteurs, 6 villes, 19 pages locales ;
  - 3 342 liens actifs, 0 page orpheline, 3 pages faiblement liées ;
  - 5 intégrations actives sur 13.
- Trafic, impressions, positions, indexation Google, dépenses et performance publicitaire : affichés comme non
  connectés ou sans donnée, jamais estimés.

### Nouvelles vues

| Vue | Route | Contenu |
|---|---|---|
| Santé du système | `/admin/system` | Alertes, environnement, version, mémoire, sauvegardes, configuration (états uniquement, aucune valeur secrète), accès externes, 25 dernières tâches planifiées (état, bloquée, échec), langues, mémoire de traduction |
| Centre d'actions | `/admin/actions` | Alertes ouvertes ; **centre d'approbation** (opportunités proposées, liens suggérés, articles en brouillon, pages locales non contrôlées, preuves non vérifiées, demandes d'indexation manuelles), avec qui valide et selon quelle règle ; recommandations SEO à valider avec priorité, preuves (mots-clés mesurés, demande, cannibalisation), URL, action proposée et impact |
| Activité récente | `/admin/activity` | Journal fusionné (contenus, CRM, automatisations, indexation, sécurité), filtrable, limité aux droits |
| Pipeline | `/admin/pipeline` | Tableau CRM existant (changement d'étape, relances, indicateurs) |
| Attribution et reporting | `/admin/attribution` | Leads par canal, source, campagne, type de page, service, ville et langue, avec qualifiés et gagnés ; conversion, chiffre d'affaires gagné, délai de premier contact, coût par lead |
| Maillage interne | `/admin/linking` | Voir §4 |
| AI Director et agents | `/admin/agents` | Voir §5 |

### Tableaux et formulaires

- Les listes Payload sont restylées par les jetons du système de design et conservent toutes leurs fonctions.
- Fonctions natives conservées :
  - recherche, filtres, tri ;
  - **pagination côté serveur** (mots-clés : 10 par page sur 23 154, rien n'est chargé en entier dans le navigateur) ;
  - colonnes, sélection et actions groupées, export CSV et XLSX ;
  - **vues enregistrées** (préréglages de requête, déjà actifs sur les collections éditoriales, leads, mots-clés,
    redirections, maillage et opportunités) ;
  - états vide et chargement.
- Formulaires inchangés et restylés :
  - onglets et groupes, enregistrement fixe ;
  - avertissement avant de quitter avec des modifications non enregistrées ;
  - validation et contrôle d'accès ;
  - brouillon et publication, publication programmée ;
  - sélecteur FR / EN / AR ;
  - aperçu en direct (pages) et aperçus (services, pages locales, articles) ;
  - assistant SEO, sélecteurs de relations et de médias, historique des versions.

### Animations, thèmes, réactivité

- **Animations, toutes en CSS et sans dépendance ajoutée.**
  - Durées de 150 à 300 ms : entrée du logo, indicateur actif, ouverture des groupes, cartes (décalées), menus et
    modales, palette, retour tactile des boutons, squelettes, barres.
  - `prefers-reduced-motion` respecté.
- **Thèmes.** Clair et sombre complets ; contraste AA des couleurs sémantiques.
- **Réactivité.** Vérifiée à 1280 px et 412 px (Pixel 7) :
  - tiroir plein écran sur mobile ;
  - en-tête compact ;
  - tableaux défilants.
- **RTL.** Propriétés logiques et chevrons inversés.

## 4. Internal Linking Intelligence (`/admin/linking`)

- **Lecture seule.** Aucun lien de production n'est modifié depuis cet écran.
- **Indicateurs.**
  - Liens actifs par langue, manuels, suggestions à valider, désactivés.
  - Pages sans lien entrant, faiblement liées, liens vers une page non publiée, redirections et erreurs.
- **Répartition** des liens entrants par page (0, 1–2, 3–5, 6–10, 11–20, 21+).
- **Matrice des relations** par type de page (services, service × ville, villes, secteurs, pages), en carte de chaleur.
- **Pages faiblement liées.**
  - Triées des moins liées aux plus liées.
  - Filtres par langue et par section, pagination, action proposée.
  - Sur staging : 3 pages, les guides « Choisir une agence SEO » en FR, EN et AR.
  - En production, le crawl du 14/12 en comptait 55 : la vue les priorisera dès que l'analyse des pages de
    production aura tourné (premier passage le 15/12 04:40).
- **Ancres** : 15 plus utilisées, nombre d'ancres distinctes, détection des ancres génériques.
- **Liens par règle** et **contrôles du graphe du CMS** par langue : sans lien entrant, liens sortants excessifs,
  liens vers une page non publiée.
- **Avant / après** des recalculs : 2 718 → 3 342 le 14/12 (production).
- **Export CSV compatible Excel** des pages faibles et du registre complet, avec neutralisation des formules.
- **Gestion manuelle et approbation** dans le registre existant (statuts suggéré, auto, manuel, désactivé), relié
  au centre d'approbation.
- **Non livré :**
  - graphe interactif à nœuds : remplacé par la matrice des relations et les listes filtrables ;
  - profondeur de clic en continu : mesurée par le crawl d'audit, pas encore par Hooked OS.

## 5. AI Director et agents (`/admin/agents`)

- Source : registre versionné `.claude/agents/registry.json`, inclus au moment de la construction.
- **AI Director** : missions, calendrier déclaré, mode d'exécution.
- **14 agents.** Pour chacun :
  - mission, statut déclaré, fréquence, données, sources externes, blocages ;
  - coût maîtrisé (modèle et nombre de tours maximum).
- **Actions soumises à validation humaine** : 10 catégories, dont la modification de hookeddigital.net, interdite.
- **Statut réel affiché sans embellissement.**
  - Les agents s'exécutent dans Claude Code, sur demande.
  - Aucun agent ne tourne sur le serveur et aucune API IA payante n'est appelée.
  - Dernière exécution, prochaine exécution, coût réel et historique : « non enregistrés dans Hooked OS », car les
    rapports restent hors serveur.
- Recommandations et approbations : centre d'actions.

## 6. Sécurité

- Visibilité de la navigation calculée côté serveur avec les permissions réelles de l'utilisateur.
- Les nouvelles vues revérifient les rôles :
  - CRM : admin, commercial, analyste ;
  - maillage : admin, SEO, analyste ;
  - configuration : admin ;
  - sécurité : super-administrateur.
- Nouvelles API (`/api/os/search`, `/api/os/notifications`, `/api/os/linking/export`) :
  - session requise et contrôle CSRF de Payload ;
  - règles d'accès de chaque collection appliquées (`overrideAccess: false` pour la recherche) ;
  - lecture seule.
- Aucune valeur de secret lue pour l'affichage : seulement « configuré » ou « non configuré ».
- Aucun script tiers dans l'administration ; isolation de `os.` vérifiée (robots, noindex, CSP sans balise, API
  privées).
- 2FA non contournée : tests de connexion complète avec un vrai code et refus d'un faux code.

## 7. Tests et validation (staging)

| Contrôle | Résultat |
|---|---|
| TypeScript | 0 erreur |
| Tests unitaires | 42/42, dont 6 nouveaux : structure des 12 groupes, couverture complète des routes, absence de lien mort, droits, fil d'Ariane, libération des tâches |
| Lint | Propre |
| Build staging | OK |
| Équivalence de la matrice de couverture | 0 différence |
| E2E Hooked OS, ordinateur et mobile | 6/6 : connexion et 2FA réelles ; 27 pages dont les 7 nouvelles vues ; menu ouvert sur ordinateur ; Ctrl+K ; API de recherche et de notifications ; faux code 2FA refusé ; API à 401 sans 2FA ; isolation |
| E2E site public | 77/77 sur ordinateur, 42/42 sur mobile |
| verify-release staging | Tous les contrôles passent |
| Captures | 60 (clair et sombre, ordinateur et mobile) |
| Nettoyage | Compte de test temporaire supprimé (0 restant), route de test retirée |
| Mémoire | Application staging à 107 Mo au repos (limite 768 Mo) ; production à 300 Mo, non touchée |

## 8. Limites connues

- Graphe interactif à nœuds et profondeur de clic en continu : non livrés (§4).
- Historique et coût des exécutions d'agents : non stockés sur le serveur (§5).
- Les 10 vues existantes (Intelligence, Couverture, GEO, Indexation, Tracking, SEO technique, SEO en masse,
  Traductions, Outils de contenu, Security Center) héritent du thème, des jetons et de l'en-tête, mais leur mise en
  page interne n'a pas été réécrite.
- « Avis Google » s'ouvre sur la collection `reviews` (saisie manuelle). L'API Google Business Profile n'est pas
  connectée.
- Prévu, non implémenté : veille de réputation de la marque.

## 9. Configuration externe requise (direction)

| Accès | Débloque |
|---|---|
| Compte de service Search Console (`GSC_SERVICE_ACCOUNT_JSON`, `GSC_SITE_URL`) | Impressions, clics, positions, inspection d'URL, statut d'indexation |
| Clé Bing Webmaster | Performances Bing |
| Clé IndexNow (production) | Notification des pages modifiées |
| Clé PageSpeed (gratuite) | Audits de performance |
| Identifiants GA4, Google Ads, Meta (pixel et jeton CAPI), TikTok, LinkedIn | Suivi des conversions ; lecture des performances publicitaires (API à décider) |
| SMTP (Hostinger) ou webhook | Notification des nouveaux leads |
| Webhook d'alertes de sécurité | Envoi des alertes critiques |
| Turnstile | Protection anti-robots des formulaires |

## 10. Prêt pour la production ?

- **Code** : prêt. Commits `d86f4de` à `4c2f946` et suivants sur `develop`, sans migration ni changement de données ;
  le retour arrière se fait par redéploiement de `a476971`.
- **Procédure prévue** :
  - identifier le commit de production et vérifier l'ascendance ;
  - sauvegarde complète ;
  - `update` uniquement (jamais `sync` ni `prepare`) ;
  - comptages de données identiques ;
  - 2FA, `os.`, `verify-release`, E2E en lecture seule.
- **Attend votre accord explicite.** Aucune mise en production n'a été faite.
