# Keyword mapping (une intention = une page)

Volumes non renseignés : les fichiers fournis avaient des métriques masquées. À compléter avec Google Keyword
Planner (ciblage Maroc) — aucune donnée inventée.

| Intention | FR | EN | AR | Page |
| --- | --- | --- | --- | --- |
| Agence marketing Maroc | agence marketing digital maroc | digital marketing agency morocco | وكالة تسويق رقمي في المغرب | `/{lang}` |
| Agence marketing ville | agence marketing casablanca, agence marketing casa | digital marketing agency casablanca | وكالة تسويق رقمي الدار البيضاء | `/fr/agence-marketing-casablanca` |
| Agence SEO Maroc | agence seo maroc, référencement naturel | seo agency morocco | وكالة سيو في المغرب | `/fr/agence-seo` |
| Agence SEO ville | agence seo casablanca | seo agency casablanca | وكالة سيو الدار البيضاء | `/fr/agence-seo-casablanca` |
| GEO | agence geo, visibilité chatgpt | geo agency, ai search optimisation | الظهور في الذكاء الاصطناعي | `/fr/agence-geo` |
| Google Ads ville | agence google ads casablanca | google ads agency casablanca | وكالة إعلانات جوجل الدار البيضاء | `/fr/agence-google-ads-casablanca` |
| Site web ville | création site web casablanca | web development casablanca | تصميم المواقع الدار البيضاء | `/fr/creation-site-web-casablanca` |
| E-commerce | agence e-commerce maroc | ecommerce agency morocco | وكالة التجارة الإلكترونية | `/fr/agence-e-commerce` |
| IA | agence intelligence artificielle maroc, chatbot whatsapp | ai agency morocco | وكالة الذكاء الاصطناعي | `/fr/agence-intelligence-artificielle` |
| Communication | agence de communication casablanca | communication agency casablanca | وكالة التواصل الدار البيضاء | `/fr/agence-de-communication(-casablanca)` |
| Devis | devis agence marketing | marketing agency quote | عرض سعر وكالة تسويق | `/fr/devis` |

Exclusions (négatifs Ads, pas de page) : emploi, recrutement, alternance, stage, formation gratuite, pdf, code naf.
Le mot-clé principal et les secondaires de chaque page se saisissent dans l'onglet SEO du CMS et alimentent URL-INVENTORY.csv.

## Keyword Intelligence (v0.4.0)
- Dashboard : Hooked OS → Intelligence SEO / GEO → « Mots-clés & prompts » (synthèse, import, export) et « Prompts IA (GEO) ».
- Base : 727 mots-clés générés (statut « À analyser », source « Générateur ») ; les imports réels remplacent leurs métriques
  sans créer de doublon (correspondance exacte, insensible à la casse, par langue).
- Mapping automatique : page dédiée publiée → `mapped` ; service × ville sans page → URL du service national + `missing-page`
  (liste « Pages locales manquantes », bouton « Créer un brouillon », jamais publié automatiquement) ; service en brouillon → `unmapped`.
- Clusters `service-zone` (ex. `seo-casablanca`) : une intention = une URL ; plusieurs URL dans un cluster = alerte cannibalisation.
- API : `GET /api/keywords/analysis`, `GET /api/keywords/export`, `GET /api/keywords/brief?language=fr&cluster=seo-casablanca`,
  `POST /api/keywords/import`, `POST /api/keywords/create-draft`, `GET /api/ai-prompts/stats`.
- ⏭ Connexion au page builder et au moteur de maillage (modules pas encore construits) ; intégrations API GSC / Bing / Trends.

## Base Keyword Planner et Opportunity Engine (v0.5.0)
**Données importées** : `hooked-keywords-FR-AR-EN.csv` (Keyword Planner, déc. 2025 – nov. 2026, Maroc).
22 255 mots-clés distincts par langue : FR 8 647 · EN 11 548 · AR 2 060. 34 lignes en double (« metric_conflict ») fusionnées.
Les volumes sont des **tranches** (compte sans dépense active : 0 / 50 / 500 / 5 000 → « 0 – 10 », « 10 – 100 », « 100 – 1 000 »,
« 1 000 – 10 000 ») : statut `range`, champ `volumeRange`. Aucune valeur exacte n'est déduite.

**Pipeline** (`npm run import:keywords -- [--authoritative] [--reclassify] [--opportunities] fichier.csv`) :
1. Parsing (UTF-8 / UTF-16, tabulations ou virgules, colonne `target_language_assumed` = langue de la ligne).
2. Déduplication : une ligne par langue × mot-clé (insensible à la casse). `--authoritative` retire les lignes Keyword Planner
   absentes du fichier de référence (jamais les mots-clés saisis ou générés).
3. Nettoyage / pertinence (`src/lib/keywords/classify.ts`, règles FR + EN + AR) :
   `target` (demande de service), `secondary` (informationnel → blog / FAQ), `off-target` avec motif :
   autre pays, gratuit / DIY, emploi / formation, marque ou outil tiers, usage d'une plateforme, hors offre.
4. Classification : service (22 services), ville (6 villes + alias « casa », « كازابلانكا »), secteur (8 secteurs), intention, type.
5. Mapping : page publiée → `mapped` ; service × ville sans page → `missing-page` ; informationnel → non mappé (contenu).
6. **Opportunity Engine** (`src/lib/keywords/opportunities.ts`, collection `seo-opportunities`) :
   groupes d'intention langue × service × ville × secteur — les synonymes (« agence de com », « boite de communication »,
   « agence communication ») forment **un** groupe, donc **une** URL. Un secteur < 100 de demande est rattaché à sa page parente.
   Une page service × ville n'est proposée qu'avec une demande mesurée ≥ 100 (jamais une page par combinaison).
   Pour chaque groupe : mot-clé principal, secondaires, tranche, intention, URL recommandée, title, meta, H1, plan H2/H3,
   pages à relier, questions GEO, score, priorité, alerte de cannibalisation.

**Score** = indice de demande (somme des valeurs Keyword Planner du groupe) × poids d'intention
(transactionnelle / locale 1,3 · commerciale 1 · informationnelle 0,4) × 1,2 si la page n'existe pas. P1 ≥ 600, P2 ≥ 120.
C'est un outil de priorisation, pas une estimation de trafic.

**Workflow** : Proposée → Validée (questions GEO ajoutées aux prompts IA) → Brouillon créé (page service × ville pré-remplie :
H1, title, meta, brief éditorial ; non publiée, `qualityChecked` requis) → Publiée après relecture humaine.
