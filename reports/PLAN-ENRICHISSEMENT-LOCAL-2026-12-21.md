# Plan d'enrichissement des pages service × ville (FR, EN, AR) — 21/12/2026

Aucune page n'est réécrite par ce plan : il fixe un ordre de travail. Chaque enrichissement passe par le Page Builder, avec
la méthode `.claude/skills/redaction-article-seo/`. Il exige des faits vérifiés (aucun chiffre, client ou avis inventé) et
une validation humaine. Les 32 familles, les 8 villes, les 3 langues et toutes les URL sont conservées.

## Constat mesuré

- **747 pages service × ville publiées** : 32 familles × 8 villes × 3 langues, plus 3 pages E-réputation.
  Avec les pages service nationales, cela fait les 864 pages commerciales.
- **Indexation au relevé Search Console du 18/12** (le sitemap a été relu le 20/12, 1 271 URL découvertes) :
  - 65 pages indexées ;
  - 24 « détectées, non indexées » et 1 « explorée, non indexée » ;
  - environ 657 pas encore traitées : pages publiées le 19-20/12, postérieures au relevé.
- **Similarité** : 55 à 58 % de paragraphes identiques entre deux villes d'un même service. Exemples mesurés :
  création de site web Casablanca, Rabat et Marrakech ; agence de publicité Casablanca, Marrakech et Tanger ;
  agence de communication Casablanca, Rabat et Agadir.
  - Blocs communs : prestations, « pourquoi nous », méthode, livrables, facteurs de prix, liens vers les autres villes et
    liste des services.
  - Le contenu propre à la ville ne représente que 40 à 45 % de la page.
- **Contenu local propre** : 723 pages sur 747 ont moins de 1 500 caractères de texte local, ou moins de 6 éléments
  locaux (FAQ, problèmes, solutions). La moyenne est d'environ 950 caractères.
- **Aucune anomalie technique** sur ces pages : 200, index/follow, canonique auto-référente, hreflang FR/EN/AR et
  x-default réciproques, un seul H1.
  Le frein est la valeur propre perçue par Google, pas la technique.

## Méthode de priorisation (score par page)

- **État Google** : explorée non indexée (+40), détectée non indexée (+30), pas encore traitée (+10), indexée (0).
- **Demande** : volumes Keyword Planner importés (service × ville × langue quand ils existent, sinon famille × langue
  pondérée par la taille de la ville), en échelle logarithmique.
- **Valeur commerciale** : CPC le plus haut observé pour la famille, plafonné.
- **Contenu local faible** : +10.
- **Pages déjà performantes** : protégées et exclues de toute réécriture. Il s'agit des pages en position ≤ 10 dans
  Search Console sur 3 mois : `/en/advertising-agency-casablanca`, `/en/communication-agency-marrakech` et
  `/en/online-reputation-management-marrakech`.
  Pour celles-là, on n'ajoute que des compléments, sans toucher aux titres, au H1 ni à l'intro.

Le détail page par page (747 lignes) est dans Hooked OS (Indexation : URL, champs d'audit) et dans le fichier privé
`plan-enrichissement.csv` (`/srv/hooked-private/seo/`).

## Répartition par famille

| Famille | Pages | P1 | P2 | P3 | Protégées | Indexées | Contenu local moyen (car.) |
|---|---|---|---|---|---|---|---|
| Sites web & E-commerce | 24 | 17 | 6 | 1 | 0 | 2 | 956 |
| Branding & identité visuelle | 24 | 7 | 17 | 0 | 0 | 0 | 950 |
| Réseaux sociaux & Contenu | 24 | 8 | 11 | 5 | 0 | 0 | 968 |
| Création de contenu UGC | 24 | 2 | 14 | 8 | 0 | 0 | 892 |
| Community management mensuel | 24 | 0 | 16 | 8 | 0 | 0 | 915 |
| Acquisition & Ads | 24 | 11 | 4 | 8 | 1 | 2 | 998 |
| Agence Meta Ads | 24 | 4 | 12 | 8 | 0 | 0 | 974 |
| SEO / GEO | 24 | 8 | 6 | 10 | 0 | 9 | 1032 |
| Agence de communication | 24 | 6 | 10 | 7 | 1 | 9 | 986 |
| Agence Shopify | 24 | 0 | 8 | 16 | 0 | 0 | 899 |
| Agence Google Ads | 24 | 0 | 8 | 16 | 0 | 3 | 967 |
| Référencement local | 24 | 0 | 8 | 16 | 0 | 0 | 979 |
| Agence digitale | 24 | 0 | 8 | 16 | 0 | 0 | 1046 |
| Automatisation marketing | 24 | 0 | 8 | 16 | 0 | 0 | 930 |
| Solutions IA | 24 | 0 | 4 | 20 | 0 | 0 | 944 |
| Media buying | 24 | 2 | 0 | 22 | 0 | 1 | 975 |
| Marketing d’influence | 24 | 0 | 5 | 19 | 0 | 0 | 936 |
| Agence TikTok Ads | 24 | 0 | 8 | 16 | 0 | 0 | 925 |
| Création de contenu | 24 | 0 | 4 | 20 | 0 | 0 | 927 |
| Agence LinkedIn Ads | 24 | 0 | 0 | 24 | 0 | 0 | 972 |
| Génération de leads | 24 | 1 | 8 | 15 | 0 | 9 | 1238 |
| Agence GEO (visibilité IA) | 24 | 0 | 8 | 16 | 0 | 0 | 1005 |
| Développement web sur mesure | 24 | 0 | 5 | 19 | 0 | 9 | 1155 |
| Création de site e-commerce | 24 | 0 | 4 | 20 | 0 | 0 | 955 |
| Intégration CRM | 24 | 0 | 0 | 24 | 0 | 0 | 896 |
| Performance marketing | 24 | 1 | 0 | 23 | 0 | 5 | 1096 |
| Agence WordPress | 24 | 0 | 0 | 24 | 0 | 0 | 933 |
| Design graphique | 24 | 0 | 0 | 24 | 0 | 0 | 904 |
| Création de chatbot IA | 24 | 0 | 0 | 24 | 0 | 3 | 1024 |
| Production audiovisuelle | 24 | 0 | 3 | 21 | 0 | 11 | 1216 |
| Agence SEA | 24 | 0 | 0 | 24 | 0 | 0 | 978 |
| E-réputation | 3 | 0 | 0 | 2 | 1 | 2 | 1582 |


## Ce qu'il faut ajouter à chaque page (par ordre d'efficacité)

1. **Réponse directe locale**, 2 à 3 phrases propres à la ville : tissu économique réel, secteurs présents, contraintes
   du marché (langue, saisonnalité, concurrence). Sources publiques citées, aucun chiffre inventé.
2. **3 problèmes et 3 solutions propres à la ville et au service**, différents d'une ville à l'autre.
3. **FAQ locale** de 4 à 6 questions réellement posées : formulation des requêtes Keyword Planner de la ville et de la
   langue, quand elles existent.
4. **Preuve locale vérifiée seulement** : projet réalisé dans la ville (`verified`), outil ou méthode appliqués. Sinon,
   ne rien ajouter : pas de fausse implantation, Hooked est basée à Casablanca.
5. **Réduction du gabarit commun** (proposition, à valider) : sur les pages ville, remplacer les sections génériques
   (méthode, livrables, facteurs de prix) par un résumé de 2 lignes et un lien vers la page service nationale. Cela fait
   passer la part propre de 40 % à environ 60 % sans écrire davantage. Changement de gabarit pour 747 pages : test sur
   staging et validation humaine préalables.
6. **Arabe** : vérifier que le contenu local AR n'est pas une traduction littérale. Le marché visé est le Maroc et
   le Golfe, sans ville pour le Golfe.

## Calendrier conseillé

- **Semaine 1 — P1 (67 pages)** : 33 FR, 26 EN, 8 AR. Villes : Casablanca 13, Rabat 11, Agadir 9, Marrakech 8,
  Tanger 8, Fès 8, Mohammedia 6, Dakhla 4. Ce lot comprend les 24 pages « détectées » et la page « explorée » du
  rapport.
  Après publication : demande d'indexation manuelle (10 par jour, quota Google).
- **Semaines 2 à 4 — P2 (185 pages)**, en commençant par Sites web, Branding, Réseaux sociaux et Acquisition.
- **Ensuite — P3 (492 pages)** au fil de l'eau, sans réécriture massive. Une page P3 qui devient indexée et gagne des
  impressions sort du plan.
- **Mesure** : Search Console, une fois la connexion OAuth reprise. Une page enrichie est jugée réussie si elle est
  indexée dans les 4 semaines.

## Pages P1

- EN · SEO / GEO · Rabat — détectée non indexée · contenu local 1095 car. · `/en/seo-agency-rabat`
- FR · Sites web & E-commerce · Rabat — détectée non indexée · contenu local 1238 car. · `/fr/creation-site-web-rabat`
- EN · Sites web & E-commerce · Marrakech — détectée non indexée · contenu local 1117 car. · `/en/web-development-marrakech`
- EN · Sites web & E-commerce · Rabat — détectée non indexée · contenu local 1057 car. · `/en/web-development-rabat`
- EN · Acquisition & Ads · Marrakech — détectée non indexée · contenu local 1042 car. · `/en/advertising-agency-marrakech`
- EN · Acquisition & Ads · Tanger — détectée non indexée · contenu local 997 car. · `/en/advertising-agency-tangier`
- FR · Sites web & E-commerce · Casablanca — détectée non indexée · contenu local 1040 car. · `/fr/creation-site-web-casablanca`
- FR · SEO / GEO · Rabat — détectée non indexée · contenu local 1289 car. · `/fr/agence-seo-rabat`
- AR · Sites web & E-commerce · Marrakech — détectée non indexée · contenu local 903 car. · `/ar/تصميم-المواقع-مراكش`
- AR · Sites web & E-commerce · Rabat — détectée non indexée · contenu local 841 car. · `/ar/تصميم-المواقع-الرباط`
- FR · Agence de communication · Rabat — détectée non indexée · contenu local 1251 car. · `/fr/agence-de-communication-rabat`
- FR · Agence de communication · Agadir — détectée non indexée · contenu local 1254 car. · `/fr/agence-de-communication-agadir`
- FR · Sites web & E-commerce · Marrakech — détectée non indexée · contenu local 1333 car. · `/fr/creation-site-web-marrakech`
- FR · Agence de communication · Casablanca — détectée non indexée · contenu local 907 car. · `/fr/agence-de-communication-casablanca`
- FR · Sites web & E-commerce · Tanger — inconnue de Google · contenu local 1093 car. · `/fr/creation-site-web-tanger`
- EN · SEO / GEO · Agadir — inconnue de Google · contenu local 988 car. · `/en/seo-agency-agadir`
- EN · SEO / GEO · Fès — inconnue de Google · contenu local 940 car. · `/en/seo-agency-fez`
- FR · Acquisition & Ads · Casablanca — détectée non indexée · contenu local 1306 car. · `/fr/agence-publicite-casablanca`
- FR · Sites web & E-commerce · Agadir — inconnue de Google · contenu local 1081 car. · `/fr/creation-site-web-agadir`
- FR · Sites web & E-commerce · Fès — inconnue de Google · contenu local 1017 car. · `/fr/creation-site-web-fes`
- EN · SEO / GEO · Mohammedia — inconnue de Google · contenu local 997 car. · `/en/seo-agency-mohammedia`
- FR · Sites web & E-commerce · Mohammedia — inconnue de Google · contenu local 1077 car. · `/fr/creation-site-web-mohammedia`
- EN · SEO / GEO · Dakhla — inconnue de Google · contenu local 1038 car. · `/en/seo-agency-dakhla`
- FR · Sites web & E-commerce · Dakhla — inconnue de Google · contenu local 1090 car. · `/fr/creation-site-web-dakhla`
- EN · Réseaux sociaux & Contenu · Casablanca — inconnue de Google · contenu local 1037 car. · `/en/social-media-management-casablanca`
- EN · Sites web & E-commerce · Tanger — inconnue de Google · contenu local 911 car. · `/en/web-development-tangier`
- FR · Branding & identité visuelle · Casablanca — inconnue de Google · contenu local 1166 car. · `/fr/agence-branding-casablanca`
- EN · Réseaux sociaux & Contenu · Rabat — inconnue de Google · contenu local 1020 car. · `/en/social-media-management-rabat`
- EN · Réseaux sociaux & Contenu · Marrakech — inconnue de Google · contenu local 1004 car. · `/en/social-media-management-marrakech`
- EN · Sites web & E-commerce · Agadir — inconnue de Google · contenu local 919 car. · `/en/web-development-agadir`
- EN · Sites web & E-commerce · Fès — inconnue de Google · contenu local 868 car. · `/en/web-development-fez`
- EN · Réseaux sociaux & Contenu · Tanger — inconnue de Google · contenu local 960 car. · `/en/social-media-management-tangier`
- FR · Branding & identité visuelle · Rabat — inconnue de Google · contenu local 1107 car. · `/fr/agence-branding-rabat`
- FR · Branding & identité visuelle · Marrakech — inconnue de Google · contenu local 1110 car. · `/fr/agence-branding-marrakech`
- EN · Sites web & E-commerce · Mohammedia — inconnue de Google · contenu local 926 car. · `/en/web-development-mohammedia`
- FR · Media buying · Casablanca — détectée non indexée · contenu local 1479 car. · `/fr/agence-media-buying-casablanca`
- EN · Réseaux sociaux & Contenu · Agadir — inconnue de Google · contenu local 950 car. · `/en/social-media-management-agadir`
- EN · Réseaux sociaux & Contenu · Fès — inconnue de Google · contenu local 919 car. · `/en/social-media-management-fez`
- FR · Branding & identité visuelle · Tanger — inconnue de Google · contenu local 1066 car. · `/fr/agence-branding-tanger`
- EN · Acquisition & Ads · Rabat — inconnue de Google · contenu local 1015 car. · `/en/advertising-agency-rabat`
- FR · Acquisition & Ads · Tanger — détectée non indexée · contenu local 1210 car. · `/fr/agence-publicite-tanger`
- FR · Acquisition & Ads · Marrakech — détectée non indexée · contenu local 1236 car. · `/fr/agence-publicite-marrakech`
- EN · Sites web & E-commerce · Dakhla — inconnue de Google · contenu local 922 car. · `/en/web-development-dakhla`
- FR · Agence Meta Ads · Casablanca — inconnue de Google · contenu local 1178 car. · `/fr/agence-meta-ads-casablanca`
- FR · Branding & identité visuelle · Fès — inconnue de Google · contenu local 1032 car. · `/fr/agence-branding-fes`
- EN · Réseaux sociaux & Contenu · Mohammedia — inconnue de Google · contenu local 959 car. · `/en/social-media-management-mohammedia`
- FR · Branding & identité visuelle · Agadir — inconnue de Google · contenu local 1089 car. · `/fr/agence-branding-agadir`
- EN · Acquisition & Ads · Agadir — inconnue de Google · contenu local 980 car. · `/en/advertising-agency-agadir`
- EN · Acquisition & Ads · Fès — inconnue de Google · contenu local 971 car. · `/en/advertising-agency-fez`
- FR · Branding & identité visuelle · Mohammedia — inconnue de Google · contenu local 1128 car. · `/fr/agence-branding-mohammedia`
- FR · Agence Meta Ads · Rabat — inconnue de Google · contenu local 1156 car. · `/fr/agence-meta-ads-rabat`
- FR · Agence Meta Ads · Marrakech — inconnue de Google · contenu local 1109 car. · `/fr/agence-meta-ads-marrakech`
- FR · Création de contenu UGC · Casablanca — inconnue de Google · contenu local 1087 car. · `/fr/agence-ugc-casablanca`
- EN · Réseaux sociaux & Contenu · Dakhla — inconnue de Google · contenu local 977 car. · `/en/social-media-management-dakhla`
- FR · Agence de communication · Fès — inconnue de Google · contenu local 1111 car. · `/fr/agence-de-communication-fes`
- FR · Agence Meta Ads · Tanger — inconnue de Google · contenu local 1107 car. · `/fr/agence-meta-ads-tanger`
- EN · Acquisition & Ads · Mohammedia — inconnue de Google · contenu local 990 car. · `/en/advertising-agency-mohammedia`
- FR · SEO / GEO · Agadir — inconnue de Google · contenu local 1144 car. · `/fr/agence-seo-agadir`
- FR · SEO / GEO · Fès — inconnue de Google · contenu local 1103 car. · `/fr/agence-seo-fes`
- FR · Création de contenu UGC · Rabat — inconnue de Google · contenu local 1052 car. · `/fr/agence-ugc-rabat`
- AR · Acquisition & Ads · Casablanca — détectée non indexée · contenu local 923 car. · `/ar/وكالة-اشهار-الدار-البيضاء`
- AR · Acquisition & Ads · Tanger — détectée non indexée · contenu local 857 car. · `/ar/وكالة-اشهار-طنجة`
- AR · Agence de communication · Agadir — explorée non indexée · contenu local 830 car. · `/ar/وكالة-التواصل-أكادير`
- AR · Agence de communication · Casablanca — détectée non indexée · contenu local 661 car. · `/ar/وكالة-التواصل-الدار-البيضاء`
- FR · Performance marketing · Casablanca — détectée non indexée · contenu local 1584 car. · `/fr/agence-performance-marketing-casablanca`
- AR · Media buying · Casablanca — détectée non indexée · contenu local 1116 car. · `/ar/وكالة-شراء-الإعلانات-الدار-البيضاء`
- AR · Génération de leads · Casablanca — détectée non indexée · contenu local 1211 car. · `/ar/وكالة-توليد-العملاء-المحتملين-الدار-البيضاء`

