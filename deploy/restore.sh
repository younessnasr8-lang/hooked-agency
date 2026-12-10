#!/usr/bin/env bash
# Restauration Hooked — usage : hooked-restore staging|production /srv/hooked-backups/<env>/db-AAAA-MM-JJ-HHMM.dump [media.tgz]
# ⚠ Remplace la base actuelle. Une sauvegarde de sécurité est faite juste avant. Action irréversible en production :
#   à exécuter uniquement après accord écrit.
set -euo pipefail
ENVIRONMENT=${1:?staging|production}; DUMP=${2:?fichier .dump}; MEDIA=${3:-}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
PROJECT=hooked-$ENVIRONMENT
read -r -p "Restaurer $DUMP sur $ENVIRONMENT ? Tapez RESTAURER pour confirmer : " ok; [ "$ok" = RESTAURER ] || exit 1
/usr/local/bin/hooked-backup "$ENVIRONMENT"
cd "$APP_DIR"
docker compose -p "$PROJECT" --env-file .env.production stop app
docker compose -p "$PROJECT" --env-file .env.production exec -T db pg_restore -U hooked -d hooked --clean --if-exists --no-owner < "$DUMP"
if [ -n "$MEDIA" ]; then docker run --rm -v "${PROJECT}_media:/media" -v "$(dirname "$MEDIA"):/in:ro" alpine sh -c "rm -rf /media/* && tar xzf /in/$(basename "$MEDIA") -C /media"; fi
docker compose -p "$PROJECT" --env-file .env.production start app
echo "Restauration terminée. Vérifiez /healthz puis le site."
