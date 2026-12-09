# Base de données (PostgreSQL via Payload)

| Collection | Rôle | Localisée | Brouillons |
| --- | --- | --- | --- |
| `services` | Pages services nationales (catégorie, icône, contenu, sections activables, maillage, SEO) | oui | oui |
| `cities` | Pages « agence marketing [ville] » (contexte local obligatoire, quartiers, secteurs, FAQ) | oui | oui |
| `sectors` | Secteurs d'activité | oui | oui |
| `local-services` | Pages service × ville (publication bloquée sans `qualityChecked`) | oui | oui |
| `case-studies` | Études de cas (`verified`) | oui | oui |
| `clients` | Logos clients (`verified` = accord obtenu) | non | non |
| `testimonials` | Avis (source + lien, `verified`) | partiel | non |
| `posts` | Articles (publication programmable) | oui | oui |
| `media` | Images (WebP, tailles card/hero/og, crédit) | alt | non |
| `leads` | Prospects + attribution (page, ville, service, UTM, gclid) + historique | non | non |
| `users` | Comptes, rôles, bio auteur | partiel | non |
| global `site-settings` | NAP, réseaux sociaux, chiffres clés, robots IA, texte llms.txt | partiel | non |

Migrations : `src/migrations/`. En production, `prodMigrations` les applique au démarrage.
Après tout changement de collection : `npm run generate:types && npx payload migrate:create <nom>`.
