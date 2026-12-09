# Sécurité

## Implémenté
- Rôles : super-admin, admin, SEO, rédacteur, traducteur, commercial, analyste (`src/access/roles.ts`).
  Le premier compte créé devient super-admin ; seuls les admins attribuent des rôles.
- Auth Payload : 5 tentatives puis verrouillage 15 min, session 8 h, cookies `SameSite=Lax`, `Secure` en prod.
- Leads (données personnelles) : jamais exposés publiquement, accès par rôle, consentement enregistré.
- Formulaire : validation serveur, honeypot, délai minimum, rate limiting par IP.
- En-têtes : nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, pas de `X-Powered-By`.
- JSON-LD échappé. Secrets uniquement en variables d'environnement (`.env*` ignorés par Git).
- Conteneur non-root, base non exposée hors du réseau Docker, app liée à 127.0.0.1 derrière Nginx.

## À faire avant production
HSTS via Nginx, sauvegardes chiffrées externalisées + test de restauration, monitoring, rate limiting Redis
si plusieurs instances, politique de confidentialité (loi 09-08), adaptateur email pour les mots de passe oubliés.
