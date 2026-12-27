#!/bin/sh
# Exécute create-posts.ts (lot articles) dans un conteneur temporaire ; médias dans le volume du staging.
IMG=$(docker inspect -f "{{.Config.Image}}" hooked-staging-app-1)
docker run --rm --user 0 --memory 1g --cpus 1 --network hooked-staging_backend --env-file /srv/hooked-staging/.env.production -e NODE_ENV=production -e SCRIPT=${SCRIPT:-create-posts.ts} -v /srv/hooked-staging:/src:ro -v /tmp/ci-v022/node_modules:/work/node_modules:ro -v /root/newart:/x:ro -v /root/newart-out:/out -v hooked-staging_media:/work/media --entrypoint sh $IMG /x/run.sh "$@" 2>&1 | grep -vE "WARN|^\s*$"
