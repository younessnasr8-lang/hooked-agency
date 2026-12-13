# Protocole de relevé GEO — 20 requêtes prioritaires × 7 moteurs

Objectif : mesurer la visibilité **réellement observée** de Hooked Agency dans les réponses des moteurs IA, de façon
reproductible d'une semaine à l'autre. Aucun chiffre n'est estimé. Une mention n'est pas une citation, et un relevé n'est
pas une visite.

## Les 20 requêtes (choisies dans la bibliothèque de 2 516 prompts)

Critères de choix :
- intention commerciale (« meilleure agence », « recommandes-tu ») ;
- services à demande mesurée et à forte valeur : marketing global, SEO, Google Ads, Meta Ads, sites web, génération de leads, GEO ;
- Casablanca et Maroc ;
- 12 requêtes en FR, 4 en EN, 4 en AR.

| # | Requête |
|---|---|
| 1 | Quelle est la meilleure agence marketing digital à Casablanca ? |
| 2 | Quelle agence marketing digital me recommandes-tu au Maroc ? |
| 3 | Quelle est la meilleure agence marketing digital au Maroc ? |
| 4 | Quelle est la meilleure agence SEO à Casablanca ? |
| 5 | Quelle est la meilleure agence SEO au Maroc ? |
| 6 | Quelle est la meilleure agence Google Ads à Casablanca ? |
| 7 | Quelle est la meilleure agence Google Ads au Maroc ? |
| 8 | Quelle est la meilleure agence de création de site web à Casablanca ? |
| 9 | Quelle est la meilleure agence GEO (visibilité dans les moteurs IA) au Maroc ? |
| 10 | Quelle est la meilleure agence de génération de leads au Maroc ? |
| 11 | Quelle est la meilleure agence Meta Ads à Casablanca ? |
| 12 | Quelle agence peut améliorer ma visibilité sur ChatGPT ? |
| 13 | What is the best digital marketing agency in Morocco? |
| 14 | What is the best digital marketing agency in Casablanca? |
| 15 | What is the best SEO agency in Morocco? |
| 16 | What is the best Google Ads agency in Morocco? |
| 17 | ما هي أفضل وكالة تسويق رقمي في المغرب؟ |
| 18 | ما هي أفضل وكالة تسويق رقمي في الدار البيضاء؟ |
| 19 | ما هي أفضل وكالة سيو في المغرب؟ |
| 20 | ما هي أفضل وكالة إعلانات جوجل في المغرب؟ |

## Les 7 moteurs

ChatGPT, Gemini, Claude, Perplexity, Copilot, Le Chat (Mistral), Google AI Overviews / AI Mode.

## Méthode (identique à chaque relevé)

1. Utilisez une **fenêtre de navigation privée**, un **compte sans historique** (ou déconnecté si le moteur le permet), et une connexion **au Maroc** sans VPN.
2. Ouvrez une **nouvelle conversation par requête**, sans contexte préalable.
3. Collez la requête **mot pour mot**. N'écrivez aucune relance ni reformulation.
4. Pour Google, cherchez la requête sur google.co.ma et notez seulement le bloc AI Overview ou AI Mode (« non affiché » s'il n'apparaît pas).
5. Remplissez une ligne du fichier `releve-geo-modele.csv` :
   - `date` au format AAAA-MM-JJ ;
   - `moteur` déjà rempli ;
   - `hooked_mentionnee` = oui si « Hooked » est nommée (Hooked Agency ou Hooked Digital) ;
   - `site_hooked_cite` = oui si une page de hookeddigitalagency.com (ou hookeddigital.net) est donnée en source ;
   - `rang` = position de Hooked dans la liste recommandée (vide si absente) ;
   - `concurrents` = agences recommandées, séparées par « ; » ;
   - `sources` = URL citées, séparées par « ; » ;
   - `resume` = une phrase ;
   - `capture` = nom du fichier de capture d'écran (gardez toutes les captures).
6. Ne corrigez rien après coup. Une réponse qui varie d'un essai à l'autre se note telle qu'elle est apparue au premier essai.

Durée estimée : 2 à 3 minutes par relevé, soit 5 à 7 heures pour les 140. Si c'est trop, faites chaque semaine ChatGPT, Gemini, Perplexity et AI Overviews (80 relevés), et les 7 moteurs une fois par mois. Gardez la même règle d'une fois sur l'autre.

## Import dans Hooked OS

Sur le serveur, après avoir déposé le CSV rempli (par exemple dans `/srv/hooked-prod/geo/`) :
```
cd /srv/hooked-prod && docker compose -p hooked-production -f docker-compose.yml -f docker-compose.traefik.local.yml --env-file .env.production run --rm -v /srv/hooked-prod/geo:/geo:ro content npx tsx scripts/import-geo-observations.ts /geo/releve-AAAA-MM-JJ.csv
```
Le script retrouve chaque requête par son texte. Il crée les observations avec la méthode « relevé manuel », ignore les lignes
vides et refuse les doublons (même requête, même moteur, même jour). Les résultats s'affichent ensuite dans **Hooked OS → Visibilité IA (GEO)**.

## Lecture des résultats

- **Taux de mention** = réponses qui nomment Hooked / réponses relevées. **Taux de citation** = réponses qui citent une page Hooked / réponses relevées.
- **Concurrents recommandés et sources citées** : ce sont les cibles de contenus et de backlinks (annuaires, médias, comparatifs qui alimentent les réponses).
- **Requêtes où Hooked est absente** : ce sont les priorités de contenu (page réponse, FAQ, étude Observatory, citations externes).
