# Tests

| Test | Commande | Résultat (9 déc. 2026) |
| --- | --- | --- |
| TypeScript | `npm run typecheck` | 0 erreur |
| Build production (sans base) | `npm run build` | OK |
| Migrations sur base vide | `npx payload migrate` | OK (83 tables) |
| Serveur standalone sur base migrée + seed | `node .next/standalone/server.js` | OK, ISR actif (`x-nextjs-cache`) |
| Formulaire → lead + attribution UTM | `npx playwright test tests/lead.spec.ts` | OK |
| SEO (canonical, hreflang ×4, H1 unique, JSON-LD, noindex staging) | idem | OK |
| Captures 1440 / 768 / 390 (home FR/AR, villes, service, devis) | `npm run screenshots` | 18 captures |

Navigateur : Chrome système (`PW_CHANNEL=chrome`) ou `npx playwright install chromium`.
Non testé ici : build de l'image Docker (pas d'accès à Docker Hub depuis l'environnement de développement).
