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
