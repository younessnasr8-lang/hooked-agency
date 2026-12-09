# Hooked Agency — hookeddigitalagency.com

Plateforme SEO, GEO & AI First de Hooked Agency : site commercial trilingue (FR / EN / AR) administrable
via **Hooked OS** (Payload CMS).

## Démarrage local

Prérequis : Node 22.23+, PostgreSQL 16 (ou Docker).

```bash
cp .env.example .env          # renseigner DATABASE_URL et PAYLOAD_SECRET
npm ci
npm run seed                  # données initiales + compte admin local (affiché dans la console)
npm run dev                   # http://localhost:3000/fr  — admin : http://localhost:3000/admin
```

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement (schéma BDD synchronisé automatiquement) |
| `npm run build` | Build de production (ne nécessite pas la base) |
| `npm run typecheck` | Vérification TypeScript |
| `npm run seed` | Données initiales (`-- --reset` pour repartir de zéro) |
| `npm run generate:types` | Régénère `src/payload-types.ts` |
| `npx payload migrate:create <nom>` | Nouvelle migration après changement de schéma |
| `npm run screenshots` | Captures 1440 / 768 / 390 px des templates |
| `npm run test:e2e` | Tests Playwright (formulaire, SEO) |

## Documentation
ARCHITECTURE · DATABASE · DESIGN-SYSTEM · SEO-STRATEGY · GEO-STRATEGY · INTERNAL-LINKING ·
CONTENT-STRATEGY · API-DOCUMENTATION · SECURITY · TESTING · DEPLOYMENT · ROADMAP · TASKS · PROGRESS · CHANGELOG
