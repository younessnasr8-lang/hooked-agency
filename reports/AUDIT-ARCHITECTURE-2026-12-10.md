# Audit d'architecture — 10 décembre 2026 (v0.13.0)

Périmètre : technique, éditorial, multilingue, SEO et GEO. Mesures faites en local sur le build de production
(Next.js 16.5 standalone + Payload 3.95 + PostgreSQL 16), machine de 2 vCPU / 8 Go.

## 1. Base de données (PostgreSQL 16)

| Élément | Constat |
| --- | --- |
| Tables | 259 (collections, tables localisées `_locales`, versions `_v`, relations `_rels`) |
| Clés étrangères | 385 — intégrité vérifiée par les incidents corrigés pendant la génération des médias |
| Index | 1 271 ; index sur `slug` dans toutes les tables localisées |
| Taille | 85 Mo base, 20 Mo médias |
| Versions | brouillons activés sur services, villes, locales, secteurs, pages, articles, preuves ; `maxPerDoc` limite l'historique (30) |
| Migrations | versionnées (`src/migrations`), dernière : `20261210_215752_subservice_keyword_intent` |

Verdict : schéma relationnel sain, prêt pour plusieurs milliers d'URL. Point d'attention : le nombre de tables de versions
grossit avec l'usage ; `maxPerDoc` le borne.

## 2. Routes et gabarits

- 15 fichiers de page/route sous `src/app/(frontend)/[locale]/…` ; une route catch-all résout l'alias localisé via
  `resolveSlug` (5 requêtes parallèles indexées sur `slug`), puis choisit le gabarit (service, ville, page locale, secteur,
  page, article, tarif, guide, comparatif).
- URL sans slash final, préfixe de langue `fr` / `en` / `ar`, RTL pour l'arabe, un seul H1 par page (QA : 0 erreur).
- Aucune redirection par IP ou langue du navigateur.

## 3. Cache et rendu

- ISR, `revalidate = 300` s ; revalidation à la publication via les hooks Payload.
- **Point de déploiement** : un cache de routes ISR périmé (`.next/server/route-cache`) a servi un HTML pointant vers une
  ancienne feuille de style. Le déploiement doit purger ce cache (image Docker neuve : OK ; sinon supprimer le dossier).
- TTFB mesuré (requête unique, pages en cache) : 4–8 ms ; sitemap ≈ 2 ms.
- Mémoire de next-server après un parcours de 444 pages : ≈ 610 Mo.
- **Test de charge non effectué** : l'exécution d'autocannon a été refusée par la politique de sécurité de
  l'environnement. À lancer avec votre accord, idéalement sur le staging.

## 4. API et tâches de fond

- API REST Payload + endpoints maison `/api/seo/*` (slug, meta, keywords, faq, translate, audit, audit-all,
  cannibalisation, status) protégés par rôle.
- « Worker » : file de tâches Payload (`autoRun` cron) dans le processus — rappels CRM. Suffisant à cette échelle ;
  à sortir dans un processus dédié si le volume de tâches augmente.
- Hooks : garde de publication (contenu local vérifié, juriste), audit SEO bloquant (`SEO_AUDIT_BLOCKING=off` pour le
  désactiver), redirection 301 automatique.

## 5. Capacité pour des milliers d'URL

- Plafonds supprimés : sitemap, liste d'articles et graphe de maillage utilisent `limit: 0, pagination: false`.
- Sitemap segmenté par type et par langue.
- Point à surveiller au-delà de ~5 000 URL : le graphe de maillage est chargé en mémoire ; prévoir un cache ou un calcul
  incrémental à ce stade.

## 6. Éditorial, multilingue, SEO, GEO

- Slugs localisés dans le CMS ; pages système dans `src/i18n/config.ts`.
- hreflang + canonical automatiques : 0 manquant sur toutes les collections.
- Lecture EN/AR toujours avec `fallbackLocale: false` dans les scripts, pour ne pas recopier le français.
- Preuves (`verified`), pages locales (`qualityChecked`) et légales (validation juriste) protégées par des hooks.
- GEO : réponses directes, FAQ, prompts GEO par service ; suivi par API désactivé (`GEO_API_ENABLED`) faute
  d'autorisation de dépense.

## 7. Ressources VPS

| Élément | Minimum | Recommandé |
| --- | --- | --- |
| vCPU | 4 | 6–8 |
| RAM | 8 Go | 16 Go (LibreTranslate : 2–4 Go) |
| Disque | 100 Go NVMe | 200 Go NVMe |
| Système | Ubuntu 24.04 LTS | idem |
| Pile | Nginx, Node 22, PostgreSQL 16, Docker | + LibreTranslate, monitoring externe |

Staging et production sur le même VPS, bases et volumes séparés, staging en noindex avec authentification.
