#!/usr/bin/env bash
# Prépare les données actuelles (base + médias) pour le PREMIER chargement du staging. À lancer sur le poste de
# développement. Rien n'est envoyé nulle part : les fichiers sont écrits dans ./staging-data/ (ignoré par Git).
#   - copie temporaire de la base (la base de travail n'est pas modifiée) ;
#   - marque les migrations versionnées comme appliquées (la base de développement est synchronisée sans historique :
#     sans cela, le premier démarrage du staging rejouerait toutes les migrations sur des tables existantes) ;
#   - contrôle des séquences, dump PostgreSQL (format custom), archive des médias, empreintes SHA-256.
# Les 8 leads de test sont inclus (aucune suppression sans accord) : la procédure de nettoyage est dans DEPLOYMENT.md.
# Usage : bash deploy/export-dev-data.sh   (variables : PGHOST=/tmp PGPORT=5432 SRC_DB=hooked)
set -euo pipefail
cd "$(dirname "$0")/.."
PGHOST=${PGHOST:-/tmp}; PGPORT=${PGPORT:-5432}; SRC=${SRC_DB:-hooked}; TMP=hooked_export_$$
OUT=staging-data/$(date +%Y%m%d-%H%M); mkdir -p "$OUT"
P() { psql -h "$PGHOST" -p "$PGPORT" -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
trap 'P -c "drop database if exists $TMP" >/dev/null 2>&1 || true' EXIT
P -c "create database $TMP template $SRC"
P -d "$TMP" -c "delete from payload_migrations where batch = -1"
for f in src/migrations/2*.ts; do n=$(basename "$f" .ts); P -d "$TMP" -c "insert into payload_migrations (name, batch, updated_at, created_at) select '$n', 1, now(), now() where not exists (select 1 from payload_migrations where name = '$n')"; done
LATE=$(P -d "$TMP" -At -f scripts/check-sequences.sql | grep -c . || true)
[ "$LATE" = 0 ] || { echo "✘ $LATE séquence(s) en retard : corriger avant export (scripts/check-sequences.sql)"; exit 1; }
pg_dump -h "$PGHOST" -p "$PGPORT" -U postgres -Fc --no-owner --no-acl -d "$TMP" -f "$OUT/db.dump"
tar czf "$OUT/media.tgz" -C media .
( cd "$OUT" && sha256sum db.dump media.tgz > SHA256SUMS )
echo "✔ $OUT : db.dump ($(du -h "$OUT/db.dump" | cut -f1)), media.tgz ($(du -h "$OUT/media.tgz" | cut -f1)), SHA256SUMS"
echo "  Transfert : scp -r $OUT deploy@VPS:/srv/hooked-backups/staging/initial/  puis  hooked-restore staging /srv/hooked-backups/staging/initial/db.dump /srv/hooked-backups/staging/initial/media.tgz"
