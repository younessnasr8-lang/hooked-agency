#!/usr/bin/env bash
# Durcissement d'un VPS Coolify (Ubuntu 24.04) pour Hooked Agency — à lancer UNE fois en root (terminal Hostinger).
# Ne touche ni à Coolify ni à ses conteneurs. Idempotent (peut être relancé).
#   - SSH : clés uniquement ; root par clé seulement (exigé par Coolify pour gérer le serveur « localhost »)
#   - Fail2ban (SSH), mises à jour de sécurité automatiques, fichier d'échange 4 Go, rclone
#   - installe l'outil « hooked » (sauvegardes, restauration, vérifications) et la sauvegarde quotidienne
# Usage : bash bootstrap-host.sh   (dans le dossier contenant aussi hooked.sh)
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "À lancer en root"; exit 1; }
HERE=$(cd "$(dirname "$0")" && pwd)
[ -f "$HERE/hooked.sh" ] || { echo "hooked.sh doit être dans le même dossier"; exit 1; }
[ -d /data/coolify ] || echo "⚠ /data/coolify absent : Coolify est-il installé ?"

echo "== 1/6 Clés SSH présentes"
AK=/root/.ssh/authorized_keys
N=$(grep -cE "^(ssh-ed25519|ssh-rsa|ecdsa-sha2)" "$AK" 2>/dev/null) || true
grep -q 'hooked-agency-deploy' "$AK" 2>/dev/null || { echo "✘ Votre clé « hooked-agency-deploy » n'est pas dans $AK."; echo "  Ajoutez-la (hPanel → VPS → Clés SSH) puis relancez. Rien n'a été modifié."; exit 1; }
echo "   $N clé(s) autorisée(s) pour root, dont la vôtre. Coolify utilise sa propre clé (à conserver)."

echo "== 2/6 Paquets et fichier d'échange"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq fail2ban unattended-upgrades rclone jq >/dev/null
systemctl enable --now unattended-upgrades >/dev/null 2>&1 || true
if [ -z "$(swapon --noheadings 2>/dev/null)" ] && [ ! -f /swapfile ]; then
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
  echo 'vm.swappiness=10' > /etc/sysctl.d/90-hooked-swap.conf && sysctl -q -p /etc/sysctl.d/90-hooked-swap.conf
  echo "   Fichier d'échange de 4 Go créé."
fi

echo "== 3/6 SSH : clés uniquement"
cat > /etc/ssh/sshd_config.d/10-hooked.conf <<'SSH'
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
sshd -t
systemctl reload ssh 2>/dev/null || systemctl restart ssh
sshd -T | grep -E '^(passwordauthentication|permitrootlogin|pubkeyauthentication|maxauthtries) ' | sed 's/^/   /'

echo "== 4/6 Fail2ban"
cat > /etc/fail2ban/jail.d/hooked.conf <<'F2B'
[DEFAULT]
# Réseaux Docker (connexion SSH de Coolify au serveur) jamais bannis
ignoreip = 127.0.0.1/8 ::1 10.0.0.0/8 172.16.0.0/12 192.168.0.0/16
[sshd]
enabled = true
backend = systemd
maxretry = 5
findtime = 10m
bantime = 1h
F2B
systemctl enable --now fail2ban >/dev/null 2>&1; systemctl restart fail2ban
sleep 2; fail2ban-client status sshd | sed -n 1,3p | sed 's/^/   /'

echo "== 5/6 Outil « hooked », dossiers et sauvegarde quotidienne"
install -m 755 "$HERE/hooked.sh" /usr/local/bin/hooked
install -d -m 700 /etc/hooked /data/hooked-backups /data/hooked-backups/staging /data/hooked-backups/production /data/hooked-security
cat > /etc/cron.d/hooked <<'CRON'
# Hooked Agency — sauvegardes quotidiennes (base + médias + copie externe chiffrée si configurée)
15 3 * * * root /usr/local/bin/hooked backup production >> /var/log/hooked-backup.log 2>&1
40 3 * * * root /usr/local/bin/hooked backup staging >> /var/log/hooked-backup.log 2>&1
CRON
cat > /etc/logrotate.d/hooked <<'LR'
/var/log/hooked-*.log {
  weekly
  rotate 8
  compress
  missingok
  notifempty
}
LR

echo "== 6/6 Docker : rotation des journaux"
if [ -f /etc/docker/daemon.json ] && jq -e '."log-opts"."max-size"' /etc/docker/daemon.json >/dev/null 2>&1; then
  echo "   déjà configurée ($(jq -c '."log-opts"' /etc/docker/daemon.json))"
else
  echo "   ⚠ non configurée : à faire lors d'une fenêtre de maintenance (redémarre Docker et Coolify) — voir DEPLOYMENT-COOLIFY.md"
fi

echo
echo "✔ Serveur durci. Gardez cette session ouverte et testez depuis votre ordinateur : ssh hooked-vps"
echo "  Ensuite : pare-feu Hostinger (22 depuis votre IP, 80, 443 ; 8000/6001/6002 fermés une fois le domaine Coolify actif)."
