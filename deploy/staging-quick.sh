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

case "${1:-}" in up) cmd_up ;; import) cmd_import ;; admin) cmd_admin ;; access) cmd_access ;; content) cmd_content ;; status) cmd_status ;; *) sed -n 2,13p "$0" | sed 's/^# \{0,1\}//'; exit 1 ;; esac
