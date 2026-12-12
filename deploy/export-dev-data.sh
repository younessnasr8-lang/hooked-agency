#!/usr/bin/env bash
# Prépare les données actuelles (base + médias) pour le PREMIER chargement du staging. À lancer sur le poste de
# développement. Rien n'est envoyé nulle part : les fichiers sont écrits dans ./staging-data/ (ignoré par Git).
#   - copie temporaire de la base (la base de travail n'est pas modifiée) ;
#   - marque les migrations versionnées comme appliquées (la base de développement est synchronisée sans historique :
#     sans cela, le premier démarrage du staging rejouerait toutes les migrations sur des tables existantes) ;
#   - contrôle des séquences, dump PostgreSQL (format custom), archive des médias, empreintes SHA-256.
# Les 8 leads de test sont inclus (aucune suppression sans accord) : la procédure de nettoyage est dans DEPLOYMENT.md.
# Comptes locaux : mots de passe connus remplacés dans la copie (voir plus bas), sessions révoquées.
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
# Comptes locaux (@hooked.local) : leurs mots de passe de développement ou de test figurent dans le dépôt (tests E2E)
# ou dans des journaux. Dans la COPIE exportée uniquement : mots de passe remplacés (aléatoires, jamais stockés),
# sessions révoquées. Aucun mot de passe n'est affiché : celui du super-admin se définit SUR LE SERVEUR
# (scripts/security/set-admin-password.ts, saisie masquée).
# Aucun compte n'est supprimé ; la base de travail n'est pas modifiée.
ADMIN_EMAIL=${ADMIN_EMAIL:-admin@hooked.local}
ADMIN_PW=$(node -e "process.stdout.write(require('crypto').randomBytes(18).toString('base64url'))")
SQL=$(ADMIN_EMAIL="$ADMIN_EMAIL" ADMIN_PW="$ADMIN_PW" EMAILS="$(P -d "$TMP" -At -c "select email from users where email like '%@hooked.local'")" node -e '
const c = require("crypto")
const out = []
for (const email of (process.env.EMAILS || "").split("\n").filter(Boolean)) {
  const pw = email === process.env.ADMIN_EMAIL ? process.env.ADMIN_PW : c.randomBytes(32).toString("base64url")
  const salt = c.randomBytes(32).toString("hex")
  const hash = "pbkdf2-sha256-v1:" + c.pbkdf2Sync(pw, salt, 600000, 32, "sha256").toString("hex")
  out.push(`update users set salt = '"'"'${salt}'"'"', hash = '"'"'${hash}'"'"', login_attempts = 0, lock_until = null, reset_password_token = null where email = '"'"'${email}'"'"';`)
}
process.stdout.write(out.join("\n"))')
[ -n "$SQL" ] && P -d "$TMP" -c "$SQL"
P -d "$TMP" -c "delete from users_sessions"
# Double authentification : les secrets TOTP sont chiffrés avec le PAYLOAD_SECRET de développement, illisibles sur le
# staging (secret différent). Dans la copie : 2FA réinitialisée, chaque administrateur se réenrôle à sa 1re connexion
# (obligatoire, ADMIN_2FA_REQUIRED). Le journal de sécurité de développement n'est pas transféré.
P -d "$TMP" -c "update users set two_factor_enabled = false, two_factor_secret = null, two_factor_pending = null, two_factor_recovery = null, two_factor_last_step = null"
P -d "$TMP" -c "delete from security_events"
LATE=$(P -d "$TMP" -At -f scripts/check-sequences.sql | grep -c . || true)
[ "$LATE" = 0 ] || { echo "✘ $LATE séquence(s) en retard : corriger avant export (scripts/check-sequences.sql)"; exit 1; }
pg_dump -h "$PGHOST" -p "$PGPORT" -U postgres -Fc --no-owner --no-acl -d "$TMP" -f "$OUT/db.dump"
tar czf "$OUT/media.tgz" -C media .
( cd "$OUT" && sha256sum db.dump media.tgz > SHA256SUMS )
echo "✔ $OUT : db.dump ($(du -h "$OUT/db.dump" | cut -f1)), media.tgz ($(du -h "$OUT/media.tgz" | cut -f1)), SHA256SUMS"
echo "  Tous les comptes @hooked.local ont un mot de passe aléatoire inconnu (jamais affiché ni enregistré)."
echo "  Sur le serveur, définir le mot de passe du super-admin : docker compose --env-file .env.production --profile tools run --rm -it seed npx tsx scripts/security/set-admin-password.ts"
echo "  Transfert : scp -r $OUT deploy@VPS:/srv/hooked-backups/staging/initial/  puis  hooked-restore staging /srv/hooked-backups/staging/initial/db.dump /srv/hooked-backups/staging/initial/media.tgz"
