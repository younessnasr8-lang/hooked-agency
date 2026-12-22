# Audit Hooked OS V2 — 22/12/2026

Relevé fait sur la base de production, en lecture seule, le 22/12/2026. Aucune donnée n'a été estimée.
Statuts utilisés : **opérationnelle**, **partielle**, **non configurée**, **simulation** (calcul ou hypothèse,
pas une mesure), **redondante**, **non implémentée**.

## 1. Couverture des 864 pages commerciales cibles

| Élément | Attendu | Constaté (CMS, publié) | Source |
|---|---|---|---|
| Services des familles 2 à 32 | 31 | 31 → 93 URL nationales | `services` |
| Cellules famille × ville | 248 | 248 → 744 URL | `local-services` |
| Pages villes | 8 | 8 → 24 URL | `cities` |
| Accueil | 1 | 1 → 3 URL | code + `ui-texts` |
| **Total** | **864** | **864 / 864** | — |

Hors familles, toujours publiées et préservées :
- 1 page locale (agence e-réputation × Marrakech, 3 URL), soit 747 URL locales au total ;
- 47 autres services.

Aucun doublon n'est détecté : une seule fiche par couple service × ville, et des alias uniques par langue.

## 2. Données réelles (production)

| Domaine | Volume | Remarque |
|---|---|---|
| Pages Page Builder | 22 (10 publiées) | les 22 incluent les brouillons et pages légales : ce n'est pas « 22 pages du site » |
| Services | 78 | |
| Secteurs | 18 | |
| Services × villes | 249 | |
| Portfolio autorisé | 15 | |
| Études de cas | 9 (0 vérifiée) | aucune publiée en production (règle « vérifié ») |
| Articles | 27 (1 publié) | rubrique séparée |
| Mots-clés | 30 450 | 20 669 avec volume Keyword Planner ; 15 doublons texte + langue |
| Recherche de mots-clés | 577 | |
| Opportunités SEO | 197 | |
| Prompts GEO | 6 417 | tous « suggérés » (hypothèses) ; 0 observé |
| Relevés IA | 1 | seul résultat mesuré |
| Concurrents | 24, 28 observations | |
| Liens internes (registre) | 6 243 | |
| Inventaire d'indexation | 1 305 URL | 31 seulement avec un état Google connu |
| Performances Search Console | 0 | OAuth en pause : « Source non connectée » |
| Audits de performance | 0 | « Non mesuré » |
| Leads | 1 (0 tâche) | |
| Avis / témoignages | 0 / 0 | |
| Clients | 18 | |
| Mémoire de traduction | 6 180 | glossaire : 0 |
| Médias | 344 | |

## 3. Fonctionnalités

| Fonction | Statut | Commentaire |
|---|---|---|
| Collections, versions, brouillons, publication planifiée (pages) | opérationnelle | Payload 3.95 |
| Assistant SEO (audit, méta, mots-clés, FAQ, cannibalisation, alias) | opérationnelle | réutilisé par l'éditeur V2 |
| SEO en masse | opérationnelle | brouillon, simulation et validation ; présélection depuis le Page Manager |
| Maillage interne | opérationnelle | registre et analyse |
| Couverture service × ville | opérationnelle | |
| Indexation (inventaire, IndexNow, audit des 83 URL) | partielle | état Google connu pour 31 URL seulement (quota d'inspection) |
| Search Console (performances) | non configurée | OAuth en pause, à la demande de la direction |
| GA4, Google Ads, Meta, TikTok, LinkedIn, Microsoft UET, Bing IndexNow, Clarity | non configurée | 13 intégrations : 6 activées, 4 opérationnelles (GTM, scripts, vérifications de domaine, Consent Mode) |
| GEO : prompts | simulation | 6 417 hypothèses ; seul 1 relevé daté |
| Scores SEO/GEO internes | simulation | indicateurs Hooked OS, jamais présentés comme une note Google |
| Avis Google | non configurée | 0 avis importé |
| Backlinks | non implémentée | entrée « prévue » dans le menu |
| Page Manager (toutes les pages) | opérationnelle (V2) | ce lot |
| Éditeur de page (Contenu, SEO, GEO, Technique, Traductions, Performances, Historique) | opérationnelle (V2) | ce lot |

## 4. Redondances traitées dans le menu (aucune collection supprimée)

- Pages, Services, Catégories, Villes, Secteurs, Services × villes, Couverture et Décisions sont regroupés sous **Toutes les pages**.
- Mots-clés et Recherche de mots-clés sont regroupés, ainsi que Concurrents et Observations.
- Pour le maillage, le Registre et l'Analyse sont regroupés.
- Portfolio, Revue du portfolio, Vidéos et Fichiers Drive sont regroupés.
- Avis, Témoignages, Avis Google et Fiche Google sont regroupés.
- Les écrans techniques passent en sous-entrées de leur module : journaux, IndexNow, Bing, scripts, événements, 2FA, codes de secours.

## 5. Incohérences signalées et correction

| Constat | Explication | Correction |
|---|---|---|
| « 22 pages » Page Builder | ce sont 22 fiches, dont 12 brouillons ou modèles | le Page Manager compte les URL publiques réelles, par type |
| « 30 450 mots-clés » | volume réel ; 9 781 sans volume mesuré | l'éditeur affiche « volume non mesuré » au lieu de 0 |
| « 3 582 prompts » | la base en compte 6 417, toutes des hypothèses | l'onglet GEO sépare candidats, observés et mesurés |
| « 15 agents » | 14 agents plus le Hooked AI Director | inchangé |
| Combinaisons locales « manquantes » | 248/248 publiées | le Page Manager les liste et les filtre par service et par ville |
| Indexation à 0 | statut inconnu ≠ non indexé | « Non inspectée » au lieu de 0 |
| Intégrations | statut réel par intégration | inchangé, référencé dans Performances |

## 6. Contrôle de l'inventaire du Page Manager (staging, 22/12/2026)

- 1 313 URL inventoriées, calculées en 1,25 s avec un tas de 156 Mo :
  - 3 pour l'accueil, 27 pour les hubs, 40 pour le Page Builder, 234 pour les services ;
  - 87 pages tarifs, 24 pour les villes, 54 pour les secteurs, 747 pour les services × villes ;
  - 27 études de cas, non publiques, 22 pour le portfolio et 48 pour les outils.
- 249 pages service × ville sur 249 sont reliées à l'inventaire d'indexation.
- 2 chemins en double, sans conflit public : les brouillons Page Builder n° 7 et 8 (FR) portent les alias des hubs
  `/fr/realisations` et `/fr/etudes-de-cas`. À supprimer ou renommer par une personne, jamais à publier.
