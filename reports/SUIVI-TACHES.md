# Suivi des tâches — mise en production hookeddigitalagency.com

Tenu à jour par Claude Code. Dernière mise à jour : 13/12/2026 10:00.
Règles : accord de la direction pour DNS, suppression de données, `prod-quick.sh go-live`, dépense, saisie de secret.
Aucun secret n'est recopié ici.

## Tâches

| # | Tâche | État | Résultat / remarque |
|---|-------|------|---------------------|
| 1 | Vider l'historique shell du VPS (jeton collé par erreur) | ✅ | `history -c` + `tmux clear-history` dans les sessions `hooked` et `hooked-final` ; `/root/.bash_history` : 0 ligne ressemblant à un jeton |
| 2 | Mettre le staging à jour sur develop (≥ 345151e) | ✅ | `/srv/hooked-staging` sur f2c75c4 |
| 3 | `staging-quick.sh offsite` (remote chiffré `hooked-offsite`) | ✅ | 1re mise en place 09:44, remplacée par la rotation (tâche 5) |
| 4 | `staging-quick.sh restore-test --offsite` | ✅ | 125 s, comptages identiques, 0 écart de séquence |
| 5 | Rotation complète de la sauvegarde Drive (accord direction 13/12) | ✅ | 10:37–10:48 : nouveau jeton collé par la direction (portée `drive.file` vérifiée : seul `hooked-backups` visible), nouvelles clés générées, toutes les sauvegardes recopiées chiffrées. Clés notées par la direction puis fichier supprimé (`shred`). 10:56 : nouvelle sauvegarde db-2026-12-13-1049 + `restore-test --offsite` OK (68 s, comptages identiques, 0 écart de séquence). Historique : révocation faite par la direction mais **ancien jeton encore accepté** (test 10:12, copie détruite). Ancien jeton = accès à **tout** le Drive (autres dossiers visibles), pas seulement `drive.file`. Ancien dossier : 25 objets, 135 Mo. Script `/root/offsite-rotation.sh` prêt (jeton saisi sans écho, purge définitive, nouvelles clés → fichier 600). 10:17 : anciennes sauvegardes purgées définitivement (25 objets) ; ancien jeton révoqué via l'API Google (HTTP 200), refus vérifié (`invalid_grant`) ; remotes `hooked-raw` et `hooked-offsite` supprimés. Script adapté au format base64 de rclone récent (analyseur testé sur jetons fictifs) + contrôle de portée. |
| 6 | Test formulaire + CRM sur le staging | ✅ | Playwright 2/2 (conteneur jetable sur le VPS). Lead n° 14 : UTM, page source, consentement, score 23 / C |
| 7 | `prod-quick.sh prepare` | ✅ | Sauvegarde staging préalable db-2026-12-13-0950.dump. `/srv/hooked-prod`, port 3020, non indexable, CSP appliquée |
| 8 | `prod-quick.sh sync` (copie) | ✅ | 0 erreur pg_restore ; contenus = staging ; 0 lead / 0 session ; 1 253 médias ; 0 URL de staging. Sauvegarde avant copie : avant-sync-20261213-0952.dump |
| 9 | `prod-quick.sh check` | ✅ | Tous les contrôles OK ; sitemaps 393 URL ; Galaxy Voyage absent en prod |
| 10 | Rapport GO/NO-GO + enregistrements DNS exacts | ✅ | `reports/GO-NO-GO-2026-12-13.md` |
| 11 | Récupération des clés offsite | ✅ | Clés notées par la direction, fichier serveur supprimé (shred) |
| 11b | Relecture du staging | ✅ direction | Bascule décidée par la direction |
| 12 | DNS + « METTRE EN PRODUCTION » → `go-live` | ✅ 13/12 11:01 | DNS modifié par la direction (A `@` et `www` → 189.105.62.228, vérifié sur ns1/ns2.dns-parking.com, 8.8.8.8, 9.9.9.9 ; pas d’AAAA ; MX/SPF intacts). Sauvegarde avant-go-live-20261213-1101. Certificat Let’s Encrypt (→ 13/03/2027). Indexable : robots `Allow: /`, meta `index, follow`, pas de X-Robots-Tag. Cron production installé, 1re sauvegarde + copie externe OK |
| 13 | Search Console (propriété Domaine + sitemap) | ⏳ direction | Vérification par TXT DNS = accord direction |

## Journal

- 13/12 11:01 — `go-live` interrompu après le certificat et l’activation de l’indexation : 503 transitoire du proxy sur `robots.txt` juste après le redémarrage (`set -e`). Le site était sain (0 redémarrage). Étape restante (cron de production) faite à la main avec la commande exacte du script ; script corrigé (nouvelles tentatives).

- 13/12 10:12 — L’ancien jeton Drive restait valide malgré la révocation dans le compte Google et donnait accès à tout le Drive ; révoqué via l’API Google (HTTP 200), refus confirmé (`invalid_grant`).
- 13/12 — `rclone authorize` récent affiche un bloc base64 : script de rotation adapté (analyseur testé sur jetons fictifs).
- 13/12 10:48 — Fichier des clés écrit seulement à la fin du script (après ~10 min de copie) : un premier `cat` trop tôt montrait l’ancien contenu. Fichier réécrit avec les 2 clés seules, vérifiées identiques à la config, puis supprimé après notation.

- 13/12 — Connexion SSH refusée : clé chiffrée, agent Windows désactivé (droits admin requis). La direction a retiré la phrase de passe → connexion OK à 09:38.
- 13/12 — 1er lancement d'`offsite` interrompu par une erreur de filtre de ma part (sed), sans effet : rien n'avait été créé. 2e lancement OK.
- 13/12 — 1er test Playwright : téléchargement de l'image interrompu (réseau) ; relancé avec succès.
- 13/12 — Test CRM back-office (`tests/crm.spec.ts`) non relancé sur le staging : il exige le compte QA avec double authentification (secret). Vérification faite directement en base.
- 13/12 — Blog : 27 articles en brouillon → sitemap blog vide (cohérent, non bloquant).
- 13/12 — Images Docker ajoutées sur le VPS : `mcr.microsoft.com/playwright:v1.63.0-noble` (tests), `alpine:3.22` (copie des volumes).
