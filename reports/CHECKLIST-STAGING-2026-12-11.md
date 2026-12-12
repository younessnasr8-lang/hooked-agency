# Checklist d'installation du staging — à dérouler après réception des accès VPS

Aucune de ces étapes n'est lancée sans votre accord. Rien ne touche hookeddigital.net ni les autres sites du serveur.
Les secrets sont générés sur le serveur (`deploy/init-env.sh`) ou stockés dans les secrets GitHub de l'environnement
`staging` : jamais dans Git, jamais dans une conversation.

## 0. À recevoir de votre part
- [ ] IP du VPS, port SSH, accès initial (clé SSH de préférence) — confirmation : Ubuntu 24.04 — **remplacé le 12/12 : VPS KVM 2 (2 vCPU, 8 Go, 100 Go), voir `DEPLOYMENT-CHECKLIST-FINAL.md`**
- [ ] Accès DNS : enregistrement `A staging.hookeddigitalagency.com → IP du VPS`
- [ ] Droits admin du dépôt GitHub (environnement `staging` + secrets)
- [ ] Liste des sites déjà hébergés sur ce serveur (pour ne pas y toucher) ou confirmation que le VPS est dédié
- [ ] Mot de passe souhaité pour l'accès privé au staging (ou génération automatique)

## 1. Préparation du serveur (≈ 30 min)
- [ ] `ssh` avec la clé fournie ; créer l'utilisateur `deploy` (sudo limité) ; désactiver la connexion root par mot de passe
- [ ] `git clone` du dépôt dans `/srv/hooked-staging` (branche `develop`)
- [ ] `sudo ENVIRONMENT=staging bash deploy/setup-vps.sh` : Docker, Nginx, certbot, fail2ban, mises à jour automatiques
      (n'installe que ce qui manque ; ne modifie aucun autre site)
- [ ] Pare-feu : `ss -tlnp` (vérifier les ports existants) puis `ENABLE_UFW=1` ; pare-feu Hostinger : 22, 80, 443
- [ ] `bash deploy/init-env.sh staging` → `.env.production` (600), secrets aléatoires non affichés

## 2. Données et application (≈ 20 min)
- [ ] Sur le poste de développement : `bash deploy/export-dev-data.sh` (dump + médias + SHA256SUMS, testé le 11/12)
- [ ] `scp -r staging-data/<date> deploy@VPS:/srv/hooked-backups/staging/initial/`
- [ ] `docker compose --env-file .env.production up -d db` puis
      `hooked-restore staging /srv/hooked-backups/staging/initial/db.dump /srv/hooked-backups/staging/initial/media.tgz`
- [ ] `docker compose --env-file .env.production up -d --build` (les migrations s'appliquent au démarrage ; testé sur base restaurée)
- [ ] `curl http://127.0.0.1:3010/healthz` → `{"db":"ok"}`

## 3. Accès public privé et HTTPS (≈ 15 min)
- [ ] Vhost Nginx `staging.hookeddigitalagency.com` (mot de passe + `X-Robots-Tag: noindex, nofollow`)
- [ ] `certbot --nginx -d staging.hookeddigitalagency.com` (renouvellement automatique)
- [ ] Vérifier : `curl -I https://staging…` → 401 sans mot de passe ; avec mot de passe → 200 + `X-Robots-Tag` ;
      `/robots.txt` → `Disallow: /` ; balise `noindex` sur les pages

## 4. Services complémentaires (selon vos accords)
- [ ] LibreTranslate (gratuit, 2–4 Go RAM) : `docker compose -p hooked-shared -f deploy/compose.shared.yml --profile translation up -d`,
      puis `LIBRETRANSLATE_URL=http://host.docker.internal:5000` et `scripts/translation/evaluate.ts --n=30`
- [ ] Sauvegardes externes : `rclone config` (remote `hooked-offsite`, chiffré) — stockage à choisir et créer par vous
- [ ] Surveillance : cron `hooked-monitor` (installé par setup-vps.sh) + sonde UptimeRobot sur `/healthz` (compte à créer)
- [ ] GitHub : secrets `VPS_HOST`, `VPS_PORT`, `VPS_USER`, `VPS_SSH_KEY` (clé dédiée au déploiement) dans l'environnement `staging`

## 5. Contrôles après installation
- [ ] `npm run check:published` (aucune page publiée perdue) et `scripts/check-sequences.sql` (aucune ligne)
- [ ] QA SEO sur le staging (`scripts/qa-seo.mjs`) : 0 erreur attendue
- [ ] Dashboard : connexion, langue française, menus, textes du site, traductions, SEO en masse, import/export
- [ ] Publication programmée : une page de test programmée à +5 min → publiée, visible dans « Tâches planifiées »
- [ ] Première sauvegarde complète + test de restauration sur une base temporaire

## 6. Test de charge contrôlé (après validation du périmètre)
- [ ] `BASE_URL=https://staging.hookeddigitalagency.com STAGING_USER=… STAGING_PASS=… bash deploy/load-test/run.sh`
      (5 → 20 → 50 utilisateurs, ≈ 10 min, arrêt au-delà de 1 % d'erreurs, confirmation « LANCER »)
- [ ] Lecture des résultats (p95 < 800 ms, CPU / mémoire) et ajustement du VPS si besoin

## Hors staging (production, plus tard et sur accord écrit)
- Nettoyage des 8 leads de test (sauvegarde + procédure ciblée, DEPLOYMENT.md)
- `SITE_INDEXABLE=true`, `CONTENT_PREVIEW=false`, IDs de tracking, relecture juridique, CNDP
