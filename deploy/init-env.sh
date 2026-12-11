#!/usr/bin/env bash
# Crée /srv/hooked-<env>/.env.production SUR LE SERVEUR, avec des secrets aléatoires générés localement.
# Les secrets ne sont jamais affichés, jamais envoyés dans Git ni dans GitHub : fichier 600, propriétaire deploy.
# Usage (utilisateur deploy) : bash deploy/init-env.sh staging|production
# Refuse d'écraser un fichier existant (sauf --rotate, qui sauvegarde l'ancien en .env.production.AAAAMMJJ).
set -euo pipefail
ENVIRONMENT=${1:?staging|production}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
FILE="$APP_DIR/.env.production"
umask 077
if [ -f "$FILE" ] && [ "${2:-}" != "--rotate" ]; then
  echo "$FILE existe déjà : rien n'est modifié (--rotate pour régénérer, après accord)."
  exit 0
fi
[ -f "$FILE" ] && cp -p "$FILE" "$FILE.$(date +%Y%m%d%H%M)"
rand() { openssl rand -hex "${1:-32}"; }
if [ "$ENVIRONMENT" = production ]; then
  DOMAIN_DEFAULT=hookeddigitalagency.com; PORT=3020; INDEX=false; PREVIEW=false
else
  DOMAIN_DEFAULT=staging.hookeddigitalagency.com; PORT=3010; INDEX=false; PREVIEW=true
fi
read -r -p "Domaine [$DOMAIN_DEFAULT] : " DOMAIN; DOMAIN=${DOMAIN:-$DOMAIN_DEFAULT}
PG=$(rand 24)
cat > "$FILE" <<EOF
# Généré le $(date -Is) par deploy/init-env.sh — NE JAMAIS COMMITTER CE FICHIER
COMPOSE_PROJECT_NAME=hooked-$ENVIRONMENT
APP_PORT=$PORT
POSTGRES_PASSWORD=$PG
DATABASE_URL=postgres://hooked:$PG@db:5432/hooked
PAYLOAD_SECRET=$(rand 32)
NEXT_PUBLIC_SITE_URL=https://$DOMAIN
# Indexation : false partout tant que la mise en production n'est pas validée par écrit
SITE_INDEXABLE=$INDEX
CONTENT_PREVIEW=$PREVIEW
OBSERVATORY_PUBLIC=false
JOBS_AUTORUN=true
APP_JOBS_AUTORUN=true
SEO_AUDIT_BLOCKING=on
LINKS_AUTO_REBUILD=on
# Traduction : LibreTranslate partagé (deploy/compose.shared.yml). Vide = traduction désactivée.
LIBRETRANSLATE_URL=
TRANSLATION_PROVIDER=libretranslate
# Services optionnels — à renseigner seulement après accord (certains sont payants)
VALKEY_PASSWORD=$(rand 16)
MONITOR_WEBHOOK_URL=
LEADS_WEBHOOK_URL=
META_CAPI_TOKEN=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
DEEPL_API_KEY=
ANTHROPIC_API_KEY=
EOF
chmod 600 "$FILE"
echo "✔ $FILE créé (600). Secrets générés et non affichés. Compléter ensuite les accès optionnels avec : nano $FILE"
