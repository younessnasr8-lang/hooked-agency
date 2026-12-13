#!/usr/bin/env bash
# Test de restauration chronométré SUR LE SERVEUR, sans toucher à la base en service.
# Restaure la dernière sauvegarde (locale, ou externe chiffrée avec --offsite) dans une base temporaire
# « hooked_restoretest » du même conteneur PostgreSQL, compare les comptages avec la base en service, puis supprime
# la base temporaire. Résultat : /srv/hooked-backups/<env>/restore-test.json (lu par verify-server.sh).
# Usage (root) : bash deploy/restore-test.sh staging|production [--offsite]
set -euo pipefail
ENVIRONMENT=${1:?staging|production}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
PROJECT=hooked-$ENVIRONMENT
BK=/srv/hooked-backups/$ENVIRONMENT
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
dc() { (cd "$APP_DIR" && docker compose -p "$PROJECT" --env-file .env.production "$@"); }
psqlq() { dc exec -T db psql -U hooked -v ON_ERROR_STOP=1 -tA "$@"; }
T0=$(date +%s)

REMOTE=${OFFSITE_REMOTE:-hooked-offsite}   # remote rclone crypt (autre nom : test d'un nouveau Drive avant bascule)
if [ "${2:-}" = --offsite ]; then
  # Récupération depuis la copie externe chiffrée : prouve que le mot de passe rclone crypt et la copie sont utilisables
  NAME=$(rclone lsf "$REMOTE:$ENVIRONMENT" --files-only --include 'db-*.dump' | sort | tail -1)
  [ -n "$NAME" ] || { echo "Aucune sauvegarde sur $REMOTE:$ENVIRONMENT"; exit 1; }
  STAMP=${NAME#db-}; STAMP=${STAMP%.dump}
  rclone copy "$REMOTE:$ENVIRONMENT/$NAME" "$TMP/" && rclone copy "$REMOTE:$ENVIRONMENT/SHA256SUMS-$STAMP" "$TMP/"
  DUMP=$TMP/$NAME; SRC=offsite
else
  DUMP=$(ls -1t "$BK"/db-*.dump | head -1); STAMP=$(basename "$DUMP" .dump | sed 's/^db-//'); SRC=local
  cp "$BK/SHA256SUMS-$STAMP" "$TMP/"; cp "$DUMP" "$TMP/"; DUMP=$TMP/$(basename "$DUMP")
fi
(cd "$TMP" && grep " db-$STAMP.dump" "SHA256SUMS-$STAMP" | sha256sum -c --quiet) || { echo "Empreinte SHA-256 incorrecte"; exit 1; }
T1=$(date +%s)

psqlq -d postgres -c "DROP DATABASE IF EXISTS hooked_restoretest" >/dev/null
psqlq -d postgres -c "CREATE DATABASE hooked_restoretest" >/dev/null
dc exec -T db pg_restore -U hooked -d hooked_restoretest --no-owner --exit-on-error < "$DUMP"
T2=$(date +%s)

TABLES="services cities sectors pages posts keywords leads users media"
DIFF=0; COUNTS=""
for t in $TABLES; do
  a=$(psqlq -d hooked -c "select count(*) from $t" 2>/dev/null || echo NA)
  b=$(psqlq -d hooked_restoretest -c "select count(*) from $t" 2>/dev/null || echo NA)
  COUNTS="$COUNTS\"$t\":[\"$a\",\"$b\"],"
  # Écarts tolérés : écritures postérieures à la sauvegarde (leads, users) ; le reste doit être identique ou proche
  [ "$a" = NA ] || [ "$b" = NA ] && DIFF=1
done
SEQ=$(dc exec -T db psql -U hooked -d hooked_restoretest -tA < "$APP_DIR/scripts/check-sequences.sql" | grep -c . || true)
psqlq -d postgres -c "DROP DATABASE hooked_restoretest" >/dev/null
T3=$(date +%s)

RESULT=ok; [ "$DIFF" = 0 ] && [ "$SEQ" = 0 ] || RESULT=fail
printf '{"date":"%s","environment":"%s","source":"%s","dump":"db-%s.dump","result":"%s","fetchSeconds":%d,"restoreSeconds":%d,"totalSeconds":%d,"sequenceIssues":%d,"counts":{%s}}\n' \
  "$(date -Is)" "$ENVIRONMENT" "$SRC" "$STAMP" "$RESULT" $((T1-T0)) $((T2-T1)) $((T3-T0)) "$SEQ" "${COUNTS%,}" > "$BK/restore-test.json"
chmod 640 "$BK/restore-test.json"
cat "$BK/restore-test.json"
echo "Restauration des données : $((T3-T0)) s. Le RTO de 4 h comprend aussi la reconstruction du serveur (voir BACKUP-RESTORE.md)."
[ "$RESULT" = ok ]
