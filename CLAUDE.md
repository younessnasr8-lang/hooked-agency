# CLAUDE.md — Instructions permanentes du projet Hooked Agency

## Le projet
Plateforme hookeddigitalagency.com de **Hooked Agency** (Hooked Digital SARL, Casablanca).
Objectif : devenir l'agence marketing la plus visible au Maroc sur Google, Google Maps et les moteurs IA,
en français, anglais et arabe. Next.js 16 + Payload CMS 3 + PostgreSQL 16. Voir ARCHITECTURE.md.

## Règles non négociables
1. **Aucune donnée inventée** : pas de faux chiffres, avis, logos clients, études de cas, certifications,
   volumes de recherche ou positions. Tout contenu de preuve a un champ `verified` ; non vérifié = visible
   seulement en staging (`CONTENT_PREVIEW=true`).
2. **Aucune fausse implantation** : Hooked est basée à Casablanca et accompagne tout le Maroc.
   Les pages villes ne prétendent jamais à un bureau local.
3. **Pas de page publiée parce qu'une combinaison existe** : une page service × ville exige un contenu local
   réel et `qualityChecked` (bloqué par un hook sinon).
4. **Ne jamais modifier hookeddigital.net** ni rediriger ce domaine sans accord écrit du client.
5. **Validation humaine** avant toute dépense, service payant, action irréversible ou mise en production.
6. **Aucun secret dans Git** (.env, clés API, mots de passe).
7. Un seul H1 par page. Liens internes = vrais liens HTML. Pas de redirection par IP ou langue du navigateur.

## Conventions
- Langues : `fr` (défaut), `en`, `ar` (RTL). Slugs localisés stockés dans le CMS ; pages système dans
  `src/i18n/config.ts`. Textes d'interface dans `src/i18n/dictionaries.ts`.
- URLs sans slash final : `/fr/agence-marketing-casablanca`.
- CSS : Tailwind v4, tokens dans `src/app/(frontend)/globals.css`. Utiliser les propriétés logiques
  (`ms-`, `pe-`, `start-`) pour que le RTL fonctionne. Classe `flip-rtl` sur les flèches.
- Couleurs officielles : Hooked Blue #333498, Midnight #0B0B2B, Electric Violet #6236F5, Lavande #EDE9FF,
  Ice White #F7F8FC. Ne pas ajouter de symbole « H » au logo.
- Après modification d'une collection : `npm run generate:types`, puis `npx payload migrate:create <nom>`.

## Commandes
`npm run dev` · `npm run typecheck` · `npm run build` · `npm run seed` · `npm run screenshots` · `npm run test:e2e`

## Agents IA (Hooked AI OS)
Définitions dans `.claude/agents/` (14 agents + Hooked AI Director), registre `.claude/agents/registry.json`,
règles et contrat dans `.claude/skills/hooked-agent-rules/`. Les agents lisent l'instantané `npm run agents:snapshot`
(lecture seule, sans données personnelles), écrivent seulement dans `reports/agents/` (garde-fou
`.claude/hooks/agent-guard.mjs`) et chaque résultat passe `npm run agents:validate`. Voir HOOKED-AI-OS.md.

## Articles
Toute rédaction ou relecture d'article Insights suit `.claude/skills/redaction-article-seo/` (recommandations Google « contenu utile » + méthode Semrush en 4 étapes, anti-cannibalisation, sources, auteur réel, validation humaine).

## Suivi
Mettre à jour PROGRESS.md et CHANGELOG.md à chaque session.
