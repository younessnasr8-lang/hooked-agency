# Architecture de sécurité — Hooked Agency / Hooked OS

La sécurité est portée par l'architecture elle-même, pas par un module ajouté. Chaque couche suppose que la précédente peut céder (défense en profondeur).

## 1. Chaîne d'une requête (cible : VPS, hébergement reporté)

```
Visiteur / robot
  └─ Cloudflare (DNS proxifié, SSL Full Strict, WAF selon offre, anti-DDoS)            [facultatif mais recommandé]
      └─ Nginx (443 seulement ; refuse toute IP non Cloudflare si Cloudflare est utilisé ; HSTS ; limit_req)
          └─ Application Next.js + Payload — écoute sur 127.0.0.1:3010 / 3020 (jamais exposée)
              ├─ src/proxy.ts : 2FA admin, liste d'IP /admin, taille des requêtes, langue admin
              ├─ Payload : authentification, contrôle d'accès par rôle et par champ, hooks de journalisation
              └─ PostgreSQL — réseau Docker interne (aucune route Internet, aucun port publié), compte hooked_app sans privilège
```

**Un seul reverse proxy.** Nginx sur l'hôte (scripts `deploy/`) **ou** Coolify (qui embarque Traefik/Caddy), jamais les deux sur les ports 80 et 443. Recommandation : garder Nginx, déjà scripté et testé, et ne pas installer Coolify. Si Coolify est retenu plus tard, il remplace Nginx et `setup-vps.sh` (voir `VPS-HARDENING.md` §7). Les certificats : certbot (Let's Encrypt) sur Nginx, ou certificat d'origine Cloudflare (15 ans) en mode Full Strict. Pas les deux à la fois pour le même domaine.

## 2. Authentification et sessions

| Mécanisme | Détail | Code |
| --- | --- | --- |
| Mot de passe | PBKDF2-SHA256 600 000 itérations (Payload) ; verrouillage 5 échecs / 15 min par compte | `src/collections/Users.ts` |
| Credential stuffing | 10 échecs / 15 min par IP → 429 (avant vérification du mot de passe) | hook `beforeOperation(login)` |
| Double authentification | TOTP (RFC 6238, 30 s, ±1 pas), **obligatoire pour admin et super-admin**, facultative pour les autres rôles. Secret chiffré AES-256-GCM (clé dérivée de `PAYLOAD_SECRET`) ; anti-rejeu (dernier pas utilisé mémorisé) ; 8 codes de secours hachés (HMAC), usage unique ; 10 codes faux / 15 min → blocage | `src/lib/security/core.ts`, `endpoints.ts`, `src/app/(security)/securite/2fa` |
| Cookie « second facteur validé » | `hooked-2fa` : HMAC(userId, sid, expiration 12 h), HttpOnly, Secure, SameSite=Strict, lié à l'identifiant de session Payload : inutile après déconnexion, révocation ou sur un autre compte | `signTfa` / `verifyTfa` |
| Contrôle | `src/proxy.ts` vérifie le jeton Payload (HS256) et le cookie 2FA **avant** tout accès à `/admin`, `/api` (sauf connexion et 2FA) et `/preview` | `src/proxy.ts` |
| Sessions | Jeton de 1 h renouvelé tant que l'utilisateur est actif (déconnexion après 1 h d'inactivité) ; sessions en base, révocables à distance | Security Center |
| Cookie de session | `payload-token` HttpOnly, Secure (production), SameSite=Lax ; CSRF : Payload n'accepte le cookie que depuis l'origine du site | — |

## 3. Autorisations (moindre privilège)

Contrôle à trois niveaux : collection, champ, route personnalisée. Testé par `scripts/security/roles-test.mjs` (44 contrôles).

| Rôle | Contenus | Réglages | CRM | Utilisateurs | Sécurité |
| --- | --- | --- | --- | --- | --- |
| Super-admin | Tout | Tout | Tout | Tout, dont super-admin | Security Center, journal, révocations, réinitialisation 2FA |
| Admin | Tout | Tout | Tout | Sauf rôle super-admin | — |
| Responsable SEO | Créer, modifier, publier | — | — | — | — |
| Rédacteur | Créer, modifier, publier | Menus, textes | — | — | — |
| Traducteur | Brouillons uniquement | Textes (brouillon) | — | — | — |
| Commercial | — | — | Lire, modifier (pas supprimer) | — | — |
| Analyste | Lecture, simulations | — | Lecture | — | — |

Accès direct aux données (BOLA) : un identifiant deviné ne donne rien sans le rôle. Visiteur anonyme : publiés uniquement, aucun brouillon, aucun lead, aucun utilisateur, volume et profondeur bornés.

## 4. Secrets

| Secret | Où | Rotation |
| --- | --- | --- |
| `PAYLOAD_SECRET` (signe les jetons, chiffre les secrets 2FA) | `.env.production` sur le serveur, 600, généré par `deploy/init-env.sh` | `init-env.sh --rotate` : invalide toutes les sessions **et les 2FA** (réenrôlement) |
| `POSTGRES_PASSWORD` (super-utilisateur, maintenance) / `APP_DB_PASSWORD` (application) | idem | `ALTER ROLE … PASSWORD`, puis redémarrage |
| `WEBHOOK_SIGNING_SECRET` | idem + n8n | Mettre à jour les deux côtés |
| Jetons Meta CAPI, GSC, Bing, PageSpeed, SMTP, Turnstile | idem, **jamais** dans le code frontend (seuls `NEXT_PUBLIC_*` y vont : identifiants publics par nature) | Selon le fournisseur |
| Secrets GitHub Actions (`VPS_*`) | Environnement « staging » / « production » de GitHub | Nouvelle clé SSH de déploiement |

Contrôles : `.gitignore` (`.env*`, `.secrets/`, `backups/`, `staging-data/`), Gitleaks en CI, `npm run security:scan` (historique complet). Aucun secret dans les réponses d'API (les champs 2FA ont `read: false`) ni dans les journaux (le journal ne copie jamais un mot de passe, un code ou un jeton).

## 5. Données et intégrations

| Flux | Protection |
| --- | --- |
| Formulaire → lead | Validation serveur (zod), champ piège, délai minimal, limite par IP fiable, Turnstile facultatif (`TURNSTILE_SECRET_KEY`), consentement obligatoire |
| Lead → n8n / WhatsApp / e-mail | Webhook signé : en-têtes `X-Hooked-Timestamp` et `X-Hooked-Signature: sha256=HMAC(secret, ts + "." + corps)` ; le récepteur rejette si signature fausse ou horodatage de plus de 5 min (vérification : `verifyWebhook` dans `src/lib/security/core.ts`, à reproduire dans n8n avec un nœud Crypto) |
| Meta Conversions API | Côté serveur uniquement, données hachées par Meta selon sa spécification, jeton en variable d'environnement |
| GA4 / GTM / Google Ads / Pixel | Après consentement (Consent Mode v2, refus par défaut) |
| GSC, Bing, PageSpeed | Lecture seule, jetons serveur, URLs fixes (pas de SSRF) |
| LibreTranslate | Réseau local (127.0.0.1) ; **les leads ne sont jamais traduits ni envoyés à un service d'IA** (la traduction ne porte que sur les collections éditoriales) |
| Futurs services d'IA | Voir `THREAT-MODEL.md` §6 (injection de prompt) : jamais de données de prospects, sorties toujours en brouillon, pas d'outil à effet de bord |

## 6. Intégrité SEO et réputation

- Publication réservée à admin, SEO et rédacteur ; garde anti-dépublication ; publication programmée vérifiée par rôle.
- Publications en masse, liens externes ajoutés, redirections et réglages (robots, sitemap, tracking) : journalisés.
- Redirections : uniquement vers le site (pas de redirection malveillante possible).
- Canonical, hreflang et données structurées sont générés par le code (non modifiables dans le CMS).
- Aucun traitement selon l'agent utilisateur (pas de cloaking) : un faux « Googlebot » n'obtient rien de plus.

## 7. Journal, alertes, Security Center

Le journal `security-events` est en ajout seul : aucune modification ni suppression par l'API, même pour le super-admin. Les événements critiques (verrouillage, rôle modifié, compte supprimé, code de secours utilisé, scan avec vulnérabilité élevée) déclenchent une alerte signée vers `SECURITY_WEBHOOK_URL`, limitée à une par type et par tranche de 10 minutes.

Le Security Center (`/admin/security`, super-admin) n'affiche que des données réelles :
- alertes ;
- configuration ;
- comptes, 2FA et sessions ;
- connexions et échecs ;
- événements suspects ;
- dernière analyse ;
- état des sauvegardes ;
- certificat ;
- incidents.

Il n'affiche aucun score.
