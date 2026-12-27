# Opérations de contenu du staging, décembre 2026

Ces scripts ont été exécutés sur la base du **staging**. Ils ne sont jamais exécutés en production sans validation écrite.

Chaque script :
- enregistre un instantané JSON de l'état précédent ;
- fonctionne en simulation par défaut, et n'écrit qu'avec `--apply` ;
- vérifie le résultat champ par champ.

| Script | Objet | Exécuté | Sauvegarde préalable |
|---|---|---|---|
| set-brand.ts | site-settings : nom du site « Hooked Digital Agency », introduction llms.txt et Organization en FR, EN, AR | 26/12/2026 | avant-marque-20261226T203451Z.dump |
| set-titles.ts | SEO titles de 13 pages institutionnelles (29 versions) | 26/12/2026 | avant-titles-20261226T231129Z.dump |
| set-pricing.ts | fourchettes `services.pricing.ranges` (grille de travail 2027), doublons harmonisés ; `rangesValidated` inchangé (false) | 27/12/2026 | avant-tarifs-2027-20261227T001146Z.dump |
| create-posts.ts | création des articles en brouillon (FR, EN, AR) à partir de `posts-*.json` | 27/12/2026 | voir le rapport du lot |

Exécution dans un conteneur temporaire, sources montées en lecture seule :

```
docker run --rm --user 0 --memory 1g --cpus 1 --network hooked-staging_backend \
  --env-file /srv/hooked-staging/.env.production -e NODE_ENV=production -e SCRIPT=set-pricing.ts \
  -v /srv/hooked-staging:/src:ro -v /tmp/ci-v022/node_modules:/work/node_modules:ro \
  -v /srv/hooked-staging/scripts/content-ops/2026-12:/x:ro -v /root/brand-out:/out \
  --entrypoint sh hooked-staging-app:latest /x/run.sh --apply
```

- Sauvegardes : `/srv/hooked-backups/staging/`.
- Instantanés : `/root/brand-out/`.
- `snap-pages.sh` compare le texte visible des pages services et tarifs avant et après une opération.

## Articles « 16 articles » (27/12/2026)

Sources : `articles/newart/` (un fichier `a<N>-*.mjs` par article, FR EN AR ; `cfactory.mjs` pour les comparatifs ; `lib.mjs` contrôle les liens, les promesses interdites, les longueurs et les FAQ). `node build.mjs` (depuis `articles/newart/`, sans argument) régénère `posts-new.json`, identique au fichier importé.

| Lot | Articles (clé → post) | Sauvegarde préalable |
|---|---|---|
| 1 | prix → #2 (brouillon réutilisé), cm → #4 (brouillon réutilisé), site #48, ads #49, seogeo #50, budget #51, roi #52 | avant-articles-lot1b-20261227T005157Z.dump + media-…tgz |
| 2 | meta #53, perf #54, mb #55, pub #56, shopify #57, brand #58, genleads #59, chatgpt #60 ; médias #635–642 | avant-articles-lot2-20261227T074838Z.dump + media-…tgz |

Tous les posts restent `_status: draft` (aucune version publiée). `go-articles.sh` lance `create-posts.ts` (simulation par défaut ; `--apply`, `--only=clé,…`) avec le volume média du staging monté ; les couvertures PNG sont lues dans le dossier monté sur `/x`.

| Post #41 (publié) | upd41.ts : 2 liens ajoutés dans « Articles complémentaires » (FR, EN, AR) en **version brouillon** ; version publiée inchangée (vérifiée) | avant-post41-brouillon-20261227T075811Z.dump |

## Révision et préparation de la mise en production (27/12/2026, après-midi)

| Script | Objet | Statut |
|---|---|---|
| (sources) | sections « mesurer la rentabilité » (CM, site, SEO/GEO, Shopify, publicité, branding), 2 FAQ reformulées, grille de l'article Prix scindée en 2 tableaux (le bloc accepte au plus 15 lignes) | appliqué au staging (brouillons #2, #4, #48, #50, #52, #56–58) ; sauvegardes avant-revision-perf-20261227T113148Z.dump, avant-prix-tableaux-20261227T114514Z.dump |
| publish-batch.ts | publication groupée (16 posts) ; refuse `--apply` sans `LINKS_AUTO_REBUILD=off` et `INDEXATION_AUTO_SCAN=off` ; contrôle de résolution des liens entre articles ; vérification après écriture ; un recalcul du maillage et une revalidation à la fin | testé sur copie jetable (réseau isolé) : 16 posts en 256 s, 0 lien non résolu ; **non exécuté sur le staging ni en production** |
| activate-pricing.ts | `rangesValidated = true` sur 17 services (`--revert` pour annuler) ; refuse si un brouillon de service est en attente | simulation seulement |
| revert-publication.ts | retour en brouillon des 15 articles et restauration du #41 publié depuis l'instantané | **exécuté sur le staging le 27/12 après l'incident** ; sauvegarde incident-publication-20261227T114810Z.dump |
| run-test.sh | lanceur de test : base jetable `tmp-pubtest` uniquement (refus sinon) ; à utiliser avec un réseau Docker isolé | — |

**Incident (staging, 27/12, 11:45–11:48 UTC)** : `run.sh` réécrit `DATABASE_URL` vers la base staging ; un test de `publish-batch.ts` lancé avec ce lanceur a publié les 16 posts sur le staging. Corrigé par `revert-publication.ts` ; aucune soumission d'indexation ; production non concernée.
