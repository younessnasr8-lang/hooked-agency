#!/usr/bin/env bash
# Surveillance locale Hooked (cron toutes les 5 min) : santé de l'application, conteneurs, disque, mémoire,
# âge des sauvegardes, séquences PostgreSQL, certificat HTTPS. Écrit dans /var/log/hooked-monitor.log et, en cas
# d'alerte, appelle MONITOR_WEBHOOK_URL (facultatif : webhook Slack/Discord/n8n, gratuit). Ne modifie rien.
# Usage : hooked-monitor staging|production
# En complément : une sonde EXTERNE gratuite (UptimeRobot) sur https://<domaine>/healthz détecte une panne du VPS lui-même.
set -uo pipefail
ENVIRONMENT=${1:?staging|production}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
PROJECT=hooked-$ENVIRONMENT
ENVF="$APP_DIR/.env.production"
PORT=$(grep -E '^APP_PORT=' "$ENVF" 2>/dev/null | cut -d= -f2); PORT=${PORT:-3000}
DOMAIN=$(grep -E '^NEXT_PUBLIC_SITE_URL=' "$ENVF" 2>/dev/null | cut -d= -f2 | sed 's#https\?://##')
WEBHOOK=${MONITOR_WEBHOOK_URL:-$(grep -E '^MONITOR_WEBHOOK_URL=' "$ENVF" 2>/dev/null | cut -d= -f2-)}
ALERTS=()

curl -fs -m 10 "http://127.0.0.1:$PORT/healthz" | grep -q '"db":"ok"' || ALERTS+=("healthz en échec (application ou base)")
for c in $(docker compose -p "$PROJECT" ps --format '{{.Name}}:{{.Health}}' 2>/dev/null); do
  case "$c" in *:unhealthy) ALERTS+=("conteneur ${c%%:*} unhealthy");; esac
done
DISK=$(df --output=pcent / | tail -1 | tr -dc 0-9); [ "${DISK:-0}" -ge 85 ] && ALERTS+=("disque à ${DISK} %")
MEM=$(free | awk '/Mem:/ {printf "%d", ($3/$2)*100}'); [ "${MEM:-0}" -ge 92 ] && ALERTS+=("mémoire à ${MEM} %")
LAST=$(ls -t /srv/hooked-backups/$ENVIRONMENT/db-*.dump 2>/dev/null | head -1)
if [ -z "$LAST" ] || [ $(( $(date +%s) - $(stat -c %Y "$LAST") )) -gt 129600 ]; then ALERTS+=("aucune sauvegarde de moins de 36 h"); fi
# Séquences PostgreSQL en retard sur les données (incident constaté après un arrêt brutal en développement)
SEQ=$(docker compose -p "$PROJECT" --env-file "$ENVF" exec -T db psql -U hooked -d hooked -At -f - < "$APP_DIR/scripts/check-sequences.sql" 2>/dev/null | grep -c . || true)
[ "${SEQ:-0}" -gt 0 ] && ALERTS+=("$SEQ séquence(s) PostgreSQL en retard : voir scripts/check-sequences.sql")
if [ -n "$DOMAIN" ]; then
  END=$(echo | timeout 10 openssl s_client -servername "$DOMAIN" -connect "$DOMAIN:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
  [ -n "$END" ] && [ $(( ($(date -d "$END" +%s) - $(date +%s)) / 86400 )) -lt 14 ] && ALERTS+=("certificat HTTPS expire dans moins de 14 jours")
fi

if [ ${#ALERTS[@]} -eq 0 ]; then
  echo "$(date -Is) $ENVIRONMENT OK (disque ${DISK} %, mémoire ${MEM} %)"
else
  MSG="Hooked $ENVIRONMENT — ${ALERTS[*]}"
  echo "$(date -Is) ALERTE $MSG"
  [ -n "$WEBHOOK" ] && curl -fs -m 10 -H 'content-type: application/json' -d "{\"text\":\"$MSG\"}" "$WEBHOOK" >/dev/null || true
  exit 1
fi
