# Stratégie GEO (visibilité dans les moteurs IA)

## Implémenté
- Robots IA configurables dans le CMS (OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, Google-Extended,
  ClaudeBot, Claude-SearchBot, Applebot-Extended, CCBot). Par défaut : robots de recherche autorisés, GPTBot et CCBot non.
- `llms.txt` généré depuis le CMS (expérimental).
- Entité cohérente : nom, raison sociale, NAP, `sameAs` identiques au site, au JSON-LD et à la fiche Google.
- Contenus structurés (réponse directe sous le H1, listes, FAQ).

## Ce qui compte le plus (hors code)
Mentions externes (presse marocaine, classements « meilleures agences »), avis Google réguliers, profils
Clutch / Sortlist / GoodFirms complets, études originales (Hooked Observatory), pages tarifs transparentes.

## Lien avec l'Opportunity Engine (v0.5.0)
Chaque opportunité commerciale porte 2 questions conversationnelles (FR / EN / AR) à suivre dans ChatGPT, Gemini, Perplexity…
Elles sont des **suggestions** (fréquence réelle inconnue) et n'entrent dans « Prompts IA » qu'à la validation de l'opportunité.
Les observations (relevé manuel ou API) mesurent ensuite mention, citation et part de voix.

## Bibliothèque de prompts (v0.6.0)
`src/lib/geo/prompts.ts` · `npx tsx scripts/generate-geo-prompts.ts` : 1 206 questions générées (402 par langue), sans doublon,
réparties par intention (best, top, recommended, pricing, comparison, business-solution, sector), service, ville (Dakhla incluse) et
secteur local. Suivi actif par défaut : intentions best et recommended. Toutes sont des suggestions : leur fréquence réelle n'est pas connue.

## Prochaine étape : GEO Intelligence Engine
Suivi de prompts commerciaux (FR/EN/AR, par ville et service), via API officielles uniquement ; résultats API
distingués des observations manuelles ; indicateur interne documenté, jamais présenté comme un classement officiel.
