#!/usr/bin/env bash
# Installation d'un environnement Hooked Agency sur un VPS Ubuntu (Hostinger) — staging OU production.
# Principe : n'ajoute que ce qui est propre à Hooked (dossier /srv/hooked-<env>, port local dédié, vhost Nginx
# dédié, projet Docker dédié). Ne modifie ni ne supprime aucun autre site, vhost ou conteneur du serveur.
#
# Usage (root sur le VPS) :
#   ENVIRONMENT=staging    DOMAIN=staging.hookeddigitalagency.com REPO=git@github.com:younessnasr8-lang/hooked-agency.git bash setup-vps.sh
#   ENVIRONMENT=production DOMAIN=hookeddigitalagency.com         REPO=…                                                  bash setup-vps.sh
# Options :
#   ADMIN_EMAIL=…      e-mail Let's Encrypt (défaut : contact@hookeddigitalagency.com)
#   HARDEN_SSH=1       désactive la connexion SSH par mot de passe ; désactive root si un utilisateur sudo non-root
#                      a déjà une clé SSH (sinon root reste autorisé par clé seulement, pour ne pas perdre l'accès)
#   ENABLE_UFW=1       active le pare-feu UFW s'il est inactif (vérifiez d'abord les ports des autres sites !)
#   DOCKER_HARDEN=1    écrit /etc/docker/daemon.json s'il n'existe pas (redémarre Docker : à faire avant les autres conteneurs)
#   CLOUDFLARE=1       Nginx restitue l'IP réelle des visiteurs derrière Cloudflare (plages officielles téléchargées)
#   CF_FIREWALL=1      (avec CLOUDFLARE=1 et UFW actif) n'ouvre 80/443 qu'aux plages Cloudflare — origine non joignable en direct
set -euo pipefail
: "${ENVIRONMENT:?ENVIRONMENT=staging|production}"; : "${DOMAIN:?DOMAIN manquant}"; : "${REPO:?REPO manquant}"
ADMIN_EMAIL=${ADMIN_EMAIL:-contact@hookeddigitalagency.com}
case "$ENVIRONMENT" in
  staging)    APP_DIR=/srv/hooked-staging; APP_PORT=3010; BRANCH=develop; INDEXABLE=false; PREVIEW=true ;;
  production) APP_DIR=/srv/hooked-prod;    APP_PORT=3020; BRANCH=main;    INDEXABLE=false; PREVIEW=false ;;
  *) echo "ENVIRONMENT doit valoir staging ou production"; exit 1 ;;
esac
# NB production : SITE_INDEXABLE reste à false jusqu'à la validation finale écrite (à passer à true à la main).
PROJECT=hooked-$ENVIRONMENT
VHOST=/etc/nginx/sites-available/$PROJECT

echo "== 1/9 Paquets (installés seulement s'ils manquent)"
apt-get update -qq
command -v docker  >/dev/null || curl -fsSL https://get.docker.com | sh
command -v nginx   >/dev/null || apt-get install -y -qq nginx
command -v certbot >/dev/null || apt-get install -y -qq certbot python3-certbot-nginx
command -v htpasswd >/dev/null || apt-get install -y -qq apache2-utils
command -v fail2ban-client >/dev/null || apt-get install -y -qq fail2ban
dpkg -s unattended-upgrades >/dev/null 2>&1 || apt-get install -y -qq unattended-upgrades
command -v rclone  >/dev/null || apt-get install -y -qq rclone
# KVM 2 (8 Go) : un fichier d'échange évite l'arrêt brutal d'un conteneur pendant la construction de l'image
if [ -z "$(swapon --noheadings 2>/dev/null)" ] && [ ! -f /swapfile ]; then
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
  sysctl -q -w vm.swappiness=10; echo 'vm.swappiness=10' > /etc/sysctl.d/90-hooked-swap.conf
  echo "   Fichier d'échange de 4 Go créé."
fi
if [ "${DOCKER_HARDEN:-0}" = 1 ]; then
  if [ ! -f /etc/docker/daemon.json ]; then
    cat > /etc/docker/daemon.json <<'DKR'
{ "live-restore": true, "no-new-privileges": true, "log-driver": "json-file", "log-opts": { "max-size": "10m", "max-file": "5" }, "userland-proxy": false }
DKR
    systemctl restart docker && echo "   Docker durci (daemon.json)."
  else
    echo "   /etc/docker/daemon.json existe déjà : non modifié. Comparer avec VPS-HARDENING.md §4."
  fi
fi

echo "== 2/9 Pare-feu (règles ajoutées, rien n'est supprimé)"
if command -v ufw >/dev/null; then
  ufw allow OpenSSH >/dev/null; ufw allow 'Nginx Full' >/dev/null
  if ufw status | grep -q inactive; then
    if [ "${ENABLE_UFW:-0}" = 1 ]; then ufw --force enable; else
      echo "   UFW inactif : non activé automatiquement (d'autres services utilisent peut-être d'autres ports)."
      echo "   Vérifiez 'ss -tlnp' puis relancez avec ENABLE_UFW=1, ou utilisez le pare-feu du panneau Hostinger."
    fi
  fi
fi
# Le port de l'application n'écoute que sur 127.0.0.1 (docker-compose) : jamais exposé publiquement.

echo "== 3/9 fail2ban (protection SSH) et mises à jour de sécurité automatiques"
[ -f /etc/fail2ban/jail.d/hooked-sshd.conf ] || cat > /etc/fail2ban/jail.d/hooked-sshd.conf <<'F2B'
[sshd]
enabled = true
maxretry = 5
findtime = 10m
bantime = 1h

[nginx-limit-req]
enabled = true
port = http,https
logpath = /var/log/nginx/error.log
maxretry = 10
findtime = 10m
bantime = 1h
F2B
systemctl enable --now fail2ban >/dev/null 2>&1 || true
systemctl restart fail2ban || true
if [ "${HARDEN_SSH:-0}" = 1 ]; then
  if [ -s /root/.ssh/authorized_keys ] || ls /home/*/.ssh/authorized_keys >/dev/null 2>&1; then
    ROOT_LOGIN=prohibit-password
    for u in $(getent group sudo | cut -d: -f4 | tr ',' ' '); do
      [ "$u" != root ] && [ -s "/home/$u/.ssh/authorized_keys" ] && ROOT_LOGIN=no
    done
    cat > /etc/ssh/sshd_config.d/90-hooked-hardening.conf <<SSH
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
PermitRootLogin $ROOT_LOGIN
MaxAuthTries 3
X11Forwarding no
SSH
    if [ "$ROOT_LOGIN" = no ]; then echo "   SSH : root désactivé."
    else echo "   SSH : root autorisé par clé seulement (créer un utilisateur sudo avec votre clé, puis relancer HARDEN_SSH=1)"; fi
    sshd -t && systemctl reload ssh || systemctl reload sshd
    echo "   SSH : mots de passe désactivés (clés uniquement)."
  else
    echo "   HARDEN_SSH ignoré : aucune clé SSH installée, vous risqueriez de perdre l'accès."
  fi
fi

echo "== 4/9 Utilisateur de déploiement 'deploy' (Docker, sans mot de passe)"
id deploy >/dev/null 2>&1 || adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
# Clé de déploiement GitHub → VPS : générée ICI, la clé privée ne quitte le serveur que pour être collée
# dans le secret GitHub VPS_SSH_KEY. Elle n'est jamais commitée ni envoyée ailleurs.
[ -f /home/deploy/.ssh/gha_deploy ] || sudo -u deploy ssh-keygen -q -t ed25519 -N "" -f /home/deploy/.ssh/gha_deploy -C "github-actions-$PROJECT"
grep -qf /home/deploy/.ssh/gha_deploy.pub /home/deploy/.ssh/authorized_keys 2>/dev/null || cat /home/deploy/.ssh/gha_deploy.pub >> /home/deploy/.ssh/authorized_keys
# Clé VPS → GitHub (lecture seule du dépôt)
[ -f /home/deploy/.ssh/id_ed25519 ] || sudo -u deploy ssh-keygen -q -t ed25519 -N "" -f /home/deploy/.ssh/id_ed25519 -C "repo-read-$PROJECT"
chmod 600 /home/deploy/.ssh/authorized_keys; chown -R deploy:deploy /home/deploy/.ssh

echo "== 5/9 Code ($BRANCH)"
install -d -o deploy -g deploy "$APP_DIR" /srv/hooked-backups
if [ ! -d "$APP_DIR/.git" ]; then
  echo ">>> Ajoutez cette clé PUBLIQUE comme Deploy key (lecture seule) du dépôt GitHub, puis Entrée :"
  cat /home/deploy/.ssh/id_ed25519.pub; read -r _
  sudo -u deploy GIT_SSH_COMMAND="ssh -o StrictHostKeyChecking=accept-new" git clone -q -b "$BRANCH" "$REPO" "$APP_DIR"
fi

echo "== 6/9 Variables d'environnement (générées sur le serveur, jamais dans Git, jamais affichées)"
ENVF="$APP_DIR/.env.production"
# deploy/init-env.sh : secrets distincts par environnement, compte PostgreSQL applicatif, réglages de sécurité
sudo -u deploy DOMAIN="$DOMAIN" bash "$APP_DIR/deploy/init-env.sh" "$ENVIRONMENT"
grep -q '^APP_DB_PASSWORD=' "$ENVF" || { echo "   $ENVF incomplet (APP_DB_PASSWORD manquant) : régénérer avec init-env.sh --rotate"; exit 1; }
# État des sauvegardes monté dans l'application : le fichier doit exister avant le premier démarrage
install -d -m 700 /srv/hooked-backups/$ENVIRONMENT
[ -f /srv/hooked-backups/$ENVIRONMENT/status.json ] || { echo '{"status":"none"}' > /srv/hooked-backups/$ENVIRONMENT/status.json; chmod 644 /srv/hooked-backups/$ENVIRONMENT/status.json; }

echo "== 7/9 Lancement (migrations appliquées au démarrage)"
sudo -u deploy bash -c "cd $APP_DIR && APP_VERSION=\$(git rev-parse --short HEAD) docker compose --env-file .env.production up -d --build"
for i in $(seq 1 40); do curl -fs "http://127.0.0.1:$APP_PORT/healthz" >/dev/null && break; sleep 5; done
curl -fs "http://127.0.0.1:$APP_PORT/healthz" && echo || { echo "L'application ne répond pas : docker compose -p $PROJECT logs app"; exit 1; }
# SKIP_SEED=1 : contenus chargés ensuite depuis l'export (deploy/export-dev-data.sh + hooked-restore)
if [ "$ENVIRONMENT" = staging ] && [ "${SKIP_SEED:-0}" != 1 ]; then
  sudo -u deploy bash -c "cd $APP_DIR && docker compose --env-file .env.production --profile tools run --rm seed" || echo "   Seed ignoré (base déjà remplie ?)"
fi

echo "== 8/9 Nginx + HTTPS"
AUTH=""; ROBOTS=""
if [ "$ENVIRONMENT" = staging ]; then
  # Staging : protégé par mot de passe + noindex (en plus de SITE_INDEXABLE=false et robots.txt Disallow)
  if [ ! -f /etc/nginx/.htpasswd-$PROJECT ]; then
    PASS=$(openssl rand -base64 18)
    htpasswd -bc /etc/nginx/.htpasswd-$PROJECT hooked "$PASS" >/dev/null
    echo "   Accès staging : utilisateur « hooked », mot de passe : $PASS  (affiché une seule fois, à conserver dans votre gestionnaire)"
  fi
  AUTH="auth_basic \"Hooked staging\"; auth_basic_user_file /etc/nginx/.htpasswd-$PROJECT;"
  ROBOTS='add_header X-Robots-Tag "noindex, nofollow, noarchive" always;'
fi
grep -q "zone=${PROJECT//-/_}_login" /etc/nginx/conf.d/*.conf 2>/dev/null || \
  echo "limit_req_zone \$binary_remote_addr zone=${PROJECT//-/_}_login:10m rate=10r/m;" > /etc/nginx/conf.d/$PROJECT-ratelimit.conf
cat > "$VHOST" <<NGINX
# Géré par deploy/setup-vps.sh ($PROJECT) — ne pas éditer à la main.
server {
  listen 80;
  server_name $DOMAIN$( [ "$ENVIRONMENT" = production ] && echo " www.$DOMAIN" );
  client_max_body_size 20m;
  server_tokens off;
  $ROBOTS
  add_header X-Content-Type-Options nosniff always;
  add_header Referrer-Policy strict-origin-when-cross-origin always;
  add_header X-Frame-Options SAMEORIGIN always;
  location = /healthz { proxy_pass http://127.0.0.1:$APP_PORT; access_log off; }
  location /api/users/login {
    limit_req zone=${PROJECT//-/_}_login burst=5 nodelay;
    $AUTH
    proxy_pass http://127.0.0.1:$APP_PORT;
    include /etc/nginx/proxy_params;
  }
  location /_next/static/ {
    $AUTH
    proxy_pass http://127.0.0.1:$APP_PORT;
    add_header Cache-Control "public, max-age=31536000, immutable";
  }
  location / {
    $AUTH
    proxy_pass http://127.0.0.1:$APP_PORT;
    proxy_http_version 1.1;
    proxy_set_header Host \$host;
    proxy_set_header X-Real-IP \$remote_addr;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
    proxy_set_header Upgrade \$http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}
NGINX
if [ "${CLOUDFLARE:-0}" = 1 ]; then
  # IP réelle des visiteurs derrière Cloudflare (sinon toutes les requêtes semblent venir de Cloudflare)
  CF4=$(curl -fsS https://www.cloudflare.com/ips-v4); CF6=$(curl -fsS https://www.cloudflare.com/ips-v6)
  { echo "# Plages Cloudflare au $(date -I) — relancer setup-vps.sh avec CLOUDFLARE=1 pour mettre à jour"
    for r in $CF4 $CF6; do echo "set_real_ip_from $r;"; done
    echo "real_ip_header CF-Connecting-IP;"; } > /etc/nginx/conf.d/hooked-cloudflare-realip.conf
  if [ "${CF_FIREWALL:-0}" = 1 ] && ufw status | grep -q "Status: active"; then
    for r in $CF4 $CF6; do ufw allow proto tcp from "$r" to any port 80,443 >/dev/null; done
    ufw delete allow 'Nginx Full' >/dev/null 2>&1 || true
    echo "   UFW : 80/443 ouverts uniquement aux plages Cloudflare."
  fi
fi
ln -sf "$VHOST" /etc/nginx/sites-enabled/$PROJECT
nginx -t && systemctl reload nginx
DOMAINS="-d $DOMAIN"; [ "$ENVIRONMENT" = production ] && DOMAINS="$DOMAINS -d www.$DOMAIN"
certbot --nginx $DOMAINS --non-interactive --agree-tos -m "$ADMIN_EMAIL" --redirect || \
  echo "   HTTPS : vérifiez que le DNS pointe vers ce serveur, puis : certbot --nginx $DOMAINS"

echo "== 9/9 Sauvegardes (locales 14 j + externes chiffrées 30 j), surveillance et rotation des logs"
install -m 755 "$APP_DIR/deploy/backup.sh" /usr/local/bin/hooked-backup
install -m 755 "$APP_DIR/deploy/restore.sh" /usr/local/bin/hooked-restore
# Le workflow GitHub lance la sauvegarde pré-déploiement via sudo sans mot de passe, pour cette seule commande.
echo "deploy ALL=(root) NOPASSWD: /usr/local/bin/hooked-backup" > /etc/sudoers.d/hooked-backup
chmod 440 /etc/sudoers.d/hooked-backup
CRON="15 3 * * * root /usr/local/bin/hooked-backup $ENVIRONMENT >> /var/log/hooked-backup.log 2>&1"
echo "$CRON" > /etc/cron.d/$PROJECT-backup
/usr/local/bin/hooked-backup "$ENVIRONMENT" || echo "   Première sauvegarde échouée : voir /var/log/hooked-backup.log"
# Copie externe chiffrée (rclone) : active seulement si le remote « hooked-offsite » est configuré (voir backup-offsite.sh)
install -m 755 "$APP_DIR/deploy/backup-offsite.sh" /usr/local/bin/hooked-backup-offsite
echo "45 3 * * * root /usr/local/bin/hooked-backup-offsite $ENVIRONMENT >> /var/log/hooked-backup.log 2>&1" > /etc/cron.d/$PROJECT-backup-offsite
# Surveillance locale toutes les 5 minutes (healthz, conteneurs, disque, mémoire, sauvegardes, séquences, certificat)
install -m 755 "$APP_DIR/deploy/monitor.sh" /usr/local/bin/hooked-monitor
echo "*/5 * * * * root /usr/local/bin/hooked-monitor $ENVIRONMENT >> /var/log/hooked-monitor.log 2>&1" > /etc/cron.d/$PROJECT-monitor
[ -f /etc/logrotate.d/hooked ] || cat > /etc/logrotate.d/hooked <<'LR'
/var/log/hooked-*.log {
  weekly
  rotate 8
  compress
  missingok
  notifempty
}
LR

echo
echo "Terminé ($ENVIRONMENT). Prochaines étapes :"
echo " 1. https://$DOMAIN/admin → créer le premier compte (super-admin)."
echo " 2. GitHub → Settings → Secrets → Actions : VPS_HOST, VPS_USER=deploy, VPS_PORT, et VPS_SSH_KEY ="
echo "    contenu de /home/deploy/.ssh/gha_deploy (clé privée : à copier directement du serveur vers GitHub,"
echo "    sans la transmettre par e-mail ou messagerie)."
echo " 3. GitHub → Variables : DEPLOY_ENABLED=true (staging) / PROD_DEPLOY_ENABLED=true (production)."
