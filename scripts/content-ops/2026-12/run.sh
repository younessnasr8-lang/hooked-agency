#!/bin/sh
# exécuté dans un conteneur temporaire ; sources du staging en lecture seule, aucune écriture dans /srv
set -e
mkdir -p /work && cd /work
cp -r /src/src /src/tsconfig.json /src/package.json /work/ 2>/dev/null
cp /x/*.ts /work/
export DATABASE_URL="postgres://hooked_app:${APP_DB_PASSWORD}@db:5432/hooked"
export NODE_OPTIONS="--no-deprecation --max-old-space-size=700"
node node_modules/tsx/dist/cli.mjs ${SCRIPT:-apply5.ts} "$@" 2>&1 
