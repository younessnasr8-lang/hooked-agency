#!/usr/bin/env bash
# Staging Hooked Agency en une commande, sur un VPS où Coolify tourne déjà.
# Le proxy de Coolify (Traefik) fournit le HTTPS Let's Encrypt ; l'application et sa base tournent avec le
# docker-compose.yml durci du dépôt (compte PostgreSQL sans privilège, réseau interne, limites).
# Aucun secret n'est affiché, sauf le mot de passe d'accès au staging, affiché UNE fois dans votre terminal.
#
#   bash staging-quick.sh up       installe / met à jour le staging (develop) et le publie en HTTPS, protégé par mot de passe
#   bash staging-quick.sh import   charge db.dump + media.tgz + SHA256SUMS depuis /srv/hooked-backups/staging/initial
#   bash staging-quick.sh admin    définit le mot de passe d'un compte Hooked OS (saisie masquée, 2FA à réenrôler)
#   bash staging-quick.sh content  met à jour le code et publie les contenus préparés (sauvegarde de la base avant)
#   bash staging-quick.sh ops      Fail2ban, mises à jour de sécurité, sauvegarde quotidienne, surveillance, test de
#                                   restauration hebdomadaire (n'intervient PAS sur la configuration SSH)
#   bash staging-quick.sh offsite  connecte Google Drive (copie chiffrée des sauvegardes) — guidé, jeton non affiché
#   bash staging-quick.sh restore-test [--offsite]  restaure la dernière sauvegarde dans une base temporaire et compare
#   bash staging-quick.sh access   change le mot de passe d'accès au staging (utilisateur hooked, saisie masquée)
#   bash staging-quick.sh status   état des conteneurs, /healthz et certificat
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "À lancer en root"; exit 1; }
DOMAIN=${DOMAIN:-staging.hookeddigitalagency.com}
REPO=${REPO:-https://github.com/younessnasr8-lang/hooked-agency.git}
BRANCH=${BRANCH:-develop}
APP=/srv/hooked-staging
BK=/srv/hooked-backups/staging
P=hooked-staging
OVR=$APP/docker-compose.traefik.local.yml
dc() { (cd "$APP" && docker compose -p "$P" -f docker-compose.yml -f "$OVR" --env-file .env.production "$@"); }
health() { curl -fs "http://127.0.0.1:$(grep -E '^APP_PORT=' "$APP/.env.production" | cut -d= -f2)/healthz" >/dev/null; }

cmd_up() {
  echo "== 1/6 Mémoire d'échange (build sur 8 Go)"
  if [ -z "$(swapon --noheadings 2>/dev/null)" ] && [ ! -f /swapfile ]; then
    fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
    grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
    echo "   4 Go ajoutés"
  else echo "   déjà présente"; fi

  echo "== 2/6 Code ($BRANCH)"
  command -v git >/dev/null || apt-get install -y -qq git
  if [ -d "$APP/.git" ]; then git -C "$APP" fetch -q origin "$BRANCH" && git -C "$APP" checkout -q -B "$BRANCH" "origin/$BRANCH"
  else git clone -q -b "$BRANCH" "$REPO" "$APP"; fi
  echo "   commit $(git -C "$APP" rev-parse --short HEAD)"

  echo "== 3/6 Secrets (générés sur le serveur, jamais affichés)"
  DOMAIN="$DOMAIN" bash "$APP/deploy/init-env.sh" staging >/dev/null
  chmod 600 "$APP/.env.production"
  grep -q '^APP_DB_PASSWORD=' "$APP/.env.production" || { echo "✘ .env.production incomplet"; exit 1; }
  install -d -m 700 "$BK" "$BK/initial"
  [ -f "$BK/status.json" ] || { echo '{"status":"none"}' > "$BK/status.json"; chmod 644 "$BK/status.json"; }

  echo "== 4/6 Publication HTTPS par le proxy Coolify (mot de passe d'accès)"
  docker network inspect coolify >/dev/null 2>&1 || { echo "✘ réseau Docker « coolify » absent : Coolify est-il démarré ?"; exit 1; }
  if [ ! -f "$OVR" ]; then
    local PASS HASH
    PASS=$(openssl rand -base64 18 | tr -d '/+=' | cut -c1-20)
    HASH=$(openssl passwd -apr1 "$PASS" | sed 's/\$/$$/g')
    cat > "$OVR" <<YML
# Généré par deploy/staging-quick.sh — hors Git (contient l'empreinte du mot de passe d'accès)
services:
  app:
    networks: [default, backend, coolify]
    labels:
      - traefik.enable=true
      - traefik.docker.network=coolify
      - traefik.http.routers.$P.rule=Host(\`$DOMAIN\`)
      - traefik.http.routers.$P.entrypoints=https
      - traefik.http.routers.$P.tls=true
      - traefik.http.routers.$P.tls.certresolver=letsencrypt
      - traefik.http.routers.$P.middlewares=$P-auth,$P-noindex
      - traefik.http.routers.$P-http.rule=Host(\`$DOMAIN\`)
      - traefik.http.routers.$P-http.entrypoints=http
      - traefik.http.routers.$P-http.middlewares=$P-https
      - traefik.http.middlewares.$P-https.redirectscheme.scheme=https
      - traefik.http.middlewares.$P-auth.basicauth.users=hooked:$HASH
      - traefik.http.middlewares.$P-noindex.headers.customresponseheaders.X-Robots-Tag=noindex, nofollow, noarchive
      - traefik.http.services.$P.loadbalancer.server.port=3000
networks:
  coolify:
    external: true
YML
    chmod 600 "$OVR"
    echo
    echo "   ┌─────────────────────────────────────────────────────────────────────┐"
    echo "   │ Accès au staging : utilisateur  hooked   mot de passe  $PASS │"
    echo "   │ Rangez-le dans votre gestionnaire. Il ne sera plus jamais affiché.  │"
    echo "   └─────────────────────────────────────────────────────────────────────┘"
    echo
  else echo "   configuration existante conservée"; fi

  echo "== 5/6 Construction et démarrage (5 à 15 minutes la première fois)"
  dc up -d --build
  echo "== 6/6 Contrôle de santé"
  for i in $(seq 1 60); do health && break; sleep 5; done
  health && echo "   ✔ application en ligne (localement)" || { echo "✘ /healthz ne répond pas"; dc logs --tail=60 app; exit 1; }
  echo
  echo "✔ Staging déployé : https://$DOMAIN (certificat obtenu en 1 à 2 minutes)."
  echo "  Étape suivante : envoyer les 3 fichiers de contenu, puis : bash $APP/deploy/staging-quick.sh import"
}

cmd_import() {
  local D=$BK/initial
  [ -f "$D/db.dump" ] && [ -f "$D/SHA256SUMS" ] || { echo "✘ db.dump et SHA256SUMS attendus dans $D"; exit 1; }
  (cd "$D" && sha256sum -c --quiet SHA256SUMS) || { echo "✘ Empreintes SHA-256 incorrectes"; exit 1; }
  echo "Empreintes vérifiées. Le contenu actuel du staging va être remplacé."
  read -r -p "Tapez RESTAURER pour confirmer : " ok; [ "$ok" = RESTAURER ] || exit 1
  dc stop app
  # Restauration par le super-utilisateur, puis objets cédés au compte applicatif sans privilège
  dc exec -T db pg_restore -U hooked -d hooked --clean --if-exists --no-owner --no-acl < "$D/db.dump" || true
  dc exec -T db psql -U hooked -d hooked -tAc "select 'ALTER TABLE public.'||quote_ident(tablename)||' OWNER TO hooked_app;' from pg_tables where schemaname='public'
    union all select 'ALTER SEQUENCE public.'||quote_ident(sequencename)||' OWNER TO hooked_app;' from pg_sequences where schemaname='public'
    union all select 'ALTER VIEW public.'||quote_ident(viewname)||' OWNER TO hooked_app;' from pg_views where schemaname='public'
    union all select 'ALTER TYPE public.'||quote_ident(t.typname)||' OWNER TO hooked_app;' from pg_type t join pg_namespace n on n.oid=t.typnamespace where n.nspname='public' and t.typtype='e'" \
    | dc exec -T db psql -q -U hooked -d hooked >/dev/null
  local N; N=$(dc exec -T db psql -U hooked -d hooked -tAc "select count(*) from keywords" | tr -d '[:space:]')
  echo "   base restaurée : $N mots-clés"
  if [ -f "$D/media.tgz" ]; then
    docker run --rm -v "${P}_media:/media" -v "$D:/in:ro" alpine:3.22 sh -c "rm -rf /media/* && tar xzf /in/media.tgz -C /media && chown -R 1001:1001 /media"
    echo "   médias restaurés"
  fi
  dc start app
  for i in $(seq 1 36); do health && break; sleep 5; done
  health && echo "✔ Import terminé. Étape suivante : bash $APP/deploy/staging-quick.sh admin" || { echo "✘ /healthz ne répond pas"; dc logs --tail=60 app; exit 1; }
}

cmd_admin() { docker exec -it "$(dc ps -q app)" node /app/ops/set-admin-password.mjs; }

cmd_content() {
  [ -f "$OVR" ] || { echo "✘ staging non installé : lancez d'abord « up »"; exit 1; }
  grep -q '^NEXT_PUBLIC_SITE_URL=https://staging\.' "$APP/.env.production" || { echo "✘ refusé : ce n'est pas le staging"; exit 1; }
  echo "== 1/4 Code ($BRANCH)"
  git -C "$APP" fetch -q origin "$BRANCH" && git -C "$APP" checkout -q -B "$BRANCH" "origin/$BRANCH"
  echo "   commit $(git -C "$APP" rev-parse --short HEAD)"
  echo "== 2/4 Sauvegarde de la base avant modification"
  local F; F="$BK/avant-contenus-$(date +%Y%m%d-%H%M).dump"
  dc exec -T db pg_dump -U hooked -d hooked -Fc > "$F" && chmod 600 "$F"
  echo "   $F ($(du -h "$F" | cut -f1))"
  echo "== 3/4 Application (reconstruction, migrations au démarrage) et outil de publication"
  dc up -d --build app
  for i in $(seq 1 60); do health && break; sleep 5; done
  health || { echo "✘ /healthz ne répond pas"; dc logs --tail=60 app; exit 1; }
  echo "   ✔ application à jour"
  dc --profile tools build -q content
  echo "== 4/4 Publication des contenus"
  dc --profile tools run --rm content
  echo
  echo "✔ Contenus publiés. Pages visibles d'ici 5 minutes (cache)."
  echo "  Sauvegarde d'avant la publication : $F"
}

cmd_ops() {
  echo "== 1/4 Paquets : fail2ban, mises à jour de sécurité automatiques, rclone"
  DEBIAN_FRONTEND=noninteractive apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq fail2ban unattended-upgrades rclone jq >/dev/null
  printf 'APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";\n' > /etc/apt/apt.conf.d/20auto-upgrades
  echo "== 2/4 Fail2ban (SSH) — réseaux Docker et local jamais bannis"
  cat > /etc/fail2ban/jail.d/hooked-sshd.conf <<'F2B'
[DEFAULT]
ignoreip = 127.0.0.1/8 ::1 10.0.0.0/8 172.16.0.0/12 192.168.0.0/16
[sshd]
enabled = true
backend = systemd
maxretry = 5
findtime = 10m
bantime = 1h
F2B
  systemctl enable --now fail2ban >/dev/null 2>&1 || true
  systemctl restart fail2ban
  sleep 2; fail2ban-client status sshd | sed -n '1,4p'
  echo "== 3/4 Outils et tâches planifiées"
  install -m 755 "$APP/deploy/backup.sh" /usr/local/bin/hooked-backup
  install -m 755 "$APP/deploy/backup-offsite.sh" /usr/local/bin/hooked-backup-offsite
  install -m 755 "$APP/deploy/monitor.sh" /usr/local/bin/hooked-monitor
  install -m 755 "$APP/deploy/restore-test.sh" /usr/local/bin/hooked-restore-test
  cat > /etc/cron.d/hooked-staging <<'CRON'
# Hooked staging : sauvegarde 03:15, copie externe chiffrée 03:45, surveillance toutes les 5 min, test de restauration le dimanche
15 3 * * * root /usr/local/bin/hooked-backup staging >> /var/log/hooked-backup.log 2>&1
45 3 * * * root /usr/local/bin/hooked-backup-offsite staging >> /var/log/hooked-backup.log 2>&1
*/5 * * * * root /usr/local/bin/hooked-monitor staging >> /var/log/hooked-monitor.log 2>&1
30 4 * * 0 root /usr/local/bin/hooked-restore-test staging >> /var/log/hooked-restore-test.log 2>&1
CRON
  chmod 644 /etc/cron.d/hooked-staging
  cat > /etc/logrotate.d/hooked <<'LR'
/var/log/hooked-*.log {
  weekly
  rotate 8
  compress
  missingok
  notifempty
}
LR
  echo "== 4/4 Première sauvegarde et test de restauration"
  /usr/local/bin/hooked-backup staging
  /usr/local/bin/hooked-restore-test staging | tail -2
  echo
  echo "✔ Serveur outillé. Copie externe : bash $0 offsite (Google Drive)."
}

cmd_offsite() {
  command -v rclone >/dev/null || { echo "✘ lancez d'abord : bash $0 ops"; exit 1; }
  cat <<'TXT'
Connexion de Google Drive (copie CHIFFRÉE : Google ne voit que des fichiers illisibles).
Autorisation limitée aux fichiers créés par cet outil (scope drive.file).

Sur votre PC Windows, dans une NOUVELLE fenêtre PowerShell :
  1. winget install Rclone.Rclone        (une seule fois, puis fermez et rouvrez PowerShell)
  2. rclone authorize "drive" "eyJzY29wZSI6ImRyaXZlLmZpbGUifQ"   (accès limité aux fichiers créés par rclone ; choisissez le compte Google et acceptez)
  3. copiez tout le jeton affiché entre les flèches, de { jusqu'à } inclus
Revenez ici et collez-le. Il ne s'affiche pas et n'est jamais envoyé ailleurs que dans la configuration du serveur.
TXT
  local TOKEN P1 P2
  if rclone listremotes 2>/dev/null | grep -q '^hooked-raw:' && rclone lsd hooked-raw: >/dev/null 2>&1; then
    echo "✔ Google Drive déjà autorisé sur ce serveur : pas de nouveau jeton à coller."
  else
  # Collage tolérant : lignes vides, retours à la ligne ajoutés par le terminal, espaces ; lu jusqu'à la « } » finale
  TOKEN=""; printf "Jeton Google Drive (collez puis Entrée) : "
  while IFS= read -rs line; do TOKEN+="$line"; case "$TOKEN" in *'"expires_in"'*\}*|*'"expiry"'*\}) break;; esac; done; echo
  TOKEN=$(printf %s "$TOKEN" | tr -d '\r\n\t ' | sed 's/^[^{]*//; s/}[^}]*$/}/')
  case "$TOKEN" in \{*access_token*\}) ;; *) echo "✘ jeton invalide (il commence par { et contient access_token)"; exit 1;; esac
  rclone config delete hooked-raw >/dev/null 2>&1 || true
  rclone config create hooked-raw drive scope drive.file token "$TOKEN" --non-interactive >/dev/null
  unset TOKEN
  fi
  rclone mkdir hooked-raw:hooked-backups
  if ! rclone listremotes | grep -q '^hooked-offsite:'; then
    P1=$(openssl rand -base64 30 | tr -d '\n/+=' | cut -c1-32)
    P2=$(openssl rand -base64 30 | tr -d '\n/+=' | cut -c1-32)
    rclone config create hooked-offsite crypt remote hooked-raw:hooked-backups "password=$P1" "password2=$P2" --obscure --non-interactive >/dev/null
    echo
    echo "┌──────────────────────────────────────────────────────────────────────┐"
    echo "│ CLÉS DE CHIFFREMENT DES SAUVEGARDES — affichées UNE SEULE FOIS         │"
    echo "│ Enregistrez-les dans votre gestionnaire de mots de passe :            │"
    echo "│ sans elles, aucune restauration n'est possible hors de ce serveur.   │"
    echo "│ Mot de passe : $P1"
    echo "│ Sel          : $P2"
    echo "└──────────────────────────────────────────────────────────────────────┘"
    unset P1 P2
  fi
  chmod 600 /root/.config/rclone/rclone.conf
  echo "test $(date -Is)" | rclone rcat hooked-offsite:connexion-test.txt && rclone cat hooked-offsite:connexion-test.txt >/dev/null && rclone deletefile hooked-offsite:connexion-test.txt
  echo "✔ Google Drive connecté (chiffré). Première copie externe :"
  /usr/local/bin/hooked-backup-offsite staging
}

cmd_restoretest() { /usr/local/bin/hooked-restore-test staging "${1:-}"; }

cmd_access() {
  [ -f "$OVR" ] || { echo "✘ staging non installé : lancez d'abord « up »"; exit 1; }
  local A B
  read -rsp "Nouveau mot de passe d'accès (12 caractères minimum, non affiché) : " A; echo
  read -rsp "Confirmer : " B; echo
  [ "$A" = "$B" ] || { echo "✘ Les mots de passe diffèrent. Rien n'a été modifié."; exit 1; }
  [ ${#A} -ge 12 ] || { echo "✘ Trop court (12 caractères minimum). Rien n'a été modifié."; exit 1; }
  HASH=$(printf '%s' "$A" | openssl passwd -apr1 -stdin | sed 's/\$/$$/g') \
    awk '/basicauth\.users=/{sub(/users=.*/, "users=hooked:" ENVIRON["HASH"])}1' "$OVR" > "$OVR.tmp"
  grep -q 'basicauth.users=hooked:\$\$apr1' "$OVR.tmp" || { rm -f "$OVR.tmp"; echo "✘ échec, rien n'a été modifié"; exit 1; }
  install -m 600 "$OVR.tmp" "$OVR" && rm -f "$OVR.tmp"
  dc up -d app >/dev/null
  echo "✔ Mot de passe d'accès changé (utilisateur : hooked). Rechargez la page dans 10 secondes."
}

cmd_status() {
  dc ps --format 'table {{.Service}}\t{{.Status}}'
  health && echo "/healthz : OK" || echo "/healthz : KO"
  echo | openssl s_client -servername "$DOMAIN" -connect "$DOMAIN:443" 2>/dev/null | openssl x509 -noout -issuer -enddate 2>/dev/null || echo "certificat : pas encore délivré"
}

case "${1:-}" in up) cmd_up ;; import) cmd_import ;; admin) cmd_admin ;; access) cmd_access ;; ops) cmd_ops ;; offsite) cmd_offsite ;; restore-test) shift; cmd_restoretest "$@" ;; content) cmd_content ;; status) cmd_status ;; *) sed -n 2,17p "$0" | sed 's/^# \{0,1\}//'; exit 1 ;; esac
