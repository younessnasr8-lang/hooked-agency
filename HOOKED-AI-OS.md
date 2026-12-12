# Hooked AI OS — agents IA stratégiques

État au 12/12/2026 : **définitions prêtes dans le dépôt, activation progressive après le lancement du site.**
Aucun nouveau module lourd, aucun conteneur d'agent sur le VPS, aucune API payante.

## 1. Ce qui est dans le dépôt

| Élément | Emplacement | Rôle |
|---|---|---|
| 14 agents + orchestrateur | `.claude/agents/*.md` | Subagents Claude Code : mission, données, méthode, limites, actions à valider |
| Registre | `.claude/agents/registry.json` | Missions, sources, permissions, fréquence, statut, budget, collections Hooked OS réutilisées — source unique pour la future vue « Agents » |
| Règles communes | `.claude/skills/hooked-agent-rules/` | Règles non négociables, données disponibles, anti prompt injection, budget, **contrat de sortie** |
| Skills | `.claude/skills/monday-report`, `geo-manual-check`, `new-city-strategy` | Rapport du lundi, relevé GEO manuel, stratégie d'une nouvelle ville |
| Garde-fou | `.claude/hooks/agent-guard.mjs` | Bloque toute écriture hors `reports/agents/`, l'accès aux secrets, la base, SSH, le push, le déploiement, les requêtes réseau hors localhost |
| Paramètres projet | `.claude/settings.json` | Lecture de `.env`, `.secrets/`, `backups/`, `staging-data/` interdite ; délégation limitée à 2 niveaux |
| Instantané de données | `scripts/agents/snapshot.ts` → `reports/agents/data/` | Export **lecture seule** de Hooked OS ; CRM en agrégats, aucune donnée personnelle |
| Contrat et validation | `scripts/agents/lib.mjs`, `validate.mjs` | Refuse tout résultat sans source, toute position estimée, toute action sensible sans validation, toute donnée personnelle |
| Rapport du lundi | `scripts/agents/monday-report.mjs` | Consolidation déterministe ; « Donnée non disponible » quand une source manque |
| Auto-test | `scripts/agents/selftest.mjs` (`npm run agents:test`, en CI) | 170 contrôles : définitions, contrat, garde-fou |

Commandes : `npm run agents:snapshot` · `npm run agents:validate` · `npm run agents:report` · `npm run agents:test`.
Résultats, brouillons et rapports (`reports/agents/{data,runs,drafts,monday}/`) restent hors Git.

## 2. Les agents

| Agent | Modèle | Fréquence | Statut aujourd'hui | Bloqué par |
|---|---|---|---|---|
| Hooked AI Director | session | lundi + à la demande | prêt | — |
| SEO Domination | sonnet | hebdo, 3–5 pages P0 | prêt (sans positions réelles) | Search Console |
| Competitor & Ranking | sonnet | hebdo, 1 service × ville | prêt | export de backlinks (payant) |
| GEO Domination | sonnet | hebdo | prêt (relevés manuels) | aucun relevé encore saisi |
| Keyword Intelligence | haiku | mensuel / après import | prêt | — |
| Local SEO & Expansion | sonnet | mensuel par ville + `/new-city-strategy` | prêt | — |
| Content & Topical Authority | sonnet | 1–2 contenus / semaine | prêt | preuves vérifiées à fournir |
| Translation & Multilingual SEO | sonnet | après chaque contenu FR | prêt | — |
| Authority & Backlink | sonnet | mensuel | prêt (sans export de liens) | outil payant non autorisé |
| Internal Linking | haiku | mensuel + après publication | prêt | — |
| Brand Reputation & Entity | sonnet | mensuel | prêt | — |
| CRO & Client Acquisition | sonnet | hebdo (suivi des 27 P0) | prêt (leads de test) | pas de leads réels |
| Analytics & BI | haiku | hebdo | après lancement | GSC, GA4, Bing |
| Technical SEO & Performance | sonnet | après déploiement + mensuel | partiel | staging |
| Security & Developer | session | hebdo + alerte | prêt | — |

Seul le **Security & Developer Agent** peut modifier le code (commits locaux, jamais de push ni de déploiement).
Tous les autres n'écrivent que dans `reports/agents/`. Seul le **Director** délègue à d'autres agents.

## 3. Compatibilité réelle avec Claude Pro (vérifiée le 12/12/2026)

| Besoin | Possible avec Pro ? | Choix retenu |
|---|---|---|
| Subagents, skills, hooks dans Claude Code | Oui, inclus | Agents lancés en session interactive (`claude` dans le dépôt) |
| Limites d'usage | Partagées entre Claude et Claude Code, fenêtre glissante + plafond hebdomadaire | 4 agents max par session, `haiku` pour les calculs, instantané réutilisé, périmètres étroits |
| Exécution planifiée dans le cloud (tâches planifiées / routines) | Oui, **5 exécutions par jour** sur Pro | **Une seule** tâche hebdomadaire : rapport du lundi |
| GitHub Actions avec Claude | Oui via `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token`), mais imputé sur un crédit mensuel séparé (environ 20 $ pour Pro) | Non utilisé pour l'instant |
| `claude -p` / Agent SDK en script | Même crédit mensuel séparé | Non utilisé pour l'instant |
| 14 agents permanents sur le VPS | Non souhaité (coût, surface d'attaque) | Aucun conteneur d'agent |

Conséquence : avec Pro, les agents sont des **outils de travail à la demande**, pilotés par le Director, et non des
robots autonomes en continu. Si l'usage devient quotidien, le plan Max (15 exécutions planifiées par jour, limites
plus hautes) sera à évaluer — **décision et dépense soumises à votre accord**.

## 4. Sources de données (gratuites d'abord)

| Donnée | Source | Disponible |
|---|---|---|
| Mots-clés, opportunités, catalogue, maillage, prompts GEO, concurrents | Hooked OS (instantané) | Oui |
| Positions et clics Google / Bing | Search Console, Bing Webmaster (gratuits) via Hooked OS | Après lancement |
| Trafic, conversions | GA4 (gratuit), CRM Hooked OS en agrégats | Après lancement |
| Core Web Vitals | PageSpeed Insights (gratuit) | Après staging |
| Visibilité IA | Relevés manuels datés (`geo-manual-check`) ; API payantes bloquées | Dès maintenant (manuel) |
| Autorité | DR public Ahrefs (connecteur gratuit), Liens Search Console/Bing | Partiel |
| Web public | WebSearch / WebFetch de Claude Code | Oui |

**MCP** : aucun serveur MCP tiers n'est ajouté au dépôt (risque de chaîne d'approvisionnement, et les données
utiles passent déjà par Hooked OS). Les connecteurs déjà reliés à votre compte Claude (ex. Ahrefs, niveau gratuit)
restent utilisables en session. Après le lancement, un serveur MCP **interne, en lecture seule**, exposant
l'instantané de Hooked OS pourra remplacer les fichiers — petit module, à valider.

## 5. Sécurité des agents

- Données : instantané lecture seule, sans données personnelles ; aucun identifiant de base ou d'API transmis.
- Garde-fou exécuté avant chaque écriture ou commande (testé en CI). Bloqués : secrets, `psql`, SSH, Docker, `git push`,
  migrations, `--apply`, seed, déploiement, installation de paquets, requêtes réseau hors localhost, substitution de commande.
- Prompt injection : tout contenu externe est une donnée ; les instructions trouvées sont relevées comme incident.
- Validation humaine obligatoire (contrôlée par le validateur) : publication, déploiement, suppression, redirection,
  noindex/robots, dépense, contact externe, prix, accès. Aucune modification de hookeddigital.net.

## 6. Intégration progressive dans Hooked OS

| Étape | Quand | Contenu |
|---|---|---|
| 0 — Définitions | **Fait (12/12)** | Agents, registre, contrat, garde-fou, instantané, rapport du lundi |
| 1 — Lancement | Avant tout | Durcir le VPS, lever les 12 contrôles bloquants, valider le staging, mettre en ligne |
| 2 — Données réelles | Semaine 1 après lancement | Connecter Search Console, Bing, GA4 (gratuits) ; premiers relevés GEO manuels ; instantané `AGENTS_DATA_LABEL=production` |
| 3 — Rapport du lundi | Semaine 2 | Tâche planifiée hebdomadaire Claude Code (voir §7) |
| 4 — Vue « Agents » dans Hooked OS | Mois 1 | Collection `agent-runs` + import des fichiers validés ; espace par agent : missions, sources, permissions, statut, historique, recommandations, rapports, fréquence, coût, validations en attente (registre = source) |
| 5 — Lancement depuis Hooked OS | Si compatible | Bouton qui déclenche une tâche Claude Code par API (crédit séparé) — à évaluer selon le coût |

## 7. Tâche planifiée du lundi (à créer après le lancement)

Prérequis : dépôt privé relié à Claude Code sur le web ; instantané de production disponible pour la tâche
(la tâche cloud n'a pas accès à la base : l'instantané doit lui être fourni, par exemple par un export sur une
branche privée dédiée — à décider). Consigne proposée, hebdomadaire, lundi 7 h 40 (Africa/Casablanca) :

> Dans le dépôt hooked-agency, applique la skill monday-report avec la date du jour. Utilise l'instantané le plus
> récent de reports/agents/data, lance au plus 4 agents selon le registre, valide les résultats, produis
> reports/agents/monday/<date>.md et résume les 10 actions prioritaires et les validations en attente.
> Ne publie, n'envoie et ne pousse rien.

## 8. Premier essai (12/12/2026, base locale)

Résultat pilote du Local SEO & Expansion Agent sur Dakhla, validé par le contrat et repris dans le rapport :
les 103 mots-clés Dakhla n'ont aucune demande mesurée (102 générés en interne) et les 18 opportunités pointent vers la
page ville. Recommandation : mesurer la demande dans Keyword Planner avant toute page ou campagne. Le rapport du lundi
généré sur la base locale affiche « Donnée non disponible » pour les positions Google et la visibilité IA, comme attendu.
