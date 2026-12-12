---
name: new-city-strategy
description: Prépare la stratégie SEO et GEO complète d'une ville ajoutée dans Hooked OS (demande mesurée, secteurs, concurrents locaux, pages en brouillon, prompts GEO, citations locales, plan 90 jours), sans redéveloppement et sans fausse implantation.
argument-hint: "[nom de la ville]"
---

# Stratégie d'une nouvelle ville : $ARGUMENTS

Préalable : la ville existe dans Hooked OS (collection `cities`, en brouillon) et figure dans l'instantané
(`catalog.json`). Sinon, demander de la créer et de relancer `npm run agents:snapshot`. Aucune page n'est publiée.

1. **Fiche ville** (sources publiques citées : HCP, CRI, chambre de commerce, sites officiels) : population, tissu
   économique, secteurs dominants, présence d'entreprises cibles. Jamais de chiffre sans source.
2. **Demande mesurée** : mots-clés de `keywords.jsonl` contenant la ville (toutes langues, toutes graphies, ex.
   Tanger/Tangier/طنجة) ; par service et intention ; fourchettes Keyword Planner. Si la demande n'a pas été mesurée,
   préparer la **liste de mots-clés à vérifier** dans Keyword Planner (export gratuit) au lieu d'estimer.
3. **Concurrents locaux** : relevés datés « agence <service> <ville> » (FR/EN/AR) et fiches Maps visibles.
4. **Pages à prévoir** : page ville (gabarit existant), pages service × ville **seulement** si un contenu local réel
   est possible et qu'une demande existe ; chaque page → mot-clé principal, intention, H1, angle local, CTA.
   Rappel : Hooked accompagne la ville depuis Casablanca, aucun bureau local.
5. **Prompts GEO** : 10 à 20 prompts par langue au format `ai-prompts` (service, ville, intention).
6. **Citations et liens locaux** : annuaires, médias régionaux, associations, événements (URL, gratuit/payant).
7. **Maillage** : liens depuis Casablanca, services et secteurs pertinents.
8. **Plan 90 jours** : semaines 1–4 (contenu et pages en brouillon), 5–8 (citations, relevés GEO), 9–12 (mesure GSC).

Livrables : `reports/agents/drafts/local-seo-expansion/<ville>/` (strategie.md, pages.csv, prompts.json, citations.csv)
et le résultat `hooked-agent-run/1` de l'agent. Création de pages, de prompts et de citations : après validation.
