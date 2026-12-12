# Contrat de sortie `hooked-agent-run/1`

Fichier : `reports/agents/runs/<AAAA-MM-JJ>/<agent-id>.json`. Validé par `scripts/agents/lib.mjs`
(`npm run agents:validate`). Un résultat non conforme est écarté du rapport du lundi.

> L'exemple ci-dessous montre **la forme** du fichier. Ses valeurs sont des illustrations : ne jamais les reprendre.

```json
{
  "schema": "hooked-agent-run/1",
  "agent": "seo-domination",
  "runAt": "2026-12-14T08:10:00Z",
  "mission": "Audit des pages Google Ads (FR/EN/AR) — mission confiée par le Director",
  "scope": { "services": [104], "cities": [], "languages": ["fr", "en", "ar"] },
  "dataSnapshot": "2026-12-14T07:55:12.000Z",
  "sources": [
    { "id": "S1", "type": "snapshot", "ref": "reports/agents/data/opportunities.json", "retrievedAt": "2026-12-14T07:55:12Z" },
    { "id": "S2", "type": "repo", "ref": "src/app/(frontend)/[locale]/[slug]/page.tsx" },
    { "id": "S3", "type": "web", "ref": "https://developers.google.com/search/docs/...", "retrievedAt": "2026-12-14T08:02:00Z" }
  ],
  "metrics": [
    { "name": "Mots-clés mappés vers /fr/agence-google-ads", "value": 212, "unit": "mots-clés", "sourceId": "S1", "scope": "fr" }
  ],
  "findings": [
    {
      "id": "F1",
      "title": "La page EN n'a pas de mot-clé principal mesuré",
      "detail": "…",
      "severity": "high",
      "sourceIds": ["S1"],
      "evidence": ["opportunities.json : key=service-104-en, primaryVolumeRange absent"],
      "scope": { "service": 104, "language": "en", "url": "/en/google-ads-agency" }
    }
  ],
  "recommendations": [
    {
      "id": "R1",
      "action": "Réécrire le title et la meta EN autour de « google ads agency morocco »",
      "target": "/en/google-ads-agency",
      "category": "seo",
      "priority": "P1",
      "effort": "S",
      "rationale": "Intention transactionnelle, page déjà indexable, pas de cannibalisation",
      "expectedImpact": "Meilleure correspondance avec une requête transactionnelle mesurée (pas de chiffre estimé)",
      "findingIds": ["F1"],
      "requiresApproval": true,
      "draft": "reports/agents/drafts/seo-domination/google-ads-en-meta.md"
    }
  ],
  "pendingApprovals": [
    { "id": "A1", "recommendationId": "R1", "action": "Publier le nouveau title/meta EN", "why": "Modification d'une page publique", "risk": "faible" }
  ],
  "dataGaps": [
    { "need": "Positions réelles de /en/google-ads-agency", "blockedBy": "Search Console non connectée (site non lancé)", "howToUnblock": "Connecter GSC après le lancement" }
  ],
  "usage": { "model": "sonnet", "approxTurns": 18, "webSearches": 3, "notes": "Instantané réutilisé, pas de nouvelle extraction" }
}
```

## Règles vérifiées automatiquement

| Règle | Contrôle |
|---|---|
| Types de source | `snapshot, repo, web, gsc, bing, ga4, pagespeed, manual-serp, manual-ai, ahrefs-free, crm-aggregate, staging, agent-run` |
| Source web | URL `https://` |
| Relevé manuel (`manual-serp`, `manual-ai`) | daté (`retrievedAt`) |
| Métrique | une source existante ; `estimated: true` interdit |
| Position / rang | source GSC, Bing, relevé manuel daté ou instantané uniquement |
| Constat | gravité `critical/high/medium/low/info`, ≥ 1 source et ≥ 1 preuve |
| Recommandation | `P0/P1/P2`, effort `S/M/L`, catégorie connue, ≥ 1 constat |
| Action sensible (publier, supprimer, rediriger, noindex, robots, dépenser, contacter, prix, accès…) | `requiresApproval: true` **et** présente dans `pendingApprovals` |
| Données personnelles / secrets | e-mail, téléphone, jeton, clé privée → rejet |

Catégories : `seo, content, technical, backlink, cro, geo, local, security, tracking, translation, linking, brand, keywords, competition, analytics`.

`expectedImpact` décrit le mécanisme (intention, emplacement, preuve ajoutée). Un chiffre d'impact n'est permis que
s'il vient d'une source citée (ex. clics GSC actuels) — jamais une projection inventée.
