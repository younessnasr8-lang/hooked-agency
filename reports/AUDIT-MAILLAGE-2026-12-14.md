# Audit du maillage interne — production, 14/12/2026

Source : crawl réel du HTML rendu de https://hookeddigitalagency.com (18:17 UTC, `scripts/crawl-audit.mjs`, requêtes
séquentielles), complété par la base de production en lecture seule. Données brutes :
`reports/audit/crawl-prod-2026-12-14.json`. Aucune valeur estimée.

## 1. Inventaire

| Élément | Valeur |
|---|---|
| URL explorées | 459 (453 en 200, 6 en 404) |
| Pages par langue | FR 151, EN 151, AR 151 (même couverture, `dir="rtl"` sur toutes les pages AR) |
| Services | 38 publiés (37 dans le méga-menu, 1 hors menu : Génération de leads B2B) |
| Catégories | 8 (stratégie 4, ads 10 dont 9 au menu, SEO 3, social 4, web 6, branding 3, CRM 4, IA 4) |
| Pages locales service × ville | 19 publiées, 13 brouillons |
| Villes | 6 publiées (Casablanca 10 pages locales, Rabat 3, Marrakech 3, Tanger 2, Agadir 1, Dakhla 0) |
| Secteurs | 16 pages publiées sur 18 |
| Articles Insights | **0 publié sur 27** |
| Moteur de maillage (`internal-links`) | 2 712 liens automatiques (service associé 873, autre ville 550, déclinaisons locales 356, confiance 288, même ville 240, conversion 219, même service 72, hub ville 66, parent 48) |

Liens relevés (pages en 200) :
- 18 122 liens contextuels dans `<main>`, hors navigation ;
- 1 073 liens dans le texte des paragraphes, sur 319 pages ;
- 68 497 liens de gabarit (en-tête, pied de page, navigation).

## 2. Ce qui est sain

- **Accessibilité depuis l'accueil.** Toutes les pages indexables sont à 1 ou 2 clics de l'accueil de leur langue :
  0 page à plus de 3 clics.
- **Orphelines.** 0 page sans aucun lien entrant (tous liens confondus).
- **Liens internes.** 0 lien vers une redirection, 0 lien contextuel vers une autre langue, 0 canonical incohérent.
- **Hreflang et titres.** 0 erreur hreflang (réciprocité vérifiée), 1 seul H1 partout, 0 page indexable hors sitemap.
- **Services.** Tous les services ont au moins 4 liens contextuels entrants (moyenne 17,6), toutes langues confondues.

## 3. Défauts constatés

| # | Défaut | Ampleur | Cause | Correctif |
|---|---|---|---|---|
| D1 | Lien vers l'Observatory, qui répond **404** | 453 liens : toutes les pages, en-tête, 3 langues | Le menu Ressources ne tient pas compte de `OBSERVATORY_PUBLIC` | Corrigé sur le staging (a1a64f8) |
| D2 | Liens vers Insights et l'Academy, pages **noindex** | 2 052 liens (153 par hub et par langue) + 63 pages de catégories noindex | Pied de page, accueil et bloc écosystème affichés sans article publié ni guide suffisant | Corrigé sur le staging : liens affichés seulement si la destination est publiée et indexable |
| D3 | Guide « Choisir une agence SEO » (FR/EN/AR) **inatteignable depuis l'accueil** | 3 pages, accessibles par le seul sitemap | Aucun lien entrant contextuel ni de menu | À valider : liens depuis Agence SEO, Agence GEO et l'annuaire des services |
| D4 | Ce même guide pointe vers un **article non publié (404)** | 3 liens | Lien vers `comment-choisir-agence-marketing-digital-maroc` (brouillon) dans le contenu | Correction de contenu à valider : retirer le lien ou publier l'article |
| D5 | Pages « Mentions légales », « Expertises », « Notre agence » sans lien contextuel entrant | 12 pages (4 × 3 langues) | Liées seulement par le gabarit | Faible priorité ; « Expertises » et « Notre agence » méritent des liens contextuels |
| D6 | Pages indexables avec moins de 3 liens contextuels entrants | 53 pages : hubs Villes, Outils et Tarifs ; 15 pages tarifs ; 1 secteur EN/FR (tourisme) | Pages tarifs liées seulement depuis leur service | Lien tarifs ↔ catégorie, hub tarifs depuis l'annuaire des services |
| D7 | Titres en double | 7 groupes, uniquement sur des pages noindex (catégories Insights FR/EN) | Libellés de catégorie identiques en FR et EN | À traiter avant de publier Insights |

## 4. Services sous-maillés (FR, liens contextuels entrants)

| Rang | Service | Liens contextuels entrants |
|---|---|---|
| Plus faibles | Agents IA | 4 |
| | Application mobile | 5 |
| | Stratégie digitale, E-réputation, Chatbot IA, Marketing d'influence | 6 |
| | Growth, Inbound, Email marketing, Développement web, Marketing 360° | 8 |
| | TikTok Ads | 10 |
| Plus forts | Data & tracking | 44 |
| | Agence SEO | 39 |
| | Meta Ads | 36 |
| | Google Ads, Réseaux sociaux | 35 |

Les services d'IA, de stratégie et de développement reçoivent 5 à 10 fois moins de liens que SEO, Ads et Data. C'est
la première cible des liens contextuels inter-clusters, par exemple :
- Chatbot IA → WhatsApp → CRM → Agents IA ;
- Stratégie → Growth → Performance.

## 5. Points d'architecture à arbitrer avant la matrice des 77 familles

1. **Les chiffres diffèrent entre deux demandes.**

   | Demande | Familles au menu | Hors menu | Marchés |
   |---|---|---|---|
   | Expansion commerciale | 37 | 40 | 6 (Maroc, Casablanca, Rabat, Marrakech, Tanger, Agadir) |
   | Maillage interne | 43 | 34 | 8 (+ Mohammedia, Fès) |

   Il faut la liste validée des 77 familles et des 43 (ou 37) services du menu.
2. **Mohammedia et Fès** n'existent pas encore dans le CMS (0 ville, 0 mot-clé local à vérifier). Elles restent des
   destinations planifiées : aucune page ni lien avant validation.
3. **Insights.** 27 articles en brouillon. Le maillage contenu → commercial dépend de leur publication : aujourd'hui,
   aucun lien depuis un article n'est possible.

## 6. Étapes suivantes proposées

- **Phase 2.** Matrice des relations des 77 familles, à partir de la liste validée : relations existantes mesurées
  (crawl et moteur) et recommandations distinguées.
- **Phase 3.** Secteurs (16 publiés) × services, et villes × services, à partir des pages publiées.
- **Phase 6.** Extension du module « Liens internes » de Hooked OS (collection `internal-links` existante, sans
  nouvelle collection) :
  - graphe, profondeur, orphelines, liens vers 404 ou noindex ;
  - recommandations avec statut d'approbation ;
  - export CSV/XLSX.

## 7. Après mise en production de `a1a64f8` et correction du guide (crawl de 18:49 UTC)

Données : `reports/audit/crawl-prod-apres-2026-12-14.json`.

| Indicateur | Avant | Après |
|---|---|---|
| URL explorées | 459 | 393 (les 60 pages noindex et les 6 URL en 404 ne sont plus liées) |
| URL en erreur (404) découvertes | 6 | **0** |
| Liens vers une 404 | 456 | **0** |
| Liens vers une page noindex | 2 052 | **0** |
| Liens contextuels cassés | 3 | **0** |
| Pages inatteignables depuis l'accueil | 3 | **0** |
| Titres en double | 7 | **0** (seulement sur les pages noindex, plus liées) |
| Liens de gabarit | 68 497 | 54 716 |
| Liens contextuels | 18 122 | 17 944 |
| Orphelines, redirections, hreflang, H1, canonical, liens inter-langues | 0 | 0 |
| Pages à plus de 3 clics | 0 | 0 |

- **Guide FR, EN et AR.** Il passe d'inatteignable à 2 clics, avec 2 liens contextuels entrants (Agence SEO et
  Agence GEO). En AR, le second lien est apparu après expiration du cache, une fois le crawl lancé.
- **Agence SEO.** Son bloc « À découvrir aussi » (6 liens par score) remplace l'industrie par le guide. La page
  industrie passe de 10 à 9 liens entrants et reste à 1 clic.
- **Régression constatée.**
  - Sans ressource publiée, la section écosystème de l'accueil était masquée avec son bloc Outils.
  - Conséquences : 12 pages d'outils passent de 1 à 2 clics, et le hub Outils n'a plus de lien contextuel. Il reste
    lié par l'en-tête et le pied de page.
  - Corrigée en 0.25.1 (staging), production sur accord.
- **Graphe de production non reconstruit depuis le 13/12 01:48.** La répétition sur une copie jetable montre
  qu'une reconstruction ajouterait 642 liens et en retirerait 12 :
  - ajouts : pages locales 52, 55 et 56 (publiées le 13/12 à 02:33) et leurs liens ;
  - retraits : liens secteur ↔ service des secteurs 63, 64 et 66 (modifiés à 08:29).

  Elle se déclenchera à la prochaine publication depuis Hooked OS. Accord requis pour la lancer volontairement.

## 8. Après 0.25.1 et recalcul du graphe (crawl final de 23:10 UTC)

Données : `reports/audit/crawl-prod-final-2026-12-14.json` ; différences du graphe :
`reports/audit/graph-diff-prod-2026-12-14.csv`.

| Indicateur | Après 0.25.0 | Final |
|---|---|---|
| Pages explorées (toutes en 200) | 393 | 393 |
| Liens contextuels | 17 944 | **18 417** |
| Pages à 1 clic de l'accueil | 228 | **243** |
| Pages à 2 clics | 162 | 147 |
| Pages sans lien contextuel entrant | 12 | **9** (mentions légales, expertises, notre agence) |
| Pages indexables < 3 liens contextuels | 53 | 55 (hubs Outils passés de 0 à 1 lien ; secteur tourisme sorti) |
| Liens vers une 404, une page noindex ou une redirection ; liens cassés ; pages inatteignables | 0 | 0 |
| Orphelines, hreflang, H1, canonical, titres en double, liens inter-langues | 0 | 0 |

**Graphe.** +636 liens, −12 liens.

| Règle | Ajouts |
|---|---|
| Secteurs frères (`sibling-city`) | 260 |
| Déclinaisons (`child`) | 115 |
| Services associés (`related-service`) | 111 |
| Même ville | 72 |
| Confiance | 21 |
| Conversion | 21 |
| Même service | 18 |
| Parent | 9 |
| Hub ville | 9 |

Les retraits (9 « service associé » et 3 « déclinaison ») suivent les services recommandés des secteurs 63, 64 et 66.

**Points restant faibles.**
- Hubs Villes, Outils et Tarifs, et 15 pages tarifs : 1 ou 2 liens contextuels.
- « Expertises » et « Notre agence » : aucun lien contextuel.

Ce sont les premières cibles de la phase 2.
