#!/usr/bin/env bash
# Copie CHIFFRÉE des sauvegardes Hooked hors du serveur (rclone). Usage : hooked-backup-offsite staging|production
# Prérequis (une fois, par la direction — aucun service payant souscrit sans accord) :
#   1. un stockage externe : ex. Backblaze B2 (10 Go gratuits), Google Drive de l'entreprise, ou tout stockage S3 ;
#   2. `rclone config` sur le VPS : un remote « hooked-raw » vers ce stockage, puis un remote « hooked-offsite » de type
#      crypt par-dessus (chiffrement côté serveur : le fournisseur ne voit que des fichiers illisibles).
#      Le mot de passe du remote crypt est à conserver dans le gestionnaire de mots de passe (sans lui : restauration impossible).
# Rétention distante : 30 jours (OFFSITE_KEEP_DAYS). Les fichiers locaux restent gérés par hooked-backup (14 jours).
set -euo pipefail
ENVIRONMENT=${1:?staging|production}
REMOTE=${OFFSITE_REMOTE:-hooked-offsite}
KEEP=${OFFSITE_KEEP_DAYS:-30}
SRC=/srv/hooked-backups/$ENVIRONMENT
command -v rclone >/dev/null || { echo "rclone absent : apt-get install -y rclone puis rclone config"; exit 1; }
rclone listremotes | grep -q "^$REMOTE:" || { echo "Remote rclone « $REMOTE » non configuré : sauvegarde externe ignorée"; exit 2; }
# Uniquement les fichiers de moins de 2 jours (la sauvegarde du jour et celle de la veille)
rclone copy "$SRC" "$REMOTE:$ENVIRONMENT" --max-age 48h --transfers 2 --checksum --log-level NOTICE
rclone delete "$REMOTE:$ENVIRONMENT" --min-age "${KEEP}d" --log-level NOTICE
LAST=$(rclone lsf "$REMOTE:$ENVIRONMENT" --files-only | sort | tail -1)
echo "$(date -Is) OK externe : $REMOTE:$ENVIRONMENT (dernier fichier : $LAST)"
