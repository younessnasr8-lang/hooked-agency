# Déploiement — VPS Hostinger (staging puis production)

> **Procédure de référence à jour : `DEPLOYMENT-CHECKLIST-FINAL.md`** (VPS KVM 2, 11 contrôles bloquants, actions à
> réaliser de votre côté). Les secrets de déploiement sont des *Repository secrets* : les environnements GitHub ne sont
> pas disponibles pour un dépôt privé sur l'offre gratuite.

> Règles : aucune mise en production sans accord écrit de la direction · ne toucher à aucun autre site du VPS ·
> aucune clé privée, mot de passe ou clé API dans Git ni dans une conversation · `hookeddigital.net` n'est ni modifié ni redirigé.

## Architecture retenue
| Élément | Choix | Pourquoi |
| --- | --- | --- |
| Conteneurs | Docker Compose, un projet par environnement (`hooked-staging`, `hooked-production`) | isolement des autres sites |
| Application | Next.js 16 standalone + Payload 3, port local 3010 (staging) / 3020 (prod), jamais exposé | Nginx fait le HTTPS devant |
| Base | PostgreSQL 16 dans le réseau Docker, sans port public | |
| File de tâches | **Payload Jobs (stockés dans PostgreSQL)**, exécutés chaque minute (`JOBS_AUTORUN`) | publication programmée sans Redis. Redis + BullMQ seront ajoutés seulement si des tâches lourdes l'exigent (synchronisations GSC/Bing massives, suivi GEO) — décision documentée, pas de service inutile à maintenir. |
| HTTPS | Nginx + certbot (renouvellement automatique) | |
| Sécurité | UFW (règles ajoutées), fail2ban SSH, durcissement SSH optionnel, en-têtes de sécurité, rate-limit sur la connexion admin | |
| Staging | mot de passe Nginx (basic auth) + `X-Robots-Tag: noindex` + `SITE_INDEXABLE=false` + robots.txt `Disallow: /` | quadruple protection contre l'indexation |
| Santé | `GET /healthz` (application + base) — Docker HEALTHCHECK, déploiement, monitoring externe | |
| Logs | json-file avec rotation (10 Mo × 5) ; `docker compose -p hooked-staging logs -f app` | |
| Sauvegardes | `hooked-backup` quotidien 03:15 (pg_dump + médias, 14 jours) + sauvegarde avant chaque déploiement | |
| Rollback | image Docker étiquetée par commit + `deploy/rollback.sh` (automatique si `/healthz` échoue) | |

## 1. DNS (chez le registrar / Hostinger → Domaines → DNS)
| Type | Nom | Valeur | TTL |
| --- | --- | --- | --- |
| A | `staging` | IP publique du VPS | 300 |
| A | `@` | IP du VPS — **uniquement le jour de la mise en production** | 300 |
| CNAME | `www` | `hookeddigitalagency.com` — idem | 300 |

Vérifier : `dig +short staging.hookeddigitalagency.com` doit renvoyer l'IP du VPS avant l'étape 2.

## 2. Préparer le VPS (une fois, en root, ~10 min)
```bash
ssh root@IP_DU_VPS
apt-get update && apt-get install -y git
curl -fsSLO https://raw.githubusercontent.com/younessnasr8-lang/hooked-agency/develop/deploy/setup-vps.sh   # ou copier le fichier
ENVIRONMENT=staging DOMAIN=staging.hookeddigitalagency.com \
REPO=git@github.com:younessnasr8-lang/hooked-agency.git bash setup-vps.sh
```
Le script (idempotent, relançable) :
1. installe Docker, Nginx, certbot, fail2ban, apache2-utils, unattended-upgrades **s'ils manquent** ;
2. ajoute les règles UFW OpenSSH + Nginx (n'active UFW que si `ENABLE_UFW=1`, après vérification `ss -tlnp` des autres services) ;
3. crée l'utilisateur `deploy` et deux clés générées **sur le serveur** : `id_ed25519` (lecture du dépôt — à ajouter en *Deploy key* lecture seule sur GitHub, le script affiche la clé publique et attend) et `gha_deploy` (accès de GitHub Actions au VPS) ;
4. clone `develop` dans `/srv/hooked-staging`, génère `.env.production` (secrets aléatoires, `chmod 600`) ;
5. construit et démarre l'application (migrations appliquées au démarrage), attend `/healthz`, lance le seed ;
6. crée le vhost Nginx dédié avec mot de passe (affiché **une seule fois** dans le terminal : à ranger dans votre gestionnaire), noindex, en-têtes de sécurité, rate-limit ;
7. obtient le certificat HTTPS ;
8. installe `hooked-backup` / `hooked-restore`, la tâche cron quotidienne, et fait une première sauvegarde.

Options : `HARDEN_SSH=1` (connexion par clé uniquement — seulement si votre propre clé est déjà installée), `ENABLE_UFW=1`.

## 3. Secrets et variables GitHub
Dépôt → Settings → Environments → créer `staging` (et plus tard `production` avec *Required reviewers* = direction).
Dans l'environnement `staging` → *Secrets* :
| Secret | Valeur |
| --- | --- |
| `VPS_HOST` | IP du VPS |
| `VPS_USER` | `deploy` |
| `VPS_PORT` | port SSH (22 par défaut, facultatif) |
| `VPS_SSH_KEY` | contenu de `/home/deploy/.ssh/gha_deploy` — à copier **directement** depuis le terminal du serveur vers GitHub (`cat /home/deploy/.ssh/gha_deploy`), sans passer par e-mail, chat ou document |

Settings → Variables → Actions : `DEPLOY_ENABLED = true`.

## 4. Déployer
Chaque push sur `develop` déclenche `.github/workflows/deploy-staging.yml` : sauvegarde → `git checkout` du commit →
build de l'image `hooked-staging-app:<sha>` → démarrage (migrations) → contrôle `/healthz` → **rollback automatique** si échec.
Lancement manuel : Actions → *Deploy staging* → *Run workflow*.

## 5. Charger les contenus de travail sur le staging
Les contenus préparés (pages locales publiées, pages institutionnelles, titles, mots-clés importés, prompts GEO, concurrents)
sont dans la base de développement. Transfert :
```bash
# en local
pg_dump -Fc -U postgres hooked > hooked-content.dump
scp hooked-content.dump deploy@IP_DU_VPS:/srv/hooked-backups/staging/
# sur le VPS
sudo hooked-restore staging /srv/hooked-backups/staging/hooked-content.dump
```
Les comptes utilisateurs de développement sont inclus dans ce dump : supprimer les comptes de test (`qa@hooked.local`)
dans `/admin` → Utilisateurs, puis changer le mot de passe administrateur.

## 6. Vérifier le staging (checklist)
- [ ] `https://staging.hookeddigitalagency.com` demande le mot de passe ; `curl -I` montre `x-robots-tag: noindex`
- [ ] `/robots.txt` → `Disallow: /` ; chaque page porte `<meta name="robots" content="noindex">`
- [ ] `/healthz` → `{"status":"ok","db":"ok"}`
- [ ] FR / EN / AR, RTL, formulaire de devis → lead visible dans `/admin` → Leads
- [ ] Bandeau cookies : aucune balise Google/Meta avant accord (onglet Réseau)
- [ ] Mesure de performance : PageSpeed Insights sur les URL du staging (nécessite de lever temporairement le mot de passe
      sur 2–3 URL, ou d'utiliser Lighthouse localement — à autoriser)
- [ ] `sudo ls /srv/hooked-backups/staging` : sauvegarde du jour présente ; tester une restauration sur le staging

## 7. Préparer la production (après validation globale écrite)
1. `ENVIRONMENT=production DOMAIN=hookeddigitalagency.com REPO=… bash setup-vps.sh` (dossier `/srv/hooked-prod`, port 3020, branche `main`, **sans** mot de passe, `SITE_INDEXABLE=false` au départ).
2. Contenus : restaurer le dump validé du staging, puis dans le CMS : décocher « contenu non vérifié » restant, cocher
   « Validé par un juriste » sur les pages légales (sinon leur publication est bloquée), vérifier les IDs de tracking.
3. Bascule DNS (`@` et `www`), certificat, puis `SITE_INDEXABLE=true` et `CONTENT_PREVIEW=false` dans `/srv/hooked-prod/.env.production`, `docker compose up -d`.
4. Search Console + Bing Webmaster : vérification (champs dans Paramètres du site), envoi de `/sitemap.xml`.
5. GitHub : environnement `production` protégé + variable `PROD_DEPLOY_ENABLED=true` ; déploiement **manuel** (`Deploy production`).

## Sauvegardes, restauration, rollback
```bash
sudo hooked-backup staging                                    # sauvegarde immédiate
sudo hooked-restore staging /srv/hooked-backups/staging/db-….dump [media-….tgz]   # demande « RESTAURER »
bash /srv/hooked-staging/deploy/rollback.sh staging [sha]      # version précédente (.deploy-history)
```
Copie hors serveur recommandée (stockage externe via rclone) — **service payant éventuel : à valider avant souscription**.
Si une migration de base a été appliquée par la version fautive : restaurer la sauvegarde prise juste avant le déploiement
(`db-<date>.dump`), puis lancer le rollback.

## Monitoring
- `/healthz` à surveiller par un service externe gratuit (ex. UptimeRobot, plan gratuit) — création du compte par la direction.
- `docker compose -p hooked-staging ps` (état « healthy »), `journalctl -u nginx`, `/var/log/hooked-backup.log`, `fail2ban-client status sshd`.

## Médiathèque et illustrations (v0.12.0)
- Les fichiers de médias ne sont pas versionnés (`/media` est ignoré par Git) ; en production ils vivent dans le volume `media`
  (`/app/media`), sauvegardé par `deploy/backup.sh`.
- Après la première migration du staging, générer les illustrations de marque :
  `npx tsx scripts/illustrations/run.ts` (crée les médias WebP/AVIF/OG JPEG avec ALT FR/EN/AR et les relie EN BROUILLON).
  Les sources SVG de référence sont versionnées dans `design/illustrations/`.
- Publication des visuels, après validation : `npx tsx scripts/publish-visuals.ts --confirm`.
- Les URL de médias Payload sont absolues (serverURL) : `mediaPath()` (src/lib/urls.ts) les ramène à un chemin pour
  next/image et l'Open Graph.

## Finalisation (v0.13.0)
- **Purger le cache ISR** à chaque déploiement : une image Docker neuve suffit ; sinon `rm -rf .next/server/route-cache`.
- `SEO_AUDIT_BLOCKING` (défaut : actif) — `off` désactive le blocage de publication par l'audit SEO.
- Traduction automatique (optionnelle) : LibreTranslate auto-hébergé (`docker run -d -p 5000:5000 libretranslate/libretranslate
  --load-only fr,en,ar`), puis `LIBRETRANSLATE_URL=http://127.0.0.1:5000`. Prévoir 2–4 Go de RAM.
- Régénérer les illustrations : `npx tsx scripts/illustrations/run.ts --force` (≈ 7 min, reliées en brouillon).
- Migration à appliquer : `20261210_215752_subservice_keyword_intent`.

## Configuration complète du VPS (v0.14.0 — préparée, rien n'est installé)

Ordre d'installation sur un VPS **Ubuntu 24.04** (recommandé : 6–8 vCPU, 16 Go RAM, 200 Go NVMe) :

| # | Élément | Mise en place | Fichier |
| --- | --- | --- | --- |
| 1 | Système, Docker, Nginx, certbot, fail2ban, mises à jour automatiques | `setup-vps.sh` étapes 1–3 (installe seulement ce qui manque) | `deploy/setup-vps.sh` |
| 2 | Pare-feu | UFW : OpenSSH + Nginx ; activé seulement avec `ENABLE_UFW=1` après `ss -tlnp` ; **en plus**, pare-feu du panneau Hostinger (22, 80, 443 uniquement) | idem |
| 3 | Application Next.js + Payload CMS | Docker Compose, un projet par environnement, port local 3010 / 3020 | `docker-compose.yml` |
| 4 | PostgreSQL 16 | conteneur sans port public ; réglages mémoire pour un VPS partagé ; `fsync` activé | idem |
| 5 | Worker (tâches planifiées) | par défaut dans l'application ; option : `APP_JOBS_AUTORUN=false` + `--profile worker` | idem |
| 6 | LibreTranslate (FR/EN/AR) | **un seul exemplaire partagé** : `docker compose -p hooked-shared -f deploy/compose.shared.yml --profile translation up -d` puis `LIBRETRANSLATE_URL=http://host.docker.internal:5000` dans `.env.production` | `deploy/compose.shared.yml` |
| 7 | Valkey (compatible Redis) | optionnel, `--profile cache` — voir ci-dessous | idem |
| 8 | Reverse proxy + SSL | vhost Nginx dédié + Let's Encrypt (renouvellement automatique) | `setup-vps.sh` étape 8 |
| 9 | Staging privé et non indexé | mot de passe Nginx + `X-Robots-Tag: noindex, nofollow` + `SITE_INDEXABLE=false` + `robots.txt Disallow: /` | idem |
| 10 | Sauvegardes | locales quotidiennes 14 j (`hooked-backup`) + **externes chiffrées** 30 j (`hooked-backup-offsite`, rclone crypt) | `deploy/backup.sh`, `deploy/backup-offsite.sh` |
| 11 | Surveillance | `hooked-monitor` toutes les 5 min (healthz, conteneurs, disque, mémoire, sauvegardes, séquences PostgreSQL, certificat) + sonde externe gratuite (UptimeRobot) ; Uptime Kuma optionnel par tunnel SSH | `deploy/monitor.sh` |
| 12 | Test de charge contrôlé | après installation du staging et validation du périmètre | `deploy/load-test/` |

### LibreTranslate
- Modèles disponibles (index Argos vérifié le 11/12/2026) : FR↔EN et AR↔EN. **Pas de modèle direct FR↔AR** : l'arabe
  passe par l'anglais (FR → EN → AR), ce qui dégrade surtout l'arabe. Les modèles n'ont pas pu être téléchargés depuis
  l'environnement de développement (site argos-net.com bloqué) : le test de qualité se fait sur le VPS.
- Ressources : 2–4 Go de RAM (`LT_MEM_LIMIT=4g`), 2 vCPU, ~1 Go disque pour les modèles ; premier démarrage 5–10 min.
- Vérification : `curl -s 127.0.0.1:5000/languages` doit lister `fr`, `en`, `ar`.
- Qualité : `LIBRETRANSLATE_URL=http://127.0.0.1:5000 npx tsx scripts/translation/evaluate.ts --n=30` → `reports/translation-eval.md`
  (score chrF contre nos traductions humaines + 10 exemples côte à côte pour relecture).
- Glossaire protégé (jamais traduit) : Hooked Agency, Google Ads, Google Business Profile, SEO, GEO… (+ `TRANSLATION_GLOSSARY`).
- **Alternative IA optionnelle** si la qualité est insuffisante (surtout en arabe) : `TRANSLATION_PROVIDER=deepl` (`DEEPL_API_KEY`)
  ou `TRANSLATION_PROVIDER=anthropic` (`ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`). **Services payants : à activer seulement
  après autorisation de dépense.** Le même script d'évaluation compare les moteurs. Toute traduction reste un brouillon « à relire ».

### Valkey (Redis) : pourquoi optionnel
L'application n'en a pas besoin aujourd'hui : la file de tâches est dans PostgreSQL (Payload Jobs), le cache ISR de Next.js
est sur disque (une seule instance par environnement), les limites de débit sont dans Nginx. Valkey devient utile si l'on
lance **plusieurs instances** de l'application (cache ISR partagé), ou des tâches lourdes en file (synchronisations GSC/Bing
massives, suivi GEO). Le service est prêt (`--profile cache`, mot de passe `VALKEY_PASSWORD`, 256 Mo, sans persistance),
mais il n'est pas branché : l'activer sans usage ajouterait un service à maintenir sans bénéfice.

### Test de charge contrôlé (après installation du staging et validation du périmètre)
```bash
BASE_URL=https://staging.hookeddigitalagency.com STAGING_USER=hooked STAGING_PASS='…' bash deploy/load-test/run.sh
```
k6 en conteneur, pages lues dans le sitemap (200 max.), paliers 5 → 20 → 50 utilisateurs simultanés, ≈ 10 min,
arrêt automatique au-delà de 1 % d'erreurs, confirmation « LANCER » obligatoire, refus de toute autre cible que le staging.
Seuils : p95 < 800 ms sur les pages, p95 < 300 ms sur les fichiers statiques. Relevé CPU / mémoire des conteneurs pendant le test.
Le test n'a pas été lancé : il attend votre accord (l'outil avait été refusé par la politique de sécurité de l'environnement de développement).

### Points de contrôle après un incident
- `psql -f scripts/check-sequences.sql` (lecture seule) : aucune ligne attendue. Une séquence en retard bloque les
  enregistrements (« Value must be unique ») ; constaté sur une base de test après un arrêt brutal, corrigé par `setval`.
- `LINKS_AUTO_REBUILD=off` désactive la reconstruction automatique du maillage après publication (bouton manuel conservé).

## Préparation du staging (v0.15.0)
Checklist complète : `reports/CHECKLIST-STAGING-2026-12-11.md`.
- **Secrets** : `bash deploy/init-env.sh staging` crée `.env.production` sur le serveur (600, secrets aléatoires non
  affichés, refus d'écraser ; `--rotate` sauvegarde l'ancien). Les accès GitHub (`VPS_*`) vont dans les secrets de
  l'environnement `staging`. Rien dans Git.
- **Premier chargement** : `bash deploy/export-dev-data.sh` (poste de développement) produit `staging-data/<date>/`
  (dump, médias, SHA256SUMS) sur une copie de la base, avec les migrations versionnées marquées comme appliquées et un
  contrôle des séquences. Testé : restauration sur base neuve + démarrage sans rejouer les migrations.
- **Restauration** : `hooked-restore staging <dump | offsite:chemin> [media.tgz]` vérifie SHA256SUMS, sauvegarde avant,
  restaure, contrôle les séquences et `/healthz`.
- **Migrations** : appliquées au démarrage du conteneur (`prodMigrations`) ; le worker optionnel attend que
  l'application soit saine (pas de migrations concurrentes).
- **Tâches planifiées** : la file démarre dès la première initialisation, même sans visite de l'admin
  (`getPayload({ cron: true })`) — corrigé le 11/12 : avant, une publication programmée pouvait ne pas s'exécuter après
  un redémarrage tant que personne n'ouvrait le dashboard.
- **Données de démarrage** (déjà incluses dans l'export) : catégories de services, menus actuels en brouillon
  (`scripts/seed-navigation.ts`), suivi des traductions existantes (`scripts/translation-baseline.ts`, 6 180 champs).
