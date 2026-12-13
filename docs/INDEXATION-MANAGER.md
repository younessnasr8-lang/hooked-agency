# Indexation Manager — Hooked OS

Gestion automatique de l'indexation de hookeddigitalagency.com (FR, EN, AR) avec les seules méthodes officielles :
Google Search Console API (sitemaps, URL Inspection), protocole IndexNow (Bing, Yandex, Seznam, Naver, Yep),
API Bing Webmaster, et demandes d'indexation manuelles faites par une personne dans Search Console.

**Jamais** : API Google Indexing (réservée aux offres d'emploi et aux vidéos en direct), services d'indexation
« rapide » ou artificielle, soumissions répétées, URL du staging. **Aucun coût** : toutes les API utilisées sont gratuites
(projet Google Cloud sans facturation).

## Ce qui tourne tout seul sur le serveur (sans ordinateur ni Claude Code)

| Déclencheur | Quand | Ce qui est fait |
|---|---|---|
| Passage quotidien (tâche `indexationDaily`) | 04:40 UTC, après les sauvegardes | Tout le workflow ci-dessous, inspections Google dans le quota |
| Contrôle rapide | 3 min après une publication, une modification d'une page publiée, une dépublication ou une suppression (une seule fois par rafale) | Étapes 1 à 7 ; les URL nouvelles ou modifiées entrent dans la file Google |
| Bouton « Lancer un passage complet » | À la demande (Hooked OS → Indexation) | Comme le passage quotidien |

## Workflow appliqué à chaque URL publique (FR, EN, AR)

1. **Contenu et métadonnées** : réponse HTTP 200, title (30–65), meta description (70–170), un seul H1, contenu ≥ 150 mots.
2. **Canonical, hreflang, robots** : canonical = l'URL elle-même ; hreflang identiques au sitemap (fr-MA, en, ar-MA,
   x-default) ; ni noindex (balise ou en-tête) ni blocage robots.txt.
3. **Sitemap et lastmod** : l'inventaire est lu dans le sitemap servi par le site (généré à chaque requête depuis le
   CMS : une page publiée y apparaît avec son lastmod, une page dépubliée en sort).
4. **Maillage interne** : liens entrants comptés sur l'ensemble du site ; page orpheline ou page commerciale avec moins
   de 3 liens entrants signalée.
5. **llms.txt / llms-full.txt** : générés à chaque requête ; présence des pages services et villes vérifiée.
6. **IndexNow** : URL nouvelles, modifiées (empreinte des éléments significatifs) ou supprimées (404/410/301), une
   seule fois par version et au plus toutes les 24 h. Une URL avec anomalie bloquante n'est jamais soumise.
7. **File de suivi Google** : URL nouvelle ou modifiée → inspection au prochain passage quotidien.
8. **Statut d'indexation** : API URL Inspection — 300 inspections par jour au maximum (limite Google : 2 000 par jour et
   600 par minute), 1 requête toutes les 1,2 s ; ordre : jamais inspectées, modifiées, non indexées, plus anciennes.
   Re-vérification : indexée tous les 14 jours, non indexée tous les 3 jours.
9. **Anomalies** : diagnostic par URL (cause probable + action) ; file des demandes manuelles priorisée (pages
   commerciales, français d'abord, URL inconnues ou découvertes avant « explorées non indexées ») ; environ 10 par jour.
10. **Confirmation** : une URL n'est « indexée » que si Google le dit (verdict PASS / « Submitted and indexed »).

## Tableau de bord : Hooked OS → Indexation (`/admin/indexation`)

Total des URL publiques, indexées, non indexées, en attente, découvertes non indexées, explorées non indexées, erreurs,
historique quotidien, historique des soumissions, dernière exploration Google, statut IndexNow, bouton d'inspection,
bouton de soumission IndexNow, file des demandes manuelles (« Demande faite » après le clic dans Search Console).
Données : collections `index-urls` (une ligne par URL) et `index-submissions` (journal). JSON : `/api/index-urls/dashboard`.

## Garde-fous

- **Mode « live »** seulement si `INDEXATION_ENABLED=true` **et** `SITE_INDEXABLE=true` **et** domaine
  `hookeddigitalagency.com`. Sinon « simulation » : contrôles exécutés, aucune URL envoyée, aucune requête Google
  (le staging ne peut donc rien soumettre, même mal configuré).
- Les contrôles lisent le site par l'adresse interne de l'application (`http://127.0.0.1:3000`), en lecture seule.
- Aucun identifiant dans Git ni dans le CMS : uniquement dans `/srv/hooked-prod/.env.production` sur le serveur.
- Aucune modification automatique de contenu, de robots.txt, de noindex ou de redirection : ces corrections sont
  recommandées par le Technical SEO Agent et validées par la direction.

## Répartition des comptes Google (décision de la direction, 13/12/2026)

| Compte | Rôle | Services |
|---|---|---|
| Compte « marketing » (propriétaire actuel) | Propriétaire, inchangé | Search Console (propriété existante), Google Ads, Keyword Planner, Bing Webmaster Tools |
| Compte « technique » | Infrastructure | Projet Google Cloud, compte de service Indexation Manager, GA4, GTM |

Le pont entre les deux est le **compte de service** : il appartient au projet Cloud du compte technique et reçoit
l'autorisation « Complète » sur la propriété Search Console du compte marketing. Aucune propriété n'est recréée, aucune
propriété ne change de propriétaire, les sauvegardes Google Drive (rclone `hooked-offsite`) ne sont pas touchées.

## Autorisations à fournir

### Google Search Console (obligatoire pour l'inspection et la soumission du sitemap)

1. **Projet Google Cloud** (gratuit, sans facturation) : console.cloud.google.com → Nouveau projet « hooked-indexation ».
2. **Activer l'API** : API et services → Bibliothèque → « Google Search Console API » → Activer.
3. **Compte de service** : IAM et administration → Comptes de service → Créer (nom « hooked-indexation », aucun rôle
   de projet nécessaire) → onglet Clés → Ajouter une clé → JSON. Le fichier téléchargé est un secret.
4. **Accès à la propriété** : Search Console → propriété hookeddigitalagency.com → Paramètres → Utilisateurs et
   autorisations → Ajouter un utilisateur → adresse du compte de service (`…@….iam.gserviceaccount.com`) →
   autorisation **Complète** (nécessaire pour soumettre le sitemap ; « Restreinte » ne permet que l'inspection).
5. **Type de propriété** : propriété de domaine → `GSC_SITE_URL=sc-domain:hookeddigitalagency.com` ; propriété
   préfixe d'URL → `GSC_SITE_URL=https://hookeddigitalagency.com/`.
6. **Dépôt de la clé** : `GSC_SERVICE_ACCOUNT_JSON` (contenu du JSON sur une ligne) dans
   `/srv/hooked-prod/.env.production`, par la direction ou par copie directe du fichier sur le serveur (jamais par
   e-mail ni dans une conversation).

### Bing Webmaster Tools et IndexNow

1. **IndexNow** (aucun compte) : une clé publique est générée sur le serveur (`INDEXNOW_KEY`, 32 caractères
   hexadécimaux) et servie sur `https://hookeddigitalagency.com/indexnow-key.txt`.
2. **Bing Webmaster Tools** (recommandé pour suivre l'indexation Bing / Copilot) : bing.com/webmasters → Ajouter un
   site → « Importer depuis Google Search Console » (vérification automatique) → l'onglet IndexNow montre les URL reçues.
3. **Clé API Bing** (facultative : déclaration du sitemap et statistiques) : Paramètres → Accès à l'API → Clé API →
   `BING_WEBMASTER_API_KEY` et `BING_SITE_URL=https://hookeddigitalagency.com/`.

## Activation en production (après validation du déploiement)

```bash
# 1. Déployer la version (migration indexation_manager appliquée au démarrage)
bash /srv/hooked-staging/deploy/prod-quick.sh update
# 2. Renseigner dans /srv/hooked-prod/.env.production : INDEXATION_ENABLED=true, INDEXNOW_KEY, GSC_*, (BING_*)
# 3. Redémarrer l'application (sans reconstruction) puis vérifier
cd /srv/hooked-prod && docker compose -p hooked-production -f docker-compose.yml -f docker-compose.traefik.local.yml --env-file .env.production up -d app
curl -s https://hookeddigitalagency.com/indexnow-key.txt
# 4. Hooked OS → Indexation : mode « production », trois connexions au vert, « Lancer un passage complet »
```

Premier passage : les 393 URL du sitemap sont envoyées une fois à IndexNow, le sitemap est soumis à Google, puis
300 URL sont inspectées par jour (tout le site en 2 jours), pages commerciales d'abord.

## Recette

- `npx tsx --test tests/unit/indexation.test.ts` : analyse des sitemaps et des pages, robots.txt, contrôles, empreinte,
  classement Google, diagnostic, priorités.
- `INDEXATION_FETCH_BASE=http://127.0.0.1:<port> NEXT_PUBLIC_SITE_URL=… SITE_INDEXABLE=true npx tsx scripts/indexation-check.ts`
  : contrôles techniques en lecture seule sur toutes les URL du sitemap (sans base, sans soumission).
- `npx tsx scripts/indexation-run.ts manual` : passage complet (simulation hors production).
