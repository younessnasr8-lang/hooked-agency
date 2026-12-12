# Tests de sécurité — Hooked Agency / Hooked OS

Tous les tests visent **uniquement localhost** (les scripts refusent toute autre adresse) sur la base isolée `hooked_qa`. Identifiants : `.secrets/local-accounts.env` (hors Git). Les comptes de test par rôle sont recréés à chaque exécution avec un mot de passe aléatoire.

## 1. Commandes

```bash
sh scripts/qa-db-clone.sh                                 # base isolée = copie de la base de développement
npm run build && bash /tmp/startqa.sh                     # serveur de production local (port 3000)
node scripts/security/roles-test.mjs                      # 44 contrôles de permissions
BASE_URL=http://localhost:3000 node scripts/security-tests.mjs   # 80 attaques contrôlées (stuffing en dernier : bloque l'IP 15 min)
BASE_URL=http://localhost:3000 npx playwright test        # 96 tests E2E (double authentification comprise)
npm run security:scan                                     # npm audit + secrets de tout l'historique + motifs de code
```

## 2. Résultats (12/12/2026)

| Suite | Avant correctifs | Après |
| --- | --- | --- |
| Attaques contrôlées (`reports/security/tests-results.json`) | 66/78 (12 échecs, `tests-results-avant.json`) | **80/80** |
| Permissions (`reports/security/roles-results.json`) | 28/28 (ancienne version, sans contrôles de sécurité) | **44/44** |
| E2E fonctionnels | 96/96 | **96/96** avec 2FA |
| `npm audit` production | 5 élevées, 11 modérées | **0 élevée**, 11 modérées |
| Secrets dans l'historique Git | — | **0** (1 mot de passe de test, révoqué) |

## 3. Couverture

| Catégorie OWASP | Tests |
| --- | --- |
| A01 Contrôle d'accès / API1 BOLA / API5 BFLA | Lecture anonyme de 18 collections, lead par id (anonyme, traducteur), brouillons, réglages, création anonyme de lead et d'utilisateur, « premier compte », 14 routes personnalisées sans authentification, export de leads par un traducteur, SEO en masse, réglages et redirections par un traducteur, CSRF depuis une origine étrangère, redirections ouvertes (6), traversée de répertoires et fichiers sensibles (15 chemins) |
| A02 / A07 Authentification et sessions | Verrouillage après 5 échecs, credential stuffing (25 comptes), énumération par « mot de passe oublié », jeton réutilisé après déconnexion, JWT modifié, `alg: none`, attributs des cookies, 2FA obligatoire (API et interface) |
| A03 Injection | SQL (16 variantes : where, sort, locale, temporisation), XSS réfléchi (paramètres, chemin, 404, aperçu), pollution de prototype, injection de formules CSV |
| A04 Conception / fichiers | HTML déguisé en PNG, SVG scripté, exécutable déguisé, 30 Mo, archive corrompue, bombe zip (80 Ko → 80 Mo), import de 9 Mo, double extension |
| A05 Configuration | GraphQL désactivé, empoisonnement de cache (X-Forwarded-Host, X-Original-URL), en-tête Host, en-têtes de sécurité, CSP, frame-ancestors, /admin non indexable |
| API4 Consommation de ressources | `limit=0&depth=10` anonyme, plafond authentifié, corps de 6 Mo |
| SEO | Aucun traitement différent pour un faux Googlebot (pas de cloaking) |

## 4. À exécuter sur le staging (non faisable ici)
- **OWASP ZAP** baseline puis scan authentifié (contexte avec cookie de session et 2FA validée), en dehors des heures d'usage.
- **Trivy** sur l'image Docker construite et sur la configuration (`trivy config .`).
- En-têtes réels derrière Nginx et Cloudflare (HSTS, CSP), TLS (SSL Labs), contournement de Cloudflare (`curl --resolve`).
- Restauration complète chronométrée (RTO).
- Démarrage avec le compte `hooked_app`, redémarrage des conteneurs, persistance.
- Les suites ci-dessus, avec `BASE_URL` du staging : à autoriser explicitement, car les scripts refusent aujourd'hui tout autre hôte que localhost.

## 5. Limites
- Gitleaks, Semgrep, Trivy et ZAP n'ont pas été exécutés localement : le mode automatique a bloqué le téléchargement de leurs binaires. Les équivalents locaux (scan de l'historique, motifs de code, npm audit) et la CI (`.github/workflows/security.yml`) couvrent ce besoin en attendant.
- Pas de test de charge (refusé précédemment par la politique de l'environnement).
