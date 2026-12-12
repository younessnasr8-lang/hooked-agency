# Audit de sécurité final — Hooked Agency / Hooked OS (12/12/2026)

**Référentiels :** OWASP Top 10 (2021), OWASP API Security Top 10 (2023), OWASP ASVS 4.0 niveau 2.

**Environnement :**
- local, isolé : base de test `hooked_qa`, build de production, comptes de test dédiés ;
- aucune donnée réelle visée, aucun service externe sollicité, aucune dépense ;
- aucun déploiement, aucune suppression de données, hookeddigital.net non touché.

**Verdict : NO-GO production.** Voir le §5 : il reste des conditions que vous seul pouvez lever (dépôt privé, tests sur le staging, informations et accords). En revanche, **aucune vulnérabilité critique ou élevée exploitable connue ne reste ouverte dans le code.**

> Tests fonctionnels réussis ≠ audit de sécurité réussi. Les deux ont été menés séparément : 96 tests de bout en bout (fonctionnels) d'un côté, 80 tests d'attaque contrôlés et 44 contrôles de permissions de l'autre.

## 1. Méthode et outils

| Outil | Usage | Résultat |
| --- | --- | --- |
| `npm audit` (production) | Dépendances | **0 critique, 0 élevée** (contre 5 élevées au départ), 11 modérées (risque résiduel, §4) |
| Recherche de secrets sur tout l'historique Git (`npm run security:scan`, motifs Gitleaks) | 41 commits, toutes branches | **0 secret réel** ; 1 mot de passe de compte de test exposé → **révoqué** |
| Recherche de motifs de code dangereux (motifs Semgrep : eval, child_process, SQL brut, HTML brut, TLS, SSRF) | `src/**` | 7 occurrences revues, **0 vulnérabilité** (§3, V-24) |
| `scripts/security-tests.mjs` | 80 attaques contrôlées (OWASP / API Top 10) | 66/78 au premier passage → **80/80** après correctifs |
| `scripts/security/roles-test.mjs` | 44 contrôles de permissions (moindre privilège, BOLA/BFLA) | **44/44** |
| Playwright E2E (96 tests) | Non-régression, double authentification comprise | **96/96** |
| Gitleaks, Semgrep, Trivy officiels | Exécutés sur GitHub Actions (workflow `Sécurité`, 12/12/2026) : historique complet, 128 règles Semgrep sur 552 fichiers, Trivy 0.69.3 (dépendances, secrets, Dockerfile, compose) | Gitleaks **0 fuite** · Trivy **0 élevée/critique** · npm audit **0 élevée** · Semgrep **1 constat (V-26) corrigé**, à reconfirmer au prochain passage. Non exécutés en local (téléchargement de binaires bloqué par le mode automatique) |
| OWASP ZAP | — | **Non exécuté** (même raison). À lancer sur le staging (`SECURITY-TESTS.md` §4) |

## 2. Synthèse des vulnérabilités

| Gravité | Trouvées | Corrigées et testées | Ouvertes |
| --- | ---: | ---: | ---: |
| Critique | 1 | 1 (code) | 0 dans le code ; le dépôt reste public (action de votre part) |
| Élevée | 9 | 9 | 0 |
| Moyenne | 12 | 11 | 1 partielle (CSP en report-only) |
| Basse | 3 | 3 | 0 |

## 3. Détail (preuve, impact, correctif, test, risque résiduel)

Les preuves détaillées (requête, statut, extrait de réponse) sont dans `reports/security/tests-results-avant.json` (avant correctifs) et `reports/security/tests-results.json` (après).

| ID | Gravité | Composant | Preuve reproductible | Impact | Correctif | Test après correction | Risque résiduel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V-01 | **Critique** | Dépôt GitHub + comptes locaux | Dépôt public ; `qa@hooked.local` (rôle admin) avec mot de passe en clair dans 11 lignes de tests | Prise de contrôle de l'admin de tout environnement chargé depuis la base de développement | Rotation de tous les comptes `@hooked.local`, révocation des 33 sessions, identifiants hors Git (`.secrets/`, 600), tests sans mot de passe en dur, export initial qui neutralise les comptes | Ancien mot de passe refusé ; `security-tests` A07 | **Le dépôt doit passer en privé (vous)** ; l'historique conserve l'ancien mot de passe (inutilisable) |
| V-02 | Élevée | API REST, brouillons | `GET /api/services?where[_status][equals]=draft&draft=true` en anonyme → 200, 1 brouillon | Fuite de contenus non publiés (tarifs, offres) | Lecture anonyme limitée à `_status = published` sur toutes les collections à brouillons ; globals brouillons refusés en anonyme | A01-anon-drafts → 0 document | Aucun |
| V-03 | Élevée | API REST (DoS applicatif) | `GET /api/services?limit=0&pagination=false&depth=10` → **158 s**, puis 500 | Un seul visiteur bloque le serveur | Plafonds REST : 100 documents en anonyme, 2 000 authentifié, profondeur 3 ; `maxDepth` 5 | API4-depth-limit → 194 ms | Pas de limitation de débit globale par IP (à faire au niveau Nginx / Cloudflare) |
| V-04 | Élevée | Authentification admin | Mot de passe seul pour l'admin et l'API | Compte admin compromis = site compromis | **Double authentification TOTP obligatoire** (admin, super-admin), cookie signé lié à la session Payload, anti-rejeu, 8 codes de secours hachés, secret chiffré AES-256-GCM, réinitialisation par le super-admin | A07-2fa-enforced : API 401, /admin → /securite/2fa | Pas de clé matérielle (WebAuthn) : amélioration future |
| V-05 | Élevée | Connexion | 25 tentatives sur 25 comptes depuis une IP → aucun blocage | Credential stuffing | 10 échecs / 15 min / IP → 429 + journal + alerte | A07-credential-stuffing → 429 | Compteur en mémoire (une instance) ; à doubler par `limit_req` Nginx |
| V-06 | Élevée | Rôles | Un « admin » pouvait attribuer « super-admin » (à lui-même ou à d'autres) | Élévation de privilèges | Rôle super-admin attribuable ou retirable uniquement par un super-admin ; changement de rôle journalisé (critique) | roles-test : « s'attribuer super-admin » → 403 | Aucun |
| V-07 | Élevée | Dépendances | `happy-dom` (SSRF, contournement), `unzipper` (zip slip), `sharp` (librsvg) | Exécution ou lecture côté serveur via des fichiers piégés | `overrides` npm (happy-dom 21.0.4, unzipper 0.12.5, archiver 7.0.1, uuid 11.1.1), `sharp` 0.35.6, ExcelJS chargé hors bundle | `npm audit` : 0 élevée ; import/export Excel testés | Les dépendances transitives de Payload et d'ExcelJS doivent rester surveillées (CI hebdomadaire) |
| V-08 | Élevée | Fichiers (médias) | Formats `image/*` acceptés, SVG compris | XSS stocké via SVG, surface librsvg | Formats limités : JPEG, PNG, WebP, AVIF, GIF, MP4, WebM ; type réel vérifié | HTML déguisé, exécutable déguisé, SVG → 400 | Aucun |
| V-09 | Élevée | Base de données | L'application se connectait avec le super-utilisateur PostgreSQL | Une injection éventuelle aurait tous les droits | Compte `hooked_app` sans privilège, propriétaire de sa seule base ; `statement_timeout` 60 s ; réseau Docker interne | Validé sur PostgreSQL : application 200, accès refusé aux autres bases et extensions | **Non testé sous Docker** (indisponible ici) : à vérifier au staging |
| V-10 | Élevée | Formulaire de devis | IP lue dans la 1re valeur de `X-Forwarded-For` | Contournement de la limite anti-spam | IP de confiance : `TRUSTED_IP_HEADER`, puis `X-Real-IP`, puis dernière valeur de XFF | E2E formulaire | Configurer `TRUSTED_IP_HEADER=cf-connecting-ip` derrière Cloudflare |
| V-11 | Moyenne | Exports CRM / SEO | `=HYPERLINK("https://evil…")` exporté tel quel en CSV | Injection de formules dans Excel | Préfixe `'` devant `= + - @` (exports CSV / Excel, mots-clés, opportunités) ; retiré à l'import | A03-csv-formula-injection | Aucun |
| V-12 | Moyenne | Import Excel / CSV | Fichier corrompu ou trop gros → 500 ; aucune protection contre les bombes zip | Déni de service, consommation mémoire | Limites 5 Mo (fichier) et 8 Mo (requête) ; inspection de l'archive avant décompression (2 000 entrées, 60 Mo décompressés, taux de compression 150, chemins, ZIP64) | Bombe zip 80 Ko → 80 Mo refusée en quelques ms ; 9 Mo → 413 | Aucun |
| V-13 | Moyenne | Données personnelles (équipe) | 8 profils d'experts publiés sans contrôle d'accord | Non-conformité loi 09-08 | Champ « Accord écrit confirmé » (admin) ; profil masqué en production et dans l'API publique sans accord | Lecture anonyme → seuls les profils publiés et consentis | Aucun |
| V-14 | Moyenne | En-têtes navigateur | Pas de CSP | XSS : pas de seconde ligne de défense | CSP en report-only, rapports dans le journal ; `CSP_ENFORCE=true` pour l'appliquer ; COOP, Permissions-Policy, frame-ancestors | A05-csp | **Partiel** : `unsafe-inline` nécessaire (Next, GTM) ; à appliquer après une période de rapports sur le staging |
| V-15 | Moyenne | Webhooks sortants | Corps non signé | Usurpation de notifications vers n8n | Signature HMAC-SHA256 + horodatage (anti-rejeu 5 min) | journey-test : signature valide et fraîche | Le récepteur doit vérifier la signature (procédure dans `SECURITY-ARCHITECTURE.md`) |
| V-16 | Moyenne | SEO / redirections | Redirection 301 vers n'importe quel domaine | Redirections malveillantes, perte de popularité | Cibles limitées au domaine du site (+ `REDIRECT_ALLOWED_HOSTS`), journalisées | roles-test : cible externe → 400 | Aucun |
| V-17 | Moyenne | Sessions | Jeton de 8 h, pas de révocation à distance | Session volée utilisable longtemps | Inactivité 1 h, révocation à distance (Security Center), sessions révoquées à la réinitialisation de la 2FA | A07-logout-revokes | Aucun |
| V-18 | Moyenne | Traçabilité | Aucun journal des connexions ni des actions sensibles | Incident non détectable | Journal append-only (`security-events`) : connexions, échecs, verrouillages, 2FA, rôles, réglages, redirections, exports, lecture et modification de leads, publications en masse, liens externes, CSP ; alertes signées (`SECURITY_WEBHOOK_URL`) | roles-test : journal non supprimable, même par le super-admin | Rétention du journal à décider (proposition : 12 mois) |
| V-19 | Moyenne | CI/CD | Actions non épinglées, permissions par défaut | Compromission de la chaîne de build | Actions épinglées par empreinte, `permissions: contents: read`, `persist-credentials: false` ; workflow sécurité (Gitleaks, Semgrep, Trivy, npm audit) | Revue | Protection des branches : selon votre offre GitHub (§5) |
| V-20 | Moyenne | Docker | Pas de limites ni de durcissement | Évasion ou épuisement de ressources | `no-new-privileges`, `cap_drop: ALL`, limites mémoire, CPU et processus, `/tmp` en tmpfs, base sur réseau interne | `docker compose config` valide | **Non testé en exécution** (Docker indisponible ici) |
| V-21 | Moyenne | SEO / robots IA | ClaudeBot et Google-Extended (entraînement) autorisés comme s'ils servaient à la recherche | Politique incohérente (GPTBot bloqué) | Robots classés en recherche / à la demande / entraînement ; entraînement bloqué par défaut ; outil public corrigé | robots.txt de production relu | Décision de la direction sur l'entraînement |
| V-22 | Moyenne | Sauvegardes | Dumps locaux lisibles par le groupe | Lecture des données clients sur le serveur | `umask 077`, empreintes SHA-256, état publié pour le Security Center ; copie externe chiffrée (rclone crypt) | Restauration réelle mesurée (1 s + 2 s) | Copie externe non activée (choix du stockage) |
| V-23 | Basse | Upload | Fichier de 30 Mo → 500 | Erreurs, journaux bruyants | Refus 413 dès le proxy (médias 16 Mo) | A04-upload-size → 413 | Aucun |
| V-24 | Basse | Revue de code | 7 motifs relevés (`dangerouslySetInnerHTML` ×2, `fetch` ×4, SQL ×1) | — | Revus : JSON-LD échappé, script statique, URLs fixes du code, SQL statique (aucune interpolation) | — | Aucun |
| V-26 | Moyenne | Chiffrement des secrets TOTP | Déchiffrement AES-GCM sans longueur d'étiquette imposée (Semgrep `gcm-no-tag-length`) | Une étiquette tronquée affaiblit l'authentification du chiffré | `authTagLength: 16` + refus de toute étiquette ≠ 16 octets ; test : chiffré valide déchiffré, étiquette tronquée refusée | Faible |
| V-25 | Basse | PostgreSQL | Arrêt Docker en 10 s, puis SIGKILL | Récupération au redémarrage | `stop_grace_period: 60s`, sommes de contrôle | Diagnostic du 12/12 | Aucun |

**Régression détectée pendant les tests et corrigée :** mon premier journal de sécurité écrivait l'événement de connexion pendant que Payload verrouillait la ligne de l'utilisateur, ce qui créait un interblocage (connexion bloquée). L'écriture est désormais différée ; elle a été retestée par 44 permissions, 80 attaques et 96 E2E.

## 4. Risques résiduels acceptés (à revoir)

| Risque | Pourquoi accepté pour l'instant | Échéance |
| --- | --- | --- |
| 11 dépendances modérées (esbuild, drizzle-kit, glob via archiver) | Outillage de développement ou fonction non utilisée (glob `ignore`) ; aucun correctif sans rétrograder Payload | CI hebdomadaire |
| `unsafe-inline` dans la CSP | Imposé par Next.js (scripts en ligne) et GTM ; passage aux nonces = chantier dédié | Après le staging |
| Limiteurs en mémoire | Une seule instance prévue ; Valkey disponible si plusieurs instances | Si mise à l'échelle |
| Monaco chargé depuis jsDelivr dans l'admin | Composant interne de Payload ; autorisé dans la CSP | — |
| ZAP non exécuté ; Gitleaks/Semgrep/Trivy seulement en CI | Bloqués en local par le mode automatique | ZAP sur le staging |
| Chaîne d'outils de sécurité | `aquasecurity/trivy-action` et `setup-trivy` ont été compromis le 19/03/2026 (GHSA-69fq-xp46-6x23) : remplacés par l'image officielle Trivy 0.69.3 épinglée par digest | Surveiller les avis Trivy |

## 5. Conditions de mise en production (votre liste)

| Condition | État |
| --- | --- |
| Aucune vulnérabilité critique ou élevée exploitable ouverte | ✅ dans le code (0 en dépendances élevées, 80/80 attaques) ; ⛔ **dépôt public** |
| Identifiants exposés inutilisables | ✅ rotation faite, sessions révoquées, export neutralisé |
| Administration suffisamment protégée | ✅ 2FA obligatoire, verrouillage, limite par IP, inactivité 1 h, révocation ; ⏳ liste d'IP et protection Cloudflare au staging |
| Permissions testées | ✅ 44/44 |
| Données clients protégées | ✅ rôles, journal de consultation, exports neutralisés, conservation et droits outillés ; ⏳ CNDP, relecture juridique |
| Restauration des sauvegardes vérifiée | ✅ en local ; ⏳ sur le serveur, avec la copie externe |
| Sécurité des API et webhooks validée | ✅ signatures, plafonds, BOLA/BFLA ; ⏳ réception côté n8n à configurer |
| Tests de sécurité sur le staging terminés | ⛔ staging non créé (hébergement reporté) : ZAP, Trivy image, en-têtes réels, TLS |
