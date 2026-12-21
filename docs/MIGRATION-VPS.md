# Migration VPS — plan de transfert, bascule DNS et retour arrière

État : **préparé le 21/12/2026, aucune bascule lancée**. Chaque étape marquée 🔒 exige l'accord écrit de la direction.
hookeddigital.net n'est concerné par aucune étape.

## 1. Situation actuelle (audit du 21/12/2026)

- **Serveur** : Ubuntu 24.04.5, 2 vCPU, 7,8 Go de RAM (2,5 Go utilisés), 96 Go de disque (45 % utilisés).
  Docker 29.10, Compose v5.8.
- **Projets Compose** :
  - `hooked-production` (app + PostgreSQL 16), dans `/srv/hooked-prod` ;
  - `hooked-staging`, dans `/srv/hooked-staging` ;
  - proxy Traefik v3.8 fourni par Coolify. Coolify ne gère aucune application.
- **Données** :
  - bases : production 371 Mo et staging 390 Mo sur disque ;
  - médias : production 2 372 fichiers (70 Mo), staging 2 358 fichiers ;
  - dossiers `/srv/hooked-private` (283 Mo) et `/srv/hooked-secrets`.
- **Domaines** : `hookeddigitalagency.com`, `www`, `os` (administration, 2FA) et `staging` (protégé par mot de passe).
  - Les quatre enregistrements A pointent vers le serveur actuel.
  - DNS chez Hostinger, TTL de 1 800 s, aucun enregistrement MX. Un TXT de vérification Google est à conserver.
- **Tâches planifiées** (`/etc/cron.d/hooked-*`) :
  - sauvegardes locales à 03:15 et 03:25, puis copie externe chiffrée (rclone crypt) à 03:45 et 03:55 ;
  - surveillance toutes les 5 minutes ;
  - restauration d'essai chaque dimanche.
- **Tâches Payload en production** : Search Console à 05:50, indexation à 04:40, etc.
- **Contenu de référence** : 1 274 URL dans les sitemaps (FR 432, EN 421, AR 421), toutes en 200, un seul H1 chacune
  → `seo-baseline.tsv` du lot.

## 2. Inventaire des intégrations et des secrets (valeurs jamais affichées ni versionnées)

| Élément | Emplacement | À la migration |
|---|---|---|
| `PAYLOAD_SECRET` | `.env.production` (prod et staging) | **Identique obligatoire** : il chiffre les jetons Google (avis, Search Console) et les sessions |
| Mots de passe PostgreSQL, Valkey | `.env.production` | Identiques ; rôles restaurés depuis `*-roles.sql` |
| SMTP, webhooks (leads, surveillance, sécurité), Meta CAPI, DeepL, Anthropic, Turnstile | `.env.production` | Copiés tels quels |
| Client OAuth Search Console | `/srv/hooked-secrets/gsc/` (400, uid 1001) | Copié ; l'URI de redirection ne change pas (même domaine) |
| Jeton Search Console | base de données, chiffré | Suit la base ; aucun nouveau consentement si `PAYLOAD_SECRET` est identique |
| Connexion Google Business Profile | base de données, chiffrée | Idem |
| Copies externes (rclone crypt sur Drive) | `/root/.config/rclone` | Copié ; **sans ce fichier, les copies externes sont illisibles** |
| Certificats Let's Encrypt | `/data/coolify/proxy/acme.json` | Copiés : HTTPS valide dès la bascule, sans attendre un nouveau certificat |
| Clés SSH autorisées | `/root/.ssh/authorized_keys` | Copiées |
| Vérification Search Console, Bing, IndexNow | DNS (TXT) et fichiers du site | Inchangés : le domaine ne change pas |

## 3. Sauvegardes complètes et restauration d'essai ✅ (faites le 21/12/2026)

- `deploy/migration/backup-bundle.sh` crée `/srv/hooked-backups/migration/<horodatage>/` (700 root, fichiers 600).
  Il contient :
  - les bases (pg_dump -Fc, propriétaires conservés) et les rôles ;
  - les volumes médias et preuves ;
  - les dossiers de déploiement avec leur `.env` ;
  - les dossiers privés et les secrets ;
  - le proxy et les certificats ;
  - la configuration système (cron, scripts, rclone, fail2ban, SSH) ;
  - un inventaire et `MANIFEST.sha256`.
- Lot `20261221-1902` (645 Mo) :
  - sommes de contrôle OK ;
  - archives lisibles (production : 2 372 médias) ;
  - restauration d'essai sur une base jetable isolée sans erreur, comptages identiques à la production ;
  - référence SEO de 1 274 URL ajoutée.
- **Le lot ne quitte le serveur que par SSH, directement vers le nouveau serveur.** Aucun envoi sur un service tiers.

## 4. Plan de transfert

1. **Pré-requis (direction)** : commander le nouveau VPS (Ubuntu 24.04, au moins 2 vCPU, 8 Go de RAM et 100 Go de
   disque) et transmettre son IP. Ajouter la clé SSH de déploiement.
2. **Durcissement du nouveau serveur**, avant toute donnée :
   - pare-feu limité à 22, 80 et 443 ;
   - SSH par clé uniquement ;
   - fail2ban, Docker et Compose ;
   - `deploy/setup-vps.sh` comme base.
3. **Lot frais** : `backup-bundle.sh` sur l'ancien serveur, puis `scp`/`rsync` direct vers le nouveau.
4. **Restauration** : `deploy/migration/restore-bundle.sh <lot>`.
   - Il refuse de s'exécuter sur l'ancien serveur.
   - Il démarre les applications avec `JOBS_AUTORUN=false`, sans cron : pas de synchronisation ni d'e-mail en double.
5. **Contrôles sans DNS**, en forçant l'IP :
   - `seo-baseline.sh nouveau.tsv <IP>` puis `diff` avec la référence : **zéro écart attendu** sur les 1 274 URL ;
   - comptages des bases, médias aléatoires en 200 ;
   - E2E publics et OS, `verify-release`, 2FA sur `os`, mot de passe sur `staging`.
6. 🔒 **J-2 : baisser le TTL** des quatre enregistrements A à 300 s chez Hostinger (seul changement DNS préalable).

## 5. Bascule DNS 🔒 (fenêtre conseillée : nuit, 30 minutes)

1. Sur l'ancien serveur, passer le formulaire de contact en maintenance courte, ou noter l'heure exacte pour
   récupérer les leads de la fenêtre.
2. Faire un dernier `pg_dump` de la production et le restaurer sur le nouveau serveur (delta de quelques minutes).
3. Chez Hostinger, modifier les enregistrements A de `@`, `www`, `os` et `staging` vers la nouvelle IP.
   Ne toucher ni au TXT, ni aux NS, ni à aucun autre domaine.
4. Sur le nouveau serveur, réactiver `JOBS_AUTORUN`, installer le cron et les scripts système (`system.tgz`), puis
   lancer une sauvegarde et une copie externe immédiates.
5. Sur l'ancien serveur, désactiver ses cron et ses tâches Payload, sans rien supprimer.
6. Contrôles :
   - référence SEO via le DNS ;
   - Search Console : inspection de quelques URL, sitemaps lus ;
   - formulaire de test, réception des e-mails.

## 6. Retour arrière

- **Ancien serveur conservé intact pendant 14 jours**, sans modification hormis l'arrêt de ses tâches planifiées.
- Retour arrière :
  1. remettre les enregistrements A sur l'ancienne IP (effet en environ 5 minutes avec un TTL de 300 s) ;
  2. réactiver le cron de l'ancien serveur ;
  3. réintégrer les leads créés entre-temps sur le nouveau serveur (export de la table `leads`).
- Critères de retour arrière : un écart dans la référence SEO, des erreurs 5xx, la 2FA ou les sauvegardes
  défaillantes, ou une perte de données constatée.
- Après 14 jours sans incident, et avec l'accord de la direction : remonter le TTL à 1 800 s, puis résilier
  l'ancien VPS.
