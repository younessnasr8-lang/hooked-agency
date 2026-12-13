# Sauvegardes et reprise — Hooked Agency

**Objectifs proposés :**
- **RPO 24 h** : perte maximale d'une journée de données ;
- **RTO 4 h** : site rétabli en moins de 4 heures.

Ces deux objectifs doivent être validés par un test réel sur le serveur. En local, la sauvegarde complète de la base prend 1 s (5,1 Mo) et la restauration 2 s (comptages identiques : 24 services, 22 954 mots-clés, 8 leads). Le temps de reprise dépend donc surtout de la remise en route du serveur, pas du volume de données.

## 1. Ce qui est sauvegardé

| Élément | Comment | Fréquence | Rétention |
| --- | --- | --- | --- |
| Base PostgreSQL | `deploy/backup.sh` → `pg_dump -Fc`, contrôle `pg_restore --list`, empreinte SHA-256 | Quotidienne (cron 03:15) + avant chaque déploiement + avant chaque restauration | 14 jours sur le serveur |
| Médias | Archive `media-*.tgz` du volume Docker | Quotidienne | 14 jours |
| Configuration | `docker-compose.yml`, scripts : dans Git. `.env.production` : **hors Git**, copie chiffrée manuelle (gestionnaire de mots de passe) après chaque modification | À chaque changement | — |
| Copie externe | `deploy/backup-offsite.sh` : rclone vers un stockage externe, chiffré côté serveur (remote `crypt`, le fournisseur ne voit que des fichiers illisibles) | Quotidienne | 30 jours (`KEEP`) |
| Mots-clés et opportunités avant recalcul | `backups/keywords-opportunities-*.dump` (local, hors Git) | Ponctuelle (12/12/2026) | Jusqu'à validation |

Fichiers en accès restreint (`umask 077`). `status.json` (sans donnée sensible) est lu par le Security Center.

## 2. Vérification d'intégrité
- À chaque sauvegarde : `pg_restore --list` (lisibilité) et `SHA256SUMS-<date>`.
- À chaque restauration : vérification des empreintes, contrôle des séquences (`scripts/check-sequences.sql`), `/healthz`.
- **Test de restauration mensuel** sur une base temporaire, avec comptages comparés. Le résultat est noté dans le journal (Security Center → « Déclarer un incident », type test).

## 3. Restaurer
```bash
# Liste des sauvegardes
ls -lt /srv/hooked-backups/<env>/
# Restauration (demande de confirmation « RESTAURER », sauvegarde de sécurité faite juste avant)
sudo hooked-restore <staging|production> /srv/hooked-backups/<env>/db-AAAA-MM-JJ-HHMM.dump [/srv/hooked-backups/<env>/media-….tgz]
# Depuis la copie externe chiffrée
sudo hooked-restore <env> offsite:<env>/db-AAAA-MM-JJ-HHMM.dump offsite:<env>/media-….tgz
```
Les objets sont recréés au nom du compte applicatif `hooked_app` (sans privilège de super-utilisateur).

## 4. Retour arrière d'un déploiement
`deploy/rollback.sh` relance l'image précédente, étiquetée par commit, sans reconstruction. Si une migration a modifié la base, restaurer la sauvegarde prise automatiquement avant le déploiement.

## 5. Reprise après piratage
Voir `INCIDENT-RESPONSE.md` scénario E :
1. serveur neuf durci ;
2. **nouveaux secrets** ;
3. restauration depuis la copie externe ;
4. contrôle du journal et des contenus ;
5. réouverture.

Ne jamais restaurer une sauvegarde postérieure à la compromission sans l'avoir analysée.

## 6. À faire au moment de l'hébergement
- [ ] Choisir le stockage externe (offres gratuites possibles ; aucune dépense sans accord), configurer rclone + crypt.
- [ ] Cron quotidien (installé par `setup-vps.sh`) et copie externe.
- [ ] Test de restauration complet sur le staging, chronométré, pour valider le RTO : `bash deploy/restore-test.sh staging` puis `--offsite` (résultat dans `restore-test.json`, contrôlé par `deploy/verify-server.sh`).
- [ ] Monter `status.json` dans le conteneur (`BACKUP_DIR`).

## 7. Changement de compte Google (Drive des sauvegardes externes)

Décision du 13/12/2026 : les sauvegardes externes passent sur le Drive du compte Google principal. Procédure sans perte
et sans interruption (script `/root/offsite-migration.sh` sur le serveur, lancé par la direction pour la saisie du jeton) :

1. **Avant toute modification** : `bash deploy/restore-test.sh staging --offsite` et `production --offsite` depuis le
   Drive actuel (doivent réussir).
2. Copie de sécurité de `/root/.config/rclone/rclone.conf` (600).
3. Nouveau jeton `rclone authorize "drive" "eyJzY29wZSI6ImRyaXZlLmZpbGUifQ"` (portée `drive.file`) avec le compte
   principal, collé sans écho dans le script → remotes temporaires `hooked-raw-new` et `hooked-offsite-new`.
   Le remote crypt reprend **les mêmes clés de chiffrement** (valeurs masquées recopiées de la configuration, jamais
   affichées) : les clés déjà notées par la direction restent valables.
4. Copie complète `hooked-offsite:` → `hooked-offsite-new:` (historique inclus), comparaison des listes de fichiers.
5. `OFFSITE_REMOTE=hooked-offsite-new bash deploy/restore-test.sh staging --offsite` et `production --offsite`.
6. Bascule seulement si tout réussit : les remotes actuels deviennent `hooked-*-old`, les nouveaux `hooked-*`.
   Les sauvegardes planifiées utilisent alors le nouveau Drive.
7. Après validation par la direction : révocation de l'accès rclone de l'ancien compte, suppression des remotes `-old`.
   Les fichiers de l'ancien Drive restent en place tant que la direction ne demande pas leur suppression.
