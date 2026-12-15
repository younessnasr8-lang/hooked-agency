# Hooked OS — correspondance des routes (ancienne → nouvelle interface)

Date : 14/12/2026 · Version : 0.26.0 (staging) · Référence production : 0.25.1 (a476971)

## Principe

- **Aucune URL existante ne change.** Toutes les routes d'administration (`/admin/collections/<slug>`, `/admin/globals/<slug>`,
  `/admin/<vue>`, `/securite/2fa`) restent valides : favoris, liens internes et habitudes sont conservés.
- Seul l'**emplacement dans la navigation** change : les 44 collections, 7 globals et 10 vues sont rangés dans les 12 groupes
  validés. Les 7 nouvelles vues (`/admin/system`, `/actions`, `/activity`, `/pipeline`, `/attribution`, `/linking`, `/agents`)
  s'ajoutent sans rien remplacer.
- Les entrées filtrées (ex. « Robots IA » = `ai-traffic` filtré sur `kind = bot`) ouvrent la liste Payload existante avec un
  filtre : la liste complète reste accessible depuis le même écran.
- Une entrée sans route est **prévue** : affichée grisée avec la mention « Prévu », jamais cliquable.
- La visibilité suit les permissions de lecture réelles de l'utilisateur (mêmes règles que les écrans) : un lien n'est
  jamais proposé à un rôle qui ne peut pas l'ouvrir.
- Contrôle automatique : `tests/unit/os-navigation.test.ts` échoue si une collection, un global ou une vue de la configuration
  n'est pas atteignable depuis la navigation, ou si une entrée active n'a pas de route.

## Collections et globals techniques sans entrée de menu

`payload-kv`, `payload-locked-documents`, `payload-preferences`, `payload-migrations`, `payload-query-presets` (vues
enregistrées, gérées depuis chaque liste), `payload-jobs-stats` : tables internes de Payload, sans écran de gestion.

## Ancienne navigation → nouvelle

| Ancien lien (barre latérale 0.25) | Nouveau groupe |
|---|---|
| SEO & GEO Intelligence (`/admin/intelligence`) | 03 SEO Intelligence → Tableau de bord SEO |
| Couverture (`/admin/coverage`) | 03 SEO Intelligence → Couverture services × villes |
| GEO (`/admin/geo`) | 04 GEO Intelligence → Visibilité dans les IA |
| Indexation (`/admin/indexation`) | 05 Indexation Manager → Tableau de bord |
| Marketing & Tracking (`/admin/tracking`) | 06 Marketing & Tracking → Tableau de bord (et 12 Paramètres → Intégrations) |
| Automatisations SEO / GEO (`/admin/seo-tools`) | 03 SEO Intelligence → SEO technique et automatisations |
| SEO en masse (`/admin/seo-bulk`) | 03 SEO Intelligence → Éditeur SEO en masse |
| Traductions (`/admin/translations`) | 08 Content Studio → Traductions |
| Outils de contenu (`/admin/content-tools`) | 08 Content Studio → Import et export ; 11 → Rôles et permissions |
| Security Center (`/admin/security`, super-admin) | 11 Security Center → Tableau de bord sécurité |
| Groupes Payload « Administration », « CRM », « Contenu », « Contenus », « Hooked OS », « Intelligence », « Intelligence SEO / GEO », « Marketing & Tracking », « Pages commerciales », « Preuves », « Preuves & réputation », « Réglages du site », « Traduction » | Répartis entrée par entrée ci-dessous |
| Tableau de bord Payload (cartes des collections) + tableau d'avancement | 01 Tableau de bord exécutif (le tableau d'avancement y est conservé, section « Avancement ») |

## Nouvelle navigation, entrée par entrée

### 01 · Vue d'ensemble

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Tableau de bord exécutif | `/admin` | En place | Dashboard Payload + tableau d’avancement (Readiness) |
| Performance business | `/admin#business` | En place | — |
| Santé du système | `/admin/system` | En place | Tableau d’avancement (Readiness) |
| Actions prioritaires | `/admin/actions` | En place | Nouvelle vue (0.26) |
| Activité récente | `/admin/activity` | En place | Nouvelle vue (0.26) |

### 02 · CRM & Ventes

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Leads | `/admin/collections/leads` | En place | CRM → Leads |
| Pipeline commercial | `/admin/pipeline` | En place | Panneau CRM en tête de la liste des leads |
| Tâches commerciales | `/admin/collections/lead-tasks` | En place | CRM → Tâches |
| Relances à faire | `/admin/collections/lead-tasks + filtre` | En place | CRM → Tâches commerciales |
| Attribution des conversions | `/admin/attribution` | En place | Nouvelle vue (0.26) |
| Reporting commercial | `/admin/attribution#reporting` | En place | Nouvelle vue (0.26) |

### 03 · SEO Intelligence

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Tableau de bord SEO | `/admin/intelligence` | En place | Lien « SEO & GEO Intelligence » |
| Mots-clés | `/admin/collections/keywords` | En place | Intelligence SEO / GEO → Mots-clés |
| Opportunités SEO | `/admin/collections/seo-opportunities` | En place | Intelligence SEO / GEO → Opportunités SEO / GEO |
| Concurrents | `/admin/collections/competitors` | En place | Intelligence SEO / GEO → Concurrents |
| Relevés concurrents | `/admin/collections/competitor-observations` | En place | Intelligence SEO / GEO → Observations concurrentielles |
| Performances Google Search Console | `/admin/collections/search-performance + filtre` | En place, accès externe requis | Intelligence SEO / GEO → Performances Google / Bing |
| Performances Bing | `/admin/collections/search-performance + filtre` | En place, accès externe requis | Intelligence SEO / GEO → Performances Google / Bing |
| Couverture services × villes | `/admin/coverage` | En place | Lien « Couverture » |
| Décisions de couverture | `/admin/collections/coverage-decisions` | Nouveau (phase 2) | — |
| Maillage interne | `/admin/linking` | En place | Nouvelle vue (0.26) |
| Registre des liens internes | `/admin/collections/internal-links` | En place | Intelligence SEO / GEO → Maillage interne |
| SEO technique et automatisations | `/admin/seo-tools` | En place | Lien « Automatisations SEO / GEO » |
| Audits PageSpeed | `/admin/collections/performance-audits` | En place, accès externe requis | Intelligence SEO / GEO → Performance (PageSpeed) |
| Éditeur SEO en masse | `/admin/seo-bulk` | En place | Lien « SEO en masse » |
| Redirections | `/admin/collections/redirects` | En place | Administration → Redirections |

### 04 · GEO Intelligence

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Visibilité dans les IA | `/admin/geo` | En place | Lien « GEO » |
| Prompts IA | `/admin/collections/ai-prompts` | En place | Intelligence SEO / GEO → Prompts IA (GEO) |
| Relevés des moteurs IA | `/admin/collections/ai-observations` | En place | Intelligence SEO / GEO → Observations IA |
| Citations et mentions | `/admin/collections/ai-observations + filtre` | En place | Intelligence SEO / GEO → Observations IA |
| Trafic depuis les IA | `/admin/collections/ai-traffic + filtre` | En place | Intelligence → Trafic IA |
| Robots IA | `/admin/collections/ai-traffic + filtre` | En place | Intelligence → Trafic IA |
| Opportunités GEO | `/admin/geo#mentions` | En place | — |

### 05 · Indexation Manager

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Tableau de bord d'indexation | `/admin/indexation` | En place | Lien « Indexation » |
| Inventaire des URL | `/admin/collections/index-urls` | En place | Intelligence → Indexation : URL |
| Surveillance des sitemaps | `/admin/collections/index-urls + filtre` | En place | Intelligence → Indexation : URL |
| Statut d'indexation Google | `/admin/collections/index-urls + filtre` | En place, accès externe requis | Intelligence → Indexation : URL |
| Soumissions IndexNow | `/admin/collections/index-submissions + filtre` | En place | Intelligence → Indexation : journal |
| Historique des soumissions | `/admin/collections/index-submissions` | En place | Intelligence → Indexation : journal |
| Erreurs d'indexation | `/admin/collections/index-urls + filtre` | En place | Intelligence → Indexation : URL |

### 06 · Marketing & Tracking

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Tableau de bord marketing | `/admin/tracking` | En place | Lien « Marketing & Tracking » |
| Intégrations | `/admin/collections/tracking-integrations` | En place | Marketing & Tracking → Tracking : intégrations |
| Google Tag Manager | `/admin/collections/tracking-integrations + filtre` | En place | Marketing & Tracking → Tracking : intégrations |
| GA4 | `/admin/collections/tracking-integrations + filtre` | En place, accès externe requis | Marketing & Tracking → Tracking : intégrations |
| Google Ads | `/admin/collections/tracking-integrations + filtre` | En place, accès externe requis | Marketing & Tracking → Tracking : intégrations |
| Meta Ads et CAPI | `/admin/collections/tracking-integrations + filtre` | En place, accès externe requis | Marketing & Tracking → Tracking : intégrations |
| TikTok Ads | `/admin/collections/tracking-integrations + filtre` | En place, accès externe requis | Marketing & Tracking → Tracking : intégrations |
| LinkedIn Ads | `/admin/collections/tracking-integrations + filtre` | En place, accès externe requis | Marketing & Tracking → Tracking : intégrations |
| Scripts de suivi | `/admin/collections/tracking-scripts` | En place | Marketing & Tracking → Tracking : scripts |
| Événements de conversion | `/admin/collections/tracking-events` | En place | Marketing & Tracking → Tracking : événements |
| Dépenses publicitaires | `/admin/collections/ad-spend` | En place | CRM → Dépenses publicitaires |
| Consentement et coupure d’urgence | `/admin/globals/tracking-control` | En place | Marketing & Tracking → Tracking : réglages généraux |
| Journal du tracking | `/admin/collections/tracking-logs` | En place | Marketing & Tracking → Tracking : journal |

### 07 · Site & Page Builder

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Pages | `/admin/collections/pages` | En place | Contenu → Pages |
| Modèles de page | `/admin/collections/page-templates` | En place | Contenu → Modèles de pages |
| Services | `/admin/collections/services` | En place | Pages commerciales → Services |
| Catégories de services | `/admin/collections/service-categories` | En place | Contenu → Catégories de services |
| Villes | `/admin/collections/cities` | En place | Pages commerciales → Villes |
| Secteurs | `/admin/collections/sectors` | En place | Pages commerciales → Secteurs |
| Pages service × ville | `/admin/collections/local-services` | En place | Pages commerciales → Services × villes |
| FAQ | `/admin/collections/faqs` | En place | Contenu → FAQ Intelligence |
| Tarifs et offres | `/admin/collections/pricing-offers` | En place | Contenu → Tarifs & offres |
| Navigation et méga-menu | `/admin/globals/navigation` | En place | Réglages du site → Menus et pied de page |
| Pied de page | `/admin/globals/navigation` (onglet « Pied de page ») | En place | Réglages du site → Menus et pied de page |
| Textes — accueil, menus, CTA | `/admin/globals/ui-texts` | En place | Textes du site → Textes — Accueil, menus, CTA et pied de page |
| Textes — services, villes, secteurs | `/admin/globals/ui-texts-pages` | En place | Textes du site → Textes — Pages services, villes et secteurs |
| Textes — formulaires et tarifs | `/admin/globals/ui-texts-forms` | En place | Textes du site → Textes — Formulaires, devis et tarifs |
| Textes — blog, outils, ressources | `/admin/globals/ui-texts-resources` | En place | Textes du site → Textes — Blog, outils et ressources |
| Textes — études de cas et divers | `/admin/globals/ui-texts-cases` | Nouveau (0.26 : groupe « Études de cas » sorti de « Textes — blog, outils, ressources », illisible au-delà de 100 colonnes PostgreSQL) | Textes du site → Textes — Blog, outils et ressources |

### 08 · Content Studio

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Articles | `/admin/collections/posts` | En place | Contenus → Articles |
| Catégories d'articles | `/admin/collections/post-categories` | En place | Contenus → Catégories d’articles |
| Calendrier éditorial | `/admin/collections/payload-jobs + filtre` | En place | Hooked OS → Tâches planifiées |
| Brouillons et relectures | `/admin/collections/posts + filtre` | En place | Contenus → Articles |
| Médiathèque | `/admin/collections/media` | En place | Contenus → Médias |
| Traductions | `/admin/translations` | En place | Lien « Traductions » |
| Glossaire | `/admin/collections/glossary` | En place | Traduction → Glossaire de la marque |
| Mémoire de traduction | `/admin/collections/translation-memory` | En place | Traduction → Mémoire de traduction |
| Import et export | `/admin/content-tools` | En place | Lien « Outils de contenu » |

### 09 · Autorité & Réputation

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Études de cas | `/admin/collections/case-studies` | En place | Preuves → Études de cas |
| Références clients | `/admin/collections/clients` | En place | Preuves → Clients (logos) |
| Logos clients | `/admin/collections/clients + filtre` | En place | Preuves → Clients (logos) |
| Témoignages | `/admin/collections/testimonials` | En place | Preuves → Témoignages |
| Avis Google | `/admin/collections/reviews` | En place | Preuves & réputation → Avis |
| Experts | `/admin/collections/experts` | En place | Preuves → Experts |
| Fichiers de preuve | `/admin/collections/proof-files` | En place | Preuves → Preuves (privées) |
| Réputation de la marque | `—` | Prévu (non cliquable) | — |

### 10 · Agents IA & Automatisations

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| AI Director | `/admin/agents` | En place | Nouvelle vue (0.26) |
| Agents spécialisés | `/admin/agents#agents` | En place | Nouvelle vue (0.26) |
| Tâches planifiées | `/admin/collections/payload-jobs` | En place | Hooked OS → Tâches planifiées |
| Historique d'exécution | `/admin/collections/automation-logs` | En place | Hooked OS → Journal |
| Recommandations | `/admin/actions#recommandations` | En place | Nouvelle vue (0.26) |
| Centre d'approbation | `/admin/actions#approbations` | En place | Nouvelle vue (0.26) |
| Exécutions d'intégrations | `/admin/collections/integration-runs` | En place | Intelligence SEO / GEO → Intégrations — journal |
| Supervision et alertes | `/admin/system#alertes` | En place | Nouvelle vue (0.26) |

### 11 · Security Center

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Tableau de bord sécurité | `/admin/security` | En place | Lien « Security Center » |
| Utilisateurs | `/admin/collections/users` | En place | Administration → Utilisateurs |
| Rôles et permissions | `/admin/content-tools#roles` | En place | — |
| Double authentification | `/securite/2fa` | En place | — |
| Codes de secours | `/securite/2fa?action=codes-secours` | En place | — |
| Événements de sécurité | `/admin/collections/security-events` | En place | (masquée) Administration → Journal de sécurité |
| Journal d'authentification | `/admin/collections/security-events + filtre` | En place | (masquée) Administration → Journal de sécurité |
| État des sauvegardes | `/admin/system#sauvegardes` | En place | Nouvelle vue (0.26) |

### 12 · Paramètres

| Entrée | Route (inchangée ou nouvelle) | Statut | Ancien emplacement |
|---|---|---|---|
| Paramètres généraux | `/admin/globals/site-settings` | En place | Administration → Paramètres du site |
| Configuration du site | `/admin/system#configuration` | En place | Nouvelle vue (0.26) |
| Langues | `/admin/system#langues` | En place | Nouvelle vue (0.26) |
| Préférences de l'application | `/admin/account` | En place | — |
| Configuration des intégrations | `/admin/tracking` | En place | — |
| Informations système | `/admin/system#systeme` | En place | Nouvelle vue (0.26) |
