# Rapport de finalisation avant hébergement — 10 décembre 2026 (v0.13.0)

Classeur détaillé : `reports/inventory/Hooked-Agency-Finalisation-2026-12-10.xlsx` (11 onglets, 0 erreur de formule).
Audit d'architecture : `reports/AUDIT-ARCHITECTURE-2026-12-10.md`.
**Rien n'a été publié ni déployé. Aucune dépense. hookeddigital.net non modifié.** Toutes les modifications de contenu sont
des **brouillons** ; le contrôle `check:published` confirme qu'aucune page publiée n'a changé.

---

## 1. Services et sous-services

### 1.1 Les 23 services

| Statut | Services |
| --- | --- |
| Publiés en staging (15) | Stratégie digitale · Acquisition & Ads · SEO / GEO · Réseaux sociaux & contenu · Sites web & e-commerce · Vidéo & UGC · Data & performance · Solutions IA · Agence GEO · Google Ads · Meta Ads · Shopify · Branding · Agence de communication · Agence e-commerce |
| Brouillons (8) | Accompagnement 360° · TikTok Ads · LinkedIn Ads · **Community management mensuel** · Marketing d'influence · Génération de leads B2B · Automatisation marketing · **Growth marketing** |

Growth marketing et Community management : orientation validée le 10/12, **contenus gardés en brouillon** jusqu'à votre
validation éditoriale (publication ensuite par `scripts/publish-services.ts --ids=123,119 --confirm`).

### 1.2 Les 49 et les 76 : la différence

| Chiffre | Ce que c'est |
| --- | --- |
| **76** | Les sous-services **qui existaient déjà** dans 14 services. Le chiffre « 76 illustrations » de la livraison précédente correspondait aux images de ces 76 blocs. |
| **49** | Les sous-services **nouveaux**, proposés pour les 9 services qui n'en avaient aucun (Stratégie, Communication, Acquisition & Ads, Meta Ads, Réseaux sociaux, Shopify, Vidéo & UGC, Branding, Data). Ils sont maintenant **rédigés en FR/EN/AR et ajoutés en brouillon**. |
| **125** | Total actuel : 76 + 49, tous illustrés, tous avec un mot-clé cible par langue et une intention. |

Chaque sous-service a désormais deux nouveaux champs CMS : **mot-clé cible** (FR/EN/AR) et **intention**
(commerciale / transactionnelle / informationnelle). Contrôle : **aucun mot-clé en double dans une même langue** sur les
125 × 3 ; quand un sous-service recoupe un service spécialisé, il pointe vers lui (ex. Plan média → Acquisition & Ads,
Conversions API → Data, SEO Shopify → SEO). La liste complète est dans l'onglet « Sous-services » du classeur.

### 1.3 Expertises manquantes

| Expertise | Mots-clés KP | Potentiel | Recommandation |
| --- | --- | --- | --- |
| **Référencement local / Google Business Profile** | 318 | Élevé | **Créer un service dédié** (décision à prendre) |
| Rédaction web / content marketing | 85 | Moyen | Service possible ; aujourd'hui sous-service SEO |
| Application mobile | 44 | Faible | Ne pas créer (hors cœur de métier) |
| E-mail marketing | 20 | Faible | Garder en sous-service (Automatisation) |
| Snapchat Ads | 4 | Faible | Mention dans Acquisition & Ads |
| Formation en entreprise | 0 | À vérifier | Bloc « formation » dans les services concernés |

---

## 2. Illustrations et design

- **172 illustrations** : 23 services, 125 sous-services, 6 villes, 18 secteurs. Planche complète :
  `reports/illustrations-planche.jpg`.
- Nouvelle génération (v2) : une **scène dessinée par expertise** (navigateur et SERP pour le SEO, entonnoir et jauge pour
  les Ads, téléphone et publications pour le social, maquette produit et colis pour l'e-commerce, etc.), une **couleur
  d'accent par famille**, une scène par secteur (hôtel, dent, voiture, grue, banque, camion et conteneurs, blé…) et un
  monument par ville. Ce n'est plus un gabarit avec une icône différente.
- Couleurs officielles uniquement, aucun « H » ajouté au logo, aucun logo client.
- Chaque image : WebP + AVIF + Open Graph JPEG 1200×630, ALT FR/EN/AR. **Reliées en brouillon** : rien n'est visible en
  production avant `publish-visuals.ts --confirm`.
- Limites honnêtes : quelques compositions de sous-services sont simples (feuille de route, avatars) et certaines
  reprennent le même motif dans une même famille. Les photos réelles (équipe, Technopark) restent à fournir.
- Sur mobile et tablette, l'illustration s'affiche désormais **sous le texte du hero** (avant : masquée).

### Captures réelles (build de production, base clonée, mode aperçu)

`reports/captures/` — 12 desktop (1440 px), 6 mobile (390 px, @2x), 2 dashboard, et 3 planches
(`planche-desktop.jpg`, `planche-mobile.jpg`, `planche-admin.jpg`).
Le bandeau jaune « Version de staging » et les chiffres non vérifiés (« +400 projets », « 98 % ») ne s'affichent qu'en
staging (`CONTENT_PREVIEW=true`) ; ils sont masqués en production tant que `verified` n'est pas coché.

---

## 3. Géographie : pages Google Ads par ville

6 villes conservées. Constat : Keyword Planner ne montre **aucune requête « Google Ads + ville »** au Maroc ; toute la
demande est nationale (10–100 recherches/mois par requête, enchère haut de page ≈ 76 MAD).

| Ville | Décision |
| --- | --- |
| Casablanca | **Garder et enrichir** la page existante (siège réel au Technopark) |
| Rabat | Ne pas créer maintenant — section + FAQ dans la page ville |
| Marrakech | Ne pas créer — viser plutôt « Google Ads pour l'hôtellerie et le tourisme » (page sectorielle) |
| Tanger | Ne pas créer — angle B2B / export dans la page ville et Leads B2B |
| Agadir | Ne pas créer — section dans la page ville |

Critères utilisés au-delà du volume : valeur d'un lead, concurrence observée, prompts GEO, risque de page mince.
À réexaminer dès que Search Console montre des impressions locales ou qu'un cas client local vérifié existe.

## 4. Secteurs

- **18 secteurs dans le CMS** : 8 existants + **10 nouveaux** créés en brouillon (tourisme et agences de voyages,
  cosmétique, parapharmacie, BTP, e-commerce, industrie, banque et assurance, finance et fintech, logistique,
  agroalimentaire), FR/EN/AR complets, illustrés, **pages désactivées** (`pageEnabled: false`).
- Pages secteur × expertise, notées sur 15 (demande, intention, CPC, valeur du service et du secteur, GEO) :
  - **Niveau A, page dédiée envisageable** : E-commerce × E-commerce (12/15) ; SEO × Services B2B (11/15).
  - **Niveau B, section + FAQ GEO dans la page secteur** : SEO × e-commerce, Social × immobilier, Stratégie × santé,
    Leads × B2B, SEO × immobilier / santé / auto / fintech, Sites × immobilier / santé / BTP / e-commerce…
  - Aucune page créée automatiquement.

## 5. Automatisations Hooked OS

Accès : menu **Automatisations SEO / GEO** (`/admin/seo-tools`) + **Assistant SEO / GEO** dans la barre latérale de chaque
service, ville, page locale, secteur, page et article. **Aucune API payante.**

| Fonctionnalité | État |
| --- | --- |
| Traduction FR/EN/AR | Prête — moteur gratuit LibreTranslate à installer sur le VPS ; remplit seulement les champs vides, statut « à relire » |
| Proposition d'alias | Opérationnelle |
| Meta title / description | Opérationnelle |
| Suggestions de mots-clés (base Keyword Planner importée) | Opérationnelle |
| Maillage interne entrant / sortant | Opérationnel |
| Génération des FAQ (questions ; réponses par l'équipe) | Opérationnelle |
| Canonical et hreflang | Opérationnels (0 manquant) |
| Redirections 301 automatiques au changement d'alias publié | Opérationnelles |
| Sitemap automatique, sans plafond | Opérationnel |
| Optimisation des images (WebP, AVIF, OG, ALT) | Opérationnelle |
| Détection de la cannibalisation | Opérationnelle (1 doublon réel trouvé et corrigé) |
| Audit SEO / GEO avant publication | Opérationnel et **bloquant** (titre / alias manquant, collision d'URL) |

## 6. Plan des 19 fonctionnalités restantes

| Priorité | Fonctionnalités |
| --- | --- |
| **Indispensable au lancement (5)** | Accès VPS + staging · mesure PageSpeed · relecture juridique + CNDP · IDs de tracking · nettoyage des 8 leads de test (procédure prête, votre accord requis) |
| Recommandé au lancement | Publication des 172 visuels · au moins 3 guides publiés |
| Juste après | Search Console, Bing, GA4 |
| Après validation éditoriale | Growth marketing, Community management, 6 autres services, 49 sous-services |
| Après le lancement | Pages P2, pages secteurs, guides / comparatifs, grille tarifaire, références et avis, Observatory, textes éditables, relevés GEO, LibreTranslate |

## 7. Contrôle final

| Indicateur | Valeur |
| --- | --- |
| URL au total | **525** (FR 175 · EN 175 · AR 175) |
| Publiées en staging | 285 |
| Services | 23 (15 publiés, 8 brouillons) |
| Sous-services | 125 (76 existants + 49 nouveaux en brouillon) |
| Pages locales | 16 × 3 = 48 |
| Pages villes | 6 × 3 = 18 |
| Secteurs | 18 dans le CMS (8 publiés + 10 brouillons ; 0 page secteur activée, en attente de validation) |
| Illustrations | 172 (172 AVIF, 172 OG, 0 sans ALT) |
| Couverture multilingue | 110 / 112 contenus OK (les 2 restants sont des faux positifs : noms de marques latins en AR) |
| QA SEO | 444 pages (216 brouillons en aperçu) · **0 erreur** · 94 avertissements (contenus courts sur hubs, outils, légal) |
| hreflang manquants | 0 |
| Fonctionnalités opérationnelles | 11 automatisations + la traduction prête |
| API externes requises | Aucune (GEO par API, SMTP : optionnels, soumis à autorisation) |
| Tests | typecheck OK · tests unitaires OK · build de production OK |
| Test de charge | **Non réalisé** : l'outil a été refusé par la politique de sécurité de l'environnement ; nécessite votre accord |

### Blocages avant hébergement
1. Accès VPS (IP, SSH) et DNS `staging`.
2. Relecture juridique des pages légales + récépissé CNDP.
3. IDs de tracking (GTM, GA4, Google Ads, Pixel, CAPI, GSC, Bing).
4. Accord pour le nettoyage des 8 leads de test.
5. Mesure de performance réelle (PageSpeed sur le staging ; test de charge à autoriser).

### VPS recommandé
Minimum : 4 vCPU, 8 Go RAM, 100 Go NVMe, Ubuntu 24.04. **Recommandé : 6–8 vCPU, 16 Go RAM, 200 Go NVMe**
(staging + production sur le même serveur avec bases séparées, LibreTranslate inclus).

### Décision
**GO technique pour le staging. NO-GO pour la production** tant que les 5 blocages ci-dessus ne sont pas levés et que
vous n'avez pas donné votre validation écrite.
