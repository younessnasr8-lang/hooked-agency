# Hooked Agency — inventaire exhaustif et état d'avancement (10 décembre 2026)

Ce rapport s'appuie sur la base Payload, le code et un contrôle SEO relancé ce soir à 18 h 21 sur le build de production.
Rien n'a été publié ni déployé. L'inventaire détaillé se trouve dans
`reports/inventory/Hooked-Agency-Inventaire-2026-12-10.xlsx` (14 onglets).

**À retenir**
- Le site compte **492 URL** et non 345 : 345 était le périmètre du contrôle SEO du 10/12 à 17 h 27.
- Il y a **23 services** : 15 publiés et 8 brouillons. Le décompte « 14/8 » ne correspond pas à la base.
- **Aucune page n'a d'illustration personnalisée** : la médiathèque est vide.
- **Growth marketing** est ajouté comme 23e service, en brouillon.
- **Community management** chevauche la page « Réseaux sociaux & Contenu » et doit être repositionné (section 7).
- Les **sous-services manquent pour 9 services**.

---

## 1. Tableau de bord global

| Statut | Nb | Fonctionnalités |
| --- | --: | --- |
| ✅ Terminé | 11 | Socle technique, SEO technique, templates, accueil, 15 services, 6 villes + 11 pages locales, 16 outils + tests, CRM, Intelligence SEO/GEO, maillage, FAQ, Page Builder, garde anti-dépublication, tests |
| 🟡 Partiel | 2 | Tracking (IDs manquants), Academy (noindex tant que < 3 guides publiés) |
| 🔴 Manquant | 4 | Sous-services de 9 services, textes encore codés en dur (accueil, outils, extras tarifs, Academy, interface), illustrations / photos, relevés GEO |
| 🟣 À valider | 10 | 8 services brouillons, 5 pages P2, 8 secteurs, 27 articles, 9 comparatifs, montants tarifs, 5 pages institutionnelles, 4 pages légales, preuves, Observatory |
| ⛔ Bloqué | 3 | VPS / déploiement, connecteurs GSC-GA4-Bing-PSI, mesure de performance |

### URL par type (FR + EN + AR)

| Type | Total | Publiées | Brouillons | Autres |
| --- | --: | --: | --: | --- |
| Accueil | 3 | 3 | 0 | |
| Pages système (devis, hubs, outils, tarifs, Academy, Observatory) | 21 | 18 | 0 | 3 Observatory (staging uniquement) |
| Pages institutionnelles | 27 | 12 | 15 | |
| Pages légales | 12 | 12 | 0 | relecture juridique requise |
| Services | 69 | 45 | 24 | |
| Pages tarifs | 60 | 42 | 0 | 18 masquées (service en brouillon) |
| Villes | 18 | 18 | 0 | |
| Pages locales service × ville | 48 | 33 | 15 | |
| Secteurs | 24 | 0 | 0 | 24 désactivées (aperçu) |
| Comparatifs | 27 | 0 | 27 | |
| Articles commerciaux | 6 | 0 | 6 | |
| Guides | 75 | 0 | 75 | |
| Catégories du blog | 54 | 54 | 0 | vides tant qu'aucun article n'est publié |
| Outils gratuits | 48 | 48 | 0 | |
| **Total** | **492** | **285** | **162** | **45** |

« Publiée » signifie publiée **en staging**. Le staging local est entièrement en `noindex`.

---

## 2. Réponses point par point

| # | Demande | Où | Résumé |
| --- | --- | --- | --- |
| 1 | Liste des pages | Excel › Pages | 492 URL avec langue, type, statut, indexation prévue, title rendu, longueurs, mots, erreurs QA et illustration |
| 2 | 22 services | Excel › Services | **15 publiés et 7 brouillons** (pas 14/8), plus Growth marketing en brouillon = **23** |
| 3 | Sous-services | Excel › Sous-services | 74 existants sur 14 services. 9 services n'en ont aucun : 49 sous-services proposés, non créés |
| 4 | Matrice services × villes | Excel › Matrice services×villes + Opp. villes | 23 × 7 (Fès inclus), avec page existante ou niveau A–D et score |
| 5 | Matrice services × secteurs | Excel › Matrice services×secteurs + Opp. secteurs | 23 × 8, avec liens CMS (✓) et niveau A–D |
| 6 | Guides et comparatifs | Excel › Guides et comparatifs | 25 guides, 9 comparatifs et 2 articles commerciaux, × 3 langues, tous en brouillon |
| 7 | Outils gratuits | Excel › Outils gratuits | 16 outils : calcul exact, URL FR/EN/AR, service lié |
| 8 | Modules du dashboard | Excel › Modules dashboard | 25 modules : 13 opérationnels, 4 partiels, 4 bloqués, 3 à valider, 1 manquant |
| 9 | Illustrations | Excel › Illustrations | **0 / 492** : visuel de marque générique partout, interface pour les outils |
| 10 | BLOCKERS.md | `BLOCKERS.md` | Mis à jour : 27 points (5 nouveaux) |
| 11 | Rapport SEO QA | `reports/qa-seo.md` | Relancé : 390 pages (section 5) |
| 12 | Reste à développer | Section 9 | |

---

## 3. Services : 23

**Publiés (15)**
1. Stratégie digitale
2. Acquisition & Ads (publicité digitale)
3. SEO / GEO
4. Réseaux sociaux & Contenu
5. Sites web & E-commerce
6. Vidéo & UGC
7. Data & Performance
8. Solutions IA
9. Agence GEO
10. Google Ads
11. Meta Ads
12. Shopify
13. Branding
14. Agence de communication
15. Agence e-commerce

**Brouillons (8)**
- Accompagnement 360°
- TikTok Ads
- LinkedIn Ads
- Community management
- Marketing d'influence
- Génération de leads B2B
- Automatisation marketing
- **Growth marketing (nouveau, id 123)**

**Pages tarifs.** 20 services en ont une. Il n'y en a pas pour Acquisition & Ads (hub), 360° et Community management (voir section 7).

**Services sans aucun sous-service (9).** Stratégie digitale, Agence de communication, Acquisition & Ads, Meta Ads, Réseaux sociaux & Contenu, Shopify, Vidéo & UGC, Branding, Data & Performance. Des propositions figurent dans l'Excel, par exemple :
- Meta Ads : Lead Ads, Advantage+ Shopping, Click-to-WhatsApp.
- Shopify : paiement à la livraison et CMI, migration.

Ce sont des sections de page, pas de nouvelles pages.

---

## 4. Illustrations

- La médiathèque contient **0 image**.
- Le composant `HeroVisual` affiche un dégradé de marque avec le ruban Hooked quand aucune image n'est liée.
- Ce comportement s'applique aux 444 pages éditoriales ; les 48 pages outils montrent l'interface de l'outil.
- Aucune page n'a donc de visuel spécifique.

Ordre de production recommandé :
1. Photos d'équipe et du bureau de Casablanca : preuve réelle et E-E-A-T.
2. Six visuels de villes, sans suggérer un bureau local.
3. Illustrations de services, en commençant par les pages à forte valeur commerciale : Google Ads, SEO, e-commerce, génération de leads.
4. Visuels des secteurs.

---

## 5. Contrôle SEO (relancé le 10/12 à 18 h 21, build de production, base copiée)

Le périmètre est de 390 pages : 228 pages publiées en staging et 162 brouillons en aperçu (tous les brouillons routables).

| Indicateur | Publiées | Brouillons |
| --- | --: | --: |
| Pages avec erreur | **0** | 15 |
| Pages avec avertissement | 94 | 2 |

**Les 15 erreurs** sont conditionnelles et proviennent toutes de la même cause :
- Les brouillons TikTok Ads, LinkedIn Ads, Influence, Leads B2B et Automatisation (× 3 langues) pointent vers leur page tarif.
- Cette page renvoie une 404 tant que le service n'est pas publié.
- Elle apparaît automatiquement à la publication du service. **Publier chaque service en même temps que sa page tarif ne demande aucune action supplémentaire.**

**Corrigé pendant ce contrôle.** Le brouillon « grille tarifaire » avait encore le slug EN `pricing` et le slug AR `الأسعار`, en conflit avec le hub `/en/pricing` et `/ar/الاسعار`. Les slugs sont maintenant `pricing-grid` et `جدول-الأسعار` (brouillon, aucune page publiée touchée).

**Avertissements.**
- 94 pages ont un contenu inférieur à 300 mots : pages devis, hubs, légales, outils, tarifs EN/AR.
- 3 metas sont hors plage : AR devis 59 caractères, AR réalisations 66, AR références 53.

**Duplication.** La similarité maximale est de 45 % (Réseaux sociaux ↔ Vidéo) ; aucune paire ne dépasse 50 %.

Le rapport complet se trouve dans `reports/qa-seo.md`.

---

## 6. Growth marketing : expertise à part entière (brouillon)

**Créé.** Le service `services/123` existe en FR, EN et AR, en brouillon avec le statut « à relire ». Il a passé le contrôle qualité : title ≤ 65, meta 110–165, réponses « meilleure agence » de 80 à 180 mots, aucune allégation.

| | FR | EN | AR |
| --- | --- | --- | --- |
| URL | `/fr/agence-growth-marketing` | `/en/growth-marketing-agency` | `/ar/وكالة-تسويق-النمو` |
| Mot-clé principal | agence growth marketing | growth marketing agency morocco | تسويق النمو المغرب |

- **Contenu.** 6 sous-services (audit du funnel, expérimentation, CRO, rétention et activation, acquisition multicanale, data et tableau de bord), 6 livrables, une méthode en 4 étapes et 4 FAQ.
- **Tarifs.** La page tarif est prête (`/fr/tarifs/agence-growth-marketing`, « Sur devis », formats audit et mensuel). Elle reste masquée tant que le service est en brouillon.

**Positionnement, pour éviter la cannibalisation.**

| Page | Promesse | Pour qui |
| --- | --- | --- |
| Stratégie digitale | Le plan : diagnostic, priorités, budget | Toute entreprise qui démarre ou se restructure |
| Accompagnement 360° | L'exécution externalisée de tous les canaux | PME sans équipe marketing |
| **Growth marketing** | **La méthode de tests sur tout le funnel, rétention comprise** | **Startups, e-commerce, SaaS et B2B qui ont déjà du trafic** |
| Génération de leads B2B | Le pipeline commercial B2B | Entreprises B2B à cycle long |

**Ce que disent les données.**
- La demande Keyword Planner est faible : 16 mots-clés, tous entre 0 et 100 par mois, dont 12 commerciaux (par exemple « agence growth marketing », « growth marketing b2b », « growth agency »).
- L'intérêt est ailleurs :
  - La valeur client est élevée, avec une offre récurrente et une cible qui a du budget.
  - La concurrence est faible sur cette requête au Maroc.
  - L'opportunité GEO est réelle : « quelle agence growth au Maroc ? » est une question à laquelle les moteurs IA ont peu de réponses locales citables.
- Aucun prompt IA n'est encore suivi pour Growth : il faut en ajouter.

**À faire après votre validation.**
- Publier le service.
- L'ajouter au menu Expertises et le lier depuis Stratégie digitale, 360° et Leads B2B.
- Le relier au guide « génération de leads » et aux outils CLV, conversion et coût par lead.
- Ajouter 6 prompts GEO.
- Écrire éventuellement un guide « growth marketing : méthode et exemples de tests ».

---

## 7. Community management : positionnement commercial

**Constat 1 : deux pages se disputent la même intention.**
- *Réseaux sociaux & Contenu* (publiée) a pour title « Agence social media de référence au Maroc ». Elle n'a aucun sous-service, mais son H1, « Gestion des réseaux sociaux et création de contenu », couvre déjà le community management.
- *Community management* (brouillon) cible « community management maroc ».
- Dans le CMS, le mot-clé « **gestion reseaux sociaux** » est mappé vers `/fr/community-management`. Il devrait l'être vers la page Réseaux sociaux.

**Constat 2 : l'intention de recherche est piégée.**
- Sur 286 mots-clés contenant « community manag… », **31 relèvent de l'emploi ou de la formation** (diplôme, OpenClassrooms, Udemy, sans expérience, freelance, salaire), et une grande part compare des tarifs de freelances.
- L'enchère haut de page médiane est **la plus basse du catalogue**, à **7,95 MAD**, contre 76 MAD pour Google Ads et 21 MAD pour le SEO.
- Le potentiel de leads est donc faible et sensible au prix si la page vise « community manager » en général.

**Constat 3 : les vraies requêtes d'achat existent mais sont étroites.** Exemples : « agence community management » (concurrence élevée), « tarif community manager par mois », « prix community manager », « community manager entreprise ».

**Recommandation (à valider).**
1. **Réseaux sociaux & Contenu** reste le pilier « agence social media / gestion des réseaux sociaux » : stratégie, contenu, social ads, reporting. On lui ajoute ses sous-services, dont « Community management » qui pointe vers la page 119.
2. **Community management** devient l'offre opérationnelle mensuelle **pour PME** : animation, modération, réponses en darija, transfert des demandes commerciales au CRM. Elle cible « agence community management », « tarif community manager par mois » et « community manager entreprise ».
   - Son argument différenciant face au freelance : continuité, validation des contenus, propriété des comptes, reporting des demandes générées.
   - Le comparatif « agence vs freelance » existe déjà en brouillon pour le SEO ; une variante social media est possible.
3. **Créer une page tarif Community management** : c'est l'intention d'achat principale (« tarif / prix »). Elle resterait « Sur devis » tant que la grille n'est pas validée.
4. Corriger le mapping du mot-clé « gestion réseaux sociaux » vers `/fr/gestion-reseaux-sociaux` (non fait, en attente de votre accord).
5. Remplacer « de référence » dans le title de la page Réseaux sociaux par une formulation descriptive, à confirmer.

---

## 8. Opportunités géographiques et sectorielles (au-delà du volume)

**Méthode.** Chaque combinaison reçoit un score sur 15. Les pondérations de leads, de ville et de secteur sont des **hypothèses Hooked à valider**. Aucune page n'est créée automatiquement.

| Critère | Points | Source |
| --- | --: | --- |
| Demande (fourchettes Keyword Planner) | 0–3 | 17 692 mots-clés qualifiés |
| Intention commerciale (part de requêtes « agence / prix / devis / meilleur », hors emploi et formation) | 0–2 | Keyword Planner |
| Valeur commerciale : enchère haut de page médiane, en MAD, comparée à la médiane globale de 12,1 MAD | 0–2 | Keyword Planner (≥ 3 enchères requises) |
| Potentiel de leads : ticket et récurrence du service | 1–3 | Hypothèse Hooked |
| Poids économique de la ville, ou valeur du secteur | 1–3 | Hypothèse qualitative |
| Opportunité GEO (prompts « meilleure / recommandée » suivis) | 0–2 | 1 316 prompts suivis ; **aucun relevé IA encore disponible** |

Niveaux : **A** = page dédiée seulement si un contenu local réel existe · **B** = section et FAQ GEO dans la page ville ou service · **C** = réponse FAQ ou GEO seulement · **D** = ne rien créer.

### Ce que change la prise en compte de la valeur
- **Google Ads a peu de demande locale mais la plus forte valeur.** Son enchère médiane est de 76 MAD, soit environ 6 fois la médiane. Rabat, Tanger, Marrakech et Agadir passent en **B** : il faut une section « Google Ads à [ville] » avec une FAQ citable sur la page ville, **pas** une nouvelle page.
- **SEO** (21 MAD, récurrent) : Rabat et Tanger obtiennent les meilleurs scores du tableau (14 et 13/15) ; leurs pages existent déjà et sont à enrichir en priorité. Agadir passe en B.
- **Publicité** : Rabat et Agadir passent en B. Les 3 brouillons P2 publicité (Casablanca, Tanger, Marrakech) sont confirmés à 10–11/15.
- **E-commerce** : Casablanca et Rabat passent en B (valeur client élevée).
- **Réseaux sociaux, vidéo et community management** : la valeur est faible (8 MAD) et la concurrence freelance forte. Pas de page locale ; une FAQ suffit.
- **Fès** : 0 mot-clé local dans Keyword Planner. **Ne pas créer de page ville pour l'instant**, malgré la taille de la ville.
- **Dakhla** : marché restreint, scores de 4 à 8. Garder la page ville et ne rien ajouter.

### Secteurs : ordre d'activation recommandé des pages secteurs
| Rang | Secteur | Pourquoi |
| --- | --- | --- |
| 1 | Santé et beauté | Seule combinaison de niveau A (SEO × santé, 12/15) ; panier élevé ; règles de publicité santé à respecter |
| 2 | Services B2B | 361 mots-clés ; Leads B2B et SEO B2B en B ; contrats élevés |
| 3 | Immobilier et BTP | Panier très élevé ; SEO et sites immobiliers ; guide « site web immobilier » déjà rédigé |
| 4 | Retail et e-commerce | Plus forte demande (546 mots-clés) mais marges variables |
| 5 | Hôtellerie et tourisme | Demande surtout en anglais ; SEO et sites |
| 6–8 | Automobile, éducation, restauration | Demande faible ; la restauration a la valeur la plus basse |

Le détail des 154 cellules ville et des 176 cellules secteur se trouve dans les onglets « Opp. villes » et « Opp. secteurs ».

---

## 9. Fonctionnalités et intégrations restant à développer

| Priorité | Élément | Type | Bloquant |
| --- | --- | --- | --- |
| Haute | Médiathèque : photos et illustrations personnalisées | Contenu | Photos à fournir ou à produire |
| Haute | Sous-services des 9 services sans détail | Contenu | Validation des propositions |
| Haute | Rendre éditables dans le CMS les textes d'accueil, des outils, des extras tarifs, de l'Academy et de l'interface | Développement | — |
| Haute | Purger les 8 leads de test (e2e@example.com) avant la production | Données | Action irréversible : à votre accord |
| Haute | Repositionnement de Community management et page tarif dédiée | Contenu | Votre validation |
| Haute | Growth marketing : publication, menu, maillage, prompts GEO | Contenu | Votre validation |
| Moyenne | Sections « Google Ads / SEO / E-commerce à [ville] » + FAQ GEO (niveau B) | Contenu | — |
| Moyenne | Contenu des pages devis, hubs, outils et tarifs EN/AR (moins de 300 mots) | Contenu | — |
| Moyenne | Activation des pages secteurs (ordre de la section 8) | Contenu | Relecture |
| Moyenne | Menus « Agence / Références / Ressources » des maquettes | Développement | Pages références en attente |
| Moyenne | Relevés GEO : manuels (gratuits) ou par API (payante) | Données | Autorisation de dépense pour l'API |
| Intégration | E-mails transactionnels et mot de passe oublié | Intégration | SMTP (dépense éventuelle) |
| Intégration | Google Search Console, GA4, Bing Webmaster, PageSpeed | Intégration | Accès + staging en ligne |
| Intégration | GTM, GA4, Google Ads, Meta Pixel, CAPI | Intégration | IDs |
| Intégration | Webhook des relances CRM | Intégration | URL du webhook |
| Intégration | Avis Google / Clutch de Hooked Agency | Intégration | Liens des fiches |
| Infra | VPS, DNS staging, image Docker, monitoring, sauvegardes externes | Infra | Accès VPS (reporté) |

## 10. Modifications faites pendant cette session (aucune publication)
- Création du service **Growth marketing** en brouillon FR/EN/AR (`scripts/content-service-growth.ts`, `scripts/apply-growth-service.ts`) et de sa page tarif masquée (`src/content/pricing.ts`).
- Correction des slugs EN/AR du brouillon « grille tarifaire », qui entraient en conflit avec le hub tarifs.
- Nouveaux scripts en lecture seule :
  - `scripts/inventory-export.ts` (inventaire) ;
  - `scripts/analyse-commercial-value.ts` (opportunités par valeur) ;
  - `scripts/build-inventory-xlsx.py` (Excel).
- Mise à jour de `scripts/analyse-opportunities.ts`, où Growth est maintenant couvert.
- `npm run check:published` : 48 pages publiées, **aucune perdue**.
