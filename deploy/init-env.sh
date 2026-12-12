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
# Domaine : variable DOMAIN (non interactif, utilisé par setup-vps.sh) ou question
if [ -z "${DOMAIN:-}" ]; then read -r -p "Domaine [$DOMAIN_DEFAULT] : " DOMAIN; fi
DOMAIN=${DOMAIN:-$DOMAIN_DEFAULT}
PG=$(rand 24)
APPDB=$(rand 24)
cat > "$FILE" <<EOF
# Généré le $(date -Is) par deploy/init-env.sh — NE JAMAIS COMMITTER CE FICHIER
COMPOSE_PROJECT_NAME=hooked-$ENVIRONMENT
IMAGE_NAME=hooked-$ENVIRONMENT-app
APP_PORT=$PORT
# Ressources (VPS KVM 2 : 2 vCPU, 8 Go, staging + production) — staging plus petit que la production
APP_MEM_LIMIT=$([ "$ENVIRONMENT" = production ] && echo 1g || echo 768m)
APP_CPUS=$([ "$ENVIRONMENT" = production ] && echo 1.0 || echo 0.5)
DB_MEM_LIMIT=$([ "$ENVIRONMENT" = production ] && echo 1g || echo 512m)
DB_SHARED_BUFFERS=$([ "$ENVIRONMENT" = production ] && echo 256MB || echo 128MB)
DB_EFFECTIVE_CACHE=$([ "$ENVIRONMENT" = production ] && echo 1GB || echo 384MB)
# Super-utilisateur PostgreSQL (maintenance uniquement) et compte applicatif sans privilège (utilisé par l'application)
POSTGRES_PASSWORD=$PG
APP_DB_PASSWORD=$APPDB
DATABASE_URL=postgres://hooked_app:$APPDB@db:5432/hooked
BACKUP_DIR=/srv/hooked-backups/$ENVIRONMENT
PAYLOAD_SECRET=$(rand 32)
NEXT_PUBLIC_SITE_URL=https://$DOMAIN
# Indexation : false partout tant que la mise en production n'est pas validée par écrit
SITE_INDEXABLE=$INDEX
CONTENT_PREVIEW=$PREVIEW
OBSERVATORY_PUBLIC=false
JOBS_AUTORUN=true
# Sécurité (voir SECURITY-ARCHITECTURE.md)
ADMIN_2FA_REQUIRED=true
LOGIN_FAILS_PER_IP=10
# ADMIN_ALLOWED_IPS=1.2.3.4,5.6.7.8        # facultatif : IP autorisées sur /admin
# TRUSTED_IP_HEADER=cf-connecting-ip        # seulement derrière Cloudflare, avec Nginx limité aux IP Cloudflare
CSP_ENFORCE=false
WEBHOOK_SIGNING_SECRET=$(rand 32)
# SECURITY_WEBHOOK_URL=                     # facultatif : alertes de sécurité (n8n, Slack…)
# TURNSTILE_SECRET_KEY= / NEXT_PUBLIC_TURNSTILE_SITE_KEY=   # facultatif, gratuit (Cloudflare)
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
