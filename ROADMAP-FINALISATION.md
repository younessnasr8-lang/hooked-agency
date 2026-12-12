# Feuille de route — finalisation de Hooked Agency en local (12/12/2026)

Principe : finaliser en local, sans hébergement, sans dépense et sans nouveau module majeur. L'hébergement est la dernière étape.

Chaque action indique qui la porte :
- **Vous** : une information ou une décision ;
- **Dev** : un développement ;
- **Édito** : une relecture ou une rédaction à partir de vos informations.

Effort : S (moins d'une demi-journée), M (1 à 2 jours), L (plus de 2 jours).

## P0 — avant toute démonstration externe ou mise en staging

| # | Action | Qui | Effort | Dépend de | Critère de fin |
| --- | --- | --- | --- | --- | --- |
| P0-1 | Passer le dépôt GitHub en privé | Vous | S | — | Dépôt « Private » |
| P0-2 | Experts : champ « Accord confirmé » ; profils masqués en production sans accord (même logique que `verified`) | Dev + Vous | S | Décision A2 | Aucun profil non confirmé visible avec `CONTENT_PREVIEW=false` |
| P0-3 | Pages tarifs : case « ne pas indexer » (meta robots + exclusion du sitemap), cochée sur les 8 pages listées | Dev | S | Décision B1 | 24 URL en noindex et hors sitemap ; QA SEO à 0 erreur |
| P0-4 | Recalcul du mapping des mots-clés et des opportunités (code corrigé le 12/12) | Dev | S | Décision B2 | 0 mot-clé « page manquante » pointant vers une page publiée ; opportunités recalculées |
| P0-5 | Ne pas utiliser l'export du 11/12 ; refaire l'export au moment voulu | — | S | — | Export du jour, comptes neutralisés |
| ✔ | Fait le 12/12 : en-tête visible sur les pages Page Builder, file de tâches au démarrage, IP fiable du formulaire, comptes neutralisés à l'export, statut « publié » des mots-clés, CI réparée, médias sans SVG, `sharp` à jour, arrêt propre de PostgreSQL | Dev | — | — | 96/96 E2E, 12/12 unitaires, 28/28 rôles, CI locale 2/2 |

## P1 — avant la mise en production

### Contenus (le plus gros du travail restant)
| # | Action | Qui | Effort | Dépend de |
| --- | --- | --- | --- | --- |
| P1-1 | Remplir l'annexe A (études de cas) pour 15 projets, avec preuves et accords | Vous | M | — |
| P1-2 | Rédiger et publier les études de cas validées (FR, puis EN/AR) ; dépublier les 3 exemples du seed | Édito | M | P1-1 |
| P1-3 | Pages institutionnelles : Équipe, Références, Réalisations, Grille tarifaire, Notre agence, Expertises, Contact, À propos (voir `AUDIT-COMPLET.md` §5.2) | Vous + Édito | M | C1, C3, C4, C5, C6 |
| P1-4 | Relire et publier par lots les 9 services, puis les 5 pages locales, les 9 comparatifs, les 2 articles et les 25 guides | Vous + Édito | L | — |
| P1-5 | Secteurs : fusionner les doublons, enrichir et activer ceux retenus | Vous + Édito | M | B4 |
| P1-6 | Articles en cannibalisation (11) : mot-clé informationnel et lien vers la page service | Édito | S | — |
| P1-7 | Pendant la relecture : citer des sources officielles quand un fait est avancé (jamais de chiffre sans source) | Édito | — | — |

### SEO et GEO
| # | Action | Qui | Effort |
| --- | --- | --- | --- |
| P1-8 | Déclarer mot-clé principal, secondaires et intention sur les pages commerciales (services, villes, pages locales, secteurs). L'assistant SEO et le SEO en masse proposent, vous validez | Édito | M |
| P1-9 | Ajouter `dateModified` (et `datePublished` pour les guides et articles) dans les données structurées | Dev | S |
| P1-10 | Corriger les 33 title / meta hors plage (pages légales, système, outils AR, villes EN/AR) | Édito (SEO en masse) | S |
| P1-11 | Remplir le glossaire de marque, puis tester la traduction sur 1 service | Vous + Dev | S |

### Technique
| # | Action | Qui | Effort |
| --- | --- | --- | --- |
| P1-12 | Publier le brouillon Navigation en local, contrôle visuel, puis E2E | Dev | S |
| P1-13 | CSP en report-only | Dev | S |
| P1-14 | LibreTranslate : test sur votre ordinateur (Docker), ou ici après autorisation des domaines de modèles | Vous + Dev | S |
| P1-15 | Canal de notification des leads (webhook n8n gratuit ; SMTP si accord) | Vous + Dev | S |
| P1-16 | Pages légales : relecture par un juriste, CNDP | Vous | — |
| P1-17 | Hébergement (dernière étape) : checklist `reports/CHECKLIST-STAGING-2026-12-11.md`, persistance sous Docker, IDs de tracking, GSC/Bing | Vous + Dev | M |

## P2 — après la mise en ligne

| # | Action |
| --- | --- |
| P2-1 | Brancher Search Console, Bing Webmaster Tools et PageSpeed ; premier rapport de positions réelles |
| P2-2 | Échantillon mensuel de 20 prompts IA saisi à la main (gratuit) avant toute API |
| P2-3 | Visuels dédiés pour les services et villes encore en visuel générique |
| P2-4 | Rapport mensuel simple (GSC + leads + dépenses) ; saisie des dépenses publicitaires (CPL, ROAS) |
| P2-5 | Automatisations marketing via n8n (webhook existant), sans nouveau module |
| P2-6 | Portabilité : reverse-proxy optionnel dans Compose, stockage des médias S3-compatible |
| P2-7 | IndexNow (Bing), avis clients réels, Observatory public |
| P2-8 | Mises à jour Payload / exceljs (vulnérabilités transitives) |

## Ordre recommandé pour les 2 prochaines semaines
1. **Jour 1** : P0-1 à P0-4, 4 petites actions qui attendent vos décisions.
2. **En parallèle, de votre côté** : remplir l'annexe A et les informations C1 à C7.
3. **Semaine 1** : relecture et publication des services et pages locales (P1-4) ; mots-clés et intentions (P1-8) ; `dateModified` (P1-9).
4. **Semaine 2** : études de cas et pages institutionnelles (P1-2, P1-3) ; guides et comparatifs par lots ; secteurs.
5. **Ensuite** : hébergement (P1-17).

---

## Annexe A — Questionnaire d'étude de cas (une fiche par projet)

1. **Client** : nom, ou description anonymisée (« groupe hôtelier à Marrakech »). **Accord écrit de publication** : oui / non (joindre).
2. **Secteur, ville, période** (début et fin, ou « en cours depuis »).
3. **Point de départ** : problème, chiffres de départ et leur source (capture GA4, Google Ads, Meta, CRM, Search Console).
4. **Objectif** convenu avec le client.
5. **Ce que Hooked a fait** : services (SEO, Ads, social…), actions concrètes, budget média si publiable.
6. **Résultats** : 2 à 4 chiffres avec la période de comparaison et **la preuve** (capture). Sans preuve, le chiffre n'est pas publié.
7. **Citation du client** (facultative, avec accord).
8. **Visuels autorisés** : logo, captures, photos.
9. Langues de publication : FR, EN, AR.

**Critères pour choisir les 15 études :**
- couvrir les services à plus forte demande : site web, SEO, Meta Ads, branding, e-commerce, réseaux sociaux ;
- couvrir les 6 villes ;
- couvrir les secteurs que vous voulez activer ;
- privilégier les résultats récents (moins de 18 mois) et mesurables.
