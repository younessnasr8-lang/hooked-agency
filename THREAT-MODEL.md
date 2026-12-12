# Modèle de menaces — Hooked Agency / Hooked OS

Méthode : STRIDE par actif.
- **S** usurpation (Spoofing) ;
- **T** altération (Tampering) ;
- **R** répudiation (Repudiation) ;
- **I** fuite d'information (Information disclosure) ;
- **D** déni de service (Denial of service) ;
- **E** élévation de privilèges (Elevation of privilege).

Probabilité et impact : 1 (faible) à 3 (fort). Mitigations en place au 12/12/2026.

## 1. Actifs

| Actif | Valeur | Attaquant probable |
| --- | --- | --- |
| Comptes admin Hooked OS | Contrôle total du site et du CRM | Opportuniste (credential stuffing), ancien collaborateur |
| Données des prospects (CRM) | Personnelles et commerciales (loi 09-08) | Concurrent, opportuniste, fuite interne |
| Contenus et référencement | Visibilité, réputation | Spammeurs SEO, défaceurs |
| Secrets (`PAYLOAD_SECRET`, base, jetons) | Clés de tout le reste | Opportuniste (dépôt public, journaux) |
| Sauvegardes | Copie complète des données | Accès au serveur ou au stockage externe |
| Disponibilité du site | Génération de prospects | Robots, DDoS |

## 2. Menaces et mitigations

| # | STRIDE | Menace | P × I | Mitigations | Reste à faire |
| --- | --- | --- | --- | --- | --- |
| M1 | S | Vol ou devinette du mot de passe admin | 3 × 3 | 2FA obligatoire, verrouillage par compte, limite par IP, alerte nouvelle IP | Liste d'IP admin (facultatif) |
| M2 | S | Rejeu d'un code 2FA ou d'un cookie | 2 × 3 | Anti-rejeu par pas TOTP, cookie lié à la session (sid) et signé | — |
| M3 | S/E | Jeton JWT forgé (rôle modifié, `alg: none`) | 2 × 3 | Signature HS256 vérifiée (Payload + proxy) ; testé | — |
| M4 | E | Élévation de rôle (mass assignment, admin → super-admin) | 2 × 3 | Accès par champ, garde super-admin, journal critique ; testé | — |
| M5 | I | Lecture anonyme de brouillons, leads, utilisateurs (BOLA) | 3 × 3 | Contrôle d'accès par rôle et par statut ; testé (18 collections) | — |
| M6 | I | Export massif du CRM | 2 × 3 | Leads non exportables par l'import/export ; consultation journalisée ; rôles | Rétention du journal |
| M7 | T | CSRF sur l'admin | 2 × 2 | Cookie accepté seulement depuis l'origine du site, SameSite ; actions serveur Next protégées | — |
| M8 | T/I | XSS (stocké ou réfléchi) | 2 × 3 | React (échappement), JSON-LD échappé, SVG refusés, CSP report-only | Appliquer la CSP |
| M9 | T | Injection SQL | 1 × 3 | ORM paramétré (Drizzle) ; 16 variantes testées ; compte base sans privilège | — |
| M10 | T | Fichier malveillant (déguisé, bombe zip, zip slip) | 2 × 3 | Type réel vérifié, formats limités, inspection d'archive, dépendances corrigées | — |
| M11 | I | SSRF | 1 × 2 | Aucune URL fournie par l'utilisateur n'est appelée côté serveur ; happy-dom corrigé | — |
| M12 | D | Requêtes lourdes, gros corps, inondation | 3 × 2 | Plafonds REST, 413, limites par IP ; Docker borné | Cloudflare + `limit_req` Nginx |
| M13 | T | Spam SEO, redirections malveillantes, dépublication | 2 × 3 | Rôles, garde anti-dépublication, redirections internes seulement, journal | — |
| M14 | T | Webhook forgé ou rejoué | 2 × 2 | HMAC + horodatage | Vérification côté n8n |
| M15 | I | Secret dans Git ou les journaux | 2 × 3 | Gitleaks CI, scan d'historique, champs secrets jamais renvoyés | Dépôt privé |
| M16 | R | Action contestée (qui a publié, exporté, changé un rôle ?) | 2 × 2 | « Modifié par », versions, journal append-only | — |
| M17 | I/T | Accès direct au serveur sans passer par Cloudflare | 2 × 2 | Application liée à 127.0.0.1 ; base sur réseau interne | Nginx limité aux IP Cloudflare, Authenticated Origin Pulls |
| M18 | D/I | Perte ou chiffrement du serveur (ransomware) | 1 × 3 | Sauvegarde quotidienne, copie externe chiffrée, restauration testée | Activer la copie externe |
| M19 | S | Faux robot (« Googlebot ») | 2 × 1 | Aucun contenu ni droit selon l'agent ; robots.txt n'est pas une protection | — |

## 3. Chaîne d'approvisionnement

- Dépendances : `npm audit` en CI, bloquant sur élevé ou critique ; overrides documentés.
- Actions GitHub épinglées par empreinte ; jeton en lecture seule.
- Images Docker officielles (`node`, `postgres:16-alpine`) ; analyse Trivy en CI.

## 4. Menaces internes

- Moindre privilège, comptes nominatifs, pas de compte partagé.
- Départ d'un collaborateur : désactiver le compte, révoquer ses sessions, réinitialiser sa 2FA, puis faire tourner les secrets qu'il connaissait.

## 5. Hors périmètre actuel

- Paiement en ligne : il n'y en a pas.
- Espace client : il n'y en a pas.

## 6. Futures fonctionnalités d'IA : injection de prompt

| Règle | Pourquoi |
| --- | --- |
| Jamais de données de prospects (CRM) envoyées à un service d'IA externe | Loi 09-08, confidentialité |
| Le contenu traité (pages, avis, pages concurrentes) est une **donnée**, jamais une instruction : séparation stricte du prompt système et du contenu | Une page piégée peut contenir des consignes |
| Aucune action à effet de bord déclenchée par un modèle (publication, envoi, suppression) : sortie toujours en brouillon, validée par un humain | Limite l'impact d'une injection |
| Sorties échappées avant affichage (React) ; liens et URLs générés vérifiés | XSS via sortie de modèle |
| Clés d'API côté serveur, quotas et budget plafonnés ; aucune API payante sans accord | Coût, abus |
| Journalisation des appels (sans contenu personnel) | Traçabilité |
