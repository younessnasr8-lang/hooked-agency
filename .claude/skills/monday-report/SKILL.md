---
name: monday-report
description: Produit le rapport stratégique du lundi de Hooked Agency (positions Google, visibilité IA, concurrents, opportunités par service et ville, contenus, backlinks, technique et sécurité, leads, 10 actions prioritaires). À lancer avec /monday-report, chaque lundi ou à la demande.
disable-model-invocation: true
argument-hint: "[AAAA-MM-JJ]"
---

# Rapport stratégique du lundi

À exécuter par le **Hooked AI Director** (ou directement dans la session principale).

1. **Données** : si `reports/agents/data/manifest.json` a plus de 24 h ou n'existe pas, lancer `npm run agents:snapshot`.
   Sans accès à la base (tâche planifiée dans le cloud), utiliser l'instantané le plus récent et indiquer sa date.
2. **Missions de la semaine** (4 au maximum, périmètres étroits, voir `.claude/agents/registry.json` → `schedule`) :
   - toujours : `analytics-bi` (mesures de la semaine) ;
   - en rotation : `seo-domination` sur 3 à 5 pages P0, `competitor-ranking` sur un service × ville,
     `geo-domination` (préparation et analyse des relevés), `technical-seo` après un déploiement,
     `security-dev` si le journal de sécurité ou `npm audit` signale un problème.
   - ne pas relancer un agent dont un résultat valide de moins de 7 jours couvre déjà le même périmètre.
3. **Validation** : `npm run agents:validate` ; corriger ou écarter les résultats non conformes.
4. **Consolidation** : `npm run agents:report -- --date=$ARGUMENTS` (date du jour si vide) →
   `reports/agents/monday/<date>.md`. Le script n'invente rien : une source absente apparaît comme « Donnée non disponible ».
5. **Relecture** : ouvrir le rapport, vérifier que chaque action prioritaire est compréhensible, qu'aucune donnée de test
   n'est présentée comme un résultat, et que les validations demandées sont claires.
6. **Message final** (10 lignes maximum) : 3 faits marquants, les 10 actions, les validations en attente, les lacunes.

Le rapport ne publie rien et n'envoie rien. La diffusion (e-mail, Hooked OS) est une action validée par Youness.
