#!/usr/bin/env bash
# Vérification des contrôles bloquants de mise en production SUR LE SERVEUR (lecture seule, aucun secret affiché).
# Usage (root) : bash deploy/verify-server.sh staging|production [domaine]
#   Staging : le mot de passe d'accès est demandé sans affichage (jamais enregistré)
# Résultat : un tableau ✅ / ⚠️ / ⛔ à copier tel quel dans la conversation ; code de sortie 1 si un contrôle bloquant échoue.
set -uo pipefail
ENVIRONMENT=${1:?staging|production}
case "$ENVIRONMENT" in
  staging)    APP_DIR=/srv/hooked-staging; DOMAIN=${2:-staging.hookeddigitalagency.com} ;;
  production) APP_DIR=/srv/hooked-prod;    DOMAIN=${2:-hookeddigitalagency.com} ;;
  *) echo "staging|production"; exit 2 ;;
esac
PROJECT=hooked-$ENVIRONMENT
ENVF=$APP_DIR/.env.production
BK=/srv/hooked-backups/$ENVIRONMENT
SCANS=/srv/hooked-security/$ENVIRONMENT
FAIL=0
if [ "$ENVIRONMENT" = staging ] && [ -z "${STAGING_BASIC_AUTH:-}" ] && [ -t 0 ]; then
  read -rsp "Mot de passe du staging (utilisateur hooked, non affiché) : " SBP; echo >&2; STAGING_BASIC_AUTH="hooked:$SBP"
fi
row() { # $1 état (ok|warn|fail) $2 bloquant (B|-) $3 contrôle $4 détail
  local icon='✅'; [ "$1" = warn ] && icon='⚠️'; [ "$1" = fail ] && icon='⛔'
  [ "$1" = fail ] && [ "$2" = B ] && FAIL=1
  printf '| %s | %s | %s | %s |\n' "$icon" "$([ "$2" = B ] && echo oui || echo non)" "$3" "$4"
}
envval() { grep -E "^$1=" "$ENVF" 2>/dev/null | tail -1 | cut -d= -f2-; }
dc() { (cd "$APP_DIR" && docker compose -p "$PROJECT" --env-file .env.production "$@"); }

echo "## Vérification serveur — $ENVIRONMENT ($DOMAIN) — $(date -Is)"
echo
echo '| État | Bloquant | Contrôle | Détail |'
echo '|---|---|---|---|'

# --- SSH, pare-feu, protection ---
S=$(sshd -T 2>/dev/null)
[ "$(echo "$S" | awk '/^passwordauthentication/{print $2}')" = no ] && row ok B "SSH par clé uniquement" "PasswordAuthentication no" || row fail B "SSH par clé uniquement" "mots de passe encore acceptés"
case "$(echo "$S" | awk '/^permitrootlogin/{print $2}')" in
  no) row ok B "Connexion root SSH désactivée" "PermitRootLogin no" ;;
  prohibit-password|without-password) row warn B "Connexion root SSH désactivée" "root autorisé par clé : créer un utilisateur sudo puis HARDEN_SSH=1" ;;
  *) row fail B "Connexion root SSH désactivée" "root autorisé avec mot de passe" ;;
esac
if ufw status verbose 2>/dev/null | grep -q "Status: active"; then
  ufw status verbose | grep -q "deny (incoming)" && row ok B "Pare-feu UFW" "actif, entrées refusées par défaut" || row warn B "Pare-feu UFW" "actif mais politique d'entrée à vérifier"
else row fail B "Pare-feu UFW" "inactif (ou pare-feu Hostinger : le vérifier dans le panneau)"; fi
fail2ban-client status sshd >/dev/null 2>&1 && row ok B "Fail2ban (SSH)" "jail sshd active" || row fail B "Fail2ban (SSH)" "jail sshd absente"
systemctl is-enabled unattended-upgrades >/dev/null 2>&1 && row ok - "Mises à jour de sécurité automatiques" "unattended-upgrades actif" || row warn - "Mises à jour de sécurité automatiques" "inactif"
PUB=$(ss -tlnH 2>/dev/null | awk '{print $4}' | grep -E '(^0\.0\.0\.0|^\*|^\[::\]):(5432|6379|5000|3001|3010|3020)$' || true)
[ -z "$PUB" ] && row ok B "Aucun port interne public" "base, cache, application sur 127.0.0.1 ou réseau Docker" || row fail B "Aucun port interne public" "exposé : $(echo $PUB)"

# --- Docker ---
if [ -f /etc/docker/daemon.json ] && grep -q '"no-new-privileges": *true' /etc/docker/daemon.json; then row ok B "Docker durci (démon)" "daemon.json : no-new-privileges, journaux bornés"
else row warn B "Docker durci (démon)" "daemon.json absent ou incomplet (DOCKER_HARDEN=1)"; fi
APPC=$(dc ps -q app 2>/dev/null | head -1)
if [ -n "$APPC" ]; then
  U=$(docker inspect -f '{{.Config.User}}' "$APPC"); CAP=$(docker inspect -f '{{.HostConfig.CapDrop}}' "$APPC"); SO=$(docker inspect -f '{{.HostConfig.SecurityOpt}}' "$APPC"); MEM=$(docker inspect -f '{{.HostConfig.Memory}}' "$APPC")
  if [ -n "$U" ] && [ "$U" != root ] && [ "$U" != 0 ] && echo "$CAP" | grep -q ALL && echo "$SO" | grep -q no-new-privileges && [ "$MEM" != 0 ]; then
    row ok B "Conteneur applicatif durci" "utilisateur $U, capacités retirées, no-new-privileges, mémoire $((MEM/1048576)) Mo"
  else row fail B "Conteneur applicatif durci" "user=$U capdrop=$CAP secopt=$SO mem=$MEM"; fi
  DBU=$(docker exec "$APPC" printenv DATABASE_URL 2>/dev/null | sed -E 's#^postgres(ql)?://([^:]+):.*#\2#')
  SUP=$(dc exec -T db psql -U hooked -d hooked -tAc "select rolsuper::text||'/'||rolcreatedb::text||'/'||rolcreaterole::text from pg_roles where rolname='hooked_app'" 2>/dev/null | tr -d '[:space:]')
  [ "$DBU" = hooked_app ] && [ "$SUP" = "false/false/false" ] && row ok B "Compte applicatif PostgreSQL sans privilège" "application connectée en hooked_app (non super-utilisateur)" || row fail B "Compte applicatif PostgreSQL sans privilège" "utilisateur=$DBU privilèges=$SUP"
else
  row fail B "Conteneur applicatif" "aucun conteneur app en cours"
fi
curl -fs "http://127.0.0.1:$(envval APP_PORT)/healthz" >/dev/null && row ok B "Application en bonne santé" "/healthz répond" || row fail B "Application en bonne santé" "/healthz ne répond pas"

# --- Secrets et configuration ---
if [ -f "$ENVF" ]; then
  P=$(stat -c '%a %U' "$ENVF"); [ "$P" = "600 deploy" ] && row ok B "Fichier de secrets protégé" ".env.production 600 deploy" || row fail B "Fichier de secrets protégé" ".env.production : $P"
  [ "$(envval ADMIN_2FA_REQUIRED)" != false ] && row ok B "2FA administrateurs obligatoire" "ADMIN_2FA_REQUIRED actif" || row fail B "2FA administrateurs obligatoire" "désactivée"
  if [ "$ENVIRONMENT" = staging ]; then [ "$(envval SITE_INDEXABLE)" = false ] && row ok B "Staging non indexable" "SITE_INDEXABLE=false" || row fail B "Staging non indexable" "SITE_INDEXABLE=$(envval SITE_INDEXABLE)"; fi
  OTHER=$([ "$ENVIRONMENT" = staging ] && echo /srv/hooked-prod/.env.production || echo /srv/hooked-staging/.env.production)
  if [ -f "$OTHER" ]; then
    A=$(grep '^PAYLOAD_SECRET=' "$ENVF" | sha256sum); B=$(grep '^PAYLOAD_SECRET=' "$OTHER" | sha256sum)
    [ "$A" != "$B" ] && row ok B "Secrets distincts staging / production" "PAYLOAD_SECRET différent (comparé par empreinte)" || row fail B "Secrets distincts staging / production" "PAYLOAD_SECRET identique"
  fi
  [ "$(envval CSP_ENFORCE)" = true ] && row ok B "CSP appliquée" "CSP_ENFORCE=true" || row "$([ "$ENVIRONMENT" = production ] && echo fail || echo warn)" B "CSP appliquée" "CSP en report-only (à appliquer après 7 jours sans violation au staging)"
else row fail B "Fichier de secrets" "$ENVF absent"; fi

# --- HTTPS et en-têtes ---
# Staging protégé par mot de passe : STAGING_BASIC_AUTH='hooked:motdepasse' bash deploy/verify-server.sh staging
AUTH=(); [ -n "${STAGING_BASIC_AUTH:-}" ] && AUTH=(-u "$STAGING_BASIC_AUTH")
H=$(curl -sS -I --max-time 15 "${AUTH[@]}" "https://$DOMAIN/fr" 2>/dev/null | tr -d '\r')
H0=$(curl -sS -I --max-time 15 "https://$DOMAIN/fr" 2>/dev/null | tr -d '\r')
if [ -n "$H" ]; then
  echo "$H" | grep -qi '^strict-transport-security: .*max-age=[1-9]' && row ok B "HSTS" "$(echo "$H" | grep -i '^strict-transport-security' | cut -d' ' -f2-)" || row fail B "HSTS" "en-tête absent"
  echo "$H" | grep -qi '^content-security-policy:' && row ok B "En-tête CSP" "appliquée" || { echo "$H" | grep -qi '^content-security-policy-report-only:' && row warn B "En-tête CSP" "report-only" || row fail B "En-tête CSP" "absente"; }
  if [ "$ENVIRONMENT" = staging ]; then
    if echo "$H0" | grep -q '^HTTP/[0-9.]* 401' && echo "$H" | grep -qi '^x-robots-tag: .*noindex'; then row ok B "Staging protégé (mot de passe / noindex)" "401 sans mot de passe et X-Robots-Tag noindex"
    else row fail B "Staging protégé (mot de passe / noindex)" "ni mot de passe ni noindex"; fi
  fi
  END=$(echo | openssl s_client -servername "$DOMAIN" -connect "$DOMAIN:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
  if [ -n "$END" ]; then D=$(( ($(date -d "$END" +%s) - $(date +%s)) / 86400 )); [ "$D" -gt 14 ] && row ok B "Certificat TLS" "valide encore $D jours" || row fail B "Certificat TLS" "expire dans $D jours"; fi
else row fail B "HTTPS" "https://$DOMAIN injoignable depuis le serveur"; fi

# --- Sauvegardes ---
LAST=$(ls -1t "$BK"/db-*.dump 2>/dev/null | head -1)
if [ -n "$LAST" ]; then
  AGE=$(( ($(date +%s) - $(stat -c %Y "$LAST")) / 3600 ))
  [ "$AGE" -le 26 ] && row ok B "Sauvegarde quotidienne" "$(basename "$LAST") il y a ${AGE} h" || row fail B "Sauvegarde quotidienne" "dernière sauvegarde il y a ${AGE} h"
  STAMP=$(basename "$LAST" .dump | sed 's/^db-//'); (cd "$BK" && sha256sum -c --quiet "SHA256SUMS-$STAMP" >/dev/null 2>&1) && row ok B "Intégrité de la sauvegarde" "SHA-256 vérifié" || row fail B "Intégrité de la sauvegarde" "empreinte absente ou différente"
else row fail B "Sauvegarde quotidienne" "aucune sauvegarde dans $BK"; fi
[ -f "/etc/cron.d/$PROJECT-backup" ] && row ok B "Planification des sauvegardes" "cron quotidien" || row fail B "Planification des sauvegardes" "cron absent"
if command -v rclone >/dev/null && rclone listremotes 2>/dev/null | grep -q '^hooked-offsite:'; then
  R=$(rclone lsl "hooked-offsite:$ENVIRONMENT" --max-age 48h 2>/dev/null | grep -c 'db-' || true)
  [ "${R:-0}" -gt 0 ] && row ok B "Copie externe chiffrée" "$R sauvegarde(s) de moins de 48 h hors serveur" || row fail B "Copie externe chiffrée" "aucune copie récente sur hooked-offsite"
else row fail B "Copie externe chiffrée" "remote rclone « hooked-offsite » non configuré"; fi
RT=$BK/restore-test.json
if [ -f "$RT" ]; then
  RAGE=$(( ($(date +%s) - $(stat -c %Y "$RT")) / 86400 ))
  grep -q '"result":"ok"' "$RT" && [ "$RAGE" -le 35 ] && row ok B "Restauration testée sur le serveur" "il y a $RAGE j — $(grep -o '"totalSeconds":[0-9]*' "$RT")" || row fail B "Restauration testée sur le serveur" "test échoué ou de plus de 35 jours"
else row fail B "Restauration testée sur le serveur" "jamais testée (deploy/restore-test.sh)"; fi

# --- Tests de sécurité ---
SUM=$(ls -1t "$SCANS"/*/summary.json 2>/dev/null | head -1)
if [ -n "$SUM" ]; then
  SAGE=$(( ($(date +%s) - $(stat -c %Y "$SUM")) / 86400 ))
  grep -q '"blocking":0' "$SUM" && [ "$SAGE" -le 30 ] && row ok B "Tests de sécurité (Trivy image, ZAP, en-têtes)" "il y a $SAGE j, 0 bloquant" || row fail B "Tests de sécurité (Trivy image, ZAP, en-têtes)" "$(cat "$SUM")"
else row fail B "Tests de sécurité (Trivy image, ZAP, en-têtes)" "jamais lancés (deploy/staging-security-scan.sh)"; fi

echo
[ "$FAIL" = 0 ] && echo "**Résultat : aucun contrôle bloquant en échec sur ce serveur.**" || echo "**Résultat : au moins un contrôle bloquant en échec — NO-GO.**"
echo "_Contrôles hors serveur, à confirmer séparément : dépôt GitHub privé, protection des branches, déclaration CNDP._"
exit "$FAIL"
