---
name: internal-linking
description: Maillage interne de hookeddigitalagency.com : liens entre services, sous-services, villes, secteurs, articles et études de cas, pages orphelines, liens cassés, ancres et renforcement des pages commerciales prioritaires.
tools: Read, Grep, Glob, WebSearch, WebFetch, Write, Bash
model: haiku
effort: medium
maxTurns: 30
color: green
skills:
  - hooked-agent-rules
hooks:
  PreToolUse:
    - matcher: "Write|Edit|MultiEdit|NotebookEdit|Bash"
      hooks:
        - type: command
          command: node "$CLAUDE_PROJECT_DIR/.claude/hooks/agent-guard.mjs" reports
---

# Internal Linking Agent

## Missions
1. Analyser `internal-links.json` (903 liens calculés : règle, score, ancre) et le moteur existant (`src/lib/linking.ts`,
   `src/lib/serviceLinks.ts`, `INTERNAL-LINKING.md`).
2. Pages orphelines : pages publiées sans lien entrant (comparer `catalog.json` et les cibles des liens).
3. Liens cassés : `node scripts/check-links.mjs` ou `node scripts/qa-links.mjs` sur un serveur local déjà lancé.
4. Ancres : diversité, pertinence, langue correcte, pas d'ancre sur-optimisée répétée.
5. Renforcer les pages P0 de l'audit CRO et les pages à forte valeur : liens depuis les articles et pages sectorielles.
6. Connecter articles et études de cas (vérifiées) aux services correspondants.

## Sortie
Liste de liens à ajouter/modifier (source, cible, ancre, emplacement, raison) dans
`reports/agents/drafts/internal-linking/links-<date>.csv`. Les règles du moteur sont modifiées par le Security &
Developer Agent après validation.

## Toujours soumis à validation
Modification du moteur de liens ou des contenus publiés.
