# Durcissement du futur VPS — Hooked Agency

Rien n'est acheté ni déployé tant que vous ne l'avez pas décidé. Cette procédure complète `deploy/setup-vps.sh` et `reports/CHECKLIST-STAGING-2026-12-11.md`. Elle ne touche à aucun autre site hébergé sur le compte.

## 1. Système (Ubuntu LTS)
- [ ] Ubuntu 24.04 LTS, mises à jour appliquées (`apt full-upgrade`), redémarrage.
- [ ] `unattended-upgrades` actif (mises à jour de sécurité automatiques), redémarrage planifié la nuit si nécessaire.
- [ ] Fuseau horaire et NTP (`timedatectl`).

## 2. SSH (dans cet ordre, sans se fermer la porte)
1. Créer l'utilisateur `deploy` (sudo) et y ajouter **votre clé publique** (`~/.ssh/authorized_keys`, 600).
2. **Tester une connexion `deploy` par clé dans une seconde session**, sans fermer la première.
3. Seulement ensuite, dans `/etc/ssh/sshd_config.d/hooked.conf` :
   ```
   PasswordAuthentication no
   KbdInteractiveAuthentication no
   PermitRootLogin no
   PubkeyAuthentication yes
   MaxAuthTries 3
   AllowUsers deploy
   ```
4. `sshd -t && systemctl reload ssh`, puis nouveau test de connexion.

## 3. Pare-feu et protection
- [ ] UFW : `default deny incoming`, `allow OpenSSH`, `allow 80,443/tcp`. Vérifier `ss -tlnp` (autres sites du compte) **avant** `ufw enable`.
- [ ] Avec Cloudflare : n'autoriser 80/443 **que depuis les plages IP Cloudflare** (liste officielle publiée par Cloudflare, mise à jour mensuelle). Le serveur n'est alors plus joignable en direct.
- [ ] Fail2ban : jail `sshd` (+ `nginx-limit-req`).
- [ ] Aucun service interne exposé : PostgreSQL, Valkey, LibreTranslate et Uptime Kuma écoutent sur 127.0.0.1 ou sur un réseau Docker interne (déjà configuré).

## 4. Docker
- [ ] `/etc/docker/daemon.json` :
  ```json
  { "live-restore": true, "no-new-privileges": true, "log-driver": "json-file", "log-opts": { "max-size": "10m", "max-file": "5" }, "userland-proxy": false }
  ```
- [ ] Conteneurs : application non-root (image), `cap_drop: ALL`, `no-new-privileges`, limites mémoire, CPU et processus, `/tmp` en tmpfs, base sur réseau `internal` (déjà dans `docker-compose.yml`).
- [ ] Ports publiés uniquement sur `127.0.0.1`.
- [ ] Analyse Trivy de l'image construite (`trivy image hooked-app:<commit>`) avant la mise en ligne.
- [ ] **À tester au staging** (Docker indisponible pour l'audit local) : démarrage avec le compte `hooked_app`, redémarrage du conteneur, persistance des données.

## 5. HTTPS, Nginx, Cloudflare (sans conflit)
- **Un seul reverse proxy : Nginx** (scripté). Ne pas installer Coolify en parallèle : il occuperait aussi les ports 80 et 443 (§7).
- **Cloudflare (recommandé, offre gratuite)** :
  - DNS proxifié (nuage orange) ;
  - SSL/TLS en mode **Full (strict)** ;
  - **certificat d'origine Cloudflare** installé dans Nginx (ou Let's Encrypt, mais jamais un certificat autosigné) ;
  - « Always Use HTTPS » et HSTS ;
  - **Authenticated Origin Pulls** : Nginx exige le certificat client Cloudflare, ce qui empêche de contourner Cloudflare.
- **Nginx** :
  - `real_ip_header CF-Connecting-IP;` et `set_real_ip_from` pour chaque plage Cloudflare ;
  - `proxy_set_header X-Real-IP $remote_addr;`, puis `TRUSTED_IP_HEADER` laissé vide (ou `cf-connecting-ip` si l'en-tête est transmis tel quel) ;
  - `limit_req` sur `/api/users/login` et le formulaire ;
  - `client_max_body_size 20m` ;
  - `server_tokens off`.
- **WAF** : règles gérées selon l'offre Cloudflare. Gratuit : règles de base et limitation de débit simple.
- **Contrôle** : `curl -I https://…` montre HSTS, CSP (report-only) et X-Robots-Tag (staging) ; `curl --resolve domaine:443:IP_DU_VPS` doit échouer hors Cloudflare.

## 6. Comptes et secrets
- [ ] Secrets générés **sur le serveur** (`deploy/init-env.sh`), différents par environnement (staging et production n'ont jamais le même `PAYLOAD_SECRET` ni les mêmes mots de passe).
- [ ] `.env.production` en 600, propriétaire `deploy`, copie chiffrée hors serveur.
- [ ] Premier compte admin créé **après** l'export initial (les comptes `@hooked.local` y sont neutralisés), 2FA activée à la première connexion.
- [ ] `ADMIN_ALLOWED_IPS` si vos IP sont fixes.

## 7. Coolify
Si Coolify est retenu plus tard, il **remplace** Nginx et les scripts `setup-vps.sh` / `deploy-*.yml` (il gère proxy, certificats et déploiements).
- Protéger son interface : sous-domaine dédié, 2FA Coolify, accès limité par IP ou derrière Cloudflare Access.
- Garder `docker-compose.yml` comme source de vérité.
- Ne jamais avoir deux proxys ni deux générateurs de certificats sur le même domaine.

## 8. Surveillance
- [ ] Sonde externe sur `/healthz` (Uptime Kuma local ou UptimeRobot gratuit).
- [ ] `hooked-monitor` (séquences, disque, sauvegardes) en cron.
- [ ] Alertes de sécurité : `SECURITY_WEBHOOK_URL` (n8n → WhatsApp / e-mail).
