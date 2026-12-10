#!/usr/bin/env bash
# Sauvegarde Hooked (base PostgreSQL + médias) — usage : hooked-backup staging|production
# Conserve 14 jours en local dans /srv/hooked-backups. Copier hors serveur (ex. rclone vers un stockage externe).
set -euo pipefail
ENVIRONMENT=${1:?staging|production}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
PROJECT=hooked-$ENVIRONMENT
DEST=/srv/hooked-backups/$ENVIRONMENT
STAMP=$(date +%F-%H%M)
mkdir -p "$DEST"
cd "$APP_DIR"
docker compose -p "$PROJECT" --env-file .env.production exec -T db pg_dump -U hooked -d hooked -Fc > "$DEST/db-$STAMP.dump"
docker run --rm -v "${PROJECT}_media:/media:ro" -v "$DEST:/out" alpine tar czf "/out/media-$STAMP.tgz" -C /media .
# Vérification minimale : le dump est lisible
docker compose -p "$PROJECT" --env-file .env.production exec -T db pg_restore --list < "$DEST/db-$STAMP.dump" >/dev/null
find "$DEST" -type f -mtime +14 -delete
echo "$(date -Is) OK $DEST/db-$STAMP.dump ($(du -h "$DEST/db-$STAMP.dump" | cut -f1))"
