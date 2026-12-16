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
| Services nationaux publiés | 77 | ✅ 77 en production (`46959c6`, 15/12) : 231 URL, 43 au menu, 34 hors menu (vérifié en base) |
| Hubs villes | 8 | ✅ 8 en production (`0eec13b`, 15/12) |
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
| 4 | 39 services approuvés (4a à 4e), méga-menu exactement 43 / 34 | ✅ production `46959c6` |
| 5 | Hubs Mohammedia et Fès ; tarifs par slug et 8 pages tarifs ; 17 secteurs reliés aux services de l'architecture 77 ; matrice 77 × 8 documentée (616 locales + 77 nationales = 693) | ✅ production `0eec13b` |
| 6 | Réexamen des 616 combinaisons à critères séparés (demande mesurée ou non, intention, secteurs, potentiel local, différenciation, cannibalisation), export ; publication progressive des pages locales justifiées (4 au premier passage) | ✅ prod `b34d327` (16/12 09:09) ; 4 pages en revue humaine |
| 7 | Maillage contextuel : lien vers la page tarifs depuis tous les services qui en ont une (défaut constaté le 15/12), pages « Notre agence » et « Expertises », hubs Tarifs, Outils, Villes ; FAQ et contenus vers les pages commerciales | ✅ prod `b34d327` (lien tarifs) ; audit du maillage rendu au lot 8 (`c2e3a3f`), corrections à suivre |
| 7b | Couverture stratégique des mots-clés (77 × 8, vérifiée dans le HTML rendu par langue), file de recherche, audit du maillage rendu, contrôle de déploiement renforcé | ✅ production `634f788` puis correctif `8ba2fd7` (16/12) |
| 8 | Pages secteurs et tarifs : optimisation, éléments de conversion, preuves sociales vérifiées uniquement | ⏳ |
| 9 | 27 articles : préparation à la publication. Publication seulement après validation éditoriale, circuit distinct. | ⏳ |
| 10 | Outils gratuits et formulaires : conversion, qualification des leads | ⏳ |
| 11 | Hooked OS : contrôles qualité automatiques après chaque publication (liens rendus, orphelines, profondeur, mentions non liées, combinaisons non documentées) | ⏳ |
| 12 | Lots suivants de pages locales justifiées, selon l'export du lot 6 et les volumes mesurés | ⏳ |
| 13 | Ressources (méga-menu : articles et blog, guides pratiques, Hooked Academy, outils gratuits, études et Observatoire ; rubrique affichée seulement si son hub est publié et non vide) et présentation de Hooked Academy (« Learn. Build. Grow. », existant et prévu distingués, sans LMS) | ✅ production `e76cb4c` (16/12) |
| 14 | Audit éditorial des 27 brouillons (thèmes, langues, cannibalisation) : `reports/AUDIT-EDITORIAL.md` ; publication sur validation seulement | 🟡 audit fait |
| 15 | Médiathèque : optimisation et métadonnées des images (voir la section dédiée ci-dessous) | ✅ production `fe66335` (16/12) — rapport `reports/MEDIATHEQUE-AVANT-APRES.md` |
| 16 | Arabe : blog « مدونة هوكد » (Hooked Insights conservé en FR et EN), typographie arabe (interlignage, espacement, RTL) | ✅ production `0a77edb` (16/12) |

## Méga-menu : cible tenue

43 au menu, 34 hors menu, vérifié en base de production le 15/12. Pour y parvenir, « Accompagnement marketing 360° »
est sorti du menu (publié, indexable, réversible ; voir `ARCHITECTURE-77-SERVICES.md`).

## Lot 15 — Médiathèque : optimisation et métadonnées (exigences du 16/12/2026)

Exigences enregistrées telles que demandées. La recette n'est acquise qu'après vérification de bout en bout de chaque
scénario, sur le staging puis en production.

### Périmètre

- **Optimisation automatique :**
  - conversion des JPG et PNG en WebP, compression et dimensions adaptées ;
  - SVG conservés en vectoriel et assainis ;
  - aucun doublon de stockage.
- **Métadonnées contextuelles :** texte alternatif et légende générés selon la page où l'image est utilisée, en FR,
  EN et AR. Les métadonnées modifiées à la main ne sont jamais écrasées.
- **Panneau « Optimisation des médias » dans Hooked OS :**
  - réglages : qualité, dimensions, génération automatique des métadonnées ;
  - état des traitements ;
  - optimisation en masse.

### Critères d'acceptation (tous à vérifier)

1. Image JPG ou PNG téléversée depuis un article : conversion WebP, compression et métadonnées contextuelles
   générées.
2. Image téléversée directement dans la médiathèque : optimisation automatique, puis métadonnées contextuelles dès
   qu'elle est associée à une page.
3. Logo ou icône SVG : qualité vectorielle conservée, fichier assaini.
4. Même image réutilisée sur plusieurs pages : aucun stockage en double, texte alternatif propre à chaque contexte.
5. Métadonnées FR, EN et AR vérifiées dans le HTML public réellement rendu.
6. Visiteurs mobiles et ordinateurs : images optimisées à la bonne taille.
7. URL des médias existants, métadonnées modifiées à la main et relations avec les pages intactes.
8. Reprise sûre après l'échec d'un traitement d'optimisation.
9. Aucun impact négatif du traitement des médias sur les performances du VPS, le CRM ou la disponibilité du site
   public.

### Livrable final

Rapport avant / après :
- économies de stockage et poids des images ;
- complétude des métadonnées et accessibilité ;
- performances du site mesurées : aucun chiffre sans mesure.

### Garde-fous

- Sauvegarde du volume des médias avant tout traitement en masse.
- Traitements en file, à faible priorité et reprenables.
- Aucune suppression d'original sans validation.
- Aucun service payant externe sans accord.
