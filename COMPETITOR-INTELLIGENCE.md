# Competitor Intelligence Engine

Préparé le 10 décembre 2026 (v0.6.0). Objectif : savoir, pour chaque service et ville, qui occupe Google, Google Maps
et les réponses des assistants IA, quelles sources externes sont citées, et quelles actions améliorent la visibilité de Hooked.

## Règle de preuve
Chaque donnée vient d’une **observation datée** (collection `competitor-observations`, champ `evidence` obligatoire) avec sa **méthode** :

| Méthode | Usage | Ce que ce n’est pas |
| --- | --- | --- |
| `manual-ui` | relevé manuel dans Google, Maps, ChatGPT, Gemini, Perplexity | une donnée d’API |
| `api` | Ahrefs, Search Console, SerpApi… | une observation d’interface |
| `web-search` | recherche web avec un moteur autre que Google | une position Google |
| `client-provided` | information donnée par la direction | une mesure |

Aucune position Google, aucun nombre de backlinks et aucune réponse IA n’est saisi sans observation.

## Modèle
- `competitors` : nom, domaine, type (agence, freelance, annuaire, média), villes, services, Domain Rating (API Ahrefs gratuite, daté),
  points forts observés, contenus manquants chez Hooked, différenciation, actions.
- `competitor-observations` : requête ou prompt, canal (Google naturel, Maps, annonces, IA, web, backlinks), méthode, moteur précis,
  concurrent, position, position Hooked, langue, ville, service, URL, sources citées (IA), preuve.
- Panneau admin « Competitor Intelligence » : couverture des relevés pour les opportunités P1, agences citées par les IA
  (issues des observations `ai-observations`), KPI.

## Premières données (10/12/2026)
- 23 fiches (8 annuaires / comparateurs, 15 agences), 28 observations (`scripts/content-competitors.ts`, `npm run` : `npx tsx scripts/seed-competitors.ts`).
- Domain Rating (Ahrefs, endpoint gratuit, 10/12/2026) : hookeddigitalagency.com 30 · hookeddigital.net 31 · energiedin.ma 51 · seocom.ma 45 ·
  creativefriends.ma 40 · akna-digital.com 34 · ranket.ma 27 · digiseo.ma 22 · anima.ma 21 · seo-morocco.ma 18 · seo.ma 11 ·
  annuaires : clutch.co 91, goodfirms.co 87, sortlist.com 81, techbehemoths.com 81, themanifest.com 80, telecontact.ma 52, kerix.net 43, annuaire-gratuit.ma 41.
- Constat principal (recherche web, moteur autre que Google) : sur les 6 requêtes testées, les résultats sont dominés par des **annuaires et
  comparateurs** (Sortlist, Clutch, GoodFirms, The Manifest, TechBehemoths, Annuaire Gratuit, Kerix, Telecontact). Un rapport tiers de visibilité IA
  (llmrefs, juin 2025) montre que les assistants reprennent des **articles de listes** (« meilleures agences SEO au Maroc »).

## Actions prioritaires
1. Profils complets et cohérents (NAP identique) sur Sortlist, Clutch, GoodFirms, The Manifest, TechBehemoths, Annuaire Gratuit, Kerix, Telecontact, Google Business Profile.
2. Avis clients authentiques sur Google et Clutch (jamais d’avis rédigés par l’agence).
3. Prises de parole et articles tiers (presse économique, listes sectorielles) : ce sont les sources citées par les IA.
4. Relevés manuels Google / Maps / IA pour les 40 requêtes P1 (panneau), dans les 3 langues.
5. Positions Google par API : nécessite un abonnement payant (Ahrefs Lite ou équivalent) — **non engagé, validation de la direction requise**.
