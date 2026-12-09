#!/usr/bin/env bash
# Installation unique du staging Hooked Agency sur un VPS Ubuntu (Hostinger).
# Ne touche à aucun autre site : dossier /srv/hooked-staging, port local 3010, vhost Nginx dédié.
# Usage (en root sur le VPS) :
#   REPO=git@github.com:OWNER/REPO.git DOMAIN=staging.hookeddigitalagency.com bash setup-vps.sh
set -euo pipefail
: "${REPO:?REPO manquant}"; : "${DOMAIN:?DOMAIN manquant}"
APP_DIR=/srv/hooked-staging
APP_PORT=3010

echo "1/6 Paquets (Docker, Nginx, certbot) — installés seulement s'ils manquent"
command -v docker >/dev/null || curl -fsSL https://get.docker.com | sh
command -v nginx  >/dev/null || apt-get install -y nginx
command -v certbot >/dev/null || apt-get install -y certbot python3-certbot-nginx

echo "2/6 Utilisateur de déploiement"
id deploy >/dev/null 2>&1 || adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
[ -f /home/deploy/.ssh/id_ed25519 ] || sudo -u deploy ssh-keygen -t ed25519 -N "" -f /home/deploy/.ssh/id_ed25519 -C hooked-deploy
cat /home/deploy/.ssh/id_ed25519.pub >> /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys && chown deploy:deploy /home/deploy/.ssh/authorized_keys

echo "3/6 Code"
install -d -o deploy -g deploy "$APP_DIR"
if [ ! -d "$APP_DIR/.git" ]; then
  echo ">>> Ajoutez cette clé comme Deploy key (lecture seule) du repo GitHub, puis appuyez sur Entrée :"
  cat /home/deploy/.ssh/id_ed25519.pub; read -r _
  sudo -u deploy GIT_SSH_COMMAND="ssh -o StrictHostKeyChecking=accept-new" git clone -b develop "$REPO" "$APP_DIR"
fi

echo "4/6 Variables d'environnement (staging : noindex + bandeau contenus à valider)"
if [ ! -f "$APP_DIR/.env.production" ]; then
  cat > "$APP_DIR/.env.production" <<ENV
NEXT_PUBLIC_SITE_URL=https://$DOMAIN
PAYLOAD_SECRET=$(openssl rand -hex 32)
POSTGRES_PASSWORD=$(openssl rand -hex 24)
SITE_INDEXABLE=false
CONTENT_PREVIEW=true
APP_PORT=$APP_PORT
LEADS_WEBHOOK_URL=
ENV
  chown deploy:deploy "$APP_DIR/.env.production"; chmod 600 "$APP_DIR/.env.production"
fi

echo "5/6 Lancement (les migrations de base s'appliquent au démarrage)"
sudo -u deploy bash -c "cd $APP_DIR && docker compose --env-file .env.production up -d --build"
echo "    Contenus initiaux (services, villes, pages de référence)…"
sleep 15
sudo -u deploy bash -c "cd $APP_DIR && docker compose --env-file .env.production --profile tools run --rm seed" || echo "Seed ignoré (base déjà remplie ?)"

echo "6/6 Nginx + HTTPS"
cat > /etc/nginx/sites-available/hooked-staging <<NGINX
server {
  listen 80;
  server_name $DOMAIN;
  client_max_body_size 20m;
  location / {
    proxy_pass http://127.0.0.1:$APP_PORT;
    proxy_http_version 1.1;
    proxy_set_header Host \$host;
    proxy_set_header X-Real-IP \$remote_addr;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
  }
}
NGINX
ln -sf /etc/nginx/sites-available/hooked-staging /etc/nginx/sites-enabled/hooked-staging
nginx -t && systemctl reload nginx
certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos -m "admin@$DOMAIN" --redirect || echo "HTTPS : vérifiez que le DNS de $DOMAIN pointe vers ce serveur puis relancez certbot."

echo
echo "Terminé. Ouvrez https://$DOMAIN/admin pour créer le premier compte (super-admin)."
echo "Pour GitHub Actions, ajoutez en secret VPS_SSH_KEY le contenu de : /home/deploy/.ssh/id_ed25519"
