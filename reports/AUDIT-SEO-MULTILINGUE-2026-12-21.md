# Audit SEO multilingue (FR / EN / AR) — 21/12/2026, lecture seule

Périmètre : hookeddigitalagency.com, 1 274 URL publiques (432 FR, 421 EN, 421 AR). Aucune modification faite.
Sources : base de production (index-urls, keywords, search-performance, integration-runs), contrôle des 864 pages du
programme 32 familles (20/12), échantillon de 210 pages pour la langue, recherche web, Domain Rating Ahrefs (gratuit).

## 1. Constat principal : on ne peut pas encore distinguer indexation et positionnement

| Donnée | État | Conséquence |
|---|---|---|
| Search Console (`GSC_SERVICE_ACCOUNT_JSON`, `GSC_SITE_URL`) | **non branchée** | 0 clic, 0 impression, 0 position, 0 statut d’indexation Google en base |
| Indexation Manager (`INDEXATION_ENABLED`) | **absent → mode simulation** | aucune URL n’a jamais été réellement soumise (IndexNow : 4 passages, tous simulés) |
| Bing Webmaster, clé IndexNow | absents | Bing / Copilot / moteurs IndexNow non alimentés |
| `index-urls` | 1 274 URL, **100 % « pending »** | aucune indexation confirmée, dans aucune langue |
| `search-performance` | **vide** | aucun export Search Console importé |
| Mots-clés : position | 0 / 30 450 renseignée | aucune position mesurée |

« Les pages EN et AR ne ressortent pas » ne peut donc pas être attribué aujourd’hui à un défaut d’indexation ou de
classement : **aucune donnée Google n’est collectée**. C’est la correction n° 1. Une recherche `site:` (moteur US) ne
renvoie aucune page du domaine ; les annuaires (GoodFirms, DesignRush, TechBehemoths, Sortlist) décrivent « Hooked
Digital » et renvoient vers **hookeddigital.net**, pas vers ce domaine — l’entité de marque est donc dispersée.
Domain Rating Ahrefs : 30.

## 2. Ce qui est sain (aucune correction requise)

- Technique, 3 langues : 0 anomalie bloquante ; 1 seul H1 ; canonical = soi ; meta 70–170 car. partout ; contenu
  moyen 2 456 (FR) / 2 251 (EN) / 2 179 (AR) mots ; aucune page < 300 mots ; liens internes entrants ≈ 106 en moyenne.
- hreflang identique sur 210 pages échantillonnées : `fr-MA`, `en`, `ar-MA`, `x-default` ; `<html lang>` et `dir="rtl"`
  corrects ; 864/864 pages du programme dans le sitemap ; hreflang réciproques.
- Langue : 0 page EN contaminée par du français, 0 page AR en français ; 1 seule page AR à forte part latine (outil
  « générateur robots.txt », normal).
- Seuls écarts : 3 titles de 26 à 29 caractères (2 EN, 1 AR), à allonger.

## 3. La demande réelle n’est pas la même selon la langue (Keyword Planner, Maroc)

| Langue | Mots-clés avec volume | dont requêtes locales (ville / Maroc) | Requêtes commerciales locales |
|---|---|---|---|
| FR | 5 180 | 282 | « agence marketing digital Casablanca », « agence de communication Maroc »… ≈ 500 / mois chacune |
| EN | 5 509 | 51 | « digital marketing agency Casablanca / Morocco », « web agency Casablanca » ≈ 50 / mois |
| AR | 1 434 | **0** | « وكالة تسويق رقمي », « شركة تسويق إلكتروني » ≈ 50 / mois, sans ville |

- Au Maroc, la recherche commerciale « agence + ville » se fait **en français**. En anglais elle est faible et vient
  surtout de décideurs étrangers ; en arabe elle est quasi inexistante avec la ville, et dominée par des intentions
  gratuites ou pédagogiques (« تصميم شعار مجاني », « انشاء موقع الكتروني مجاني »).
- Défauts du référentiel : requêtes génériques sans intention locale mappées sur des pages commerciales
  (« seo », « public relations », « digital marketing » → pages EN) ; intentions gratuites classées « commercial » et
  mappées (« تصميم شعار مجاني » → page branding) ; aucune variante darija ni en caractères latins ; aucune requête
  EN hors Maroc (pays acheteurs : France, Espagne, Royaume-Uni, Golfe), alors que l’anglais sert surtout l’export.

## 4. Stratégie propre à chaque langue (pas une traduction du français)

**FR — marché principal, intention commerciale locale.** Viser « agence + service + ville » et « agence + service +
Maroc » ; priorité Casablanca puis Rabat, Marrakech, Tanger. Preuves (réalisations vérifiées), Google Business Profile,
avis réels, annuaires marocains pointant vers ce domaine. Mesure : positions et clics par ville et service.

**EN — décideurs étrangers et entreprises internationales installées au Maroc.** Cibler « nearshore / outsourcing
marketing agency Morocco », « digital agency Morocco for European brands », « Arabic & French content agency »,
« marketing agency for companies expanding to Morocco » ; pages par intention (sous-traitance, entrée sur le marché,
multilingue) plutôt que par ville ; ciblage pays FR/ES/UK/Golfe à mesurer dans Search Console ; présence Clutch,
Sortlist, DesignRush, LinkedIn mise à jour vers ce domaine. Les pages ville EN restent (URL conservées) mais ne sont
pas l’axe de croissance.

**AR — notoriété, contenus utiles et GEO, Maroc et Golfe.** Requêtes réelles : « وكالة تسويق رقمي », « شركة تسويق
إلكتروني », « شركة تصميم مواقع », « تصميم هوية بصرية للشركات » (sans ville) ; guides pratiques répondant aux
intentions pédagogiques (créer un site, un logo, une boutique) avec renvoi vers l’offre ; vocabulaire MSA courant
plutôt que termes calqués du français ; tester les variantes en darija dans Keyword Planner avant toute page.

## 5. Corrections prioritaires (aucune URL modifiée)

| # | Action | Qui | Effet |
|---|---|---|---|
| 1 | Brancher Search Console (propriété domaine), déposer la clé du compte de service sur le serveur | direction (accès Google) puis serveur | indexation et performance réelles par URL et requête |
| 2 | Soumettre `/sitemap.xml` dans Search Console et Bing Webmaster | direction | découverte des 1 274 URL |
| 3 | Activer l’Indexation Manager (`INDEXATION_ENABLED=true`) et la clé IndexNow | serveur, après n° 1 | soumissions Bing/IndexNow, inspections Google 300/jour |
| 4 | Importer 16 mois d’historique Search Console (export CSV « Requêtes » et « Pages » si l’API n’est pas prête) | direction / Hooked OS | point de départ réel |
| 5 | Nettoyer le référentiel : démapper les requêtes génériques et gratuites, corriger l’intention, ajouter EN hors Maroc et AR darija/latin | Hooked OS (mots-clés) | ciblage par langue fiable |
| 6 | Allonger les 3 titles courts (2 EN, 1 AR) | Hooked OS | conformité |
| 7 | Entité de marque : mettre à jour les annuaires (GoodFirms, DesignRush, Sortlist, Clutch, Kerix) vers ce domaine ; hookeddigital.net **non modifié**, aucune redirection sans accord écrit | direction | autorité transmise au bon domaine |
| 8 | Contenus EN (3–5 pages d’intention internationale) et AR (guides pédagogiques) après mesure | rédaction + relecture humaine | positions sur la demande réelle |

## 6. Suivi centralisé dans Hooked OS

Existe déjà : `index-urls` (statut Google par URL et langue), `search-performance` (clics, impressions, CTR, position
par requête et page, import CSV et synchronisation API `searchAnalytics`), `keywords` (langue, ville, service,
volume, position, URL cible), journal `integration-runs`.
À ajouter (lot de développement à valider) :
1. dimension **langue / ville / service** calculée pour chaque ligne `search-performance` à partir de l’URL (pages,
   services, pages locales) ;
2. synchronisation quotidienne Search Console → `search-performance` et report de la position moyenne sur `keywords` ;
3. tableau « Langues » : par langue × ville × service, pages publiées / indexées / avec impressions / avec clics,
   positions moyennes, requêtes principales, pages sans impression après 60 jours.
Aucun chiffre ne sera saisi ou estimé à la main : toutes les valeurs proviendront de Google, Bing ou Keyword Planner.

## 7. Relevé Search Console (lecture seule, 21/12/2026, via Chrome)

Propriété **Domaine** `sc-domain:hookeddigitalagency.com` (existante, aucune création). Données disponibles depuis le
12/12/2026 seulement (dernier jour publié : 19/12).

| | Clics | Impressions | CTR | Position moyenne | Requêtes |
|---|---|---|---|---|---|
| Total | 9 | 798 | 1,1 % | 29,3 | 245 |
| FR (`/fr/`) | 3 | 333 | 0,9 % | 43,5 | 108 |
| EN (`/en/`) | 2 | 399 | 0,5 % | 23,6 | 120 |
| AR (`/ar/`) | 0 | 66 | 0 % | 12,2 | 7 |

- Indexation : **550 pages indexées**, 83 non indexées : noindex 25 (catégories de blog vides — voulu ; `/fr/blog`,
  `/en/blog`, `/ar/blog`, `/en/academy`, `/ar/الاكاديمية` vus en noindex avant correction, aujourd’hui `index, follow`),
  404 : 7 (anciennes URL de projets EN/AR non traduits et `/ar/المرصد`), robots.txt : 1, redirection : 3,
  « détectée, non indexée » : 25, « explorée, non indexée » : 22. Les 651 pages du 20/12 ne sont pas encore comptées.
- Sitemap : `https://hookeddigitalagency.com/sitemap.xml` envoyé le 13/12, lu le 20/12, « Opération effectuée »,
  620 pages découvertes (le sitemap en compte aujourd’hui 1 274).
- L’anglais reçoit déjà la moitié des impressions, sur des requêtes internationales « … agency morocco »
  (positions 14 à 20 : « mobile app agency morocco », « mobile application development agency morocco »).
  L’arabe apparaît sur des requêtes de prix et de services sans ville (« اسعار اعلانات اليوتيوب », position 15).
- Conclusion révisée : les pages EN et AR **sont indexées** ; le problème est le **positionnement** (site récent,
  positions 12 à 44) et l’absence de synchronisation avec Hooked OS, pas l’indexation.
