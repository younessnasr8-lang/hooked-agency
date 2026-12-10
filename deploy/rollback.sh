#!/usr/bin/env bash
# Rollback Hooked vers la version précédente déployée — usage (utilisateur deploy) : rollback.sh staging|production [commit]
# Relance l'image Docker déjà construite pour ce commit (pas de rebuild). Si la version cible a moins de migrations
# que la base, restaurer la sauvegarde prise avant le déploiement (hooked-restore) — voir DEPLOYMENT.md.
set -euo pipefail
ENVIRONMENT=${1:?staging|production}
APP_DIR=/srv/hooked-$([ "$ENVIRONMENT" = production ] && echo prod || echo staging)
cd "$APP_DIR"
TARGET=${2:-$(sed -n 2p .deploy-history 2>/dev/null || true)}
[ -n "$TARGET" ] || { echo "Aucune version précédente dans .deploy-history"; exit 1; }
git checkout -q "$TARGET"
APP_VERSION=$TARGET docker compose --env-file .env.production up -d --no-build app || APP_VERSION=$TARGET docker compose --env-file .env.production up -d --build app
for i in $(seq 1 30); do curl -fs "http://127.0.0.1:$(grep ^APP_PORT .env.production | cut -d= -f2)/healthz" >/dev/null && { echo "Rollback OK → $TARGET"; exit 0; }; sleep 5; done
echo "Le site ne répond pas après rollback"; exit 1
