# Déploiement avec Coolify — VPS Hostinger KVM 2 (procédure retenue le 12/12/2026)

Serveur : `srv2268645.hstgr.cloud` (189.105.62.228), Ubuntu 24.04 + Coolify, 2 vCPU, 8 Go, 100 Go.
Cette procédure **remplace** `deploy/setup-vps.sh` (Nginx/certbot), qui ne doit pas être lancé : Coolify fournit son propre
proxy (Traefik) et ses certificats. Les règles ne changent pas : aucun secret dans Git ni dans la conversation, aucune
dépense, hookeddigital.net jamais touché.

Mon espace de travail ne peut pas joindre le serveur : **vous exécutez**, je prépare et j'analyse. Chaque étape indique
ce qu'il faut me renvoyer (jamais de mot de passe).

## Architecture

| Élément | Staging | Production |
|---|---|---|
| Application (Dockerfile du dépôt) | branche `develop`, `https://staging.hookeddigitalagency.com`, mot de passe d'accès, non indexable | branche `main`, `https://hookeddigitalagency.com` (+ `www`), déploiement manuel |
| Base | PostgreSQL 16 gérée par Coolify, non publique | idem, séparée |
| Compte applicatif | `hooked_app` sans privilège (`hooked init-db`) | idem, mot de passe différent |
| Médias | volume persistant → `/app/media` | idem |
| Sauvegardes | `hooked backup` (cron 03:40) + copie externe chiffrée | cron 03:15 |
| Mémoire | application 768 Mo, base 512 Mo | application 1 Go, base 1 Go |

Coolify lui-même consomme environ 1 à 1,5 Go. Le total reste sous 8 Go, avec un fichier d'échange de 4 Go pour les builds.

---

## Étape 0 — Urgent : compte Coolify et pare-feu (10 min) 👤

1. **Compte administrateur Coolify.** Ouvrez `http://189.105.62.228:8000`.
   - Si une page d'**inscription** s'affiche, créez votre compte **immédiatement** : tant qu'il n'existe pas, n'importe qui peut le créer.
   - Ensuite : *Profile* → **Two-factor authentication** → activer, puis ranger les codes de secours.
   - *Settings* → désactiver **Registration allowed**.
2. **Pare-feu Hostinger.** hPanel → VPS → *Sécurité* → *Pare-feu*. Docker contourne UFW : c'est ce pare-feu qui protège réellement le serveur.
   - Accepter TCP **22** (tout le monde : SSH par clé + Fail2ban), **80** et **443** (tout le monde).
   - Accepter TCP **8000, 6001, 6002** **depuis votre IP publique uniquement** (cherchez « mon adresse IP »).
   - Refuser tout le reste, puis activer le pare-feu sur le VPS.

## Étape 1 — Préparer puis verrouiller le serveur 👤 terminal web Hostinger (root)

**Méthode sécurisée par le terminal web Hostinger.** Il s'ouvre depuis hPanel, donc votre compte Hostinger donne un
accès root :
- **activez la double authentification de hPanel** avant toute chose ;
- aucun secret n'est tapé en clair : les secrets sont générés sur le serveur, et le seul jeton saisi (GitHub, facultatif)
  l'est par `read -s`, donc invisible et absent de l'historique ;
- collez **une commande à la fois** et attendez son résultat.

**1a. Téléchargement vérifié.** Les scripts sont figés sur un commit. Si le dépôt est **privé**, un jeton GitHub
*fine-grained* est demandé : dépôt `hooked-agency` uniquement, permission **Contents : Read-only**, expiration 1 jour.
Avec un dépôt public, appuyez simplement sur Entrée. **Le script ne s'exécute que si les deux empreintes SHA-256 sont
correctes** (`&&`). Les commandes exactes, avec le commit et les empreintes, sont données dans la conversation.

**1b. Test de votre clé**, depuis votre ordinateur : `ssh hooked-vps hostname`.

**1c. Verrouillage avec filet de sécurité.** `hooked ssh-lockdown` désactive les mots de passe SSH et programme un
**retour arrière automatique dans 10 minutes**. Seule une connexion par clé réussie peut l'annuler, depuis votre
ordinateur : `ssh hooked-vps hooked ssh-confirm`. Si votre clé ne fonctionnait pas, l'ancien réglage revient tout seul.
Root reste autorisé **par clé uniquement**, car Coolify l'exige.

## Étape 2 — DNS (5 min) 👤

Chez le gestionnaire DNS de `hookeddigitalagency.com`, créez des enregistrements **A** (TTL 300) vers `189.105.62.228` :
`coolify`, `staging`.
`@` et `www` seront ajoutés le jour de la mise en production. Ne modifiez ni les enregistrements e-mail (MX, SPF, DKIM), ni hookeddigital.net.

## Étape 3 — Coolify sur son domaine (5 min) 👤

1. *Settings* → *Instance Domain* : `https://coolify.hookeddigitalagency.com` → Save. Le certificat est automatique.
2. Reconnectez-vous par ce domaine, puis **supprimez les règles 8000/6001/6002** du pare-feu Hostinger.
3. Contrôle depuis votre ordinateur, avec PowerShell :
   ```powershell
   foreach ($p in 22,80,443,6001,6002,8000) { "$p " + (Test-NetConnection 189.105.62.228 -Port $p -InformationLevel Quiet -WarningAction SilentlyContinue) }
   ```
   Le résultat attendu : `True` pour 22, 80 et 443 ; `False` pour 6001, 6002 et 8000.

## Étape 4 — Dépôt privé et GitHub App limitée au dépôt (10 min) 👤

1. GitHub → `hooked-agency` → Settings → **Change visibility → Private**.
2. Coolify → *Sources* → **+ Add** → **GitHub App**. Nom `hooked-coolify`, *Organization* vide (compte personnel),
   webhook = `https://coolify.hookeddigitalagency.com`.
   - **Décochez** les permissions facultatives *Preview deployments* (écriture sur les pull requests) et *GitHub
     deployments* (écriture sur les déploiements).
   - Restent seulement les droits obligatoires **en lecture** : contenu, métadonnées, adresses e-mail.
3. *Register now* → sur GitHub, **Only select repositories** → `hooked-agency` → *Install*.
4. **Contrôle** sur GitHub, à me décrire :
   - Settings → Applications → *Installed GitHub Apps* → `hooked-coolify` → *Configure* : *Repository access* doit
     afficher **uniquement** `hooked-agency` ;
   - Settings → Developer settings → GitHub Apps → `hooked-coolify` → *Permissions & events* : uniquement des droits
     « Read-only ».

## Étape 5 — Base et application staging (10 min) 👤 dans Coolify

1. **Projet** `Hooked Agency` → environnement **staging**.
2. **+ New → Database → PostgreSQL** (image `postgres:16-alpine`) :
   - nom `hooked-staging-db` ;
   - *Initial Database* : `hooked` ;
   - **Make it publicly available : NON** ;
   - *Resource Limits* : mémoire `512m` ;
   - **Start**.
   L'UUID se lit dans l'adresse de la page.
3. **+ New → Private Repository (with GitHub App)** → `hooked-agency`, branche `develop`, **Build Pack : Dockerfile**, *Ports Exposes* `3000` :
   - *Domains* : `https://staging.hookeddigitalagency.com` ;
   - *Persistent Storage* : **Volume** `hooked-staging-media` → `/app/media`, puis **Directory mount** `/data/hooked-backups/staging` → `/backups` ;
   - *Health check* : chemin `/healthz`, port `3000` ;
   - *Resource Limits* : mémoire `768m`, CPU `0.5` ;
   - *Custom Docker Options* : `--cap-drop=ALL --security-opt=no-new-privileges=true --pids-limit=512 --tmpfs /tmp:size=256m` ;
   - *Security → Basic authentication* : activer, utilisateur `hooked`, mot de passe généré (étape 6) et rangé dans le gestionnaire ;
   - *Auto deploy* : activé (chaque push sur `develop`) ;
   - **ne pas encore déployer**. L'UUID se lit dans l'adresse.

## Étape 6 — Secrets générés sur le serveur (5 min) 👤 terminal + Coolify

```bash
hooked configure            # UUID de l'application et de la base staging (production : laisser vide)
hooked init-db staging      # crée hooked_app et affiche UNE FOIS la valeur DATABASE_URL
openssl rand -hex 32        # → PAYLOAD_SECRET
openssl rand -hex 32        # → WEBHOOK_SIGNING_SECRET
openssl rand -base64 18     # → mot de passe d'accès au staging (Basic authentication)
clear
```
Copiez chaque valeur **directement** du terminal vers Coolify (*Environment Variables*), puis `clear`. Ensuite, collez le
bloc ci-dessous dans *Environment Variables* → **Developer view**. Il ne contient aucun secret :
```
NEXT_PUBLIC_SITE_URL=https://staging.hookeddigitalagency.com
SITE_INDEXABLE=false
CONTENT_PREVIEW=true
OBSERVATORY_PUBLIC=false
JOBS_AUTORUN=true
ADMIN_2FA_REQUIRED=true
LOGIN_FAILS_PER_IP=10
CSP_ENFORCE=false
SEO_AUDIT_BLOCKING=on
LINKS_AUTO_REBUILD=on
BACKUP_STATUS_FILE=/backups/status.json
TRANSLATION_PROVIDER=claude-code
```
Cochez **Build Variable** pour `NEXT_PUBLIC_SITE_URL`. Ajoutez enfin `DATABASE_URL`, `PAYLOAD_SECRET` et `WEBHOOK_SIGNING_SECRET`.

La traduction se fait avec Claude Code (`TRANSLATION_PROVIDER=claude-code`) : aucun moteur de traduction n'est installé
sur le serveur.

Puis **Deploy**. Le premier build prend 5 à 10 minutes. **À me renvoyer** : en cas d'échec, les 40 dernières lignes du journal de déploiement.

## Étape 7 — Contenus, médias et compte administrateur (10 min) 👤

1. Rangez les 3 fichiers envoyés par Claude (`db.dump`, `media.tgz`, `SHA256SUMS`) dans un dossier `initial`, puis,
   depuis votre ordinateur : `scp -r initial hooked-vps:/root/`
2. Sur le serveur :
   ```bash
   hooked import staging /root/initial       # vérifie les empreintes, demande « RESTAURER »
   hooked admin-password staging             # e-mail : admin@hooked.local, mot de passe saisi sans affichage
   ```
3. `https://staging.hookeddigitalagency.com/admin` → connexion → **enrôlement 2FA** → codes de secours dans le
   gestionnaire → remplacer l'e-mail `admin@hooked.local` par votre adresse réelle (*Users*).

## Étape 8 — Sauvegardes, restauration, vérifications (15 min) 🔁

```bash
hooked backup staging
hooked restore-test staging
hooked verify staging        # → me coller le tableau
hooked scan staging          # Trivy + ZAP passif + en-têtes → me coller la ligne JSON finale
```

**Copie externe chiffrée**, une fois le stockage gratuit choisi (Google Drive de l'entreprise ou Backblaze B2) :
- `rclone config` → remote `hooked-raw` vers ce stockage ;
- puis remote `hooked-offsite` de type **crypt** sur `hooked-raw:hooked`, avec deux mots de passe forts rangés dans le gestionnaire ;
- puis `hooked backup staging && hooked restore-test staging --offsite`.

## Étape 9 — Validation accélérée (remplace l'attente de 7 jours) 🔁

Chaque palier se franchit sur preuves, sans délai fixe. Il faut tout de même **un cycle nocturne complet** (sauvegarde
planifiée + copie externe), qui ne peut pas être simulé.

| Palier | Preuve exigée | Durée |
|---|---|---|
| P1 Technique | `hooked verify staging` sans ⛔ (hors CSP) ; `hooked scan staging` : `"blocking":0` | ≈ 1 h avec correctifs |
| P2 Données | `hooked restore-test staging` et `--offsite` « ok » ; comptages identiques | 15 min |
| P3 Fonctionnel | Recette guidée FR/EN/AR (mobile + ordinateur) : 20 pages clés, formulaire → lead dans le CRM → notification, `/admin` + 2FA | 1 h (vous) |
| P4 CSP accélérée | Exploration complète du staging (ZAP + parcours de recette), puis analyse des rapports CSP. Si aucune violation ne touche une ressource légitime : `CSP_ENFORCE=true`, puis nouvelle recette rapide de 10 pages | 1 à 2 h |
| P5 Charge | Test contrôlé depuis le serveur (k6 en conteneur, staging uniquement, 20 utilisateurs, 2 min) : 0 erreur 5xx, p95 < 1,5 s, mémoire sous la limite | 15 min |
| P6 Nuit | Sauvegarde planifiée réussie + copie externe + `hooked verify` du matin | 1 nuit |
| P7 Hors serveur | Dépôt privé ✔, GitHub App limitée ✔, **récépissé CNDP** ✔, votre accord écrit | selon le juriste |

Staging possible aujourd'hui (P1 à P5). Production au plus tôt **demain** après P6, **si P7 est rempli**.

## Étape 10 — Production (après votre validation écrite)

Conditions : paliers P1 à P7 de l'étape 9 franchis.

1. DNS : `@` et `www` → `189.105.62.228`.
2. Coolify, environnement **production** : base `hooked-prod-db` (1g) et application branche **`main`**, domaines
   `https://hookeddigitalagency.com,https://www.hookeddigitalagency.com` (redirection www), mêmes réglages sans Basic auth.
   Variables : `SITE_INDEXABLE=false` jusqu'au GO, `CONTENT_PREVIEW=false`, `CSP_ENFORCE=true`, **secrets différents**
   du staging. *Auto deploy* **désactivé**.
3. `hooked configure` (UUID production), puis `hooked init-db production`. Les contenus sont repris du staging validé
   (`hooked backup staging`, puis `hooked restore production <dump> <media>`).
4. Fusion `develop` → `main` (préparée par Claude, approuvée par vous), **Deploy**, puis `hooked verify production`.
5. GO écrit : `SITE_INDEXABLE=true`, redéploiement, Search Console et Bing (sitemap), sonde UptimeRobot gratuite.

## Correspondance avec les 11 contrôles bloquants

| Contrôle | Avec Coolify |
|---|---|
| Dépôt privé | Étape 4 |
| SSH, root, pare-feu, Fail2ban | Étapes 0, 1, 3. Root reste autorisé **par clé uniquement**, car Coolify l'exige ; écart documenté, risque résiduel faible (pas de mot de passe, Fail2ban, ports d'administration fermés) |
| Docker durci | Application : non-root, `cap-drop ALL`, `no-new-privileges`, limites mémoire, processus et CPU (étape 5) |
| Compte PostgreSQL sans privilège | `hooked init-db` (étape 6) |
| Sauvegarde quotidienne + intégrité | Cron de `bootstrap-host.sh`, SHA-256 |
| Copie externe chiffrée | rclone crypt (étape 8) |
| Restauration testée | `hooked restore-test` locale et `--offsite` |
| HSTS / CSP | Application ; CSP appliquée après observation |
| Tests de sécurité | `hooked scan` |
| CNDP | Vous + juriste |
