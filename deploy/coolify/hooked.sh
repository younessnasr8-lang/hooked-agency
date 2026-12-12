#!/usr/bin/env bash
# hooked — outil d'exploitation Hooked Agency sur un serveur Coolify (root). Aucun secret n'est affiché ni journalisé,
# sauf l'URL de base de données de « init-db », affichée une seule fois pour être collée dans Coolify.
#
#   hooked configure                        identifiants Coolify des ressources (UUID visibles dans les URL Coolify)
#   hooked init-db <env>                    crée le compte PostgreSQL applicatif « hooked_app » (sans privilège)
#   hooked import <env> <dossier>           premier chargement : db.dump + media.tgz + SHA256SUMS (export de développement)
#   hooked admin-password <env>             mot de passe d'un compte Hooked OS (saisie masquée, 2FA à réenrôler)
#   hooked backup <env>                     sauvegarde base + médias (+ copie externe chiffrée si rclone est configuré)
#   hooked restore <env> <db.dump> [media]  restauration (demande « RESTAURER », sauvegarde de sécurité avant)
#   hooked restore-test <env> [--offsite]   restauration chronométrée dans une base temporaire, sans toucher au site
#   hooked verify <env>                     contrôles bloquants (tableau à copier dans la conversation)
#   hooked scan <env>                       Trivy (image), OWASP ZAP passif, en-têtes HTTP
#   hooked status                           état rapide des deux environnements
#   hooked load staging                     test de charge contrôlé (k6, 20 utilisateurs, 2 min, staging uniquement)
#   hooked ssh-lockdown                     clés SSH uniquement, retour arrière automatique en 10 min sans confirmation
#   hooked ssh-confirm                      à lancer DEPUIS VOTRE ORDINATEUR par SSH : confirme et garde le réglage
# <env> : staging | production
set -uo pipefail
CONF=/etc/hooked/hooked.conf
BK_ROOT=/data/hooked-backups
SEC_ROOT=/data/hooked-security
TRIVY=aquasec/trivy:0.69.3@sha256:bcc376de8d77cfe086a917230e818dc9f8528e3c852f7b1aff648949b6258d1c
umask 077
die() { echo "✘ $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || die "à lancer en root"
[ -f "$CONF" ] && . "$CONF"

envcheck() { case "${1:-}" in staging|production) ;; *) die "environnement attendu : staging | production" ;; esac; }
up() { echo "$1" | tr a-z A-Z; }
appuuid() { local v; v="$(up "$1")_APP"; echo "${!v:-}"; }
dbuuid() { local v; v="$(up "$1")_DB"; echo "${!v:-}"; }
domain() { local v; v="$(up "$1")_DOMAIN"; echo "${!v:-}"; }
appc() { local u; u=$(appuuid "$1"); [ -n "$u" ] || die "UUID de l'application $1 inconnu : hooked configure"; docker ps --filter "name=^${u}" --format '{{.Names}}' | head -1; }
dbc() { local u; u=$(dbuuid "$1"); [ -n "$u" ] || die "UUID de la base $1 inconnu : hooked configure"; docker ps --filter "name=^${u}" --format '{{.Names}}' | head -1; }
dbenv() { docker exec "$1" printenv "$2" 2>/dev/null; }
psqlc() { local c=$1; shift; docker exec -i "$c" sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" "$@"' psql "$@"; }

cmd_configure() {
  mkdir -p /etc/hooked && chmod 700 /etc/hooked
  echo "Les UUID figurent dans l'adresse de chaque ressource Coolify (…/application/<UUID> et …/database/<UUID>)."
  for e in staging production; do
    local E; E=$(up $e)
    local a d dom
    read -rp "UUID de l'application $e [$(appuuid $e)] : " a; a=${a:-$(appuuid $e)}
    read -rp "UUID de la base PostgreSQL $e [$(dbuuid $e)] : " d; d=${d:-$(dbuuid $e)}
    dom=$(domain $e); [ -n "$dom" ] || dom=$([ $e = production ] && echo hookeddigitalagency.com || echo staging.hookeddigitalagency.com)
    read -rp "Domaine $e [$dom] : " x; dom=${x:-$dom}
    printf '%s_APP=%s\n%s_DB=%s\n%s_DOMAIN=%s\n' "$E" "$a" "$E" "$d" "$E" "$dom"
  done > "$CONF.new" && mv "$CONF.new" "$CONF" && chmod 600 "$CONF"
  echo "✔ $CONF enregistré."
}

cmd_init_db() {
  envcheck "$1"; local c; c=$(dbc "$1"); [ -n "$c" ] || die "base $1 arrêtée"
  local DB; DB=$(dbenv "$c" POSTGRES_DB); [ -n "$DB" ] || DB=postgres
  local PW; PW=$(openssl rand -hex 24)
  local EXISTS; EXISTS=$(psqlc "$c" -d "$DB" -tAc "select 1 from pg_roles where rolname='hooked_app'")
  if [ "$EXISTS" = 1 ] && [ "${2:-}" != --rotate ]; then die "hooked_app existe déjà (hooked init-db $1 --rotate pour changer son mot de passe)"; fi
  psqlc "$c" -d "$DB" -q -v pw="$PW" -v db="$DB" <<'SQL'
SELECT 'CREATE ROLE hooked_app LOGIN' WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'hooked_app')\gexec
ALTER ROLE hooked_app WITH LOGIN PASSWORD :'pw' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS CONNECTION LIMIT 50;
ALTER DATABASE :"db" OWNER TO hooked_app;
ALTER SCHEMA public OWNER TO hooked_app;
REVOKE ALL ON DATABASE :"db" FROM PUBLIC;
GRANT CONNECT ON DATABASE :"db" TO hooked_app;
ALTER ROLE hooked_app SET statement_timeout = '60s';
ALTER ROLE hooked_app SET idle_in_transaction_session_timeout = '120s';
SQL
  own_to_app "$c" "$DB"
  echo
  echo "Copiez cette valeur dans Coolify → application $1 → Environment Variables → DATABASE_URL (cocher « Is Literal » si proposé),"
  echo "puis effacez l'écran (commande clear). Elle n'est enregistrée nulle part ailleurs :"
  echo
  echo "postgres://hooked_app:${PW}@$(dbuuid "$1"):5432/${DB}"
  echo
}

cmd_backup() {
  envcheck "$1"; local e=$1 c a dest stamp DB U
  c=$(dbc "$e"); [ -n "$c" ] || die "base $e arrêtée"
  a=""; [ -n "$(appuuid "$e")" ] && a=$(appc "$e"); dest=$BK_ROOT/$e; stamp=$(date +%F-%H%M); mkdir -p "$dest"
  DB=$(dbenv "$c" POSTGRES_DB); U=$(dbenv "$c" POSTGRES_USER)
  docker exec "$c" pg_dump -U "$U" -d "${DB:-postgres}" -Fc > "$dest/.db-$stamp.partial" || { rm -f "$dest/.db-$stamp.partial"; die "pg_dump a échoué"; }
  docker exec -i "$c" pg_restore --list < "$dest/.db-$stamp.partial" >/dev/null || { rm -f "$dest/.db-$stamp.partial"; die "sauvegarde illisible"; }
  mv "$dest/.db-$stamp.partial" "$dest/db-$stamp.dump"
  local vol=""
  [ -n "$a" ] && vol=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/app/media"}}{{.Name}}{{end}}{{end}}' "$a")
  if [ -n "$vol" ]; then docker run --rm -v "$vol:/media:ro" -v "$dest:/out" alpine:3.22 tar czf "/out/media-$stamp.tgz" -C /media .
  else echo "⚠ volume /app/media introuvable : médias non sauvegardés (stockage persistant à déclarer dans Coolify)"; : > "$dest/media-$stamp.tgz"; fi
  ( cd "$dest" && sha256sum "db-$stamp.dump" "media-$stamp.tgz" > "SHA256SUMS-$stamp" )
  find "$dest" -maxdepth 1 -type f \( -name 'db-*' -o -name 'media-*' -o -name 'SHA256SUMS-*' \) -mtime +14 -delete
  local off='non configuré'
  if command -v rclone >/dev/null && rclone listremotes 2>/dev/null | grep -q '^hooked-offsite:'; then
    rclone copy "$dest" "hooked-offsite:$e" --include "*-$stamp*" --transfers 2 --checksum --log-level ERROR \
      && rclone delete "hooked-offsite:$e" --min-age 30d --log-level ERROR && off=ok || off=échec
  fi
  printf '{"status":"ok","last":"%s","database":"db-%s.dump","size":"%s","retentionDays":14,"offsite":"%s"}\n' "$(date -Is)" "$stamp" "$(du -h "$dest/db-$stamp.dump" | cut -f1)" "$off" > "$dest/status.json"
  chmod 644 "$dest/status.json"
  echo "$(date -Is) OK $e : db-$stamp.dump ($(du -h "$dest/db-$stamp.dump" | cut -f1)), médias, copie externe : $off"
}

# Tables, séquences, vues et types énumérés du schéma public → propriétaire hooked_app (migrations possibles,
# aucun privilège de super-utilisateur). Les extensions restent au super-utilisateur.
own_to_app() {
  psqlc "$1" -d "$2" -tAc "select 'ALTER TABLE public.'||quote_ident(tablename)||' OWNER TO hooked_app;' from pg_tables where schemaname='public'
    union all select 'ALTER SEQUENCE public.'||quote_ident(sequencename)||' OWNER TO hooked_app;' from pg_sequences where schemaname='public'
    union all select 'ALTER VIEW public.'||quote_ident(viewname)||' OWNER TO hooked_app;' from pg_views where schemaname='public'
    union all select 'ALTER TYPE public.'||quote_ident(t.typname)||' OWNER TO hooked_app;' from pg_type t join pg_namespace n on n.oid=t.typnamespace where n.nspname='public' and t.typtype='e'" \
    | psqlc "$1" -d "$2" -q >/dev/null
}
restore_into() { # $1 conteneur db, $2 base cible, $3 fichier dump — restauré par le super-utilisateur, puis cédé à hooked_app
  local U; U=$(dbenv "$1" POSTGRES_USER)
  docker exec -i "$1" pg_restore -U "$U" -d "$2" --clean --if-exists --no-owner --exit-on-error < "$3" && own_to_app "$1" "$2"
}

cmd_restore() {
  envcheck "$1"; local e=$1 dump=${2:-} media=${3:-} c a DB
  [ -f "$dump" ] || die "fichier introuvable : $dump"
  c=$(dbc "$e"); [ -n "$c" ] || die "base $e arrêtée"; a=""; [ -n "$(appuuid "$e")" ] && a=$(appc "$e"); DB=$(dbenv "$c" POSTGRES_DB); DB=${DB:-postgres}
  local sums; sums="$(dirname "$dump")/SHA256SUMS"; ls "$(dirname "$dump")"/SHA256SUMS* >/dev/null 2>&1 && \
    { (cd "$(dirname "$dump")" && cat SHA256SUMS* | grep -E " ($(basename "$dump")|$(basename "${media:-none}"))$" | sha256sum -c --quiet) || die "empreintes SHA-256 incorrectes"; }
  read -rp "Restaurer $(basename "$dump") sur $e (le contenu actuel sera remplacé). Tapez RESTAURER : " ok; [ "$ok" = RESTAURER ] || die "annulé"
  psqlc "$c" -d "$DB" -tAc "select 1 from pg_roles where rolname='hooked_app'" | grep -q 1 || die "lancer d'abord : hooked init-db $e"
  [ -n "$a" ] && { echo "Sauvegarde de sécurité…"; cmd_backup "$e" >/dev/null || true; docker stop "$a" >/dev/null; }
  restore_into "$c" "$DB" "$dump" || { [ -n "$a" ] && docker start "$a" >/dev/null; die "restauration interrompue (sauvegarde de sécurité dans $BK_ROOT/$e)"; }
  if [ -n "$media" ] && [ -s "$media" ] && [ -n "$a" ]; then
    local vol; vol=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/app/media"}}{{.Name}}{{end}}{{end}}' "$a")
    [ -n "$vol" ] && docker run --rm -v "$vol:/media" -v "$(cd "$(dirname "$media")" && pwd):/in:ro" alpine:3.22 sh -c "tar xzf /in/$(basename "$media") -C /media && chown -R 1001:1001 /media"
  fi
  [ -n "$a" ] && docker start "$a" >/dev/null
  echo "✔ Restauration terminée. Contrôle : hooked verify $e"
}

cmd_import() {
  envcheck "$1"; local dir=${2:-}; [ -f "$dir/db.dump" ] || die "db.dump introuvable dans $dir"
  (cd "$dir" && sha256sum -c --quiet SHA256SUMS) || die "empreintes SHA-256 incorrectes"
  cmd_restore "$1" "$dir/db.dump" "$dir/media.tgz"
}

cmd_admin_password() { envcheck "$1"; local a; a=$(appc "$1"); [ -n "$a" ] || die "application $1 arrêtée"; docker exec -it "$a" node /app/ops/set-admin-password.mjs; }

cmd_restore_test() {
  envcheck "$1"; local e=$1 c DB T0 T1 T2 tmp dump stamp src=local
  c=$(dbc "$e"); DB=$(dbenv "$c" POSTGRES_DB); DB=${DB:-postgres}; tmp=$(mktemp -d); T0=$(date +%s)
  if [ "${2:-}" = --offsite ]; then
    local n; n=$(rclone lsf "hooked-offsite:$e" --files-only --include 'db-*.dump' | sort | tail -1); [ -n "$n" ] || die "aucune copie externe"
    stamp=${n#db-}; stamp=${stamp%.dump}; rclone copy "hooked-offsite:$e/$n" "$tmp/" && rclone copy "hooked-offsite:$e/SHA256SUMS-$stamp" "$tmp/"; src=offsite
  else
    n=$(ls -1t "$BK_ROOT/$e"/db-*.dump | head -1); stamp=$(basename "$n" .dump); stamp=${stamp#db-}
    cp "$n" "$BK_ROOT/$e/SHA256SUMS-$stamp" "$tmp/"
  fi
  dump=$tmp/db-$stamp.dump
  (cd "$tmp" && grep " db-$stamp.dump" "SHA256SUMS-$stamp" | sha256sum -c --quiet) || die "empreinte incorrecte"
  T1=$(date +%s)
  psqlc "$c" -d "$DB" -qc "DROP DATABASE IF EXISTS hooked_restoretest" && psqlc "$c" -d "$DB" -qc "CREATE DATABASE hooked_restoretest"
  local U; U=$(dbenv "$c" POSTGRES_USER)
  docker exec -i "$c" pg_restore -U "$U" -d hooked_restoretest --no-owner --exit-on-error < "$dump" || die "restauration de test échouée"
  T2=$(date +%s)
  local res=ok counts="" t a b
  for t in services cities sectors pages posts keywords leads users media; do
    a=$(psqlc "$c" -d "$DB" -tAc "select count(*) from $t" 2>/dev/null || echo NA); b=$(psqlc "$c" -d hooked_restoretest -tAc "select count(*) from $t" 2>/dev/null || echo NA)
    counts="$counts\"$t\":[\"$a\",\"$b\"],"; [ "$b" = NA ] && res=fail
  done
  psqlc "$c" -d "$DB" -qc "DROP DATABASE hooked_restoretest"; rm -rf "$tmp"
  printf '{"date":"%s","environment":"%s","source":"%s","dump":"db-%s.dump","result":"%s","fetchSeconds":%d,"restoreSeconds":%d,"totalSeconds":%d,"counts":{%s}}\n' \
    "$(date -Is)" "$e" "$src" "$stamp" "$res" $((T1-T0)) $((T2-T1)) $(( $(date +%s)-T0 )) "${counts%,}" | tee "$BK_ROOT/$e/restore-test-$src.json"
  [ "$res" = ok ]
}

row() { local i='✅'; [ "$1" = warn ] && i='⚠️'; [ "$1" = fail ] && i='⛔'; [ "$1" = fail ] && [ "$2" = B ] && FAIL=1; printf '| %s | %s | %s | %s |\n' "$i" "$([ "$2" = B ] && echo oui || echo non)" "$3" "$4"; }

cmd_verify() {
  envcheck "$1"; local e=$1 D a c; D=$(domain "$e"); FAIL=0
  a=$(appc "$e"); c=$(dbc "$e")
  echo "## Vérification serveur Coolify — $e ($D) — $(date -Is)"; echo
  echo '| État | Bloquant | Contrôle | Détail |'; echo '|---|---|---|---|'
  local S; S=$(sshd -T 2>/dev/null)
  [ "$(echo "$S" | awk '/^passwordauthentication/{print $2}')" = no ] && row ok B "SSH : mots de passe refusés" "clés uniquement" || row fail B "SSH : mots de passe refusés" "PasswordAuthentication actif"
  case "$(echo "$S" | awk '/^permitrootlogin/{print $2}')" in
    prohibit-password|without-password) row ok B "SSH root par clé uniquement" "exigence Coolify (connexion au serveur localhost) ; port 22 à limiter dans le pare-feu Hostinger" ;;
    no) row warn B "SSH root" "désactivé : Coolify ne peut plus gérer le serveur" ;;
    *) row fail B "SSH root par clé uniquement" "root accepté avec mot de passe" ;;
  esac
  fail2ban-client status sshd >/dev/null 2>&1 && row ok B "Fail2ban (SSH)" "jail sshd active" || row fail B "Fail2ban (SSH)" "absent"
  systemctl is-enabled unattended-upgrades >/dev/null 2>&1 && row ok - "Mises à jour de sécurité automatiques" "actives" || row warn - "Mises à jour de sécurité automatiques" "inactives"
  local pub; pub=$(docker ps --format '{{.Names}} {{.Ports}}' | grep -E '0\.0\.0\.0:(5432|6379|3000)->' || true)
  [ -z "$pub" ] && row ok B "Base, cache, application non publiés" "aucun port interne publié" || row fail B "Base, cache, application non publiés" "$pub"
  row warn B "Pare-feu Hostinger (Docker contourne UFW)" "à vérifier depuis votre ordinateur : 22 (votre IP), 80, 443 ouverts ; 8000, 6001, 6002 fermés"
  if [ -n "$a" ]; then
    local U CAP SO MEM; U=$(docker inspect -f '{{.Config.User}}' "$a"); CAP=$(docker inspect -f '{{.HostConfig.CapDrop}}' "$a"); SO=$(docker inspect -f '{{.HostConfig.SecurityOpt}}' "$a"); MEM=$(docker inspect -f '{{.HostConfig.Memory}}' "$a")
    { [ -n "$U" ] && [ "$U" != root ] && [ "$U" != 0 ]; } && row ok B "Application non-root" "utilisateur $U" || row fail B "Application non-root" "utilisateur « ${U:-root} »"
    echo "$CAP" | grep -qi all && echo "$SO" | grep -q no-new-privileges && row ok B "Conteneur durci" "capacités retirées, no-new-privileges" || row fail B "Conteneur durci" "Custom Docker Options : --cap-drop=ALL --security-opt=no-new-privileges=true (actuel : $CAP $SO)"
    [ "$MEM" != 0 ] && row ok B "Limite mémoire" "$((MEM/1048576)) Mo" || row fail B "Limite mémoire" "aucune (Resource Limits dans Coolify)"
    local DBU; DBU=$(docker exec "$a" printenv DATABASE_URL 2>/dev/null | sed -E 's#^postgres(ql)?://([^:]+):.*#\2#')
    local P; P=$([ -n "$c" ] && psqlc "$c" -d "$(dbenv "$c" POSTGRES_DB)" -tAc "select rolsuper::text||'/'||rolcreatedb::text||'/'||rolcreaterole::text from pg_roles where rolname='hooked_app'" | tr -d '[:space:]')
    [ "$DBU" = hooked_app ] && [ "$P" = false/false/false ] && row ok B "Compte PostgreSQL applicatif sans privilège" "hooked_app" || row fail B "Compte PostgreSQL applicatif sans privilège" "connecté en « $DBU », droits $P (hooked init-db $e)"
    [ "$(docker exec "$a" printenv ADMIN_2FA_REQUIRED)" != false ] && row ok B "2FA administrateurs obligatoire" "active" || row fail B "2FA administrateurs obligatoire" "désactivée"
    [ "$e" = staging ] && { [ "$(docker exec "$a" printenv SITE_INDEXABLE)" != true ] && row ok B "Staging non indexable" "SITE_INDEXABLE≠true" || row fail B "Staging non indexable" "SITE_INDEXABLE=true"; }
    docker exec "$a" wget -qO- http://127.0.0.1:3000/healthz >/dev/null 2>&1 && row ok B "Application en bonne santé" "/healthz" || row fail B "Application en bonne santé" "/healthz ne répond pas"
  else row fail B "Application" "aucun conteneur en cours"; fi
  local H H0; H0=$(curl -sS -I --max-time 15 "https://$D/fr" 2>/dev/null | tr -d '\r')
  H=$H0
  if [ "$e" = staging ] && [ -t 0 ]; then local p; read -rsp "Mot de passe d'accès au staging (non affiché, Entrée pour ignorer) : " p; echo >&2; [ -n "$p" ] && H=$(curl -sS -I --max-time 15 -u "${STAGING_USER:-hooked}:$p" "https://$D/fr" 2>/dev/null | tr -d '\r'); unset p; fi
  if [ -n "$H" ]; then
    echo "$H" | grep -qi '^strict-transport-security: .*max-age=[1-9]' && row ok B "HSTS" "présent" || row fail B "HSTS" "absent"
    if echo "$H" | grep -qi '^content-security-policy:'; then row ok B "CSP" "appliquée"; elif echo "$H" | grep -qi '^content-security-policy-report-only:'; then row "$([ "$e" = production ] && echo fail || echo warn)" B "CSP" "report-only"; else row fail B "CSP" "absente"; fi
    [ "$e" = staging ] && { echo "$H0" | grep -q '^HTTP/[0-9.]* 401' && row ok B "Staging protégé par mot de passe" "401 sans identifiants" || row fail B "Staging protégé par mot de passe" "accessible sans mot de passe"; }
    local END; END=$(echo | openssl s_client -servername "$D" -connect "$D:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
    [ -n "$END" ] && { local j=$(( ($(date -d "$END" +%s)-$(date +%s))/86400 )); [ $j -gt 14 ] && row ok B "Certificat TLS" "valide $j jours" || row fail B "Certificat TLS" "expire dans $j jours"; }
  else row fail B "HTTPS" "https://$D injoignable"; fi
  local L; L=$(ls -1t "$BK_ROOT/$e"/db-*.dump 2>/dev/null | head -1)
  if [ -n "$L" ]; then local h=$(( ($(date +%s)-$(stat -c %Y "$L"))/3600 )); [ $h -le 26 ] && row ok B "Sauvegarde quotidienne" "$(basename "$L") il y a $h h" || row fail B "Sauvegarde quotidienne" "il y a $h h"
    local s; s=$(basename "$L" .dump); s=${s#db-}; (cd "$BK_ROOT/$e" && sha256sum -c --quiet "SHA256SUMS-$s" >/dev/null 2>&1) && row ok B "Intégrité de la sauvegarde" "SHA-256 vérifié" || row fail B "Intégrité de la sauvegarde" "empreinte incorrecte"
  else row fail B "Sauvegarde quotidienne" "aucune"; fi
  [ -f /etc/cron.d/hooked ] && row ok B "Planification des sauvegardes" "cron quotidien" || row fail B "Planification des sauvegardes" "cron absent"
  grep -q '"offsite":"ok"' "$BK_ROOT/$e/status.json" 2>/dev/null && row ok B "Copie externe chiffrée" "dernière sauvegarde copiée" || row fail B "Copie externe chiffrée" "non configurée ou en échec"
  local r; for r in local offsite; do local f=$BK_ROOT/$e/restore-test-$r.json
    [ -f "$f" ] && grep -q '"result":"ok"' "$f" && [ $(( ($(date +%s)-$(stat -c %Y "$f"))/86400 )) -le 35 ] && row ok B "Restauration testée ($r)" "$(grep -o '"totalSeconds":[0-9]*' "$f")" || row fail B "Restauration testée ($r)" "hooked restore-test $e$([ $r = offsite ] && echo ' --offsite')"; done
  local sum; sum=$(ls -1t "$SEC_ROOT/$e"/*/summary.json 2>/dev/null | head -1)
  [ -n "$sum" ] && grep -q '"blocking":0' "$sum" && row ok B "Tests de sécurité (Trivy, ZAP, en-têtes)" "0 bloquant" || row fail B "Tests de sécurité (Trivy, ZAP, en-têtes)" "$([ -n "$sum" ] && cat "$sum" || echo "hooked scan $e")"
  echo; [ "$FAIL" = 0 ] && echo "**Aucun contrôle bloquant en échec sur ce serveur.**" || echo "**Au moins un contrôle bloquant en échec — NO-GO.**"
  echo "_Hors serveur : dépôt privé, pare-feu Hostinger (test depuis votre ordinateur), CNDP._"
  return $FAIL
}

cmd_scan() {
  envcheck "$1"; local e=$1 D a img out tar
  [ "$e" = production ] && [ "${ALLOW_PROD:-0}" != 1 ] && die "production : ALLOW_PROD=1 hooked scan production (passif uniquement)"
  D=$(domain "$e"); a=$(appc "$e"); [ -n "$a" ] || die "application $e arrêtée"
  out=$SEC_ROOT/$e/$(date +%F-%H%M); mkdir -p "$out"; img=$(docker inspect -f '{{.Config.Image}}' "$a")
  local auth=""; if [ "$e" = staging ]; then local p; read -rsp "Mot de passe d'accès au staging (non affiché) : " p; echo; auth=$(printf '%s:%s' "${STAGING_USER:-hooked}" "$p" | base64 -w0); unset p; fi
  echo "== Trivy : $img"; tar=$(mktemp -d); docker save "$img" -o "$tar/i.tar"
  docker run --rm -v "$tar/i.tar:/i.tar:ro" -v "$out:/out" "$TRIVY" image --input /i.tar --scanners vuln,secret --severity HIGH,CRITICAL --ignore-unfixed --format json --output /out/trivy-image.json --quiet || true
  rm -rf "$tar"
  local TH TC; TH=$(grep -o '"Severity": *"HIGH"' "$out/trivy-image.json" 2>/dev/null | wc -l); TC=$(grep -o '"Severity": *"CRITICAL"' "$out/trivy-image.json" 2>/dev/null | wc -l)
  echo "== ZAP baseline (passif) : https://$D"; chmod 777 "$out"; local zenv; zenv=$(mktemp)
  [ -n "$auth" ] && printf 'ZAP_AUTH_HEADER=Authorization\nZAP_AUTH_HEADER_VALUE=Basic %s\nZAP_AUTH_HEADER_SITE=%s\n' "$auth" "$D" > "$zenv"
  docker run --rm --env-file "$zenv" -v "$out:/zap/wrk:rw" ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t "https://$D/fr" -m 5 -J zap.json -r zap.html -I > "$out/zap.log" 2>&1 || true
  rm -f "$zenv"; chmod 750 "$out"
  local ZH ZM; ZH=$(grep -o '"riskcode": *"3"' "$out/zap.json" 2>/dev/null | wc -l); ZM=$(grep -o '"riskcode": *"2"' "$out/zap.json" 2>/dev/null | wc -l)
  local C=(curl -sS -I --max-time 15); [ -n "$auth" ] && C+=(-H "Authorization: Basic $auth")
  local H; H=$("${C[@]}" "https://$D/fr" | tr -d '\r' | tr A-Z a-z); auth=""
  local M=() B; echo "$H" | grep -q '^strict-transport-security:' || M+=(hsts); echo "$H" | grep -qE '^content-security-policy(-report-only)?:' || M+=(csp)
  echo "$H" | grep -q '^x-content-type-options: nosniff' || M+=(nosniff); echo "$H" | grep -qE '^(x-frame-options:|content-security-policy:.*frame-ancestors)' || M+=(clickjacking)
  B=$((TH+TC+ZH+${#M[@]}))
  printf '{"date":"%s","environment":"%s","image":"%s","trivy":{"critical":%d,"high":%d},"zap":{"high":%d,"medium":%d},"headersMissing":"%s","blocking":%d}\n' "$(date -Is)" "$e" "$img" "$TC" "$TH" "$ZH" "$ZM" "${M[*]:-}" "$B" | tee "$out/summary.json"
}

cmd_load() {
  [ "${1:-}" = staging ] || die "test de charge réservé au staging"
  local D; D=$(domain staging); local out=$SEC_ROOT/staging/load-$(date +%F-%H%M); mkdir -p "$out"
  local p; read -rsp "Mot de passe d'accès au staging (non affiché) : " p; echo
  local envf; envf=$(mktemp); printf 'BASE=https://%s\nAUTH=%s\n' "$D" "$(printf '%s:%s' "${STAGING_USER:-hooked}" "$p" | base64 -w0)" > "$envf"; unset p
  cat > "$out/test.js" <<'K6'
import http from 'k6/http'
import { check, sleep } from 'k6'
export const options = {
  stages: [{ duration: '30s', target: 20 }, { duration: '60s', target: 20 }, { duration: '30s', target: 0 }],
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<1500'] },
}
const pages = ['/fr', '/en', '/ar', '/fr/agence-seo', '/fr/agence-marketing-casablanca', '/fr/services', '/fr/contact', '/fr/devis', '/en/services', '/fr/villes']
const params = { headers: { Authorization: `Basic ${__ENV.AUTH}` } }
export default function () {
  const r = http.get(__ENV.BASE + pages[Math.floor(Math.random() * pages.length)], params)
  check(r, { 'pas d\'erreur serveur': (x) => x.status < 500 })
  sleep(1)
}
K6
  local a; a=$(appc staging)
  docker run --rm -i --env-file "$envf" -v "$out:/out" "${K6_IMAGE:-grafana/k6:latest}" run --summary-export=/out/summary.json - < "$out/test.js" | tail -25
  rm -f "$envf"
  echo "Mémoire application pendant/après le test : $(docker stats --no-stream --format '{{.MemUsage}}' "$a")"
  echo "Résumé : $out/summary.json"
}

SSHD_DROPIN=/etc/ssh/sshd_config.d/10-hooked.conf
cmd_ssh_lockdown() {
  grep -q 'hooked-agency-deploy' /root/.ssh/authorized_keys 2>/dev/null || die "votre clé « hooked-agency-deploy » est absente de /root/.ssh/authorized_keys"
  [ -f "$SSHD_DROPIN" ] && cp -p "$SSHD_DROPIN" "$SSHD_DROPIN.bak"
  cat > "$SSHD_DROPIN" <<'SSH'
# Hooked Agency — prioritaire sur 50-cloud-init.conf (ordre alphabétique, première valeur retenue)
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
# Coolify se connecte au serveur en root avec sa clé : « no » le casserait
PermitRootLogin prohibit-password
MaxAuthTries 3
LoginGraceTime 30
X11Forwarding no
AllowAgentForwarding no
ClientAliveInterval 300
ClientAliveCountMax 2
SSH
  sshd -t || { rm -f "$SSHD_DROPIN"; die "configuration SSH invalide : rien n'a été appliqué"; }
  # Filet de sécurité : sans confirmation sous 10 minutes, la configuration est retirée automatiquement
  systemctl stop hooked-ssh-revert.timer hooked-ssh-revert.service >/dev/null 2>&1 || true
  systemd-run --quiet --unit hooked-ssh-revert --on-active=10m /bin/sh -c "rm -f $SSHD_DROPIN; systemctl reload ssh || systemctl restart ssh; logger 'hooked: verrouillage SSH annulé (non confirmé)'"
  systemctl reload ssh 2>/dev/null || systemctl restart ssh
  sshd -T | grep -E '^(passwordauthentication|permitrootlogin|pubkeyauthentication) ' | sed 's/^/   /'
  echo
  echo "Verrouillage appliqué, ANNULÉ AUTOMATIQUEMENT dans 10 minutes sauf confirmation."
  echo "Depuis VOTRE ORDINATEUR (nouvelle fenêtre) : ssh hooked-vps hooked ssh-confirm"
  echo "Gardez ce terminal Hostinger ouvert jusque-là."
}
cmd_ssh_confirm() {
  [ -n "${SSH_CONNECTION:-}" ] || die "à lancer depuis votre ordinateur par SSH (preuve que la clé fonctionne), pas depuis le terminal web"
  systemctl stop hooked-ssh-revert.timer >/dev/null 2>&1 || true
  systemctl list-timers --all 2>/dev/null | grep -q hooked-ssh-revert && die "le retour arrière est encore programmé"
  echo "✔ Connexion par clé confirmée ($(echo "$SSH_CONNECTION" | cut -d' ' -f1)). Mots de passe SSH désactivés définitivement."
}

cmd_status() {
  local e; for e in staging production; do
    printf '%-11s app=%-40s db=%-30s dernière sauvegarde=%s\n' "$e" "$( [ -n "$(appuuid $e)" ] && appc $e || echo '-')" "$( [ -n "$(dbuuid $e)" ] && dbc $e || echo '-')" "$(ls -1t $BK_ROOT/$e/db-*.dump 2>/dev/null | head -1 | xargs -r basename)"
  done
  free -h | sed -n 1,2p; df -h / | tail -1
}

case "${1:-}" in
  configure) cmd_configure ;;
  init-db) shift; cmd_init_db "$@" ;;
  import) shift; cmd_import "$@" ;;
  admin-password) shift; cmd_admin_password "$@" ;;
  backup) shift; cmd_backup "$@" ;;
  restore) shift; cmd_restore "$@" ;;
  restore-test) shift; cmd_restore_test "$@" ;;
  verify) shift; cmd_verify "$@" ;;
  scan) shift; cmd_scan "$@" ;;
  status) cmd_status ;;
  load) shift; cmd_load "$@" ;;
  ssh-lockdown) cmd_ssh_lockdown ;;
  ssh-confirm) cmd_ssh_confirm ;;
  *) sed -n 2,19p "$0" | sed 's/^# \{0,1\}//'; exit 1 ;;
esac
