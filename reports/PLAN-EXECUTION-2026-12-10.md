# Plan d'exécution — fonctionnalités restantes (10 décembre 2026)

Ce plan couvre 19 fonctionnalités : 2 partielles, 4 manquantes, 10 à valider et 3 bloquées.

**Principe** : rien n'est publié, déployé ni payé sans votre validation écrite. Chaque étape indique son contrôle de sortie.

**Ordre recommandé**
1. Débloquer ce qui ne dépend que de vous (validations).
2. Terminer le développement interne (manquants et partiels).
3. Traiter les accès (bloqués).
4. Préparer la mise en production.

---

## A. À valider (10) — vos décisions, puis publication par script contrôlé

| # | Élément | Ce que vous validez | Commande après accord | Contrôle de sortie |
| --- | --- | --- | --- | --- |
| V1 | **Growth marketing** (FR/EN/AR) | Relecture du brouillon `/fr/agence-growth-marketing` | `npx tsx scripts/publish-services.ts --ids=123 --confirm` | Page en ligne, liée depuis Stratégie, 360°, Leads B2B ; page tarif visible ; QA SEO 0 erreur |
| V2 | **Community management mensuel** (repositionné) | Relecture de `/fr/community-management`, `/ar/إدارة-حسابات-التواصل-الاجتماعي` | `npx tsx scripts/publish-services.ts --ids=119 --confirm` | Lié depuis Réseaux sociaux et Vidéo ; page tarif visible |
| V3 | 6 autres services brouillons (360°, TikTok, LinkedIn, Influence, Leads B2B, Automatisation) | Relecture | `publish-services.ts --ids=116,117,118,120,121,122` (maillage à compléter) | Les 15 liens tarifs conditionnels deviennent actifs |
| V4 | **Illustrations** (113 visuels) | Planche `reports/illustrations-planche.jpg` + aperçu des pages | `npx tsx scripts/publish-visuals.ts --confirm` | Visuels en ligne sur les pages publiées, Open Graph JPEG |
| V5 | 5 pages locales P2 | Relecture + case « Contenu local vérifié » | Publication dans Hooked OS | Hook qualité OK |
| V6 | 8 pages secteurs | Relecture ; ordre conseillé : santé, B2B, e-commerce, immobilier | Case « Page secteur en ligne » | QA SEO |
| V7 | 25 guides + 2 articles + 9 comparatifs | Relecture (statut « à relire » → « validé ») | Publication groupée (comparatifs avec l'article « choisir une agence ») | Academy indexable dès 3 guides publiés |
| V8 | Tarifs | Montants HT, formats, engagement | Case « Fourchettes validées » par service | Pages tarifs affichent les fourchettes |
| V9 | Preuves (17 références, 3 études de cas, équipe) | Accords écrits | Case `verified` | Visibles en production |
| V10 | Pages légales + Observatory + formulations d'accueil | Juriste, CNDP ; `OBSERVATORY_PUBLIC=true` | CMS + variable d'environnement | Mentions complètes |

## B. Manquant (4) — développement interne, sans dépense

| # | Élément | Étapes | Estimation | Contrôle |
| --- | --- | --- | --- | --- |
| M1 | **Sous-services de 9 services** | 1. Vous choisissez dans les 49 propositions (Excel « Expansion »). 2. Rédaction FR/EN/AR. 3. Illustrations générées automatiquement. 4. Enregistrement en brouillon. | 1 session | `check-multilingual` sans anomalie |
| M2 | **Textes encore codés en dur** (accueil, outils, extras tarifs, Academy, libellés) | Global « Contenus du site » dans Hooked OS ; migration des textes ; templates lus depuis le CMS avec repli sur le code | 1 à 2 sessions | Rendu identique (captures Playwright avant/après) |
| M3 | **Médiathèque** | Fait le 10/12 : 113 illustrations, WebP + AVIF + OG JPEG, ALT FR/EN/AR, champs administrables. Reste : vos photos réelles (équipe, bureau Technopark, tournages), qui remplacent les illustrations dans le même champ | Photos à fournir | Plus aucun visuel générique sur les pages stratégiques |
| M4 | **Relevés GEO** (0 observation) | Protocole manuel gratuit : 20 prompts prioritaires × 4 moteurs, 1 fois par mois, saisis dans « Observations IA ». L'API reste optionnelle (dépense à autoriser) | 2 h/mois | Tableau Intelligence alimenté |

## C. Partiel (2)

| # | Élément | Reste à faire | Dépend de |
| --- | --- | --- | --- |
| P1 | Tracking (GTM, GA4, Ads, Pixel, CAPI) | Saisir les IDs dans Paramètres du site ; tester le consentement et les conversions en staging | Vos IDs |
| P2 | Hooked Academy | Automatique dès 3 guides publiés : noindex levé, parcours alimentés | V7 |

## D. Bloqué (3) — accès ou dépense

| # | Élément | Débloquant | Puis |
| --- | --- | --- | --- |
| B1 | VPS / DNS staging / déploiement | IP + accès SSH + enregistrement A `staging` | `deploy/setup` durci, sauvegardes, puis déploiement **staging** seulement |
| B2 | Connecteurs GSC / GA4 / Bing / PSI | Staging en ligne + accès propriétaires | Imports automatiques |
| B3 | Mesure de performance | Staging en ligne (PSI) | Rapport Core Web Vitals, corrections |

## E. CRM avant production (sans suppression aujourd'hui)

1. `sh scripts/crm/backup-leads.sh` crée une sauvegarde des tables CRM, un CSV et une empreinte SHA-256, hors du dépôt Git.
2. `npx tsx scripts/crm/clean-test-leads.ts` lance une **simulation** qui liste les 8 leads « Test E2E <e2e@example.com> ».
3. Après votre accord : `npx tsx scripts/crm/clean-test-leads.ts --confirm --backup=<dump>`.
   - Le script refuse de supprimer sans une sauvegarde de moins de 24 h.
   - Il ne touche qu'aux leads `@example.com` au statut « nouveau » et sans valeur de deal.
4. En production, les tests E2E ne doivent viser que le staging, pour ne plus créer de leads de test.

## Calendrier proposé

| Ordre | Contenu | Prérequis |
| --- | --- | --- |
| 1 | V1, V2, V4 (Growth, CM, visuels) | Votre relecture |
| 2 | M1 (sous-services) puis M2 (textes dans le CMS) | Votre choix des sous-services |
| 3 | V3, V5, V6, V7 (publication éditoriale par lots) | Relectures |
| 4 | B1 → B2 → B3 (staging) puis P1 (tracking) | Accès VPS et IDs |
| 5 | V8–V10, nettoyage CRM, mise en production | Validation finale écrite |
