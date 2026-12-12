# Roadmap

Statuts : Terminée et testée · En cours · À développer · En attente d'informations · Bloquée techniquement · En attente de validation

| Phase | Contenu | État |
| --- | --- | --- |
| Semaine 1 — MVP | Architecture, BDD, design system, templates, CMS, FR/EN/AR + RTL, formulaire + CRM de base, SEO technique, Docker | Terminée et testée (v0.1) |
| v0.3–v0.6 | Pages de référence, Keyword Intelligence (22 255 mots-clés), Opportunity Engine, GEO 1 316 prompts, concurrents, 7 pages locales | Terminée et testée |
| **Phase 1 — Infrastructure et conformité** | Informations officielles · pages institutionnelles · pages légales · contact · formulaires · tracking + Consent Mode v2 · scripts VPS durcis | **Terminée et testée (v0.7)** — staging : en attente d'accès VPS ; légal : en attente de validation juridique |
| Phase 2 — Contenus | 7 pages locales · 32 titles · villes différenciées (publiés staging) · 7 services (brouillons) · 5 P2 · nouveaux mots-clés · moteur FAQ | En cours |
| Phase 3 — Page Builder & maillage | Page Builder (blocs, modèles, duplication, aperçu, versions, publication programmée) · Internal Linking Engine intégré à tous les templates | Terminée et testée |
| Phase 4 — Ressources | Blog Hooked Insights (livré) · pages secteurs (livrées, à activer) · 34 guides (plans) · comparatifs (modèle) · tarifs · études de cas · Academy · Observatory · outils | En cours |
| Phase 5 — Croissance | SEO & GEO Intelligence, GSC, Bing, PageSpeed, suivi GEO API (livrés, en attente d'accès) · CRM pipeline complet · agents · automatisations | En cours |
| **Phase 6 — Lancement** | Sécurité, 11 contrôles bloquants restants, préparation du VPS KVM 2, staging, mise en production (`DEPLOYMENT-CHECKLIST-FINAL.md`) | **En cours — priorité unique jusqu'au lancement** |
| Phase 7 — Hooked AI OS (après lancement) | Voir ci-dessous | À développer après le lancement |

**Gel des développements (12/12/2026)** : aucun nouveau module avant le lancement. Seuls la sécurité, la préparation du
serveur, le staging et la mise en production sont traités.

## Phase 7 — Hooked AI OS : exigences validées le 12/12/2026 (après lancement)

Architecture validée : 14 agents + Hooked AI Director (commit e7d7ddf, `HOOKED-AI-OS.md`). Méthode : **lancer, mesurer,
analyser, dépasser les concurrents, étendre la couverture nationale.**

| # | Exigence | Critère d'acceptation |
| --- | --- | --- |
| 1 | Tester individuellement les 14 agents | Pour chaque agent, au moins un résultat `hooked-agent-run/1` validé, sur données de production, dont les constats sont revérifiés à la main |
| 2 | Prioriser les mots-clés par intention commerciale, pertinence pour nos services et potentiel de conversion, pas seulement par volume | Score de priorité documenté (intention × pertinence service × valeur de conversion × demande) ; une faible demande Keyword Planner ne déclasse pas une requête B2B rentable |
| 3 | Distinguer concurrents directs, annuaires, médias et plateformes de recommandation | Champ de type renseigné pour chaque concurrent et utilisé dans les rapports (aujourd'hui : agence / annuaire) |
| 4 | Exploiter les annuaires bien positionnés comme opportunités de visibilité et d'autorité | Liste des annuaires présents sur nos requêtes cibles, avec action (profil, avis réels, lien) et statut |
| 5 | Analyser chaque ville selon la demande SEO, la concurrence, le potentiel économique et les secteurs d'activité | Fiche par ville sourcée (`/new-city-strategy`), mise à jour trimestrielle |
| 6 | Matrice de domination évolutive : service × sous-service × ville × secteur × langue | Pour chaque case : page, mot-clé principal mesuré, position GSC, présence IA, concurrent leader, prochaine action |
| 7 | Mesurer la progression réelle avant et après chaque optimisation | Chaque recommandation appliquée garde une mesure « avant » datée (GSC, relevé IA) et une mesure « après » à J+28 |
| 8 | Tester les garde-fous des agents contre les contournements et les prompt injections | Jeu de tests d'attaque (pages piégées, champs CMS, commandes déguisées) ajouté à `npm run agents:test` ; 0 contournement |
| 9 | Sécuriser le transfert des instantanés de production vers Claude Code | Instantané minimal, sans données personnelles ni stratégiques inutiles, chiffré en transit et au repos, durée de vie courte, accès journalisé ; méthode validée par écrit avant usage |
| 10 | Vérifier les conditions réelles de Claude Pro avant d'activer les tâches planifiées | Limites et crédits relus à la date d'activation ; consommation mesurée sur 2 semaines avant toute planification |
| 11 | Agents visibles progressivement dans le dashboard Hooked OS | Espace par agent : missions, statut, historique, rapports, recommandations, résultats, actions en attente de validation, coûts |
