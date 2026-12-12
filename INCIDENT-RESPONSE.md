# Réponse aux incidents — Hooked Agency

**Responsable :** Youness (super-administrateur). **Suppléant :** à désigner.

Toute action irréversible (restauration en production, suppression, notification externe) exige votre accord écrit.

## 1. Niveaux

| Niveau | Exemples | Délai de prise en charge |
| --- | --- | --- |
| Critique | Compte admin compromis, fuite de données de prospects, site défiguré ou redirigé, secret exposé | Immédiat (< 1 h) |
| Élevé | Vague de spam ou de faux leads, tentatives massives de connexion, service indisponible | < 4 h |
| Modéré | Vulnérabilité de dépendance signalée par la CI, rapports CSP inhabituels | < 72 h |

## 2. Premiers gestes (communs)

1. **Déclarer l'incident** dans Hooked OS → Security Center → « Déclarer un incident ». La date, l'heure et l'auteur sont tracés.
2. **Préserver les preuves.** Exporter le journal de sécurité. Lancer `docker compose logs app > incident-$(date +%F).log` (sur le serveur) et une sauvegarde immédiate (`hooked-backup <env>`). Ne pas redémarrer avant d'avoir conservé les journaux, sauf si c'est nécessaire pour contenir l'incident.
3. **Contenir**, selon le scénario ci-dessous.
4. **Corriger**, puis **vérifier** : `npm run security:test` sur la base isolée, et contrôle du site.
5. **Faire le bilan** sous 7 jours : cause, chronologie, mesures. À ajouter en annexe de ce document.

## 3. Scénarios

### A. Compte administrateur compromis
1. Security Center : « Révoquer les sessions » du compte, puis « Réinitialiser la 2FA ».
2. Changer son mot de passe. En cas de doute sur plusieurs comptes : `ADMIN_ALLOWED_IPS` (liste d'IP de confiance), puis redémarrage.
3. Contrôler le journal : rôles modifiés, utilisateurs créés, exports, redirections, réglages (robots, tracking), publications en masse.
4. Si `PAYLOAD_SECRET` a pu être lu : rotation (`init-env.sh --rotate`). Toutes les sessions et toutes les 2FA sont alors réinitialisées.

### B. Fuite de données de prospects
1. Contenir : révoquer les accès, bloquer l'export, identifier la période et les données concernées.
2. **Loi 09-08 / CNDP** : évaluer l'obligation d'information de la CNDP et des personnes. Faire appel à votre conseil juridique. Aucune communication publique sans validation.
3. Liste des personnes concernées : `scripts/data-protection/data-subject.ts export` (fichier hors Git).

### C. Site défiguré, spam SEO, redirection malveillante
1. Vérifier dans le journal : publications, liens externes ajoutés, redirections, réglages.
2. Restaurer les versions précédentes : chaque contenu a un historique (« Versions » → « Restaurer »). Supprimer les redirections illégitimes.
3. Search Console : contrôler les pages indexées (spam) et demander leur retrait si nécessaire.
4. Si le serveur lui-même est atteint : scénario E.

### D. Secret exposé (Git, journaux, capture d'écran)
1. Considérer le secret comme compromis, même s'il est retiré.
2. Rotation : base (`ALTER ROLE`), `PAYLOAD_SECRET`, jetons tiers (Meta, Google, SMTP, Turnstile, webhook), clé SSH de déploiement.
3. Si c'est dans Git : rendre le dépôt privé, faire la rotation, puis réécrire l'historique seulement si nécessaire (et avec accord). Un secret qui a été public reste compromis même après réécriture.

### E. Serveur compromis ou perdu (ransomware, panne)
1. Isoler : couper l'accès public (Cloudflare en mode « Under Attack » ou DNS), conserver une image disque si possible.
2. Reconstruire sur un serveur neuf (`VPS-HARDENING.md`), **nouveaux secrets** (`init-env.sh`), restauration depuis la copie externe chiffrée (`hooked-restore <env> offsite:…`).
3. Objectifs : RPO 24 h, RTO 4 h (`BACKUP-RESTORE.md`).

### F. Déni de service, inondation de faux leads
1. Cloudflare : règle de limitation, mode « Under Attack ». Nginx : `limit_req`.
2. Activer Turnstile (`TURNSTILE_SECRET_KEY`, gratuit).
3. Faux leads : statut « Spam » dans le CRM ; ne pas les supprimer avant analyse.

## 4. Rotation de tous les secrets (procédure)

| Ordre | Secret | Commande ou lieu | Effet |
| --- | --- | --- | --- |
| 1 | Comptes utilisateurs | Security Center (sessions) ; `npm run security:rotate -- --apply` pour les comptes locaux | Déconnexion |
| 2 | `APP_DB_PASSWORD` / `POSTGRES_PASSWORD` | `ALTER ROLE` dans le conteneur db, puis `.env.production`, puis redémarrage | Court arrêt |
| 3 | `PAYLOAD_SECRET` | `deploy/init-env.sh <env> --rotate` (en reportant les autres valeurs) | Toutes les sessions et toutes les 2FA sont réinitialisées |
| 4 | `WEBHOOK_SIGNING_SECRET` | `.env.production` + n8n | Webhooks refusés tant que n8n n'est pas mis à jour |
| 5 | Jetons tiers (Meta CAPI, GSC, Bing, SMTP, Turnstile) | Console de chaque fournisseur | — |
| 6 | Clé SSH de déploiement | Nouvelle clé, secret GitHub `VPS_SSH_KEY`, retrait de l'ancienne de `authorized_keys` | — |

## 5. Contacts

| Rôle | Contact |
| --- | --- |
| Hébergeur | Support Hostinger (espace client) |
| Cloudflare | Tableau de bord (si utilisé) |
| CNDP | www.cndp.ma |
| Conseil juridique | à renseigner |
