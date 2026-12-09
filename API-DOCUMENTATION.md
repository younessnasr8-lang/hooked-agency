# API

## REST Payload (`/api/...`)
Générée par Payload pour chaque collection (`/api/services`, `/api/cities`, …) avec les règles d'accès de
`src/access/roles.ts`. Lecture publique des contenus ; écriture réservée aux rôles autorisés. `leads` : aucune
création via l'API publique, lecture réservée à admin / commercial / analyste. GraphQL désactivé.

## Server Action `submitQuote`
`src/app/(frontend)/[locale]/actions.ts` — reçoit le formulaire de devis.
- Validation zod (nom, email, téléphone, message, consentement), honeypot `website`, délai minimum 3 s,
  limitation 5 envois / 10 min / IP.
- Enregistre un lead avec attribution (langue, page, type de page, ville, service, referrer, UTM, gclid).
- Appelle `LEADS_WEBHOOK_URL` (ex. n8n) si défini.

## Routes publiques
`/robots.txt`, `/llms.txt`, `/sitemap.xml`, `/sitemaps/{segment}.xml`.
