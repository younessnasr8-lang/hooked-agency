# Search Console dans Hooked OS

Lecture seule de la propriété **`sc-domain:hookeddigitalagency.com`** (propriété de domaine existante, jamais recréée).
hookeddigital.net n'est ni lu ni modifié.

## Ce que fait le module

| Fonction | Où | Fréquence |
|---|---|---|
| Import des performances par jour : niveau « page » (totaux exacts) et « requête × page » ; pays et appareil | `src/lib/searchconsole/sync.ts` | chaque jour à 05:50 UTC (`searchConsoleDaily`) |
| Historique : tous les jours disponibles chez Google (16 mois au maximum) absents de la base | même module, mode `backfill` | au premier passage, puis 60 jours par passage s'il en reste |
| Rattachement de chaque URL : langue, type de page, service, ville, document Hooked OS | `src/lib/searchconsole/attribution.ts` | à l'import |
| Tableau de bord FR / EN / AR : langue, page, service, ville, pays, appareil, requêtes et positions | `/admin/search-console` | lecture de la base |
| Cannibalisation : même requête, au moins deux pages avec chacune 20 % ou plus des impressions | `src/lib/searchconsole/analysis.ts` | calculée à l'affichage |
| Recommandations : CTR faible pour la position, requêtes en positions 8 à 20, cannibalisation | même module | calculées à l'affichage |
| Panneau « Search Console (28 jours) » dans l'éditeur de chaque page (barre latérale, sous l'assistant SEO) | `SearchConsoleActions.tsx` | à l'ouverture |
| Position réelle reportée sur les mots-clés suivis (requête identique, 31 derniers jours) | `keywords.position` | à chaque import |
| Sitemaps connus de Google : dates de lecture, erreurs, avertissements, URL envoyées | journal `index-submissions` | à chaque import |
| Inspection de chaque URL (URL Inspection API) | Indexation Manager, production uniquement | passage quotidien, quota 300 par jour par défaut |

Chaque jour importé remplace les lignes API du même jour : relancer une synchronisation ne crée pas de doublons.
Les 5 derniers jours sont rejoués à chaque passage, parce que Google consolide ses chiffres pendant environ 3 jours.
L'API Google Indexing n'est pas utilisée.

## Accès accordés, et rien de plus

- Projet Google Cloud existant **hooked-indexation** : compte de service `hooked-search-console`, **aucun rôle IAM**.
  Seule l'API « Google Search Console API » est activée. Aucune facturation.
- Search Console : le compte de service est ajouté en **Restreint**. Ce niveau suffit pour les performances,
  l'inspection d'URL et la liste des sitemaps.
  Il n'est ni propriétaire ni utilisateur avec accès complet. La soumission du sitemap reste manuelle (déjà faite).
  `GSC_SITEMAP_SUBMIT` reste absent.
- Portée OAuth utilisée : `webmasters.readonly`.

Ajouter un utilisateur demande d'être **propriétaire** de la propriété. Le compte propriétaire ouvre
Search Console → hookeddigitalagency.com → Paramètres → Utilisateurs et autorisations → Ajouter un utilisateur,
saisit `hooked-search-console@hooked-indexation.iam.gserviceaccount.com`, choisit « Restreint », puis valide.

## Clé : où elle vit

La clé JSON est créée par la direction dans Google Cloud, puis copiée **directement** sur le serveur :

```
scp hooked-indexation-xxxx.json root@<serveur>:/root/secrets/gsc-service-account.json
```

La commande `sudo bash deploy/gsc-key-install.sh` l'installe ensuite dans `/srv/hooked-secrets/gsc/` :
dossier 500 et fichier 400, propriétaire 1001 (utilisateur `nextjs` de l’application) : lisible par lui seul. La copie de dépôt est supprimée.
Le dossier est monté **en lecture seule** dans les conteneurs (`/run/hooked-secrets`).
La clé n'est ni dans Git, ni dans `.env.production`, ni dans les variables d'environnement, ni dans les journaux.
Seule l'adresse du compte est affichée.

Rotation : créer une nouvelle clé, relancer le script d'installation, puis supprimer l'ancienne clé dans Google Cloud.
Révocation : supprimer la clé dans Google Cloud. La synchronisation passe alors en « skipped » ou « error », sans autre effet.

## Commandes

```
npx tsx scripts/gsc-sync.ts check      # connexion et niveau d'accès (aucune écriture)
npx tsx scripts/gsc-sync.ts            # 5 derniers jours + historique manquant (60 jours au plus)
npx tsx scripts/gsc-sync.ts backfill   # tout l'historique disponible
```

Dans Hooked OS : SEO Intelligence → Search Console → « Synchroniser maintenant » ou « Importer tout l'historique manquant ».

## Connexion OAuth en lecture seule (mode retenu le 21/12/2026)

Le compte de service ne peut pas être ajouté pour l'instant (bug Google). La connexion passe donc par OAuth,
avec le compte propriétaire de la propriété.

- Projet Google Cloud `hooked-indexation`, Google Auth Platform :
  - application « Hooked OS Search Console », de type Externe, **en production** : le jeton n'expire pas au bout de 7 jours ;
  - domaine autorisé : `hookeddigitalagency.com` ;
  - portée unique : `webmasters.readonly`, classée non sensible par Google, donc sans validation à demander.
- Client OAuth « Application Web ». Redirection unique :
  `https://os.hookeddigitalagency.com/api/search-performance/gsc-oauth/callback`.
  La direction télécharge le JSON du client puis le copie sur le serveur, par exemple dans
  `/root/secrets/gsc-oauth-client.json`. `sudo sh deploy/gsc-key-install.sh <fichier>` l'installe en
  `/srv/hooked-secrets/gsc/gsc-oauth-client.json` (400, uid 1001).
- Hooked OS → SEO Intelligence → Search Console → « Connecter Search Console (lecture seule) » (administrateur, 2FA).
  Choisir le compte propriétaire de la propriété, puis accepter.
- Au retour de Google, le serveur contrôle trois choses :
  - le `state` signé, lié à l'administrateur, à usage unique et valable 10 minutes ;
  - la portée : **exactement** `webmasters.readonly`, sinon refus ;
  - l'accès réel à `sc-domain:hookeddigitalagency.com`, sinon refus.
- Le jeton d'actualisation est chiffré en base (AES-256-GCM, global `search-console-connection`). Il n'est jamais lisible
  par l'API. L'historique est ensuite importé en arrière-plan.
- Renouvellement du jeton d'accès automatique. Si Google révoque l'accès : statut « reconnexion nécessaire »,
  sans autre effet. « Déconnecter » révoque le jeton chez Google ; les données importées sont conservées.
- Inspection d'URL : en production dès que Search Console est connectée, **sans** `INDEXATION_ENABLED`.
  Les soumissions restent coupées : IndexNow, Bing et sitemap par l'API.
- Propriété verrouillée : toute autre valeur de `GSC_SITE_URL` désactive la connexion.
