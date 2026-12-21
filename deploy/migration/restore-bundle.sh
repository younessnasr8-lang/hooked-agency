#!/bin/bash
# Restauration du lot de migration sur le NOUVEAU serveur (jamais sur l'ancien).
# Usage (root, nouveau serveur, Docker installé) : bash restore-bundle.sh /srv/hooked-backups/migration/<horodatage>
# - vérifie les sommes de contrôle ;
# - restaure dossiers, volumes, rôles puis bases (pg_restore AVEC propriétaires, jamais --no-owner) ;
# - démarre production et staging avec JOBS_AUTORUN=false et sans cron : aucune tâche en double
#   (synchronisations Google, indexation, e-mails) tant que la bascule n'est pas autorisée ;
# - ne touche ni au DNS ni à l'ancien serveur. Le site n'est visible qu'en forçant l'IP (curl --resolve).
set -euo pipefail
D=${1:?dossier du lot}
OLD_IP=189.105.62.228
if hostname -I | tr ' ' '\n' | grep -qx "$OLD_IP" || [ -d /srv/hooked-prod/.git ]; then
  echo "Refus : ce serveur est l'ancien serveur ou contient déjà une installation." >&2; exit 1
fi
cd "$D"; sha256sum -c --quiet MANIFEST.sha256; echo "✔ sommes de contrôle"
umask 077
mkdir -p /srv /data /srv/hooked-backups
tar xzf production-app-dir.tgz -C /srv; tar xzf staging-app-dir.tgz -C /srv
tar xzf hooked-private.tgz -C /srv; tar xzf hooked-secrets.tgz -C /srv
chmod 711 /srv/hooked-secrets; chown 1001:root /srv/hooked-secrets/gsc; chmod 500 /srv/hooked-secrets/gsc
tar xzf coolify-data.tgz -C /data
echo "✔ dossiers restaurés (cron et scripts système : à installer seulement à la bascule, voir system.tgz)"
docker network inspect coolify >/dev/null 2>&1 || docker network create coolify >/dev/null

for ENV in production staging; do
  case $ENV in production) APP=/srv/hooked-prod; P=hooked-production ;; staging) APP=/srv/hooked-staging; P=hooked-staging ;; esac
  cd $APP
  sed -i 's/^JOBS_AUTORUN=.*/JOBS_AUTORUN=false/; s/^APP_JOBS_AUTORUN=.*/APP_JOBS_AUTORUN=false/' .env.production
  DC=(docker compose -p $P -f docker-compose.yml -f docker-compose.traefik.local.yml --env-file .env.production)
  for V in media proofs; do
    docker volume create ${P}_$V >/dev/null
    [ -f "$D/$ENV-$V.tgz" ] && tar xzf "$D/$ENV-$V.tgz" -C /var/lib/docker/volumes/${P}_$V/_data
  done
  chown -R 1001:1001 /var/lib/docker/volumes/${P}_media/_data /var/lib/docker/volumes/${P}_proofs/_data
  "${DC[@]}" up -d db
  for i in $(seq 1 30); do docker exec $P-db-1 pg_isready -U hooked >/dev/null 2>&1 && break; sleep 2; done
  docker exec -i $P-db-1 psql -U hooked -d postgres -v ON_ERROR_STOP=0 -q < "$D/$ENV-roles.sql" 2>/dev/null || true
  docker exec -i $P-db-1 pg_restore -U hooked -d hooked --clean --if-exists --exit-on-error < "$D/$ENV-db.dump"
  "${DC[@]}" build app && "${DC[@]}" up -d app
  echo "✔ $ENV restauré ($(git rev-parse --short HEAD))"
done
cd /data/coolify/proxy && docker compose up -d
echo "Suite : contrôles via --resolve (docs/MIGRATION-VPS.md, étape 4). Aucune bascule DNS sans accord écrit."
