# Audit éditorial — articles, guides et ressources (16/12/2026)

Source : base de production, lecture seule (16/12/2026 10:10). Aucun contenu n'a été publié ni modifié.

## Constat

- **0 article publié**, 27 brouillons : 25 guides (`kind: guide`) et 2 articles commerciaux.
- Le blog, les guides pratiques et l'Academy listent seulement le contenu publié. Le menu Ressources n'affiche une
  rubrique que si son hub est publié et non vide : aujourd'hui, Outils gratuits et, avec le lot Academy, la page Hooked
  Academy.
- **Couverture linguistique incomplète :**
  - 13 brouillons existent en FR seulement ;
  - 11 en EN seulement, sans version FR (slug FR vide) ;
  - 1 en AR seulement ;
  - 1 dans les trois langues.
- Un article supplémentaire, « Shopify ou WordPress pour un site e-commerce au Maroc », a été préparé par une autre
  session (`scripts/articles/shopify-ou-wordpress.ts`). C'est un brouillon FR, non appliqué en production par ce lot.

## Classement par thème (catégorie du blog)

| Thème (catégorie) | Brouillons | Type | Langues présentes |
|---|---|---|---|
| Choisir une agence | 2 (n° 1, 2) | commercial | 1 en FR+EN+AR ; 1 en FR |
| Stratégie digitale | 3 (n° 1, 21, 28) | commercial, guide | FR ; EN |
| SEO | 2 (n° 29, 34) | guide | FR ; EN |
| Google Ads | 2 (n° 13, 22) | guide | EN |
| Meta Ads | 2 (n° 14, 31) | guide | EN ; FR |
| Réseaux sociaux | 5 (n° 4, 15, 16, 24, 27) | guide | AR ; EN ; FR |
| Sites web | 2 (n° 30, 35) | guide | EN ; FR |
| E-commerce | 3 (n° 23, 25, 32) | guide | FR ; EN |
| Branding | 2 (n° 12, 33) | guide | EN ; FR |
| Contenu et vidéo | 1 (n° 19) | guide | FR |
| Leads B2B | 2 (n° 18, 26) | guide | EN ; FR |
| Communication | 1 (n° 20) | guide | EN |
| Automatisation | 1 (n° 11) | guide | FR |

Il n'existe pas de champ « niveau ». Le niveau (débutant, intermédiaire, avancé) reste à fixer par l'éditeur au
moment de la relecture. Il n'est pas déduit automatiquement.

## Risques de cannibalisation à trancher avant publication

1. **« comment-choisir-agence-marketing-digital-maroc » (n° 1) et « agence-marketing-digital-metiers-organisation »
   (n° 21)** face à l'accueil. L'accueil cible « agence marketing digital » ; ciblage vérifié le 16/12 dans le title,
   le H1 et la description, en FR, EN et AR. Recommandation : orienter ces articles vers des intentions
   informationnelles distinctes (« comment choisir », « métiers d'une agence ») et les relier à l'accueil, sans
   reprendre la requête principale en title ou H1.
2. **« creer-boutique-shopify-guide » (n° 23), « creer-boutique-en-ligne-maroc » (n° 32) et « Shopify ou WordPress »**
   face aux pages services agence-shopify, creation-site-e-commerce et agence-e-commerce. Distinguer le tutoriel, la
   comparaison et l'offre commerciale ; un seul contenu par intention.
3. **« community-manager-definition-missions » (n° 24)** face aux pages community-management et
   gestion-reseaux-sociaux : intention de définition (informationnelle) à conserver, avec un lien vers le service.
4. **« creer-site-web-maroc-guide » (n° 35)** face à creation-site-web : même règle.

## Règles appliquées

- Aucun brouillon n'est publié sans validation humaine. Chaque article suit la méthode
  `.claude/skills/redaction-article-seo/`.
- Les URL et métadonnées existantes sont conservées. Il n'y a pas de hub en double : les guides sont accessibles par
  l'Academy (ancre `#guides`) et par le blog, sans nouvelle page « guides ».
- Avant publication, chaque version EN ou AR doit avoir son slug et sa relecture. Une version FR manquante est à
  créer ou à justifier.

## Prochaines actions (sur validation)

1. Choisir les 3 à 5 premiers guides à publier : thèmes commerciaux prioritaires, une seule intention chacun.
2. Compléter les traductions manquantes, ou retirer les langues non relues.
3. Relier chaque guide au service et à l'outil gratuit correspondants : le moteur de liens le fait à la publication.
