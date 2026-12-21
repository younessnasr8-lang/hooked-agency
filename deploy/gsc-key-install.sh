#!/bin/sh
# Installe un identifiant Search Console hors du dépôt, en lecture seule pour l'application (uid 1001) :
#   - client OAuth téléchargé de Google Cloud (JSON « web ») → gsc-oauth-client.json
#   - clé de compte de service ou jeton authorized_user        → gsc-service-account.json
# Usage : sudo sh deploy/gsc-key-install.sh /root/secrets/<fichier>.json
# N'affiche jamais de secret : seulement le type de fichier et l'adresse du compte de service le cas échéant.
set -eu
SRC=${1:?chemin du fichier JSON}
DIR=/srv/hooked-secrets/gsc
[ -f "$SRC" ] || { echo "Fichier absent : $SRC"; exit 1; }
KIND=$(docker run --rm -i node:22.23.5-alpine node -e '
let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);
const c=j.web||j.installed;
if(c&&c.client_id&&c.client_secret){console.log("oauth-client");return}
if(j.type==="service_account"&&j.client_email&&j.private_key){console.log("service-account");return}
if(j.type==="authorized_user"&&j.client_id&&j.client_secret&&j.refresh_token){console.log("service-account");return}
throw 0}catch{console.log("invalide")}})' < "$SRC")
case "$KIND" in
  oauth-client) DST=$DIR/gsc-oauth-client.json ;;
  service-account) DST=$DIR/gsc-service-account.json ;;
  *) echo "Fichier invalide : client OAuth, clé de compte de service ou jeton OAuth attendu"; exit 1 ;;
esac
umask 077
mkdir -p "$DIR"
chown root:root /srv/hooked-secrets; chmod 711 /srv/hooked-secrets
chmod 700 "$DIR"
install -m 400 -o 1001 -g root "$SRC" "$DST"
chown 1001:root "$DIR"; chmod 500 "$DIR"
shred -u "$SRC" 2>/dev/null || rm -f "$SRC"
echo "Installé ($KIND) : $DST (400, utilisateur 1001 de l'application uniquement) ; copie de dépôt supprimée."
