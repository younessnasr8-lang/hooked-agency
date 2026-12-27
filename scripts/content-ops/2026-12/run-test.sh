#!/bin/sh
# TEST UNIQUEMENT : base jetable tmp-pubtest. Refuse de démarrer si la cible n'est pas tmp-pubtest.
set -e
mkdir -p /work && cd /work
cp -r /src/src /src/tsconfig.json /src/package.json /work/ 2>/dev/null
cp /x/*.ts /work/
export DATABASE_URL="postgres://hooked_app:${TEST_DB_PASSWORD:?TEST_DB_PASSWORD requis}@tmp-pubtest:5432/hooked"
case "$DATABASE_URL" in *@tmp-pubtest:*) ;; *) echo "ARRÊT : cible non jetable"; exit 1;; esac
export NODE_OPTIONS="--no-deprecation --max-old-space-size=1600"
node node_modules/tsx/dist/cli.mjs ${SCRIPT} "$@" 2>&1
