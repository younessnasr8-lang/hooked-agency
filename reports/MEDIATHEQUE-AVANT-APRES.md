# Médiathèque — rapport avant / après (lot 15)

16/12/2026. Mesures réelles, staging puis production. Aucune donnée estimée.

## État avant le lot 15 (production, lecture seule, 16/12)

| Mesure | Valeur |
|---|---|
| Médias | 183, tous en `image/webp` |
| Poids des originaux | 3,9 Mo (moyenne 22 Ko, maximum 181 Ko) |
| Volume sur disque (originaux + tailles générées) | 22 Mo |
| Texte alternatif vide | FR 0 ; EN et AR : 2 médias sans ligne de langue |
| Médias sans taille « card » | 0 |
| Doublons potentiels (même poids et mêmes dimensions) | 5 groupes |

Le site convertissait déjà les images en WebP à l'import (ancien réglage `formatOptions`). Le gain de poids du lot 15
porte donc sur les **nouveaux** envois en JPEG ou PNG, pas sur l'existant.

## Ce qui change

| Critère | Résultat (recette staging `fe66335`) |
|---|---|
| 1. JPEG depuis un article → WebP compressé + métadonnées | ✔ JPEG 3 200 px, 34 170 octets → WebP 2 560 px, 6 634 octets (−81 %) ; tailles card, hero, og générées |
| 2. Envoi direct dans la médiathèque → optimisation, puis métadonnées après association | ✔ PNG → WebP q82 ; alt générés FR, EN, AR |
| 3. SVG : qualité vectorielle conservée, fichier assaini | ✔ SVG conservé ; SVG avec `onload` refusé (message clair) |
| 4. Réutilisation sans second stockage, alt selon la page | ✔ même fichier refusé (« réutilisez le média n° … ») ; alt contextuel à l'affichage |
| 5. Métadonnées FR, EN, AR dans le HTML | ✔ « Illustration du service — Agence digitale à Casablanca » / « Service illustration — Digital agency in Casablanca » / « رسم توضيحي للخدمة — وكالة رقمية في الدار البيضاء » ; 0 image non décorative sans alt sur /fr, /ar, /fr/agence-seo |
| 6. Tailles adaptées mobile et ordinateur | ✔ toutes les images servies avec `srcset` (8/8, 8/8, 14/14) |
| 7. URL, métadonnées manuelles et relations intactes | ✔ 543/543 alt existants marqués « manuels », jamais remplacés ; aucun fichier existant réécrit ; nombre de médias inchangé |
| 8. Reprise sûre après échec | ✔ échec de conversion : original conservé, état « échec » consigné ; fichier corrompu refusé sans erreur serveur |
| 9. Aucun impact VPS, CRM, disponibilité | ✔ traitement en masse séquentiel (lots de 25, pause de 50 ms) ; leads inchangés ; E2E 83/83 et 46/46 |

Tableau de bord : Hooked OS → Contenus → **Optimisation des médias** (`/admin/media-optimization`), réglages dans
**Réglages des médias** (qualité 82, largeur maximale 2 560 px, métadonnées automatiques activées).

## Anomalie trouvée (antérieure au lot 15)

Les médias n° 447 et 448 (`etude-de-cas-seo-geo-maroc-galaxy-voyage*.webp`, créés le 13/12) existent en base mais
**leurs fichiers sont absents** du stockage, en staging comme en production (le fichier répond 500). Ils illustrent
l'étude de cas « galaxy-voyage-seo-geo », publiée mais **non vérifiée**, donc invisible sur le site public. Ils sont
signalés dans le tableau de bord (« fichier absent du stockage : à téléverser de nouveau »). Rien n'a été supprimé.
**Action humaine** : téléverser de nouveau l'image d'origine dans le média n° 448 avant de vérifier l'étude de cas.

## Production

Déploiement le 16/12 à 16:20 (`fe66335`), par `update`. Sauvegardes : base `avant-lot15-20261216-1613.dump` et volume des
médias `avant-lot15-20261216-1613-media.tgz` (18,6 Mo), toutes deux relues.

| Mesure | Avant | Après |
|---|---|---|
| Médias / fichiers sur disque | 183 / 1 267 | 183 / 1 267 (aucun fichier réécrit) |
| URL et noms de fichiers | — | identiques (empreinte de contrôle inchangée) |
| Poids des originaux | 3 945 Ko | 3 945 Ko (existant déjà en WebP) |
| Médias avec empreinte et état | 0 | 181 (2 fichiers absents signalés) |
| Alt EN / AR manquants | 2 / 2 | 0 / 0 (4 alt générés, marqués « auto ») |
| Alt saisis à la main | 545 | 545, intacts |
| Doublons réels détectés | inconnu | 1 : médias n° 449 et 450 (même image, article n° 1 : image principale et image de partage) |

Contrôles :
- fichiers servis : 200 ;
- `srcset` sur toutes les images de /fr, /en, /ar, /fr/agence-seo et /ar/blog ;
- 0 image sans alt ;
- API médias protégées : 403 ;
- verify-release OK ; E2E 77/77 et 43/43 ;
- leads 1 → 1 ; architecture 77 / 43 / 34.

**Actions humaines** :
1. Média n° 448 : téléverser de nouveau l'image d'origine.
2. Médias n° 449 et 450 : éventuellement faire pointer l'image de partage de l'article n° 1 vers le n° 450. Le doublon
   n'a aucun effet visible ; il n'a pas été fusionné automatiquement.

**Limite connue** : un PNG dont l'en-tête est lisible mais le contenu corrompu est refusé par Payload avec un message
générique (« problème lors du téléversement »), sans erreur serveur ni donnée écrite. À préciser dans un prochain lot.
