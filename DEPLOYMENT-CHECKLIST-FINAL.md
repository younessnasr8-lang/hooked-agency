# Checklist finale de déploiement — hookeddigitalagency.com

> **12/12/2026 — le VPS est installé avec Coolify : la procédure à suivre est `DEPLOYMENT-COOLIFY.md`.** Elle remplace
> les sections B à D ci-dessous (`setup-vps.sh`, Nginx, certbot, workflows de déploiement GitHub), qui ne doivent pas être
> lancées sur un serveur Coolify. Les contrôles bloquants (§1) et vos actions A1 à A9 restent valables.

État au 12/12/2026. Objectif : **staging validé, puis mise en production**, sans dépense, sans API payante,
sans toucher à hookeddigital.net. Hébergement : VPS Hostinger **KVM 2** (2 vCPU, 8 Go, 100 Go NVMe), Ubuntu 24.04.

Légende : 👤 = vous · 🤖 = moi · 🔁 = ensemble (je vous guide en direct, vous tapez les commandes).
Règle : aucun mot de passe, aucune clé privée, aucun contenu de `.env.production` dans la conversation. Vous me
collez seulement les **résultats** des commandes de vérification (ils n'affichent aucun secret).

---

## 1. Les 11 contrôles bloquants restants (sur 12)

Le 12ᵉ (analyses Gitleaks / Semgrep / Trivy) est **fermé** : le workflow « Sécurité » est vert sur GitHub.

| # | Contrôle | Comment il se ferme | Qui | Preuve attendue |
|---|---|---|---|---|
| 1 | Dépôt GitHub privé | Étape A1 | 👤 | Dépôt « Private », workflow Sécurité vert après le passage |
| 2 | SSH par clé, root désactivé, UFW, Fail2ban | Étapes B2–B5 (`setup-vps.sh` avec `HARDEN_SSH=1 ENABLE_UFW=1`) | 🔁 | `verify-server.sh` : 4 lignes ✅ |
| 3 | Docker durci | `DOCKER_HARDEN=1` + `docker-compose.yml` (déjà durci) | 🔁 | `verify-server.sh` : « Docker durci » et « Conteneur applicatif durci » ✅ |
| 4 | Compte PostgreSQL applicatif sans privilège | Automatique à la création de la base (`hooked_app`) | 🤖 script / 🔁 contrôle | `verify-server.sh` : « Compte applicatif… » ✅ |
| 5 | Sauvegarde quotidienne + intégrité | Cron installé par `setup-vps.sh` | 🤖 script / 🔁 contrôle | Sauvegarde < 26 h, SHA-256 vérifié |
| 6 | Copie externe chiffrée | Étape A5 + C6 (`rclone` + chiffrement `crypt`) | 👤 compte de stockage, 🔁 configuration | `verify-server.sh` : « Copie externe chiffrée » ✅ |
| 7 | Restauration testée sur le serveur | `bash deploy/restore-test.sh staging` puis `--offsite` | 🔁 | `restore-test.json` « ok » |
| 8 | HSTS | Automatique en HTTPS | 🔁 contrôle | En-tête `strict-transport-security` présent |
| 9 | Content-Security-Policy appliquée | 7 jours en « report-only » au staging sans violation bloquante, puis `CSP_ENFORCE=true` | 🤖 analyse des rapports, 🔁 activation | En-tête `content-security-policy` (pas report-only) en production |
| 10 | Tests de sécurité sur le staging | `bash deploy/staging-security-scan.sh staging` (Trivy image, ZAP passif, en-têtes) | 🔁 lancement, 🤖 analyse et correctifs | `summary.json` : `"blocking":0` |
| 11 | Déclaration CNDP et relecture juridique | Étape A4 | 👤 + juriste | Numéro de récépissé, pages légales validées par écrit |

Les contrôles non bloquants restants sont la protection des branches (voir A3), la liste d'IP pour `/admin`, Turnstile
(gratuit, facultatif) et Cloudflare en mode Full (strict).

---

## A. Dès maintenant, sans serveur 👤

- [ ] **A1. Passer le dépôt en privé.** GitHub → dépôt `hooked-agency` → Settings → General → Danger Zone →
  *Change visibility* → *Private*. Prévenez-moi : je relance le workflow Sécurité et je vérifie.
- [ ] **A2. Bloquer toute facturation GitHub.** Settings (compte) → Billing → *Spending limits* : laisser **0 $** pour Actions.
  Un dépôt privé dispose de 2 000 minutes gratuites par mois. Un push consomme environ 7 minutes (CI + Sécurité), ce qui
  laisse une large marge. Au-delà, les workflows s'arrêtent : rien n'est facturé.
- [ ] **A3. Protection des branches** : sur un compte GitHub gratuit, elle n'existe pas pour les dépôts privés (offre Pro
  payante). Je propose de ne rien acheter : le déploiement de production reste manuel, réservé au propriétaire du dépôt,
  et exige une phrase de confirmation (déjà configuré).
- [ ] **A4. CNDP.** Confier à votre juriste : la déclaration du traitement « prospects / CRM » (inventaire prêt dans
  `DATA-PROTECTION.md` §1 et §3) et la relecture des 4 pages légales. Me transmettre le **numéro de récépissé** et les
  corrections : je les intègre. Prévoir ce délai dès aujourd'hui : c'est souvent l'étape la plus longue.
- [ ] **A5. Stockage externe gratuit pour les sauvegardes chiffrées** — choisir l'un des deux et créer le compte :
  - **Google Drive de l'entreprise** (15 Go gratuits) — le plus simple, configuration par navigateur ;
  - **Backblaze B2** (10 Go gratuits) — sans carte bancaire tant que vous restez dans le quota gratuit.
  Les fichiers y sont **chiffrés sur le serveur** avant l'envoi : le fournisseur ne peut pas les lire.
- [ ] **A6. Gestionnaire de mots de passe** (Bitwarden gratuit, par exemple) avec une entrée par élément : mot de passe du
  staging, mot de passe administrateur, codes de secours 2FA, **deux mots de passe de chiffrement rclone**, copie de
  `.env.production` (staging et production). Sans les mots de passe rclone, aucune restauration externe n'est possible.
- [ ] **A7. Votre clé SSH** (sur votre ordinateur, Windows PowerShell ou macOS Terminal) :
  `ssh-keygen -t ed25519 -C "youness-hooked"` → protégez-la par une phrase secrète. Seule la partie **publique**
  (`.pub`) ira sur le serveur.
- [ ] **A8. Le VPS** : confirmer que c'est bien un **KVM 2** sous **Ubuntu 24.04**, et s'il héberge **d'autres sites**
  (si oui, me donner leur liste : les scripts n'y touchent pas, mais le pare-feu doit les laisser passer).
- [ ] **A9. DNS** — deux options gratuites :
  - **Cloudflare (recommandé)** : protection, IP du serveur masquée, certificat. Ajouter le domaine, **vérifier que les
    enregistrements e-mail (MX, SPF, DKIM) ont bien été importés** avant de changer les serveurs de noms chez le
    registrar ;
  - **DNS Hostinger** : plus simple, sans protection Cloudflare.
  Dans les deux cas, créer `staging` → IP du VPS. Avec Cloudflare : nuage **gris** au début (pour le certificat), puis
  orange et SSL **Full (strict)**. **hookeddigital.net n'est pas concerné.**

## B. Préparer le VPS 🔁 (≈ 45 min, je vous guide en direct)

- [ ] **B1.** Panneau Hostinger → VPS → **Pare-feu** : autoriser 22, 80 et 443. Ne pas réinstaller le système si
  d'autres sites existent.
- [ ] **B2. Votre compte administrateur** (connecté en `root` par le panneau ou `ssh root@IP`) :
  ```bash
  adduser youness && usermod -aG sudo youness
  install -d -m 700 -o youness -g youness /home/youness/.ssh
  nano /home/youness/.ssh/authorized_keys      # coller la clé PUBLIQUE (.pub)
  chown youness:youness /home/youness/.ssh/authorized_keys && chmod 600 /home/youness/.ssh/authorized_keys
  ```
  Puis, **dans une seconde fenêtre, sans fermer la première** : `ssh youness@IP` puis `sudo -v`. Continuer
  seulement si cela fonctionne.
- [ ] **B3. Récupérer le script d'installation** : sur GitHub, ouvrir `deploy/setup-vps.sh`, puis *Raw*, copier ;
  sur le serveur : `sudo nano /root/setup-vps.sh` et coller.
- [ ] **B4. Vérifier les ports existants** : `sudo ss -tlnp` (me coller le résultat si d'autres sites existent).
- [ ] **B5. Installer le staging** :
  ```bash
  sudo ENVIRONMENT=staging DOMAIN=staging.hookeddigitalagency.com \
       REPO=git@github.com:younessnasr8-lang/hooked-agency.git \
       SKIP_SEED=1 DOCKER_HARDEN=1 ENABLE_UFW=1 HARDEN_SSH=1 bash /root/setup-vps.sh
  ```
  - Le script affiche une **clé publique** : GitHub → dépôt → Settings → *Deploy keys* → *Add* (lecture seule), puis Entrée.
  - Il affiche **une seule fois** le mot de passe d'accès au staging : le ranger dans le gestionnaire.
  - Il génère tous les secrets sur le serveur (`deploy/init-env.sh`) : vous n'avez rien à saisir.
  - Il ajoute un fichier d'échange de 4 Go (utile au build sur 8 Go), Fail2ban, les mises à jour automatiques, les
    sauvegardes quotidiennes et la surveillance.
- [ ] **B6.** Retester `ssh youness@IP` dans une nouvelle fenêtre : la connexion `root` et les mots de passe doivent être refusés.

## C. Staging : contenus, accès, sauvegardes, tests 🔁

- [ ] **C1. Contenus.** Je vous transmets le paquet `staging-data` : base + médias + empreintes, environ 22 Mo. Il
  contient vos contenus, les 8 leads de test et les comptes `@hooked.local` avec des mots de passe aléatoires inconnus.
  La 2FA y est réinitialisée et le journal de sécurité de développement n'y figure pas. Depuis votre ordinateur :
  `scp -r staging-data/<date> youness@IP:/tmp/initial` puis, sur le serveur :
  ```bash
  sudo mv /tmp/initial /srv/hooked-backups/staging/initial
  sudo hooked-restore staging /srv/hooked-backups/staging/initial/db.dump /srv/hooked-backups/staging/initial/media.tgz
  ```
- [ ] **C2. Mot de passe administrateur** (saisie masquée, rien n'est affiché) :
  ```bash
  cd /srv/hooked-staging && sudo -u deploy docker compose --env-file .env.production --profile tools run --rm -it seed \
    npx tsx scripts/security/set-admin-password.ts
  ```
  Puis `https://staging.hookeddigitalagency.com/admin` → connexion → **enrôlement 2FA** → ranger les codes de secours.
- [ ] **C3. Déploiement automatique** — GitHub → Settings → Secrets and variables → Actions :
  - *Repository secrets* : `VPS_HOST` (IP), `VPS_USER` = `deploy`, `VPS_PORT` (22), `VPS_SSH_KEY` (contenu de
    `sudo cat /home/deploy/.ssh/gha_deploy`, copié **directement** du terminal vers GitHub) ;
  - `VPS_KNOWN_HOSTS` : résultat de `ssh-keyscan localhost` lancé sur le serveur, en remplaçant `localhost` par l'IP ;
  - *Variables* : `DEPLOY_ENABLED` = `true`.
  Ensuite, chaque push sur `develop` met le staging à jour : sauvegarde, build, contrôle de santé et retour arrière
  automatique en cas d'échec.
- [ ] **C4. Vérification serveur** : `sudo bash /srv/hooked-staging/deploy/verify-server.sh staging` → **me coller le tableau**.
- [ ] **C5. Tests de sécurité** : `sudo bash /srv/hooked-staging/deploy/staging-security-scan.sh staging` → me coller
  `summary.json`. Je corrige tout constat bloquant, puis vous relancez la commande.
- [ ] **C6. Copie externe chiffrée** : `sudo rclone config` (je vous dicte les réponses) → remote `hooked-raw` vers le
  stockage choisi en A5, puis remote `hooked-offsite` de type **crypt** par-dessus (deux mots de passe forts, dans le
  gestionnaire). Test : `sudo hooked-backup staging && sudo hooked-backup-offsite staging`.
- [ ] **C7. Restauration chronométrée** : `sudo bash /srv/hooked-staging/deploy/restore-test.sh staging`, puis la même
  commande avec `--offsite`.
- [ ] **C8. Recette fonctionnelle (vous, ≈ 1 h)** : navigation FR/EN/AR sur mobile et ordinateur, formulaire de devis
  (le lead arrive dans le CRM), pages légales, menus. Me signaler toute anomalie.
- [ ] **C9. Sept jours d'observation** : rapports CSP (Security Center), journal de sécurité, sauvegardes quotidiennes,
  surveillance. J'analyse, puis nous activons `CSP_ENFORCE=true`.

## D. Production 🔁 (après C1–C9 et votre validation écrite)

**Conditions du GO** : `verify-server.sh staging` sans aucun ⛔ · scan `"blocking":0` · restauration locale et externe
« ok » · CSP appliquée sans casse · dépôt privé · récépissé CNDP et pages légales validées · votre accord écrit.

- [ ] **D1.** DNS : `hookeddigitalagency.com` et `www` → IP du VPS (nuage gris le temps du certificat).
- [ ] **D2.** Installation : même commande qu'en B5 avec `ENVIRONMENT=production DOMAIN=hookeddigitalagency.com`.
  (`SKIP_SEED` est inutile en production.)
- [ ] **D3.** Contenus : restauration de la **base du staging validée** (je vous donne la commande exacte le jour J),
  puis `set-admin-password` et 2FA comme en C2.
- [ ] **D4.** 🤖 Je prépare la fusion `develop` → `main`. 👤 Vous l'approuvez sur GitHub.
- [ ] **D5.** Variable `PROD_DEPLOY_ENABLED` = `true`, puis Actions → *Deploy production* → *Run workflow* → taper
  `METTRE EN PRODUCTION`.
- [ ] **D6.** `sudo bash /srv/hooked-prod/deploy/verify-server.sh production` → aucun ⛔.
- [ ] **D7. Ouverture à Google** (après votre « GO » écrit) : `SITE_INDEXABLE=true` dans `/srv/hooked-prod/.env.production`,
  puis redémarrage de l'application. Cloudflare : nuage orange, SSL **Full (strict)**.
- [ ] **D8.** Search Console et Bing Webmaster (gratuits) : valider le domaine et soumettre `sitemap.xml`. Sonde
  UptimeRobot (gratuite) sur `/healthz`.
- [ ] **D9.** Dans Hooked OS : identifiants GTM / GA4 / Ads / Meta, si vous les avez, et vérification du consentement.

## E. Après la mise en ligne (J+1 à J+7) 🔁

- [ ] Chaque matin : `verify-server.sh production`, sauvegarde du jour, copie externe, journal de sécurité.
- [ ] J+2 : couverture Search Console (pages indexées, erreurs).
- [ ] J+7 : premier rapport du lundi sur **données réelles**, puis activation progressive des agents (`ROADMAP.md`,
  phase 7).
- [ ] Mensuel : `restore-test.sh production --offsite`.

---

## Ce que je fais de mon côté 🤖

- Analyser chaque sortie de `verify-server.sh` et `staging-security-scan.sh`, corriger le code ou la configuration,
  et pousser les correctifs (déploiement automatique sur le staging).
- Analyser les rapports CSP et préparer l'activation `CSP_ENFORCE`.
- Intégrer le récépissé CNDP et les corrections juridiques.
- Préparer la fusion vers `main` et les commandes exactes du jour J.
- Tenir à jour cette checklist, `PROGRESS.md` et `CHANGELOG.md`.

## Points d'attention propres au KVM 2

- Les ressources par défaut sont réglées pour **staging + production** sur 8 Go (`init-env.sh`) :
  - production : application 1 Go, base 1 Go ;
  - staging : 768 Mo et 512 Mo.
  Les builds Docker passent grâce au fichier d'échange.
- **LibreTranslate (4 Go) ne tient pas sur ce serveur** avec deux environnements. Les traductions se feront avec Claude
  Code, comme prévu pour les agents, ou avec LibreTranslate lancé sur un ordinateur.
- Après le lancement, le staging peut être arrêté entre deux recettes pour libérer de la mémoire :
  `docker compose -p hooked-staging stop`.
- Hostinger inclut des sauvegardes hebdomadaires gratuites du VPS. Elles **complètent** les sauvegardes quotidiennes
  chiffrées hors serveur mais ne les remplacent pas : elles restent chez le même fournisseur.
