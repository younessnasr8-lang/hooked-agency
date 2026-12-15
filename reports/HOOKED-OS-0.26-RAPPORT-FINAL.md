# Hooked OS 0.26 — rapport technique final (staging)

- **Date :** 15/12/2026.
- **Dernier commit validé :** `879e381` (branche `develop`), déployé sur le staging.
- **Production :** inchangée, v0.25.1 (`a476971`).
- **Mise en production :** non effectuée, en attente d'accord explicite.

## Correctifs de cette dernière passe

| Sujet | Correction | Vérification |
|---|---|---|
| « Textes — blog, outils, ressources » illisible (page 404, API 500), y compris en production | Cause : PostgreSQL refuse une fonction à plus de 100 arguments, et le groupe « Études de cas », non réparti, avait été ajouté à ce formulaire (104 colonnes). Le groupe passe dans un nouveau formulaire, `ui-texts-cases`. Migration `20261215_091721_ui_texts_cases` : 73 colonnes restent dans le formulaire d'origine. | Formulaire vide en staging et en production (0 ligne) : aucune donnée perdue. La migration s'arrête sans rien modifier si une ligne existe. Répétition sur une copie de la base : les 5 formulaires sont lisibles, comptages identiques. Test unitaire : 90 colonnes au plus par formulaire. Site public inchangé (textes par défaut, comme avant). |
| Entrée « Pied de page » | Ancre inexistante remplacée par le formulaire Navigation ; l'onglet est indiqué dans l'infobulle. | Contrôle des routes |
| Menu transmis deux fois par page | Le serveur n'envoie plus que les identifiants autorisés ; le menu est reconstruit dans le navigateur à partir du module déjà chargé. | HTML : −7 Ko par page. Aucun JavaScript ajouté. |
| Requêtes du tableau de bord | Les sections sont calculées en parallèle ; les comptages identiques sont mutualisés. | Temps serveur du tableau de bord : 475 → 441 ms |
| Mobile | Fil d'Ariane masqué dans l'en-tête. Boutons de page (exports CSV) non réduits en icônes, libellés sur une ligne. | E2E mobile |
| Test E2E mobile | Le raccourci Ctrl+K est réessayé jusqu'à l'hydratation de la page (course de lancement, pas un défaut de l'application). | 6/6 |

## Validation sur `879e381` (staging)

| Contrôle | Résultat |
|---|---|
| TypeScript, tests unitaires, lint | 0 erreur ; 44/44 ; propre |
| Build, santé | OK |
| Équivalence de la matrice de couverture | 0 différence (38 services, 228 cellules) |
| E2E Hooked OS (ordinateur et mobile, 2FA réelle) | 6/6 |
| E2E site public | 77/77 sur ordinateur, 42/42 sur mobile |
| verify-release staging | Tous les contrôles passent |
| Routes d'administration | **105/105** entrées de navigation ouvertes ; un document ouvert en édition dans chacune des 32 collections non vides (11 vides) |
| Données | 0 table en baisse. Sauvegarde avant migration : `avant-ui-texts-cases-20261215-0924.dump`. Hausses dues aux tests uniquement (leads E2E, journaux). |
| Nettoyage | 0 compte de test, 0 route de test |

## Performance (staging, médianes, cache désactivé)

| Page | Temps serveur 0.25.1 | 0.26 avant optimisation | 0.26 final |
|---|---|---|---|
| Tableau de bord | 332 ms | 475 ms | 441 ms |
| Leads | 178 ms | 290 ms | 166 ms |
| Mots-clés | 254 ms | 305 ms | 326 ms |
| Sécurité | 111 ms | 151 ms | 76 ms |
| Intelligence | 979 ms | 874 ms | 869 ms |

- **JavaScript :** +19 Ko (+2 %), une seule fois grâce au cache.
- **CSS :** +5 Ko.
- **HTML :** +10 à 12 Ko par page par rapport à 0.25.1 (barre latérale en 12 groupes).
- **Mémoire au repos :** identique (environ 101 Mo).
- **Lecture des écarts :** hors tableau de bord, ils restent dans la variance mesurée (±60 ms d'une série à l'autre sur ce
  serveur partagé).
- **Tableau de bord :** il calcule une quarantaine d'indicateurs (+110 ms par rapport à l'ancien tableau de bord).

## Limites restantes

- **Hors périmètre (différés) :** intégrations externes (GSC, Bing, GA4, régies, SMTP, Turnstile), veille de
  réputation de la marque, fonctions avancées des agents IA (historique et coût des exécutions).
- **Vues existantes :** les 10 vues d'avant 0.26 (Security Center, Intelligence…) reprennent le thème et l'en-tête,
  mais leur mise en page interne n'a pas été refaite.
  - L'écran 2FA (`/securite/2fa`) garde son style de 0.25.
  - Le Security Center affiche « Environnement : production » sur le staging (libellé fondé sur `NODE_ENV`, antérieur
    à 0.26).
- **Maillage :** pas de graphe interactif à nœuds. La profondeur de clic vient du crawl d'audit.
- **Tableau de bord :** encore environ 110 ms plus lent que celui de 0.25.1, qui affichait beaucoup moins
  d'indicateurs.
- **Accès :** le staging de Hooked OS s'ouvre par staging.hookeddigitalagency.com/admin, derrière le mot de passe du
  staging, avec un compte du staging et la 2FA.
  - Le sous-domaine os-staging n'a pas d'enregistrement DNS (modification DNS soumise à accord).

## Mise en production (sur accord)

- **Procédure :**
  - vérification du commit de production et de l'ascendance ;
  - sauvegarde complète ;
  - `update` uniquement (jamais `sync` ni `prepare`) : la migration `ui_texts_cases` s'applique au démarrage ;
  - comptages avant et après ;
  - 2FA, `os.`, `verify-release`, E2E en lecture seule.
- **Retour arrière :**
  - redéploiement de `a476971` ;
  - la migration est réversible (`down`), sur une table vide.
- **Contenu :** le reclassement de 7 services, présent seulement sur le staging, n'est pas inclus.
  - Voir `reports/AUDIT-CONTENU-STAGING-PRODUCTION-2026-12-15.md`.
