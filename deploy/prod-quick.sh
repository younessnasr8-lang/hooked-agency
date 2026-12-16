#!/usr/bin/env bash
# Hooked Agency — PRODUCTION sur le même VPS que le staging, isolée (projet Docker, base, volumes, secrets distincts).
# Publication par le Traefik de Coolify sur hookeddigitalagency.com (+ www → domaine principal).
#
#   bash prod-quick.sh prepare      installe la production SANS la rendre publique (DNS inchangé, non indexable)
#   bash prod-quick.sh sync         copie les contenus du staging vers la production (base, médias, preuves) ;
#                                   la production n'affiche que les contenus vérifiés ; leads de test non copiés
#   bash prod-quick.sh check        contrôles avant bascule DNS (via 127.0.0.1, sans dépendre du DNS)
#   bash prod-quick.sh go-live      APRÈS bascule DNS et accord écrit « METTRE EN PRODUCTION » : indexation activée
#   bash prod-quick.sh update       APRÈS le lancement : déploie le code validé en staging (sauvegarde, build, migrations,
#                                   contrôle de santé, retour automatique à la version précédente en cas d'échec). Ne touche ni
#                                   aux contenus ni aux leads de production.
#   bash prod-quick.sh rollback     revient à l'image précédente (les données ne sont pas touchées)
#   bash prod-quick.sh status
#   bash prod-quick.sh admin-domain        Hooked OS sur os.$DOMAIN (routeur HTTPS Traefik + certificat, sans reconstruction)
#   bash prod-quick.sh admin-redirect on   anciennes URL /admin du domaine public → os.$DOMAIN (off pour annuler)
#
# Le domaine actuel (@ et www) pointe vers un autre site : rien n'est visible tant que le DNS n'est pas modifié.
# Les enregistrements e-mail (MX, SPF, DKIM, DMARC, autodiscover) ne sont JAMAIS modifiés par ce script.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "À lancer en root"; exit 1; }
DOMAIN=${DOMAIN:-hookeddigitalagency.com}
REPO=${REPO:-https://github.com/younessnasr8-lang/hooked-agency.git}
APP=/srv/hooked-prod
STG=/srv/hooked-staging
BK=/srv/hooked-backups/production
P=hooked-production
OVR=$APP/docker-compose.traefik.local.yml
dc() { (cd "$APP" && docker compose -p "$P" -f docker-compose.yml -f "$OVR" --env-file .env.production "$@"); }
sdc() { (cd "$STG" && docker compose -p hooked-staging --env-file .env.production "$@"); }
port() { grep -E '^APP_PORT=' "$APP/.env.production" | cut -d= -f2; }
health() { curl -fs --connect-timeout 5 --max-time 15 "http://127.0.0.1:$(port)/healthz" >/dev/null; }
live() { grep -q '^SITE_INDEXABLE=true' "$APP/.env.production" 2>/dev/null; }
setenv() { if grep -q "^$1=" "$APP/.env.production"; then sed -i "s#^$1=.*#$1=$2#" "$APP/.env.production"; else echo "$1=$2" >> "$APP/.env.production"; fi; }

write_ovr() {
  local TLS=$1
  cat > "$OVR" <<YML
# Généré par deploy/prod-quick.sh — hors Git
services:
  app:
    networks: [default, backend, coolify]
    labels:
      - traefik.enable=true
      - traefik.docker.network=coolify
      - traefik.http.routers.$P.rule=Host(\`$DOMAIN\`)
      - traefik.http.routers.$P.entrypoints=https
      - traefik.http.routers.$P.tls=true
${TLS:+      - traefik.http.routers.$P.tls.certresolver=letsencrypt
}      - traefik.http.routers.$P-www.rule=Host(\`www.$DOMAIN\`)
      - traefik.http.routers.$P-www.entrypoints=https
      - traefik.http.routers.$P-www.tls=true
${TLS:+      - traefik.http.routers.$P-www.tls.certresolver=letsencrypt
}      - traefik.http.routers.$P-www.middlewares=$P-apex
      - traefik.http.routers.$P-os.rule=Host(\`os.$DOMAIN\`)
      - traefik.http.routers.$P-os.entrypoints=https
      - traefik.http.routers.$P-os.tls=true
${TLS:+      - traefik.http.routers.$P-os.tls.certresolver=letsencrypt
}      - traefik.http.routers.$P-http.rule=Host(\`$DOMAIN\`) || Host(\`www.$DOMAIN\`) || Host(\`os.$DOMAIN\`)
      - traefik.http.routers.$P-http.entrypoints=http
      - traefik.http.routers.$P-http.middlewares=$P-https
      - traefik.http.middlewares.$P-https.redirectscheme.scheme=https
      - traefik.http.middlewares.$P-https.redirectscheme.permanent=true
      - traefik.http.middlewares.$P-apex.redirectregex.regex=^https://www\\.$DOMAIN/(.*)
      - traefik.http.middlewares.$P-apex.redirectregex.replacement=https://$DOMAIN/\$\${1}
      - traefik.http.middlewares.$P-apex.redirectregex.permanent=true
      - traefik.http.services.$P.loadbalancer.server.port=3000
networks:
  coolify:
    external: true
YML
  sed -i '/^$/d' "$OVR"; chmod 600 "$OVR"
}

cmd_prepare() {
  live && { echo "✘ la production est en ligne : « prepare » la rendrait non indexable. Utilisez : bash $0 update"; exit 1; }
  [ -d "$STG/.git" ] || { echo "✘ staging absent : la production part du commit validé en staging"; exit 1; }
  local REV; REV=$(git -C "$STG" rev-parse HEAD)
  echo "== 1/4 Code : commit validé en staging $(git -C "$STG" rev-parse --short HEAD)"
  if [ -d "$APP/.git" ]; then git -C "$APP" fetch -q origin && git -C "$APP" checkout -q "$REV"
  else git clone -q "$REPO" "$APP" && git -C "$APP" checkout -q "$REV"; fi
  echo "== 2/4 Secrets de production (distincts du staging, jamais affichés)"
  if [ ! -f "$APP/.env.production" ]; then DOMAIN="$DOMAIN" bash "$APP/deploy/init-env.sh" production >/dev/null; fi
  chmod 600 "$APP/.env.production"
  setenv CONTENT_PREVIEW false
  setenv SITE_INDEXABLE false
  setenv CSP_ENFORCE true
  setenv APP_VERSION "$(git -C "$APP" rev-parse --short HEAD)"
  install -d -m 700 "$BK"
  [ -f "$BK/status.json" ] || { echo '{"status":"none"}' > "$BK/status.json"; chmod 644 "$BK/status.json"; }
  echo "== 3/4 Routage HTTPS (Traefik de Coolify) : $DOMAIN et www.$DOMAIN → $DOMAIN"
  docker network inspect coolify >/dev/null 2>&1 || { echo "✘ réseau Docker « coolify » absent"; exit 1; }
  write_ovr ""
  echo "== 4/4 Construction et démarrage (sans exposition : le DNS pointe encore ailleurs)"
  dc up -d --build
  for i in $(seq 1 60); do health && break; sleep 5; done
  health && echo "✔ Production prête en interne. Étape suivante : bash $0 sync" || { dc logs --tail=60 app; exit 1; }
}

cmd_sync() {
  [ -f "$APP/.env.production" ] || { echo "✘ lancez d'abord : bash $0 prepare"; exit 1; }
  if live; then
    echo "⚠ La production est EN LIGNE. « sync » remplacerait ses contenus par ceux du staging et EFFACERAIT ses leads réels."
    echo "  Pour déployer du code : bash $0 update. Pour publier des contenus : passez par Hooked OS de production."
    read -r -p "Pour continuer malgré tout, tapez ECRASER LA PRODUCTION : " ok; [ "$ok" = "ECRASER LA PRODUCTION" ] || exit 1
  fi
  echo "Les contenus du staging vont REMPLACER ceux de la production (base, médias, preuves)."
  echo "Ne copiez qu'une version validée. Les leads de test et les sessions ne sont pas copiés."
  read -r -p "Tapez COPIER pour confirmer : " ok; [ "$ok" = COPIER ] || exit 1
  local TMP; TMP=$(mktemp -d); trap 'rm -rf "$TMP"' RETURN
  [ -n "$(dc ps -q db)" ] && { echo "== Sauvegarde de la production avant copie"; dc exec -T db pg_dump -U hooked -d hooked -Fc > "$BK/avant-sync-$(date +%Y%m%d-%H%M).dump" || true; }
  echo "== Export du staging"
  sdc exec -T db pg_dump -U hooked -d hooked -Fc > "$TMP/stg.dump"
  echo "== Restauration en production"
  dc stop app
  dc exec -T db pg_restore -U hooked -d hooked --clean --if-exists --no-owner --no-acl < "$TMP/stg.dump" || true
  dc exec -T db psql -U hooked -d hooked -tAc "select 'ALTER TABLE public.'||quote_ident(tablename)||' OWNER TO hooked_app;' from pg_tables where schemaname='public'
    union all select 'ALTER SEQUENCE public.'||quote_ident(sequencename)||' OWNER TO hooked_app;' from pg_sequences where schemaname='public'
    union all select 'ALTER VIEW public.'||quote_ident(viewname)||' OWNER TO hooked_app;' from pg_views where schemaname='public'
    union all select 'ALTER TYPE public.'||quote_ident(t.typname)||' OWNER TO hooked_app;' from pg_type t join pg_namespace n on n.oid=t.typnamespace where n.nspname='public' and t.typtype='e'" \
    | dc exec -T db psql -q -U hooked -d hooked >/dev/null
  # Données de test et traces du staging : jamais en production
  dc exec -T db psql -q -U hooked -d hooked -c "DELETE FROM lead_tasks; DELETE FROM leads; DELETE FROM users_sessions; DELETE FROM security_events;" >/dev/null 2>&1 || true
  echo "== Médias et preuves privées"
  for v in media proofs; do
    docker volume inspect "hooked-staging_$v" >/dev/null 2>&1 || continue
    docker run --rm -v "hooked-staging_$v:/from:ro" -v "${P}_$v:/to" alpine:3.22 sh -c "rm -rf /to/* && cp -a /from/. /to/ && chown -R 1001:1001 /to"
  done
  dc up -d app
  for i in $(seq 1 60); do health && break; sleep 5; done
  echo "== Contrôle : aucune URL de staging dans les contenus"
  local N; N=$(dc exec -T db sh -c "pg_dump -U hooked -d hooked --data-only | grep -c 'staging\.hookeddigitalagency\.com' || true" | tr -d '[:space:]')
  [ "${N:-0}" = 0 ] && echo "   ✔ aucune" || echo "   ⚠ $N occurrence(s) de staging.hookeddigitalagency.com dans les contenus : à corriger avant la bascule"
  health && echo "✔ Contenus copiés. Étape suivante : bash $0 check"
}

cmd_check() {
  local fail=0 H="https://$DOMAIN"
  r() { curl -sk --resolve "$DOMAIN:443:127.0.0.1" --resolve "www.$DOMAIN:443:127.0.0.1" -o /dev/null -w "%{http_code} %{redirect_url}" "$1"; }
  ok() { echo "   ✔ $1"; }; ko() { echo "   ✘ $1"; fail=1; }
  echo "== Contrôles (via 127.0.0.1 ; certificat valide seulement après la bascule DNS)"
  health && ok "application et base" || ko "healthz"
  [ "$(r "$H/fr" | cut -d' ' -f1)" = 200 ] && ok "/fr répond 200" || ko "/fr"
  [[ "$(r "https://www.$DOMAIN/fr/services")" == "301 https://$DOMAIN/fr/services" || "$(r "https://www.$DOMAIN/fr/services")" == "308 https://$DOMAIN/fr/services" ]] && ok "www → $DOMAIN" || ko "redirection www"
  local HTML; HTML=$(curl -sk --resolve "$DOMAIN:443:127.0.0.1" "$H/fr")
  grep -q "rel=\"canonical\" href=\"https://$DOMAIN/fr\"" <<<"$HTML" && ok "canonical sur le domaine officiel" || ko "canonical"
  grep -qi 'staging\.' <<<"$HTML" && ko "URL de staging dans la page d'accueil" || ok "aucune URL de staging dans l'accueil"
  grep -qi 'name="robots" content="noindex' <<<"$HTML" && echo "   • noindex actif (normal avant go-live)" || echo "   • indexable"
  curl -sk --resolve "$DOMAIN:443:127.0.0.1" "$H/sitemap.xml" | grep -q "<loc>https://$DOMAIN/" && ok "sitemap sur le domaine officiel" || ko "sitemap"
  curl -skI --resolve "$DOMAIN:443:127.0.0.1" "$H/fr" | grep -qi '^content-security-policy:' && ok "CSP appliquée" || ko "CSP"
  curl -skI --resolve "$DOMAIN:443:127.0.0.1" "$H/fr" | grep -qi '^x-robots-tag' && ko "en-tête X-Robots-Tag présent (réservé au staging)" || ok "pas d'en-tête noindex de staging"
  [ -n "$(ls -t "$BK"/db-*.dump 2>/dev/null | head -1)" ] && ok "sauvegarde de production présente" || echo "   • aucune sauvegarde de production encore (cron à activer : bash $0 status)"
  echo "== DNS public actuel (lecture seule)"
  for h in "$DOMAIN" "www.$DOMAIN"; do echo "   $h → $(getent ahostsv4 "$h" | awk 'NR==1{print $1}') (VPS : $(curl -s -4 -m 5 https://api.ipify.org || echo ?))"; done
  [ $fail = 0 ] && echo "✔ Contrôles techniques OK" || { echo "✘ Contrôles en échec"; exit 1; }
}

cmd_golive() {
  echo "Activation de l'indexation sur https://$DOMAIN. À faire seulement après la bascule DNS et l'accord écrit."
  read -r -p "Tapez METTRE EN PRODUCTION pour confirmer : " ok; [ "$ok" = "METTRE EN PRODUCTION" ] || exit 1
  [ "$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}')" = "$(curl -s -4 -m 5 https://api.ipify.org)" ] || { echo "✘ le DNS de $DOMAIN ne pointe pas encore vers ce serveur"; exit 1; }
  dc exec -T db pg_dump -U hooked -d hooked -Fc > "$BK/avant-go-live-$(date +%Y%m%d-%H%M).dump"
  echo "== Certificat HTTPS Let's Encrypt (demandé maintenant que le DNS pointe vers ce serveur)"
  write_ovr yes; dc up -d app
  for i in $(seq 1 36); do curl -fsS -o /dev/null "https://$DOMAIN/fr" && curl -fsS -o /dev/null "https://www.$DOMAIN/fr" && break; sleep 5; done
  curl -fsS -o /dev/null "https://$DOMAIN/fr" || { echo "✘ certificat pas encore délivré : relancez go-live dans quelques minutes (indexation non activée)"; exit 1; }
  echo "   ✔ certificat valide pour $DOMAIN et www.$DOMAIN"
  setenv SITE_INDEXABLE true
  dc up -d app
  for i in $(seq 1 60); do health && break; sleep 5; done
  # Le proxy peut répondre 503 quelques secondes après le redémarrage : on réessaie au lieu d'interrompre go-live
  for i in $(seq 1 24); do curl -fsS -o /dev/null "https://$DOMAIN/robots.txt" 2>/dev/null && break; sleep 5; done
  curl -fsS "https://$DOMAIN/robots.txt" | head -5 || echo "   ⚠ robots.txt pas encore joignable via HTTPS : vérifier avec bash $0 check"
  sed -e "s/staging/production/g" -e "s/^15 3 /25 3 /" -e "s/^45 3 /55 3 /" -e "s/^30 4 /0 5 /" /etc/cron.d/hooked-staging > /etc/cron.d/hooked-production 2>/dev/null && chmod 644 /etc/cron.d/hooked-production || true
  echo "✔ Production en ligne et indexable. Sauvegardes et surveillance de production planifiées."
}

cmd_update() {
  [ -f "$APP/.env.production" ] || { echo "✘ production absente : bash $0 prepare"; exit 1; }
  local REV PREV NEW; REV=$(git -C "$STG" rev-parse HEAD); PREV=$(grep -E '^APP_VERSION=' "$APP/.env.production" | cut -d= -f2)
  NEW=$(git -C "$STG" rev-parse --short HEAD)
  [ "$NEW" = "$PREV" ] && { echo "= déjà en version $NEW"; exit 0; }
  echo "== 1/4 Sauvegarde de la base de production"
  dc exec -T db pg_dump -U hooked -d hooked -Fc > "$BK/avant-update-$NEW-$(date +%Y%m%d-%H%M).dump"
  echo "== 2/4 Code : $PREV → $NEW (commit validé en staging)"
  git -C "$APP" fetch -q origin && git -C "$APP" checkout -q "$REV"
  setenv APP_VERSION "$NEW"
  echo "== 3/4 Construction et redémarrage (migrations appliquées au démarrage)"
  if ! dc up -d --build app; then echo "✘ build en échec : retour à $PREV"; setenv APP_VERSION "$PREV"; git -C "$APP" checkout -q "$PREV"; dc up -d --no-build app; exit 1; fi
  for i in $(seq 1 60); do health && break; sleep 5; done
  if ! health; then
    echo "✘ l'application ne répond pas : retour automatique à $PREV"; dc logs --tail=40 app
    setenv APP_VERSION "$PREV"; git -C "$APP" checkout -q "$PREV"; dc up -d --no-build app; exit 1
  fi
  echo "== 4/4 Contrôles publics : 200 final, redirections vers le même domaine, délais bornés (3 min au plus par URL)"
  local KO=0 res code dest
  for u in / /fr /en /ar /robots.txt /llms.txt /sitemap.xml; do
    for i in $(seq 1 36); do
      res=$(curl -sS -o /dev/null -L --max-redirs 5 --proto =https --connect-timeout 5 --max-time 20 -w '%{http_code} %{url_effective}' "https://$DOMAIN$u" 2>/dev/null) || res="000 -"
      code=${res%% *}; dest=${res#* }
      [ "$code" = 200 ] && [[ "$dest" == "https://$DOMAIN/"* ]] && break; sleep 5
    done
    printf '   %s %s → %s\n' "$code" "$u" "${dest#https://$DOMAIN}"
    [ "$code" = 200 ] && [[ "$dest" == "https://$DOMAIN/"* ]] || KO=1
  done
  if [ $KO = 1 ]; then
    echo "✘ contrôles publics en échec après 3 min : retour automatique à $PREV (base sauvegardée dans $BK)"
    setenv APP_VERSION "$PREV"; git -C "$APP" checkout -q "$PREV"; dc up -d --no-build app; exit 1
  fi
  echo "✔ Production à jour : $NEW (retour arrière : bash $0 rollback)"
}

cmd_rollback() {
  local CUR PREV; CUR=$(grep -E '^APP_VERSION=' "$APP/.env.production" | cut -d= -f2)
  PREV=$(docker images "hooked-production-app" --format '{{.Tag}}' | grep -v "^$CUR$" | grep -v latest | head -1)
  [ -n "$PREV" ] || { echo "✘ aucune image précédente"; exit 1; }
  echo "Retour de $CUR à $PREV (données inchangées)."
  setenv APP_VERSION "$PREV"; dc up -d --no-build app
  for i in $(seq 1 60); do health && break; sleep 5; done; health && echo "✔ rollback effectué"
}


# Hooked OS sur os.$DOMAIN : routeur HTTPS (certificat Let's Encrypt) ajouté aux étiquettes Traefik, sans reconstruction.
cmd_admin_domain() {
  live || { echo "✘ site pas encore en ligne : le routeur os.$DOMAIN est créé par go-live"; exit 1; }
  getent hosts "os.$DOMAIN" >/dev/null || { echo "✘ os.$DOMAIN ne résout pas (enregistrement DNS A manquant)"; exit 1; }
  cp "$OVR" "$OVR.avant-admin-domain"
  write_ovr yes; setenv ADMIN_HOST "os.$DOMAIN"; dc up -d --no-build app
  for i in $(seq 1 60); do health && break; sleep 5; done
  health || { echo "✘ application injoignable : étiquettes précédentes restaurées"; cp "$OVR.avant-admin-domain" "$OVR"; dc up -d --no-build app; exit 1; }
  for i in $(seq 1 24); do curl -fsS -o /dev/null "https://os.$DOMAIN/login" && break; sleep 5; done
  printf '   %s https://os.%s/login\n' "$(curl -s -o /dev/null -w '%{http_code}' "https://os.$DOMAIN/login")" "$DOMAIN"
}

# Anciennes URL /admin du domaine public → os.$DOMAIN (on | off). Redirection temporaire (307) : réversible.
cmd_admin_redirect() {
  case "${1:-}" in on) setenv ADMIN_REDIRECT true ;; off) setenv ADMIN_REDIRECT false ;; *) echo "usage : $0 admin-redirect on|off"; exit 1 ;; esac
  dc up -d --no-build app
  for i in $(seq 1 60); do health && break; sleep 5; done
  printf '   %s https://%s/admin → %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "https://$DOMAIN/admin")" "$DOMAIN" "$(curl -s -o /dev/null -w '%{redirect_url}' "https://$DOMAIN/admin")"
}
cmd_status() { dc ps; echo "version : $(grep -E '^APP_VERSION=' "$APP/.env.production" | cut -d= -f2) · indexable : $(grep -E '^SITE_INDEXABLE=' "$APP/.env.production" | cut -d= -f2)"; }

case "${1:-}" in prepare) cmd_prepare ;; sync) cmd_sync ;; check) cmd_check ;; go-live) cmd_golive ;; update) cmd_update ;; rollback) cmd_rollback ;; status) cmd_status ;; admin-domain) cmd_admin_domain ;; admin-redirect) cmd_admin_redirect "${2:-}" ;; *) sed -n 2,19p "$0" | sed 's/^# \{0,1\}//'; exit 1 ;; esac
