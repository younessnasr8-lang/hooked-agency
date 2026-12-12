#!/usr/bin/env bash
# Tests de sécurité du staging, lancés SUR LE VPS (outils gratuits en conteneurs, rien n'est installé sur le système) :
#   1. Trivy (image officielle épinglée par digest) sur l'image Docker de l'application en service — vulnérabilités
#      élevées/critiques corrigeables et secrets ;
#   2. OWASP ZAP « baseline » : exploration + analyse PASSIVE (aucune attaque active) du staging ;
#   3. en-têtes de sécurité HTTP.
# Résultats : /srv/hooked-security/<env>/<date>/ (summary.json lu par verify-server.sh).
# Usage (root) : bash deploy/staging-security-scan.sh [staging|production] [domaine]
#   Le mot de passe d'accès au staging est demandé sans affichage et n'est jamais enregistré.
#   Production : passif uniquement et seulement avec ALLOW_PROD=1, après la mise en ligne.
set -euo pipefail
ENVIRONMENT=${1:-staging}
[ "$ENVIRONMENT" = production ] && [ "${ALLOW_PROD:-0}" != 1 ] && { echo "Production : relancer avec ALLOW_PROD=1 (analyse passive)"; exit 2; }
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
DOMAIN=${2:-$([ "$ENVIRONMENT" = production ] && echo hookeddigitalagency.com || echo staging.hookeddigitalagency.com)}
PROJECT=hooked-$ENVIRONMENT
OUT=/srv/hooked-security/$ENVIRONMENT/$(date +%F-%H%M)
TRIVY=aquasec/trivy:0.69.3@sha256:bcc376de8d77cfe086a917230e818dc9f8528e3c852f7b1aff648949b6258d1c
ZAP=${ZAP_IMAGE:-ghcr.io/zaproxy/zaproxy:stable}
install -d -m 750 "$OUT"
AUTH_B64=""
if [ "$ENVIRONMENT" = staging ]; then
  read -rsp "Mot de passe du staging (utilisateur hooked, non affiché) : " SBP; echo
  AUTH_B64=$(printf 'hooked:%s' "$SBP" | base64 -w0); unset SBP
fi

echo "== 1/3 Trivy — image de l'application"
APPC=$(cd "$APP_DIR" && docker compose -p "$PROJECT" --env-file .env.production ps -q app | head -1)
IMG=$(docker inspect -f '{{.Config.Image}}' "$APPC")
TAR=$(mktemp -d)/image.tar; docker save "$IMG" -o "$TAR"
docker run --rm -v "$TAR:/image.tar:ro" -v "$OUT:/out" "$TRIVY" image --input /image.tar \
  --scanners vuln,secret --severity HIGH,CRITICAL --ignore-unfixed --format json --output /out/trivy-image.json --quiet || true
rm -rf "$(dirname "$TAR")"
TH=$(grep -o '"Severity": *"HIGH"' "$OUT/trivy-image.json" | wc -l); TC=$(grep -o '"Severity": *"CRITICAL"' "$OUT/trivy-image.json" | wc -l)
echo "   $IMG : critiques $TC, élevées $TH (corrigeables)"

echo "== 2/3 OWASP ZAP baseline (passif) — https://$DOMAIN"
chmod 777 "$OUT"
# En-tête d'authentification transmis à ZAP par fichier temporaire (600), pas en ligne de commande
ZENV=$(mktemp); chmod 600 "$ZENV"
[ -n "$AUTH_B64" ] && printf 'ZAP_AUTH_HEADER=Authorization\nZAP_AUTH_HEADER_VALUE=Basic %s\nZAP_AUTH_HEADER_SITE=%s\n' "$AUTH_B64" "$DOMAIN" > "$ZENV"
docker pull -q "$ZAP" >/dev/null && echo "   Image ZAP : $(docker image inspect -f '{{index .RepoDigests 0}}' "$ZAP")"
docker run --rm --env-file "$ZENV" -v "$OUT:/zap/wrk:rw" "$ZAP" zap-baseline.py -t "https://$DOMAIN/fr" -m 5 -J zap.json -r zap.html -I >"$OUT/zap.log" 2>&1 || true
rm -f "$ZENV"
chmod 750 "$OUT"
ZH=$(grep -o '"riskcode": *"3"' "$OUT/zap.json" 2>/dev/null | wc -l); ZM=$(grep -o '"riskcode": *"2"' "$OUT/zap.json" 2>/dev/null | wc -l)
echo "   alertes élevées $ZH, moyennes $ZM (détail : $OUT/zap.html)"

echo "== 3/3 En-têtes HTTP"
CURL=(curl -sS -I --max-time 15); [ -n "$AUTH_B64" ] && CURL+=(-H "Authorization: Basic $AUTH_B64")
H=$("${CURL[@]}" "https://$DOMAIN/fr" | tr -d '\r' | tr 'A-Z' 'a-z')
unset AUTH_B64
MISSING=()
echo "$H" | grep -q '^strict-transport-security:' || MISSING+=(hsts)
echo "$H" | grep -qE '^content-security-policy(-report-only)?:' || MISSING+=(csp)
echo "$H" | grep -q '^x-content-type-options: nosniff' || MISSING+=(x-content-type-options)
echo "$H" | grep -qE '^referrer-policy:' || MISSING+=(referrer-policy)
echo "$H" | grep -qE '^(x-frame-options:|content-security-policy:.*frame-ancestors)' || MISSING+=(anti-clickjacking)
echo "$H" | grep -qE '^server: .*[0-9]' && MISSING+=(version-serveur-visible)
echo "$H" | grep -qE '^content-security-policy-report-only:' && CSPMODE=report-only || CSPMODE=appliquée
echo "   manquants : ${MISSING[*]:-aucun} · CSP : $CSPMODE"

BLOCK=$((TH + TC + ZH))
for m in "${MISSING[@]}"; do case $m in hsts|csp|x-content-type-options|anti-clickjacking) BLOCK=$((BLOCK+1));; esac; done
printf '{"date":"%s","environment":"%s","target":"https://%s","image":"%s","trivy":{"critical":%d,"high":%d},"zap":{"high":%d,"medium":%d},"headers":{"missing":"%s","csp":"%s"},"blocking":%d}\n' \
  "$(date -Is)" "$ENVIRONMENT" "$DOMAIN" "$IMG" "$TC" "$TH" "$ZH" "$ZM" "${MISSING[*]:-}" "$CSPMODE" "$BLOCK" > "$OUT/summary.json"
cat "$OUT/summary.json"
[ "$BLOCK" = 0 ] && echo "Aucun constat bloquant." || echo "Constats bloquants : voir $OUT (à corriger avant la production)."
