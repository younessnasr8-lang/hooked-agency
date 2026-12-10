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
