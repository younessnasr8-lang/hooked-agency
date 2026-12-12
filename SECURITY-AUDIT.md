# Audit de sécurité — Hooked Agency (12/12/2026)

Périmètre : code au commit c54fa90 + corrections du 12/12, base de développement, base de test isolée, scripts `deploy/`,
dépôt GitHub. Aucun test intrusif, aucun service externe sollicité.

## Synthèse

| Priorité | Constat | État |
| --- | --- | --- |
| **P0** | **Dépôt GitHub public** (`younessnasr8-lang/hooked-agency`) : code, rapports internes, structure de l'admin et mots de passe des comptes de test lisibles par tous | **Décision requise** : passer le dépôt en privé (gratuit, Settings → General → Danger Zone) |
| **P0** | Le compte `qa@hooked.local` (rôle admin) existe dans la base de développement ; son mot de passe figure dans les tests E2E (dépôt public). L'export initial l'aurait transporté sur le staging | **Corrigé** : `deploy/export-dev-data.sh` remplace les mots de passe de tous les comptes `@hooked.local` dans la copie exportée et révoque les sessions. Testé : ancien mot de passe refusé, nouveau mot de passe admin accepté |
| **P0** | Ancien export `staging-data/20261211-0826` (hors Git) : contient encore les anciens mots de passe | **À ne pas utiliser.** Refaire l'export au moment du staging (non supprimé : aucune suppression sans votre accord) |
| **P0** | Limitation des envois du formulaire contournable : l'IP était lue dans la 1re valeur de `X-Forwarded-For`, falsifiable par le visiteur | **Corrigé** : `X-Real-IP` (posé par Nginx), sinon dernière valeur de `X-Forwarded-For` |
| **P0** | 8 profils d'experts (prénoms, fonctions) publiés sans contrôle de validation : ils s'afficheraient en production sans accord confirmé des personnes (données personnelles) | **Décision requise** : ajouter un champ « Accord confirmé » (recommandé) ou dépublier |
| P1 | Dépendances (production) : 5 élevées, 11 modérées. `sharp` mis à jour (0.35.4 → 0.35.6, faille librsvg). Restent : `exceljs` → `unzipper` (« zip slip ») et `archiver` ; `@payloadcms/richtext-lexical` → `happy-dom` ; `drizzle-kit` / `esbuild` (outillage) | `exceljs` lit les fichiers en mémoire (aucune extraction sur disque) : risque faible, import réservé aux rôles autorisés. Surveiller les mises à jour Payload ; pas de correctif automatique sans régression (`npm audit fix --force` rétrograderait des paquets) |
| P1 | Pas d'en-tête Content-Security-Policy | Ajouter une CSP en mode « report-only » puis l'appliquer (GTM, GA4, Meta à autoriser) |
| P1 | Pas de double authentification sur l'admin | Staging : mot de passe Nginx devant tout le site (prévu). Production : restreindre `/admin` (IP ou mot de passe Nginx) ou plugin 2FA |
| P1 | Médias : tous formats d'image acceptés, SVG compris (surface sharp/librsvg, scripts SVG) | **Corrigé** : JPEG, PNG, WebP, AVIF, GIF, MP4, WebM uniquement. Les 179 médias existants sont en WebP |
| P1 | Arrêt de PostgreSQL : délai Docker de 10 s, puis SIGKILL | **Corrigé** : `stop_grace_period: 60s` ; sommes de contrôle des pages (`--data-checksums`) à la création du volume |
| P2 | L'admin charge l'éditeur de code Monaco depuis `cdn.jsdelivr.net` (champs JSON/code de Payload) | Acceptable ; à autoriser explicitement dans la future CSP |
| P2 | Limiteur de débit en mémoire (une instance) | Suffisant pour une instance ; Valkey prévu si plusieurs instances |

## Contrôles conformes

- **Secrets** : aucun `.env`, aucune clé privée, aucun motif de clé API (Google, AWS, OpenAI, clés PEM) dans l'historique Git ;
  `.env`, `.env.production` et `staging-data/` ignorés. Secrets de production générés sur le serveur (`deploy/init-env.sh`, chmod 600).
- **Authentification** : verrouillage après 5 échecs pendant 15 min, session de 8 h, cookie `SameSite=Lax` et `Secure` en production,
  création du premier compte réservée, rôles modifiables par un administrateur seulement.
- **Autorisations** : 7 rôles, **28/28 contrôles conformes** (12/12) — traducteur sans publication, commercial sans accès aux contenus,
  analyste en lecture, utilisateurs et réglages réservés à l'admin ; garde anti-dépublication 5/5.
- **Formulaires** : validation stricte (zod), champ piège anti-robots, consentement obligatoire, limitation par IP (Nginx `limit_req` + application).
- **En-têtes** : `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`, `poweredByHeader` désactivé ;
  HSTS posé par Nginx.
- **Indexation** : hors production, `robots.txt` bloque tout, `X-Robots-Tag: noindex` (Nginx) et `SITE_INDEXABLE=false`.
- **Exposition réseau** (prévue) : application liée à 127.0.0.1, base sans port exposé, services partagés sur 127.0.0.1.
- **Données de preuve** : chiffres clés, logos clients et études de cas non vérifiés masqués en production (`verified`).
- **Sauvegardes** : dump chiffrable, empreintes SHA-256 vérifiées à la restauration, contrôle des séquences, restauration testée.

## Actions

| # | Action | Priorité | Qui |
| --- | --- | --- | --- |
| 1 | Passer le dépôt GitHub en privé | P0 | Vous (2 minutes) |
| 2 | Décider du traitement des 8 profils d'experts (champ « Accord confirmé » ou dépublication) | P0 | Vous, puis développement |
| 3 | Ne pas utiliser l'export du 11/12 ; refaire l'export au moment du staging | P0 | — |
| 4 | Créer les comptes nominatifs sur le staging, puis changer le mot de passe à usage unique du super-admin | P1 | Vous |
| 5 | CSP en report-only, puis appliquée | P1 | Développement |
| 6 | Protection de `/admin` en production (IP ou mot de passe Nginx) | P1 | À la mise en ligne |
| 7 | Suivre les mises à jour de Payload / exceljs | P2 | Mensuel |
