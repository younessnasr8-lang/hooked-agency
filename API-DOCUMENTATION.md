# API

## REST Payload (`/api/...`)
Générée par Payload pour chaque collection (`/api/services`, `/api/cities`, …) avec les règles d'accès de
`src/access/roles.ts`. Lecture publique des contenus ; écriture réservée aux rôles autorisés. `leads` : aucune
création via l'API publique, lecture réservée à admin / commercial / analyste. GraphQL désactivé.

## Keyword Intelligence & Opportunity Engine
| Méthode | Route | Rôle |
|---|---|---|
| POST | `/api/keywords/import` | multipart `file`, `source`, `language`, `dataLocation`, `collectedAt` → `{created, updated, skipped, bucketed, relevance}` |
| GET | `/api/keywords/analysis` | demande par service / ville, pertinence, pages manquantes, cannibalisation, opportunités |
| GET | `/api/keywords/export` · `/api/keywords/brief?language=&cluster=` | export CSV · brief Markdown |
| POST | `/api/seo-opportunities/generate` | recalcule les opportunités (statuts et modifications humaines conservés) |
| POST | `/api/seo-opportunities/:id/create-draft` | brouillon de page service × ville pré-rempli (opportunité validée uniquement) |
| GET | `/api/seo-opportunities/export` | plan de publication CSV |
| GET | `/preview?url=/fr/<slug>` | aperçu des brouillons (utilisateur connecté, noindex) · `/preview/exit` pour quitter |
| REST | `/api/competitors`, `/api/competitor-observations` | Competitor Intelligence (lecture : admin, seo, analyst, sales) |

## Server Action `submitQuote`
`src/app/(frontend)/[locale]/actions.ts` — reçoit le formulaire de devis.
- Validation zod (nom, email, téléphone, message, consentement), honeypot `website`, délai minimum 3 s,
  limitation 5 envois / 10 min / IP.
- Enregistre un lead avec attribution (langue, page, type de page, ville, service, referrer, UTM, gclid).
- Appelle `LEADS_WEBHOOK_URL` (ex. n8n) si défini.

## Routes publiques
`/robots.txt`, `/llms.txt`, `/sitemap.xml`, `/sitemaps/{segment}.xml`.
