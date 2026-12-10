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
| `experts` | Équipe (prénom, fonction FR/EN/AR, services, photo, certifications vérifiées) | partiel | non |
| `redirects` | Redirections 301/302 gérées dans le CMS | non | non |
| `keywords` | Keyword Intelligence (volume, CPC, KD, concurrence, intention, cluster, URL cible, mapping, source, date, statut) | non | non |
| `ai-prompts` | Prompts GEO suivis (suggéré / observé) | non | non |
| `ai-observations` | Réponses des moteurs IA (méthode, mention, citation, concurrents, sources) | non | non |
| global `site-settings` | NAP, réseaux sociaux, chiffres clés, robots IA, texte llms.txt | partiel | non |

Migrations : `src/migrations/`. En production, `prodMigrations` les applique au démarrage.
Après tout changement de collection : `npm run generate:types && npx payload migrate:create <nom>`.
