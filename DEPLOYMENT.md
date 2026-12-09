# Déploiement (VPS Hostinger)

> Aucune mise en production sans accord écrit du client. Ne pas toucher aux autres sites du VPS.

## 1. Préparer le serveur (une fois)
1. Utilisateur dédié `deploy` (clé SSH, pas de mot de passe), `PermitRootLogin no`.
2. Pare-feu : `ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable`.
3. Docker + plugin compose, Nginx, certbot.

## 2. Staging
```bash
git clone <repo> /srv/hooked && cd /srv/hooked
cp .env.example .env.production   # SITE_INDEXABLE=false, CONTENT_PREVIEW=true, NEXT_PUBLIC_SITE_URL=https://staging…
echo "POSTGRES_PASSWORD=$(openssl rand -hex 24)" >> .env.production
docker compose --env-file .env.production up -d --build
```
Les migrations s'appliquent au démarrage. Créer le premier compte sur `/admin` (il devient super-admin),
puis importer les contenus (ou lancer le seed en local et exporter).

## 3. Nginx + HTTPS
Copier `deploy/nginx.conf` dans `/etc/nginx/sites-available/hookeddigitalagency.com`, activer, `nginx -t`,
`certbot --nginx -d hookeddigitalagency.com -d www.hookeddigitalagency.com`.

## 4. Production (après validation)
`SITE_INDEXABLE=true`, `CONTENT_PREVIEW=false`, contenus vérifiés cochés dans le CMS, puis
Search Console + Bing Webmaster (sitemap `/sitemap.xml`).

## Sauvegardes
```bash
docker compose exec -T db pg_dump -U hooked hooked | gzip > /backups/hooked-$(date +%F).sql.gz
tar czf /backups/media-$(date +%F).tgz -C /var/lib/docker/volumes/hooked_media/_data .
```
Planifier par cron, copier hors serveur, tester une restauration chaque mois.

## Rollback
`git checkout <tag précédent> && docker compose up -d --build`. Une migration de base se défait avec
`npx payload migrate:down` (à exécuter avant de revenir au code précédent).

## hookeddigital.net
Le domaine existant n'est ni redirigé ni modifié. Audit (trafic, pages indexées, backlinks, positions) puis
plan de coexistence ou de migration à valider avant toute action.
