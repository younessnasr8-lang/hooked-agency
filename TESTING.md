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

| v0.3.0 — liens internes (87 pages, hreflang compris) | `npm run check:links` | 0 lien cassé, 0 orpheline |
| v0.3.0 — 10 pages de référence × 3 formats + EN/AR | `npx playwright test tests/reference.spec.ts` | 32/32 (statut 200, H1 unique, pas de débordement horizontal) |
| v0.3.0 — migrations sur base vide | `npx payload migrate` | 2 migrations OK |

Navigateur : Chrome système (`PW_CHANNEL=chrome`) ou `npx playwright install chromium`.
Non testé ici : build de l'image Docker (pas d'accès à Docker Hub depuis l'environnement de développement).
