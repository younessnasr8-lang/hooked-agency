#!/bin/sh
# Installe la clé du compte de service Search Console hors du dépôt, en lecture seule pour l'application.
# Usage : sudo bash deploy/gsc-key-install.sh [/root/secrets/gsc-service-account.json]
# N'affiche jamais le contenu de la clé : seulement son type et l'adresse du compte.
set -eu
SRC=${1:-/root/secrets/gsc-service-account.json}
DIR=/srv/hooked-secrets/gsc
DST=$DIR/gsc-service-account.json
[ -f "$SRC" ] || { echo "Clé absente : $SRC"; exit 1; }
# Contrôle de forme sans rien afficher de secret
docker run --rm -i node:22.23.5-alpine node -e '
let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);
const sa=j.type==="service_account"&&j.client_email&&j.private_key;const ou=j.type==="authorized_user"&&j.client_id&&j.client_secret&&j.refresh_token;
if(!sa&&!ou)throw 0;
console.log(sa?"type service_account, compte "+j.client_email:"type authorized_user (OAuth lecture seule)"+(j.account?", compte "+j.account:""))}catch{console.log("Fichier invalide : clé de compte de service ou jeton OAuth attendu");process.exit(1)}})' < "$SRC"
umask 077
mkdir -p "$DIR"
chown root:1001 /srv/hooked-secrets "$DIR"
chmod 750 /srv/hooked-secrets "$DIR"
install -m 640 -o root -g 1001 "$SRC" "$DST"
shred -u "$SRC" 2>/dev/null || rm -f "$SRC"
echo "Clé installée : $DST (640 root:1001), copie de dépôt supprimée."
