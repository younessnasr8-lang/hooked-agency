# Audit des 27 articles en brouillon — production, 14/12/2026

Source : base de production, lecture seule. Aucun article n'a été publié ni modifié.

## Synthèse

| Groupe | Articles | État réel | Publiable ? |
|---|---|---|---|
| Article commercial n° 1 : « Comment choisir une agence marketing digital au Maroc » | 1 (id 1) | Rédigé en FR, EN et AR (8 700 à 9 500 caractères par langue) ; méta SEO présentes ; 9 FAQ ; 6 relations | **Candidat après relecture humaine.** Manquent : auteur, image, relecteur, sources (0), date de relecture du contenu |
| Article commercial n° 2 : « Combien coûte une agence marketing digital au Maroc » | 1 (id 2) | Rédigé en FR, EN et AR dans sa dernière version de brouillon (6 700 à 7 300 caractères par langue) ; méta SEO ; 3 FAQ ; aucun montant en MAD, DH, € ou % relevé dans le texte | **Candidat après relecture.** Il faut vérifier qu’aucun prix n’est présenté comme un fait sans source |
| Guides « Academy » | 25 (ids 4, 11 à 35) | Rédigés en FR, EN et AR dans leur dernière version de brouillon (voir la seconde correction plus bas) ; la table principale ne contient que le plan d’origine | **En attente** de la stratégie de contenu, puis relecture |

Aucun article n'a d'auteur, d'image principale ni de relecteur assigné.

## Conséquences pour le maillage

- **Article n° 1.** Le guide « Choisir une agence SEO » pointait vers cet article non publié. Le lien a été remplacé
  par le service publié « Accompagnement marketing digital 360° ». Après publication de l'article, le lien pourra
  être rétabli.
- **Hub Insights (`/blog`).** Il ne sera lié depuis l'en-tête, le pied de page et l'accueil qu'à partir du premier
  article publié (correctif `a1a64f8`).
- **Academy.** Elle reste en noindex et non liée tant que 3 guides ne sont pas publiés dans la langue. Avec les
  25 plans actuels, ce seuil n'est atteint dans aucune langue.

## Proposition (à valider, rien n'est publié automatiquement)

1. **Article n° 1 (FR, EN, AR).**
   - Relecture humaine, auteur réel, image, sources pour toute affirmation factuelle.
   - Puis publication. Elle ouvrira le hub Insights et le maillage contenu → services.
2. **Article n° 2 (FR, EN, AR).** Relecture ciblée des passages de budget avant publication.
3. **Les 25 guides.**
   - Rédaction par lots thématiques, alignée sur les 8 catégories et les 77 familles validées.
   - Commencer par les guides liés aux services sous-maillés : IA, stratégie, développement, e-commerce.
   - Chaque guide dans les 3 langues avant publication.

## Correction et dossiers de relecture (14/12, 23:15)

- **Correction.** Le premier relevé ne lisait que la table principale des articles. Les dernières versions de brouillon
  montrent que l'article n° 2 est rédigé en FR, EN et AR.
- **Dossiers de relecture.** `reports/editorial/article-1.md` et `reports/editorial/article-2.md`, extraits en
  lecture seule de la production. Chaque dossier contient :
  - le texte complet dans les 3 langues, le titre et la méta-description SEO, le chapô et la FAQ ;
  - la liste des liens de l'article (tous vers la page devis, valide) ;
  - les phrases contenant un chiffre, un superlatif ou une promesse, à vérifier ;
  - ce qui manque avant publication : auteur, image, relecteur, sources, mot-clé principal.

  Les articles restent en brouillon.
- **Les 25 plans restent en brouillon** jusqu'à validation de la stratégie de contenu.

## Seconde correction (14/12, 23:20) : les 25 guides sont rédigés

Le relevé initial lisait la table principale, qui contient encore le plan d'origine. Les dernières versions de
brouillon (`_posts_v`, `latest`) des 25 guides sont **rédigées en FR, EN et AR** :
- environ 4 000 caractères de texte en FR par guide ;
- aucun marqueur « À rédiger », « To write » ou « للكتابة » ;
- jusqu'à 7 versions par article.

Les 27 articles sont donc tous des brouillons rédigés en 3 langues.

Ils restent en brouillon, comme demandé :
- les 2 articles commerciaux ont leur dossier de relecture ;
- les 25 guides attendent la validation de la stratégie de contenu, puis une relecture du même type (auteur, image,
  sources, vérification des affirmations).
