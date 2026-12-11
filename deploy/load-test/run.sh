#!/usr/bin/env bash
# Lance le test de charge contrôlé (k6 en conteneur Docker, rien à installer) contre le STAGING uniquement.
# Garde-fous : refus si l'URL n'est pas le staging Hooked, confirmation écrite obligatoire, durée ≈ 10 min,
# arrêt automatique si > 1 % d'erreurs. À lancer depuis le VPS (ou un poste), jamais contre la production
# ni contre un autre site du serveur.
#
# Usage :
#   BASE_URL=https://staging.hookeddigitalagency.com STAGING_USER=hooked STAGING_PASS='…' bash deploy/load-test/run.sh
# Options : PEAK_VUS=50 (pic d'utilisateurs simultanés), MAX_URLS=200
set -euo pipefail
: "${BASE_URL:?BASE_URL=https://staging.hookeddigitalagency.com}"
case "$BASE_URL" in
  https://staging.hookeddigitalagency.com|http://127.0.0.1:30[0-9][0-9]) ;;
  *) echo "Refusé : ce test ne vise que le staging Hooked (BASE_URL=$BASE_URL)."; exit 1 ;;
esac
DIR=$(cd "$(dirname "$0")" && pwd)
OUT=${OUT:-$DIR/results-$(date +%F-%H%M)}
mkdir -p "$OUT"
CURL_AUTH=(); [ -n "${STAGING_USER:-}" ] && CURL_AUTH=(-u "$STAGING_USER:${STAGING_PASS:-}")

echo "== Pages testées (lues dans le sitemap)"
curl -fs "${CURL_AUTH[@]}" "$BASE_URL/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's#<loc>\(.*\)</loc>#\1#' > "$OUT/sitemaps.txt"
: > "$OUT/urls.txt"
while read -r sm; do curl -fs "${CURL_AUTH[@]}" "$sm" | grep -o '<loc>[^<]*</loc>' | sed "s#<loc>[^/]*//[^/]*\(.*\)</loc>#\1#" >> "$OUT/urls.txt"; done < "$OUT/sitemaps.txt"
sort -u "$OUT/urls.txt" | shuf | head -n "${MAX_URLS:-200}" > "$OUT/urls.sel"
python3 -c "import json,sys;print(json.dumps([l.strip() for l in open('$OUT/urls.sel') if l.strip()]))" > "$DIR/urls.json"
echo "   $(wc -l < "$OUT/urls.sel") URL sélectionnées sur $(sort -u "$OUT/urls.txt" | wc -l)"

echo
echo "Périmètre : $BASE_URL · pic ${PEAK_VUS:-50} utilisateurs simultanés · ≈ 10 minutes · arrêt si > 1 % d'erreurs."
read -r -p "Tapez « LANCER » pour confirmer : " OK
[ "$OK" = LANCER ] || { echo "Annulé."; exit 1; }

# Mesures serveur pendant le test (CPU, mémoire, conteneurs) — si lancé sur le VPS
( for i in $(seq 1 130); do date -Is; docker stats --no-stream --format '{{.Name}} cpu={{.CPUPerc}} mem={{.MemUsage}}' 2>/dev/null; uptime; sleep 5; done ) > "$OUT/server.log" 2>&1 &
STATS=$!
docker run --rm -i --network host -v "$DIR:/scripts:ro" -v "$OUT:/out" \
  -e BASE_URL -e STAGING_USER -e STAGING_PASS -e PEAK_VUS \
  grafana/k6:latest run --summary-export /out/summary.json /scripts/k6.js | tee "$OUT/k6.txt" || true
kill $STATS 2>/dev/null || true
rm -f "$DIR/urls.json"
echo
echo "Résultats : $OUT (k6.txt, summary.json, server.log)"
