#!/bin/bash
# Test de rendus simultanés de pages NON mises en cache (STAGING uniquement : jamais sur la production).
# Usage : bash deploy/load-test/concurrent-render.sh <conteneur> <port> <parallélisme> <nombre d’URL> [décalage]
#   ex. bash deploy/load-test/concurrent-render.sh hooked-staging-app-1 3010 6 60
# Mesure : codes HTTP, temps maximal, pic mémoire du conteneur, redémarrages, « heap out of memory » dans les journaux.
# Arrêt immédiat si le conteneur redémarre.
set -uo pipefail
C=${1:?conteneur}; PORT=${2:?port}; N=${3:?parallélisme}; COUNT=${4:-60}; SKIP=${5:-0}
case "$C" in *production*) echo "Refus : test réservé au staging." >&2; exit 1 ;; esac
TMP=$(mktemp -d); trap 'kill $MON 2>/dev/null; rm -rf "$TMP"' EXIT
R0=$(docker inspect -f '{{.RestartCount}}' "$C"); T0=$(date -u +%Y-%m-%dT%H:%M:%SZ)
# URL du sitemap non encore rendues : les dernières de chaque sitemap (ordre inverse), décalées pour chaque passe
for s in local-services services pricing tools sectors; do
  curl -s "http://127.0.0.1:$PORT/sitemaps/$s.xml" | grep -oE '<loc>[^<]+</loc>' | sed -E 's#<loc>https?://[^/]+##; s#</loc>##'
done | tac | tail -n +$((SKIP+1)) | head -n "$COUNT" > "$TMP/urls"
( while :; do docker stats --no-stream --format '{{.MemUsage}}' "$C" | cut -d/ -f1 >> "$TMP/mem"; sleep 2; done ) & MON=$!
START=$(date +%s)
xargs -P "$N" -I{} curl -s -o /dev/null -m 120 -w '%{http_code} %{time_total}\n' "http://127.0.0.1:$PORT{}" < "$TMP/urls" > "$TMP/res"
END=$(date +%s); kill $MON 2>/dev/null
R1=$(docker inspect -f '{{.RestartCount}}' "$C")
OOM=$(docker logs --since "$T0" "$C" 2>&1 | grep -c 'heap out of memory')
echo "parallélisme $N · $(wc -l < "$TMP/urls") pages non mises en cache · $((END-START)) s"
echo "codes : $(cut -d' ' -f1 "$TMP/res" | sort | uniq -c | tr '\n' ' ')"
echo "temps max : $(cut -d' ' -f2 "$TMP/res" | sort -n | tail -1) s · pic mémoire : $(sort -h "$TMP/mem" | tail -1) · limite : $(docker inspect -f '{{.HostConfig.Memory}}' "$C" | awk '{printf "%d Mo", $1/1048576}')"
echo "redémarrages : $((R1-R0)) · « heap out of memory » : $OOM"
[ "$((R1-R0))" = 0 ] && [ "$OOM" = 0 ] && ! grep -qvE '^(200|301|308) ' "$TMP/res"
