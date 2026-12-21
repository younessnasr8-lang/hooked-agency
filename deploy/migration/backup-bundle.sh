#!/bin/bash
# Lot complet de migration VPS (lecture seule sur les services : aucun arrêt, aucune modification).
# Usage (root, sur le serveur actuel) : bash deploy/migration/backup-bundle.sh
# Résultat : /srv/hooked-backups/migration/<horodatage>/ (700 root) + MANIFEST.sha256 + inventaire.txt
# Les fichiers contenant des secrets (.env, rclone.conf, acme.json, rôles PostgreSQL) restent en 600 root
# et ne sont jamais affichés. Ne quitte pas le serveur sans chiffrement (voir docs/MIGRATION-VPS.md).
set -euo pipefail
STAMP=$(date +%Y%m%d-%H%M)
OUT=/srv/hooked-backups/migration/$STAMP
umask 077
mkdir -p "$OUT"; chmod 700 /srv/hooked-backups/migration "$OUT"
log() { echo "$(date +%H:%M:%S) $*"; }

for ENV in production staging; do
  case $ENV in production) APP=/srv/hooked-prod; P=hooked-production ;; staging) APP=/srv/hooked-staging; P=hooked-staging ;; esac
  DB=$P-db-1
  log "$ENV : base (pg_dump -Fc, propriétaires conservés)"
  docker exec "$DB" pg_dump -U hooked -d hooked -Fc > "$OUT/$ENV-db.dump"
  log "$ENV : rôles PostgreSQL (mots de passe hachés : fichier 600)"
  docker exec "$DB" pg_dumpall -U hooked --roles-only > "$OUT/$ENV-roles.sql"
  for V in media proofs; do
    docker volume inspect "${P}_$V" >/dev/null 2>&1 || continue
    log "$ENV : volume $V"
    tar czf "$OUT/$ENV-$V.tgz" -C "/var/lib/docker/volumes/${P}_$V/_data" .
  done
  log "$ENV : dépôt de déploiement, configuration et fichiers d'environnement"
  tar czf "$OUT/$ENV-app-dir.tgz" -C "$(dirname $APP)" "$(basename $APP)"
done

log "proxy Traefik (certificats, routes), Coolify"
tar czf "$OUT/coolify-data.tgz" -C /data coolify
log "dossiers privés et secrets"
tar czf "$OUT/hooked-private.tgz" -C /srv hooked-private
tar czf "$OUT/hooked-secrets.tgz" -C /srv hooked-secrets
log "système : cron, scripts d'exploitation, rclone, fail2ban, SSH (clés autorisées)"
tar czf "$OUT/system.tgz" --ignore-failed-read \
  /etc/cron.d/hooked-production /etc/cron.d/hooked-staging /etc/cron.d/docker-builder-prune /etc/cron.d/docker-image-prune \
  /usr/local/bin/hooked-backup /usr/local/bin/hooked-backup-offsite /usr/local/bin/hooked-monitor /usr/local/bin/hooked-restore-test \
  /root/.config/rclone /etc/fail2ban/jail.local /etc/fail2ban/jail.d /etc/ssh/sshd_config.d /root/.ssh/authorized_keys \
  /etc/logrotate.d /etc/docker/daemon.json 2>/dev/null
tar czf "$OUT/root-scripts.tgz" -C /root $(cd /root && ls *.sh 2>/dev/null)

log "inventaire et sommes de contrôle"
{
  echo "Lot de migration $STAMP — $(hostname) — $(. /etc/os-release; echo $PRETTY_NAME)"
  for ENV in production staging; do
    case $ENV in production) P=hooked-production ;; staging) P=hooked-staging ;; esac
    echo "[$ENV] commit $(git -C $( [ $ENV = production ] && echo /srv/hooked-prod || echo /srv/hooked-staging ) rev-parse --short HEAD)"
    echo "[$ENV] comptages : $(docker exec $P-db-1 psql -U hooked -d hooked -tAc "select 'services='||(select count(*) from services)||' local_services='||(select count(*) from local_services)||' publiées='||(select count(*) from local_services where _status='published')||' pages='||(select count(*) from pages)||' posts='||(select count(*) from posts)||' media='||(select count(*) from media)||' redirects='||(select count(*) from redirects)||' leads='||(select count(*) from leads)||' users='||(select count(*) from users)")"
    echo "[$ENV] fichiers médias : $(ls /var/lib/docker/volumes/${P}_media/_data | wc -l)"
  done
  echo "[sitemap] URL publiées : $(curl -s https://hookeddigitalagency.com/sitemap.xml | grep -oE '<loc>[^<]+</loc>' | sed 's/<[^>]*>//g' | while read s; do curl -s --max-time 300 "$s" | grep -o '<loc>' | wc -l; done | awk '{s+=$1} END{print s}')"
} > "$OUT/inventaire.txt"
(cd "$OUT" && sha256sum *.dump *.sql *.tgz inventaire.txt > MANIFEST.sha256)
chmod 600 "$OUT"/*
log "terminé : $OUT ($(du -sh $OUT | cut -f1))"
cat "$OUT/inventaire.txt"
