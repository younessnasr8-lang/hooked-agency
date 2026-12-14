# Audit des 27 articles en brouillon — production, 14/12/2026

Source : base de production, lecture seule. Aucun article n'a été publié ni modifié.

## Synthèse

| Groupe | Articles | État réel | Publiable ? |
|---|---|---|---|
| Article commercial n° 1 : « Comment choisir une agence marketing digital au Maroc » | 1 (id 1) | Rédigé en FR, EN et AR (8 700 à 9 500 caractères par langue) ; méta SEO présentes ; 9 FAQ ; 6 relations | **Candidat après relecture humaine.** Manquent : auteur, image, relecteur, sources (0), date de relecture du contenu |
| Article commercial n° 2 : « Combien coûte une agence marketing digital au Maroc » | 1 (id 2) | Rédigé en FR seulement (7 300 caractères) ; méta SEO ; 3 FAQ ; aucun montant en MAD, DH, € ou % relevé dans le texte | **Candidat FR après relecture.** Il faut vérifier qu'aucun prix n'est présenté comme un fait sans source. EN et AR absents |
| Guides « Academy » | 25 (ids 4, 11 à 35) | **Plans seulement** : « Brouillon — plan à rédiger », sections « [À rédiger] » (environ 3 000 caractères de structure). Une seule langue chacun : 12 FR, 12 EN, 1 AR. Aucune méta SEO, aucune FAQ, aucune source | **Non publiables.** Rédaction complète requise |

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
2. **Article n° 2 (FR).** Relecture ciblée des passages de budget, puis traduction EN et AR avant publication
   multilingue.
3. **Les 25 guides.**
   - Rédaction par lots thématiques, alignée sur les 8 catégories et les 77 familles validées.
   - Commencer par les guides liés aux services sous-maillés : IA, stratégie, développement, e-commerce.
   - Chaque guide dans les 3 langues avant publication.
