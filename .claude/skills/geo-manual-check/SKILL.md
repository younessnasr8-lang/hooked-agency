---
name: geo-manual-check
description: Protocole de relevé manuel et daté de la visibilité de Hooked Agency dans ChatGPT, Gemini, Perplexity, Copilot, Google AI Overviews et Claude, à partir des prompts de Hooked OS. À utiliser pour préparer ou analyser les relevés GEO sans API payante.
---

# Relevé GEO manuel (gratuit, vérifiable)

Pourquoi manuel : les API de ces moteurs sont payantes (bloquées par `GEO_API_ENABLED`) et automatiser leurs
interfaces publiques n'est pas autorisé. Un relevé manuel daté est une **observation**, pas une position stable.

## Préparer la feuille de relevé (agent)
1. Choisir 20 à 30 prompts dans `reports/agents/data/ai-prompts.json` : actifs, répartis par langue (FR en priorité),
   services à forte valeur et villes à demande mesurée ; rotation pour couvrir les 1 466 prompts dans le temps.
2. Écrire `reports/agents/drafts/geo-domination/releve-<AAAA-MM-JJ>.md` : un tableau par moteur avec les colonnes
   ci-dessous, prompts identifiés par leur `id`.

## Faire le relevé (humain, ~30 min)
Navigation privée, sans être connecté si possible, depuis le Maroc ; noter l'appareil.
Pour chaque prompt et moteur, recopier :

| Champ | Valeur |
|---|---|
| `prompt` | id du prompt |
| `engine` | chatgpt · gemini · perplexity · copilot · google-ai · google-ai-mode · claude |
| `observedAt` | date et heure |
| `method` | manual-ui (interface publique) |
| `hookedMentioned` | oui / non |
| `hookedCited` | lien vers hookeddigitalagency.com : oui / non |
| `rank` | rang de Hooked dans la liste proposée, sinon vide |
| `competitors` | agences citées (noms exacts) |
| `sources` | URL citées par le moteur |
| `summary` | une phrase |

Puis saisir les relevés dans Hooked OS → Intelligence → **AI observations** (ou import CSV). Ils apparaîtront dans
l'instantané suivant.

## Analyser (agent)
Taux de mention et de citation par moteur, langue, service ; concurrents les plus cités ; sources récurrentes à
conquérir ; prompts où un concurrent est recommandé et pas Hooked. Recommandations de contenu et d'entité, jamais
de « garantie de citation ».
