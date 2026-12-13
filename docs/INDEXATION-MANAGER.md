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

## Compte Google principal (décision de la direction, 13/12/2026, remplace la répartition en deux comptes)

Toutes les intégrations de Hooked Agency et de Hooked OS sont centralisées sur **un seul compte Google principal**
(adresse connue de la direction, volontairement absente de ce dépôt public) : Google Cloud et ses API, Search Console,
Google Drive (sauvegardes chiffrées), Bing Webmaster Tools, GA4, GTM, Google Business Profile, Google Ads.

| Service | Situation | Méthode, sans perte de données ni d'historique |
|---|---|---|
| Search Console (propriété existante, ancien compte) | Conservée | L'ancien compte ajoute le compte principal comme **propriétaire** ; la propriété n'est ni recréée ni supprimée |
| Google Cloud (projet, API Search Console, compte de service) | Nouveau, sur le compte principal | Projet gratuit, sans facturation |
| Bing Webmaster Tools | Nouveau, sur le compte principal | Import depuis Search Console (après l'étape précédente) |
| Sauvegardes Google Drive (rclone) | Migration de l'ancien Drive vers celui du compte principal | Mêmes clés de chiffrement ; nouvelle copie restaurée et validée **avant** la bascule ; ancien Drive conservé jusqu'à validation |
| Google Business Profile, Google Ads, GA4, GTM (s'ils existent sur l'ancien compte) | Conservés | Ajout du compte principal comme propriétaire / administrateur |

Règles : aucune propriété recréée ; aucun ancien accès retiré avant que le nouveau soit validé ; aucune dépense ; aucune
clé ni aucun jeton dans une conversation, un e-mail ou Git (dépôt sur le serveur par `scp` ou saisie masquée).

## Autorisations à fournir (toutes sur le compte principal)

### 1. Search Console : donner la propriété au compte principal (depuis l'ancien compte)

Search Console → propriété hookeddigitalagency.com → Paramètres → Utilisateurs et autorisations → Ajouter un
utilisateur → adresse du compte principal → autorisation **Propriétaire**. Les données et l'historique restent attachés
à la propriété, pas à l'utilisateur. Pour une propriété totalement indépendante de l'ancien compte, le compte principal
peut ensuite devenir propriétaire validé (enregistrement TXT DNS : accord de la direction requis).

### 2. Google Cloud et compte de service (connecté au compte principal)

1. **Projet** (gratuit, sans facturation) : console.cloud.google.com → Nouveau projet « hooked-indexation ».
2. **API** : API et services → Bibliothèque → « Google Search Console API » → Activer.
3. **Compte de service** : IAM et administration → Comptes de service → Créer (nom « hooked-indexation », aucun rôle
   de projet) → onglet Clés → Ajouter une clé → JSON. Le fichier téléchargé est un secret.
4. **Dépôt de la clé** sur le serveur, depuis le PC, sans l'ouvrir :
   `scp <fichier>.json root@189.105.62.228:/root/secrets/gsc-service-account.json` (puis `chmod 600`).
   Elle n'est copiée dans `/srv/hooked-prod/.env.production` (`GSC_SERVICE_ACCOUNT_JSON`) qu'à l'activation en
   production, validée par la direction.
5. **Accès à la propriété** : Search Console → Utilisateurs et autorisations → Ajouter un utilisateur → adresse du
   compte de service (`…@….iam.gserviceaccount.com`) → **Complète** (nécessaire pour soumettre le sitemap).
6. **Type de propriété** : domaine → `GSC_SITE_URL=sc-domain:hookeddigitalagency.com` ; préfixe d'URL →
   `GSC_SITE_URL=https://hookeddigitalagency.com/`.

### 3. Bing Webmaster Tools et IndexNow

1. **Bing Webmaster Tools** : bing.com/webmasters, connexion avec le compte principal → Ajouter un site → « Importer
   depuis Google Search Console » (vérification automatique, possible une fois l'étape 1 faite).
2. **Clé API Bing** (facultative) : Paramètres → Accès à l'API → Clé API → saisie masquée sur le serveur
   (`/root/secrets/bing-api-key`), puis `BING_WEBMASTER_API_KEY` et `BING_SITE_URL=https://hookeddigitalagency.com/`
   à l'activation en production.
3. **IndexNow** (aucun compte) : clé publique générée sur le serveur (`INDEXNOW_KEY`, 32 caractères hexadécimaux),
   servie sur `https://hookeddigitalagency.com/indexnow-key.txt` une fois la production activée.

### 4. Sauvegardes Google Drive (voir BACKUP-RESTORE.md, « Changement de compte Google »)

Restauration de l'existant vérifiée d'abord ; nouveau Drive connecté sous un remote temporaire avec les **mêmes clés
de chiffrement** ; copie complète puis restauration testée depuis le nouveau Drive ; bascule ; l'ancien Drive reste
intact jusqu'à la validation de la direction, qui révoque ensuite l'accès rclone de l'ancien compte.

### Retrait des anciens accès (seulement après validation)

Quand le compte principal est propriétaire partout et que chaque connexion est verte : l'ancien compte peut être retiré
de Search Console, Business Profile, Ads, etc., et l'accès rclone de l'ancien compte révoqué. Jamais avant.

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
