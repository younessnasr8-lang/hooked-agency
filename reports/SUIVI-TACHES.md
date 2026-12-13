# Suivi des tâches — mise en production hookeddigitalagency.com

Tenu à jour par Claude Code. Dernière mise à jour : 13/12/2026 10:00.
Règles : accord de la direction pour DNS, suppression de données, `prod-quick.sh go-live`, dépense, saisie de secret.
Aucun secret n'est recopié ici.

## Tâches

| # | Tâche | État | Résultat / remarque |
|---|-------|------|---------------------|
| 1 | Vider l'historique shell du VPS (jeton collé par erreur) | ✅ | `history -c` + `tmux clear-history` dans les sessions `hooked` et `hooked-final` ; `/root/.bash_history` : 0 ligne ressemblant à un jeton |
| 2 | Mettre le staging à jour sur develop (≥ 345151e) | ✅ | `/srv/hooked-staging` sur f2c75c4 |
| 3 | `staging-quick.sh offsite` (remote chiffré `hooked-offsite`) | ✅ | Drive déjà autorisé, remote chiffré créé, 1re copie externe OK. Clés **non affichées** : `/root/CLES-OFFSITE-A-RECUPERER.txt` (root, 600) |
| 4 | `staging-quick.sh restore-test --offsite` | ✅ | 125 s, comptages identiques, 0 écart de séquence |
| 5 | Révoquer les 2 jetons Drive exposés + refaire `offsite` | ⏳ direction | Non bloquant ; suppression de `hooked-raw` et nouveau jeton = accord/saisie direction |
| 6 | Test formulaire + CRM sur le staging | ✅ | Playwright 2/2 (conteneur jetable sur le VPS). Lead n° 14 : UTM, page source, consentement, score 23 / C |
| 7 | `prod-quick.sh prepare` | ✅ | Sauvegarde staging préalable db-2026-12-13-0950.dump. `/srv/hooked-prod`, port 3020, non indexable, CSP appliquée |
| 8 | `prod-quick.sh sync` (copie) | ✅ | 0 erreur pg_restore ; contenus = staging ; 0 lead / 0 session ; 1 253 médias ; 0 URL de staging. Sauvegarde avant copie : avant-sync-20261213-0952.dump |
| 9 | `prod-quick.sh check` | ✅ | Tous les contrôles OK ; sitemaps 393 URL ; Galaxy Voyage absent en prod |
| 10 | Rapport GO/NO-GO + enregistrements DNS exacts | ✅ | `reports/GO-NO-GO-2026-12-13.md` |
| 11 | Récupération des clés offsite + relecture staging | ⏳ direction | |
| 12 | DNS + « METTRE EN PRODUCTION » → `go-live` + Search Console | ⏳ accord direction | |

## Journal

- 13/12 — Connexion SSH refusée : clé chiffrée, agent Windows désactivé (droits admin requis). La direction a retiré la phrase de passe → connexion OK à 09:38.
- 13/12 — 1er lancement d'`offsite` interrompu par une erreur de filtre de ma part (sed), sans effet : rien n'avait été créé. 2e lancement OK.
- 13/12 — 1er test Playwright : téléchargement de l'image interrompu (réseau) ; relancé avec succès.
- 13/12 — Test CRM back-office (`tests/crm.spec.ts`) non relancé sur le staging : il exige le compte QA avec double authentification (secret). Vérification faite directement en base.
- 13/12 — Blog : 27 articles en brouillon → sitemap blog vide (cohérent, non bloquant).
- 13/12 — Images Docker ajoutées sur le VPS : `mcr.microsoft.com/playwright:v1.63.0-noble` (tests), `alpine:3.22` (copie des volumes).
