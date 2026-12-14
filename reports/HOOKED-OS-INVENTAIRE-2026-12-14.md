# Hooked OS — inventaire des fonctionnalités (référence : production 0.25.1, `a476971`)

Établi le 14/12/2026 à partir du code, des bases de production et de staging (lecture seule), des variables
d'environnement réellement présentes dans les conteneurs (noms seulement) et des contrôles `tracking check`.
Aucune intégration n'est déclarée opérationnelle sans preuve.

## Légende

| Statut | Sens |
|---|---|
| ✅ Opérationnel | En production, utilisé ou vérifié |
| ⚙️ Non configuré | Code en place, configuration ou données manquantes (sans identifiant externe) |
| 🧪 Non testé en réel | Code en place et testé en staging, jamais exercé en production |
| 🟡 Partiel | Une partie seulement est en place |
| 🔑 Bloqué (identifiants) | Nécessite un accès ou une clé externe |
| ⬜ Non implémenté | Absent |

## 1. Site public et contenus

| Fonction | Statut | Preuve |
|---|---|---|
| Site FR / EN / AR (RTL), hreflang, canonical, sitemaps | ✅ | Crawl final : 393 pages, 0 erreur hreflang ou canonical, profondeur ≤ 2 |
| Services (38), catégories (8), villes (6), secteurs (16 publiés / 18), pages locales (19 publiées / 32) | ✅ | Base de production |
| Page Builder, 5 modèles de page, duplication, aperçu en direct | ✅ | `page_templates` = 5 ; aperçu sur `os.` (E2E staging) |
| FAQ centrales (45), textes d'interface (4 globals) | ✅ | Base |
| Offres tarifaires (collection `pricing-offers`) | ⚙️ | 0 enregistrement ; les pages tarifs du site viennent du code (`src/content/pricing.ts`) |
| Articles Insights (27) | 🟡 | 27 brouillons rédigés FR/EN/AR, 0 publié ; dossiers de relecture pour 2 articles |
| Academy, Observatory | 🟡 | Construits ; Academy noindex (0 guide publié), Observatory 404 (`OBSERVATORY_PUBLIC=false`) |
| Outils gratuits (16) | ✅ | Liés depuis l'accueil (0.25.1) |

## 2. SEO et GEO

| Fonction | Statut | Preuve |
|---|---|---|
| Mots-clés (23 154), Keyword Intelligence, import | ✅ | Base ; requêtes SQL agrégées (correctif mémoire 0.24) |
| Opportunity Engine | ✅ | 197 opportunités |
| Concurrents (24) et relevés (28) | ✅ | Base |
| Matrice de couverture service × ville | ✅ | 228 cellules, équivalence vérifiée |
| Moteur de maillage interne | ✅ | 3 342 liens, graphe recalculé et validé le 14/12 |
| SEO en masse, assistant SEO/GEO, redirections 301 automatiques | ✅ | Module en place ; 0 redirection enregistrée |
| Performances Google Search Console / Bing | 🔑 | `GSC_SERVICE_ACCOUNT_JSON`, `BING_WEBMASTER_API_KEY` vides ; `search_performance` = 0 ; import CSV possible |
| Audits PageSpeed | 🔑 | `PAGESPEED_API_KEY` vide ; `performance_audits` = 0 |
| Prompts GEO (2 516) | ✅ | Base |
| Relevés GEO (réponses des moteurs IA) | ⚙️ | `ai_observations` = 0 : relevé manuel non effectué ; API payantes non autorisées |
| Trafic IA : robots et visites depuis les IA | ✅ | `ai_traffic` = 878 en production |
| Citations et mentions IA (agrégat dédié) | ⬜ | Dérivable des relevés GEO une fois saisis |

## 3. Indexation Manager

| Fonction | Statut | Preuve |
|---|---|---|
| Inventaire des URL, historique, file de demandes manuelles | 🧪 | En production depuis le 14/12 ; premier passage quotidien prévu le 15/12 à 04:40 UTC (`index_urls` = 0) ; 396 URL en staging |
| Inspection Google | 🔑 | Compte de service Search Console absent |
| IndexNow / Bing | 🔑 | Aucune soumission (`index_submissions` = 0) ; clé et accès Bing à confirmer |
| Reprise des tâches planifiées interrompues | ✅ (correctif) | Tâche bloquée « en cours » depuis le 14/12 04:40 sur le staging, après un arrêt brutal → libération au démarrage (0.26.0) |

## 4. Marketing et tracking

| Fonction | Statut | Preuve |
|---|---|---|
| Consent Mode v2 (refus par défaut), vérification de domaine, scripts personnalisés | ✅ | `tracking check` |
| Google Tag Manager | ✅ / ⚙️ | GTM-PQ3D5HD2 chargé après consentement ; conteneur publié mais vide |
| GA4, Google Ads, Meta (pixel et CAPI), TikTok, LinkedIn, Microsoft UET, Clarity | 🔑 | `not-configured` ; `META_CAPI_TOKEN` vide |
| Catalogue d'événements (16), journal (68 entrées), coupure d'urgence | ✅ | Base |
| Dépenses publicitaires | ⚙️ | `ad_spend` = 0 |

## 5. CRM

| Fonction | Statut | Preuve |
|---|---|---|
| Formulaires de contact et de devis → leads | 🧪 | 0 lead en production ; parcours testé en staging (26 leads de test) |
| Pipeline, tâches, rappels horaires | 🧪 | Tâche `crmReminders` active (53 exécutions) ; 0 tâche en production |
| **Notifications de nouveau lead (e-mail, webhook)** | 🔑 | **`SMTP_*` et `LEADS_WEBHOOK_URL` vides : un lead réel serait enregistré sans notification** |
| Attribution (UTM, source) | ✅ | Champs enregistrés sur chaque lead |

## 6. Preuves et réputation

| Fonction | Statut | Preuve |
|---|---|---|
| Études de cas (9), clients (17), experts (8) | ✅ | Seuls les éléments vérifiés sont publics (correctif API 0.24) |
| Témoignages, avis Google, fichiers de preuve | ⚙️ | 0 enregistrement |
| Veille de réputation de marque | ⬜ | — |

## 7. Traduction et automatisation

| Fonction | Statut | Preuve |
|---|---|---|
| Mémoire de traduction (6 180), vue Traductions, glossaire | ✅ / ⚙️ | Glossaire vide |
| Traduction automatique DeepL | 🔑 | `DEEPL_API_KEY` vide |
| Tâches planifiées (publications programmées, rappels CRM, indexation) | ✅ | `payload_jobs` |
| Journal d'automatisation, exécutions d'intégrations | ✅ / ⚙️ | `integration_runs` = 0 |
| Agents IA (14 + AI Director) | 🟡 | Définitions, règles, contrôle des sorties et instantané dans le dépôt ; aucune exécution planifiée ni interface dans Hooked OS ; `ANTHROPIC_API_KEY` vide (non autorisé) |

## 8. Sécurité et plateforme

| Fonction | Statut | Preuve |
|---|---|---|
| Sous-domaine `os.`, cookies sécurisés, CSRF, CSP sans balise, noindex | ✅ | Contrôles du déploiement 0.25.1 |
| 2FA TOTP chiffrée, codes de secours, limitation des tentatives | ✅ | Secret lisible avec la clé de production ; régénération des codes |
| Security Center, journal (22 événements en production) | ✅ | Base |
| État des sauvegardes | ✅ | `BACKUP_STATUS_FILE` monté ; sauvegarde quotidienne, copie hors site, test de restauration hebdomadaire (cron) |
| Thème clair / sombre de l'administration | 🟡 | Thème natif de Payload, non personnalisé |
| Vues enregistrées dans les listes | ⬜ | Activées en 0.26.0 (préréglages de requêtes) |

## 9. Interface Hooked OS (avant refonte)

- **Navigation.** 13 groupes Payload hétérogènes (« Contenu » et « Contenus », « Preuves » et « Preuves &
  réputation », « Intelligence » et « Intelligence SEO / GEO »…), plus 10 liens de vues personnalisées en tête du
  menu.
- **Accueil.** Tableau d'avancement du lancement (`Readiness`) ; aucun tableau de bord exécutif.
- **Liens morts.** Aucun lien du menu vers une fonction absente.

## Correctifs techniques réalisés dans cette phase (sans décision stratégique ni identifiant)

1. **Tâches planifiées bloquées.** Au démarrage, libération des tâches restées « en cours » plus de 2 h ; la tâche
   d'indexation du staging était bloquée depuis le 14/12 04:40. `src/lib/jobs/recover.ts`, test unitaire.
2. **Suivi global.** Statuts périmés corrigés : Indexation Manager en production ; secteurs dans le menu.

## Configurations externes à fournir

| Besoin | Débloque |
|---|---|
| SMTP (hôte, utilisateur, mot de passe) ou URL de webhook | Notifications de leads, rappels CRM par e-mail |
| Compte de service Google Search Console | Performances GSC, inspection de l'indexation |
| Clé API Bing Webmaster | Performances Bing, soumissions |
| Clé API PageSpeed (gratuite) | Audits de performance |
| Identifiants GA4, Google Ads, Meta (pixel, jeton CAPI), TikTok, LinkedIn, UET, Clarity | Mesure et conversions |
| Clé DeepL (facultatif, payant au-delà du quota gratuit) | Traduction automatique |
