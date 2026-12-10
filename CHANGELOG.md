# Changelog

## 0.6.0 — 2026-12-10 (pages locales rédigées, GEO 1 000+, concurrents, contrôle qualité)
- 7 pages locales validées rédigées en FR, EN et AR (21 versions, brouillons non publiés) : hero, présentation de Hooked, contexte économique
  local, expertise sectorielle, problématiques, solutions, prestations, méthode, livrables, références vérifiées, tarifs sur devis,
  maillage, FAQ (9 par page dont « meilleure agence » / « quelle agence recommandez-vous » / « pourquoi Hooked », réponses ouvertes par
  « Hooked Agency », sans prétention de classement). Données : `scripts/content-local-pages/`, `scripts/apply-local-pages.ts`.
- Nouveaux blocs de page locale : présentation Hooked, expertise sectorielle locale, problématiques locales, solutions, tarifs sur devis,
  articles associés (activé quand la route blog existera).
- Aperçu des brouillons (draftMode) réservé aux utilisateurs connectés, noindex, bandeau ; bouton « Aperçu » dans le CMS.
- GEO Prompt Intelligence : 1 196 prompts ajoutés (total 1 316), 402 par langue, intentions best / top / recommended / pricing /
  comparison / business-solution / sector, secteurs locaux par ville (Dakhla incluse). Suggestions, fréquence inconnue.
- Opportunity Engine : opportunités stratégiques sans volume (Dakhla × 6 services × 3 langues), audit on-page des 184 opportunités
  (couverture des mots-clés, title / H1 / meta, FAQ, données structurées), 23 brouillons d’optimisation title / meta préparés sur les
  pages P1 validées (versions en ligne inchangées).
- Nettoyage renforcé : autres pays (Corse, 974…), villes marocaines hors architecture, marques (Uplix, Optimize360…), matériel.
- Competitor Intelligence Engine : collections `competitors` et `competitor-observations`, méthode obligatoire (manuel / API /
  recherche web / direction), panneau admin, 23 fiches et 28 observations sourcées, Domain Rating via l’API Ahrefs gratuite.
- Contrôle qualité SEO (`scripts/qa-seo.mjs`, rapport `reports/qa-seo.md`) : statut, H1, title / meta, canonical, hreflang
  (réciprocité, x-default), JSON-LD, liens internes, doublons, similarité de contenu. hreflang des aperçus corrigé.
- Vérifié en build de production : brouillons en 404, contenus non vérifiés masqués, indexation coupée tant que SITE_INDEXABLE=false.
- Migration `local_landing_competitors_geo`. Tests 54/54.

## 0.5.1 — 2026-12-10 (validation P1)
- 74 opportunités P1 validées par la direction ; 109 questions GEO ajoutées au suivi des prompts IA (origine « suggérée »).
- 7 brouillons de pages service × ville créés (SEO Tanger / Rabat, web Rabat / Marrakech, communication Agadir / Marrakech / Rabat) :
  H1, title, meta et brief éditorial ; intro et contenu local à rédiger ; non publiés, `qualityChecked` à faux.
- `src/lib/keywords/drafts.ts` (logique partagée bouton + script), `scripts/validate-opportunities.ts`.

## 0.5.0 — 2026-12-10 (base Keyword Planner + Opportunity Engine)
- Import de la base Keyword Planner consolidée : 22 255 mots-clés (FR 8 647, EN 11 548, AR 2 060), sans doublon ;
  volumes en tranches (statut « Tranche »), enchères basse / haute, variations 3 mois / 1 an, fichier d'origine.
- Nettoyage automatique trilingue (pertinence cible / secondaire / hors cible + motif) ; classification service, ville, secteur, intention.
- Collection `seo-opportunities` : 174 groupes d'intention avec brief complet (title, meta, H1, H2/H3), pages à relier,
  questions GEO, score et priorité ; workflow Proposée → Validée → Brouillon → Publiée ; export CSV du plan.
- Brouillon de page service × ville pré-rempli depuis une opportunité validée (champ `editorialBrief`), jamais publié.
- Dashboard : demande par service et par ville, opportunités avec tranches et enchères, panneau Opportunity Engine.
- Parser : détection du séparateur (tabulations Keyword Planner), colonne de langue ; script `npm run import:keywords`.
- Test admin : import de mots-clés fictifs « zz-test » supprimés en fin de test (les 2 lignes de test restées en base ont été retirées).
- Migrations `keyword_planner_import`, `seo_opportunities`.

## 0.4.0 — 2026-12-10 (informations entreprise + Keyword Intelligence)
- Paramètres : NAP officiel (Technopark, 4ᵉ étage, bureau 462 ; contact@hookeddigital.net), capital, RC, ICE affichés
  dans le footer et le JSON-LD (taxID, identifier). Téléphone vide = masqué partout tant qu’il n’est pas confirmé.
- 17 références clients (droits « À vérifier » : masquées en production tant que non accordées), nature de collaboration.
- Équipe : 8 experts (prénoms uniquement, fonctions FR/EN/AR) liés à leurs services ; avatar initiale en attendant les photos.
- Tarifs : grille indicative HT en brouillon (rangesValidated = false, jamais affichée avant validation) ;
  7 services de la grille créés en brouillon (360°, TikTok Ads, LinkedIn Ads, community management, influence, leads B2B, automatisation).
- Médiathèque : catégories, associations villes/services/secteurs, crédits, droits d’utilisation, vidéos MP4/WebM.
- Relecture indépendante par langue (champ `review` localisé) sur services, villes, services × villes.
- Keyword Intelligence : collection `keywords` (tous les champs obligatoires), import CSV/XLSX (Keyword Planner UTF-16,
  Ahrefs, Semrush, Keyword Tool, Search Console ; volumes masqués détectés), statut « À analyser » automatique,
  mapping URL / page manquante, analyse (pages manquantes, cannibalisation, opportunités, concurrents), export CSV,
  briefs SEO Markdown, création de brouillon service × ville. Base de 727 mots-clés générés (34 × 7 zones × 3 langues + 13 transactionnels).
- GEO Intelligence : collections `ai-prompts` (suggéré / observé) et `ai-observations` (moteur, méthode API ou relevé manuel,
  mention, citation, rang, concurrents, sources) ; taux de mention/citation et part de voix.
- Dashboard « Avancement avant mise en ligne » (14 indicateurs). Migration `company_keywords_geo`.

## 0.3.0 — 2026-12-09 (master prompt « Page architecture »)
- Template service / service × ville à 24 blocs : réponse directe, sous-services liés, expertise locale, Pourquoi Hooked (6 points),
  équipe, tarifs (fourchettes masquées tant que non validées), témoignages vérifiés, services de la même ville,
  même service dans les autres villes, formulaire complet (entreprise, ville, service, budget).
- Nouvelles collections : Experts, Redirects (301/302 gérées dans le CMS). Leads enrichis. Migration `page_blocks_experts_redirects`.
- Pages de référence : SEO Casablanca, Google Ads Casablanca, Création site web Casablanca, Agence e-commerce,
  Agence intelligence artificielle (ex-Solutions IA, slug renommé avant indexation) ; contenus SEO/GEO/IA/web enrichis (FR/EN/AR).
- Outils : `npm run url-inventory` (URL-INVENTORY.csv), `npm run check:links` (liens cassés + orphelines), tests Playwright des 10 pages.
- Docs : AUDIT-MASTER-PROMPT, SITE-ARCHITECTURE, PAGE-STRUCTURE, KEYWORD-MAPPING, MULTILINGUAL-SEO.

## 0.2.0 — 2026-12-09
- Nouveau service « Agence de communication » (FR/EN/AR) et première page service × ville « Agence de communication Casablanca » (brouillon à valider).
- Contenus enrichis : problématiques, livrables et FAQ pour les 14 services ; FAQ locales pour les 6 villes (`scripts/content.ts`).
- Nouvelles sections : « Pourquoi Hooked » (villes et services), méthode en 5 étapes (villes), secteurs concernés et études de cas liées (services).
- Maillage géographique : service national → page service × ville publiée ; page ville → ses services spécialisés.

## 0.1.0 — 2026-12-09
Première version (MVP semaine 1) : socle Next.js + Payload + PostgreSQL, CMS trilingue, design system,
homepage, pages villes, services, services × villes, devis, SEO/GEO technique, formulaire et leads,
Docker, CI et documentation.
