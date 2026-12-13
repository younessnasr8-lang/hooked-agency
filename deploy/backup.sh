#!/usr/bin/env bash
# Sauvegarde Hooked (base PostgreSQL + médias) — usage : hooked-backup staging|production
# Conserve 14 jours en local dans /srv/hooked-backups. Copier hors serveur (ex. rclone vers un stockage externe).
set -euo pipefail
umask 077
ENVIRONMENT=${1:?staging|production}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
PROJECT=hooked-$ENVIRONMENT
DEST=/srv/hooked-backups/$ENVIRONMENT
STAMP=$(date +%F-%H%M)
mkdir -p "$DEST"
cd "$APP_DIR"
docker compose -p "$PROJECT" --env-file .env.production exec -T db pg_dump -U hooked -d hooked -Fc > "$DEST/db-$STAMP.dump"
docker run --rm -v "${PROJECT}_media:/media:ro" -v "$DEST:/out" alpine tar czf "/out/media-$STAMP.tgz" -C /media .
# Preuves privées des études de cas (volume distinct)
docker volume inspect "${PROJECT}_proofs" >/dev/null 2>&1 && docker run --rm -v "${PROJECT}_proofs:/proofs:ro" -v "$DEST:/out" alpine tar czf "/out/proofs-$STAMP.tgz" -C /proofs .
# Configuration nécessaire à la reconstruction (secrets : fichier root 600, copie externe chiffrée)
tar czf "$DEST/config-$STAMP.tgz" -C "$APP_DIR" .env.production $( [ -f "$APP_DIR/docker-compose.traefik.local.yml" ] && echo docker-compose.traefik.local.yml ) 2>/dev/null && chmod 600 "$DEST/config-$STAMP.tgz"
# Vérification minimale : le dump est lisible
docker compose -p "$PROJECT" --env-file .env.production exec -T db pg_restore --list < "$DEST/db-$STAMP.dump" >/dev/null
find "$DEST" -type f -mtime +14 -delete
( cd "$DEST" && sha256sum "db-$STAMP.dump" "media-$STAMP.tgz" $( [ -f "proofs-$STAMP.tgz" ] && echo "proofs-$STAMP.tgz" ) $( [ -f "config-$STAMP.tgz" ] && echo "config-$STAMP.tgz" ) > "SHA256SUMS-$STAMP" )
# État lu par le Security Center (aucune donnée sensible)
OFFSITE='non configuré'
command -v rclone >/dev/null && rclone listremotes 2>/dev/null | grep -q "^${OFFSITE_REMOTE:-hooked-offsite}:" && OFFSITE=configuré
# Si Docker a créé un dossier à la place du fichier (montage avant la première sauvegarde), le remplacer
[ -d "$DEST/status.json" ] && rmdir "$DEST/status.json" 2>/dev/null || true
printf '{"status":"ok","last":"%s","database":"db-%s.dump","size":"%s","retentionDays":14,"offsite":"%s"}\n' "$(date -Is)" "$STAMP" "$(du -h "$DEST/db-$STAMP.dump" | cut -f1)" "$OFFSITE" > "$DEST/status.json"
chmod 644 "$DEST/status.json"
echo "$(date -Is) OK $DEST/db-$STAMP.dump ($(du -h "$DEST/db-$STAMP.dump" | cut -f1))"
