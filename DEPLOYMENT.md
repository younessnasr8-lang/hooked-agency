# Déploiement — VPS Hostinger (staging puis production)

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
