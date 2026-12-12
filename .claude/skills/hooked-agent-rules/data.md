# Données de l'instantané (`reports/agents/data/`, hors Git, lecture seule)

| Fichier | Contenu | Remarques |
|---|---|---|
| `manifest.json` | Date, base (`local-dev` / `production`), volumes | À lire en premier |
| `catalog.json` | Services (24), villes (6), secteurs (18), pages locales, pages, articles — titres et slugs FR/EN/AR, statuts | `_status`, `qualityChecked`, `contentReviewedAt` |
| `proof.json` | Études de cas, clients, témoignages, experts : total / vérifiés / publiés | Non vérifié = jamais présenté comme preuve |
| `keywords.jsonl` | 22 954 mots-clés : langue, fourchette Keyword Planner, CPC, intention, cluster, service, ville, secteur, page cible, mapping | Une ligne JSON par mot-clé. Volumes = fourchettes |
| `opportunities.json` | Opportunités SEO/GEO calculées (score, demande, page, cannibalisation) | `rejected` = sans objet |
| `competitors.json` | 23 concurrents (agences et annuaires), DR public, forces, lacunes | |
| `competitor-observations.json` | Relevés datés SERP / IA / annuaires (position concurrent vs Hooked) | Méthode et date obligatoires |
| `ai-prompts.json` | 1 466 prompts GEO par service, ville, secteur, langue | Bibliothèque de relevé |
| `ai-observations.json` | Relevés de réponses IA (mention, citation, rang, concurrents, sources) | Vide tant qu'aucun relevé n'est fait |
| `search-performance.json` | Search Console / Bing : requêtes, pages, clics, impressions, position | Vide avant le lancement |
| `performance-audits.json` | PageSpeed / Core Web Vitals | Vide avant le staging |
| `integrations.json` | Statut des intégrations (configurée ou non, jamais la clé) et dernières exécutions | |
| `internal-links.json` | 903 liens internes calculés (source, cible, ancre, règle, score) | |
| `crm-aggregate.json` | Leads en agrégats : statut, grade, canal, UTM, service, ville, mois, gagnés | Aucune donnée personnelle |
| `security-aggregate.json` | Journal de sécurité (30 j) par type et gravité | |

Filtrer le JSONL sans tout charger, par exemple :

```bash
node -e "const l=require('fs').readFileSync('reports/agents/data/keywords.jsonl','utf8').trim().split('\n').map(JSON.parse);const r=l.filter(k=>k.city===38&&k.intent==='transactional');console.log(r.length);console.log(r.slice(0,20).map(k=>k.keyword+' | '+k.volumeRange).join('\n'))"
```

Identifiants utiles : voir `catalog.json` (ex. Casablanca = 37). Ne jamais deviner un identifiant.
