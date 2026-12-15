# Phase 2 — feuille de route unique (consolidée le 15/12/2026)

Regroupe toutes les consignes de phase 2 reçues le 15/12, en exigences permanentes. Chaque lot suit la même
procédure :
1. staging : CI, build, E2E Hooked OS et publics, verify-release ;
2. sauvegarde complète de la production ;
3. `update` uniquement, jamais `sync` ni `prepare` ;
4. scripts de contenu idempotents ;
5. comptages, verify-release, E2E en lecture seule sans lead ;
6. mise à jour de PROGRESS, CHANGELOG et SUIVI-GLOBAL.

## Cibles et critères d'acceptation

| Exigence | Cible | État au 15/12 |
|---|---|---|
| Services nationaux publiés | 77 | 38 ; 13 nommés par le client à créer (lot 4) ; 26 non nommés (voir `ARCHITECTURE-77-SERVICES.md`) |
| Hubs villes | 8 | 6 (Mohammedia, Fès à créer) |
| Combinaisons suivies dans le Coverage Manager | 693 (77 + 616) | 266 (38 + 228), toutes documentées |
| URL localisées potentielles | 2 079 | 798 suivies |
| Pages service × ville publiées | toutes les combinaisons justifiées | 32 |
| Secteurs publiés | 18 | 17 (e-commerce : doublon de Retail & e-commerce, page désactivée) |
| Liens internes cassés | 0 | 0 (crawl du 15/12, 435 pages) |
| Pages commerciales orphelines | 0 | 0 |
| Profondeur des pages commerciales | 3 clics au plus | 2 au plus |
| Tags secteurs, villes, services et cartes de sous-services éligibles | tous cliquables | ✅ lot 3 en production (`3ed8bbe`) : 21 490 liens contextuels (+600), pages faibles 69 → 36, tarifs faibles 33 → 0 |

**Critère de publication.** Le volume de mots-clés n'est jamais le seul critère. Une combinaison est publiée quand
au moins une des conditions suivantes est remplie :
- demande mesurée ;
- adéquation entre le service et l'économie locale (secteurs présents dans la ville) ;
- prestation rendue sur place (tournage, ateliers) ;
- preuve ou projet réel ;
- valeur commerciale (potentiel de leads).

Dans tous les cas, la page doit avoir un contenu local réellement différencié, sans doublon ni page satellite.

## Lots

| Lot | Contenu | État |
|---|---|---|
| 1 | 13 pages locales, secteur BTP, méga-menu, élision, mots-clés EN | ✅ production `87a87eb` |
| 2 | Registre des décisions de couverture ; 196 combinaisons documentées | ✅ production `ea6847f` |
| 3 | Maillage par les modèles : cartes secteurs, badge et fil d'Ariane des villes, secteurs locaux, tarifs ; rotation des « autres tarifs » ; BTP rattaché à 4 services | ✅ production `3ed8bbe` |
| 4 | Services nommés dans le plan (13) : catégorie `crm` ajoutée au champ des services (migration additive), création FR/EN/AR, hors menu par défaut, relations des chaînes du plan, secteurs, tarifs, Coverage Manager ; publication progressive après contrôle qualité | 🔵 prochain lot |
| 4b | Hubs Mohammedia et Fès (contenu local réel, FR/EN/AR) ; documentation de leurs 76 combinaisons ; 3 pages « en préparation » (publicité digitale × Rabat, × Agadir ; community management × Rabat) | ⏳ |
| 5 | Réexamen des 124 consolidées et 69 différées selon le critère multiple ci-dessus ; publication des pages locales justifiées (priorité aux services à potentiel de leads : création de site, SEO, publicité, réseaux sociaux, communication, production) | ⏳ |
| 6 | Maillage contextuel : pages « Notre agence » et « Expertises » ; hubs Tarifs, Outils, Villes ; guide SEO ; FAQ et contenus vers les pages commerciales ; matrice services × secteurs | ⏳ |
| 7 | Pages secteurs et tarifs : optimisation, éléments de conversion, preuves sociales vérifiées uniquement | ⏳ |
| 8 | 27 articles : préparation à la publication. Publication seulement après validation éditoriale, circuit distinct. | ⏳ |
| 9 | Outils gratuits et formulaires : conversion, qualification des leads | ⏳ |
| 10 | Hooked OS : contrôles qualité automatiques après chaque publication (liens rendus, orphelines, profondeur, mentions non liées, combinaisons non documentées) | ⏳ |
| 11 | 26 services non nommés, place au menu (6 au menu sur les 39), matrice complète 77 × 18 et 77 × 8 | ⛔ noms à recevoir (`reports/ARCHITECTURE-77-SERVICES.md`, §6) |

## Blocage restant

Le plan de maillage du 14/12 fixe les 8 catégories, les 8 marchés et la répartition 43 / 34. Il nomme 13 services
absents de la production. Il ne nomme pas les 26 autres, ni lesquels des 39 entrent au menu. L'historique complet
des échanges et le dépôt ont été vérifiés le 15/12 : cette liste n'y figure pas.

La référence permanente est `reports/ARCHITECTURE-77-SERVICES.md`. La liste des 26 sera ajoutée dès réception.
