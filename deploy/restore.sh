#!/usr/bin/env bash
# Restauration Hooked — usage : hooked-restore staging|production <db.dump | offsite:chemin/db.dump> [media.tgz]
# ⚠ Remplace la base actuelle. Une sauvegarde de sécurité est faite juste avant. Action irréversible en production :
#   à exécuter uniquement après accord écrit.
#   - fichier local, ou copie externe chiffrée (préfixe « offsite: », rapatriée avec rclone) ;
#   - vérification SHA256SUMS si le fichier est présent à côté du dump ;
#   - contrôle des séquences PostgreSQL et de /healthz après restauration.
set -euo pipefail
ENVIRONMENT=${1:?staging|production}; DUMP=${2:?fichier .dump}; MEDIA=${3:-}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
PROJECT=hooked-$ENVIRONMENT
WORK=$(mktemp -d); trap 'rm -rf "$WORK"' EXIT
fetch() { # rapatrie une copie externe si besoin, renvoie le chemin local
  case "$1" in
    offsite:*) rclone copy "${OFFSITE_REMOTE:-hooked-offsite}:${1#offsite:}" "$WORK/" --log-level ERROR; echo "$WORK/$(basename "${1#offsite:}")" ;;
    *) echo "$1" ;;
  esac
}
DUMP=$(fetch "$DUMP"); [ -n "$MEDIA" ] && MEDIA=$(fetch "$MEDIA")
[ -s "$DUMP" ] || { echo "Dump introuvable : $DUMP"; exit 1; }
if [ -f "$(dirname "$DUMP")/SHA256SUMS" ]; then (cd "$(dirname "$DUMP")" && sha256sum -c --ignore-missing SHA256SUMS) || { echo "✘ Empreinte SHA-256 invalide"; exit 1; }; fi
read -r -p "Restaurer $(basename "$DUMP") sur $ENVIRONMENT ? Tapez RESTAURER pour confirmer : " ok; [ "$ok" = RESTAURER ] || exit 1
/usr/local/bin/hooked-backup "$ENVIRONMENT"
cd "$APP_DIR"
DC="docker compose -p $PROJECT --env-file .env.production"
$DC stop app worker 2>/dev/null || $DC stop app
# Objets recréés au nom du compte applicatif (sans privilège de super-utilisateur) s'il existe
ROLE=$($DC exec -T db psql -U hooked -d hooked -At -c "select 1 from pg_roles where rolname='hooked_app'" | tr -d '[:space:]')
$DC exec -T db pg_restore -U hooked -d hooked --clean --if-exists --no-owner --no-acl ${ROLE:+--role=hooked_app} < "$DUMP"
if [ -n "$MEDIA" ]; then docker run --rm -v "${PROJECT}_media:/media" -v "$(dirname "$MEDIA"):/in:ro" alpine sh -c "rm -rf /media/* && tar xzf /in/$(basename "$MEDIA") -C /media"; fi
LATE=$($DC exec -T db psql -U hooked -d hooked -At -f - < scripts/check-sequences.sql | grep -c . || true)
[ "$LATE" = 0 ] || echo "⚠ $LATE séquence(s) en retard après restauration : voir scripts/check-sequences.sql"
$DC start app
PORT=$(grep -E '^APP_PORT=' .env.production | cut -d= -f2)
for i in $(seq 1 36); do curl -fs "http://127.0.0.1:${PORT:-3000}/healthz" >/dev/null && { echo "✔ Restauration terminée, /healthz OK"; exit 0; }; sleep 5; done
echo "✘ /healthz ne répond pas : $DC logs --tail=80 app"; exit 1
