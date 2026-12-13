# Marketing, Tracking & Scripts (Hooked OS, v0.23)

Module centralisé, administrable sans modifier le code : **Hooked OS → Marketing & Tracking** (`/admin/tracking`).

## 1. Principes

- **GTM = point central** du tracking navigateur (conteneur de Hooked : `GTM-PQ3D5HD2`). Une intégration chargée
  « via GTM » n'est jamais installée une seconde fois par le site (réglage « GTM point central »).
- **Consentement d'abord** (Consent Mode v2, loi 09-08). Par défaut, tout est refusé et posé avant toute balise. Les
  balises et les scripts se chargent selon leur catégorie :
  - nécessaire : sans accord ;
  - mesure : avec l'accord « mesure » ;
  - publicité : avec l'accord « publicité » ;
  - fonctionnel : avec l'un des deux.
- **Aucun script dans Hooked OS ni sur les pages privées.** Le gabarit public est le seul point de chargement, avec un
  filtre `/admin`, `/api`, `/securite`, `/preview` dans le navigateur. `/admin` reçoit en plus une CSP sans aucun
  domaine de balise.
- **Aucun secret en base ni dans le navigateur.** Les jetons restent dans les variables d'environnement du serveur :
  `META_CAPI_TOKEN`, `TIKTOK_EVENTS_TOKEN`, `LINKEDIN_CAPI_TOKEN`, `GA4_API_SECRET`, `GSC_SERVICE_ACCOUNT_JSON`,
  `BING_WEBMASTER_API_KEY`, `INDEXNOW_KEY`. Hooked OS n'affiche que leur présence.
- **Environnements isolés.**
  - La production (hookeddigitalagency.com) utilise l'« identifiant production ».
  - Le staging n'utilise QUE l'« identifiant de test ». S'il est vide, rien n'est chargé sur le staging.
  - Pour GTM : environnement de test `gtm_auth` / `gtm_preview` (GTM → Administration → Environnements).
  - Aucun événement de test n'est donc envoyé aux propriétés de production.

## 2. Collections et réglages

| Élément | Contenu | Droits |
|---|---|---|
| Tracking : intégrations | une fiche par intégration : activée, identifiants production / test, chargement via GTM ou direct, configuration, balises de vérification, état et dernier test | lecture : admin, analyste, SEO ; modification : admin |
| Tracking : scripts | scripts administrables : type, code, position head / début du body / fin du body, catégorie de consentement, langues, types de pages, chemins inclus / exclus, environnements, priorité, actif, validation | admin (modèles) ; JavaScript / HTML libre : super-admin avec 2FA validée |
| Tracking : événements | bibliothèque : clé, déclencheur, paramètres, destinations GA4 / Google Ads / Meta / TikTok / LinkedIn / UET, conversion, envoi serveur | admin |
| Tracking : journal | tests, événements serveur dédupliqués, session de test, modifications, validations, coupures | lecture seule |
| Tracking : réglages généraux | coupure d'urgence, GTM central, durées d'attribution | admin |

**Historique et restauration.** Chaque fiche (intégration, script, événement, réglages) garde ses 50 dernières
versions. Pour restaurer : ouvrir la fiche, onglet **Versions**, choisir une version, puis **Restaurer**. Chaque
modification est aussi inscrite au journal tracking et au journal de sécurité.

## 3. Scripts : modèles et validation

1. Préférez une **intégration native par identifiant**. Sinon, utilisez un modèle :
   - balise meta ;
   - script externe d'un domaine autorisé ;
   - JSON-LD.
2. Le **JavaScript ou HTML libre** est réservé au super-administrateur, avec la double authentification validée dans
   la session (création, modification, validation).
3. Un script actif ne se charge **qu'une fois validé** : bouton « Valider » du tableau de bord, en recopiant son nom.
   Toute modification du code, de la position ou de la catégorie change son empreinte. Il faut alors une nouvelle
   validation (la duplication n'est jamais validée d'office).
4. Contrôles bloquants à la validation :
   - `eval`, `new Function`, `document.write`, `javascript:` ;
   - attributs `on…=`, iframe, balise `<script>` dans un JS libre ;
   - domaine hors liste blanche (CSP) ;
   - HTTP non chiffré, meta interdite, JSON-LD invalide.
5. Avertissements affichés au validateur : cookies / stockage, données personnelles, requêtes réseau.

## 4. Événements (bibliothèque par défaut)

| Clé | GA4 | Meta | Déclencheur | Conversion |
|---|---|---|---|---|
| page_view | page_view | PageView | chargement | non |
| view_content | view_content | ViewContent | type de page : article, étude de cas, page | non |
| service_view | view_service | ViewContent | type de page : service, service × ville | non |
| whatsapp_click / phone_click / email_click | idem | Contact | lien (motif) | **jamais** (règle bloquante) |
| form_start | form_start | — | premier champ touché | non |
| lead | generate_lead | Lead | formulaire **enregistré par le serveur** | oui |
| request_quote | request_quote | — | lead depuis la page devis | non (sous-ensemble de Lead) |
| audit_start / audit_complete / tool_used | idem | — | appel dans le code | non |
| qualified_lead | qualify_lead | QualifiedLead | étape CRM « Qualifié » | oui |
| schedule | schedule | Schedule | étape CRM « Rendez-vous » | oui |
| opportunity | working_lead | — | étape CRM « Proposition » | non |
| converted_lead | close_convert_lead | Purchase | étape CRM « Gagné » | oui |

- **dataLayer** :
  `{ event: <nom GA4>, hooked_event: <clé>, event_id, page_type, page_locale, is_conversion, … }`.
  Les déclencheurs GTM se configurent sur `hooked_event`. Nom, e-mail, téléphone et message ne sont jamais poussés.
- **Déduplication.** Le même `event_id` sert au navigateur et au serveur (Pixel ↔ Conversions API). Côté CRM, la clé
  `événement:lead-ID` fait qu'un événement n'est envoyé qu'une fois par lead, même après un retour d'étape. Les
  doublons sont signalés dans le journal.
- **Un formulaire en échec ne déclenche rien.** La conversion n'est poussée qu'après la réponse « succès » du serveur.

## 5. Attribution et CRM

- **Captures.** UTM, GCLID, GBRAID, WBRAID, FBCLID, TTCLID, MSCLKID, li_fat_id, source, page d'arrivée et langue.
  - Dernier contact : session en cours, toujours, transmis au CRM avec le formulaire.
  - Premier contact : conservé 90 jours (réglable), seulement avec l'accord « mesure ».
- **Champs enregistrés sur le lead.** Identifiants de clic, page d'arrivée, source, premier contact, et accords
  « mesure » et « publicité » au moment de la demande.
- **Envoi aux plateformes.** Rien n'est envoyé (Conversions API, export Google Ads) sans l'accord « publicité »
  enregistré sur le lead.
- **Export Google Ads hors ligne (CSV, gratuit).** Il contient les conversions qualifiées avec GCLID et accord
  publicité. À importer dans Google Ads → Conversions → Importer.
- **Envois serveur.**
  - Meta Conversions API : réel en production avec `META_CAPI_TOKEN`.
  - GA4 Measurement Protocol, TikTok Events API, LinkedIn CAPI : préparés, non envoyés. Ils sont journalisés comme
    « préparé » tant qu'ils ne sont pas activés.

## 6. Coupure d'urgence

- **Depuis le tableau de bord.** Bouton « Coupure d'urgence », réservé à un administrateur avec 2FA validée, avec une
  raison obligatoire. Effet en 30 secondes au plus : plus aucune balise ni aucun script personnalisé, ni de Conversions
  API. Le bandeau et le Consent Mode restent.
- **Secours si la base est inaccessible.** Mettre `TRACKING_KILL_SWITCH=true` dans `.env.production`, puis redémarrer
  l'application.

## 7. Diagnostic

- **Tester une intégration** (ou toutes). Le test vérifie :
  - le format des identifiants ;
  - la présence des variables serveur ;
  - le conteneur GTM publié (`gtm.js` HTTP 200) et le projet Clarity joignable ;
  - le Consent Mode par défaut et l'absence de balise en dur dans la page d'accueil (double installation) ;
  - les balises de vérification présentes et les scripts actifs tous validés.

  Aucun événement n'est envoyé aux plateformes.
- **Session de test (2 h, ce navigateur).**
  1. Ouvrez le site dans un autre onglet.
  2. Acceptez les cookies et naviguez.
  3. Les événements reçus (nom, destinations, doublons, blocages) s'affichent dans l'activité récente.

  Rien n'est collecté hors session de test.
- **Outils des plateformes** (liens dans le tableau de bord) : Google Tag Assistant, GA4 DebugView, Meta « Tester les
  événements » (`META_CAPI_TEST_CODE`), TikTok Events Manager, LinkedIn, UET Tag Helper, Clarity.

## 8. Agents

L'instantané `npm run agents:snapshot` produit `tracking.json`. Il contient les intégrations sans secret, les
événements, les scripts sans leur code et le journal. Il est lu par :

- Analytics & BI ;
- Technical SEO ;
- CRO & Acquisition ;
- Security & Developer.

Ces agents signalent les anomalies. Ils n'activent ni ne valident jamais rien.

## 9. Mise en service (compte Google principal)

1. **GTM.**
   1. Avec le compte Google principal, vérifier l'accès administrateur au conteneur `GTM-PQ3D5HD2`.
   2. Y configurer la balise Google (GA4) et les conversions sur les événements `hooked_event`.
   3. Publier.
   4. Dans Hooked OS, activer la fiche « Google Tag Manager », puis cliquer « Tester ».
2. **GA4 / Google Ads.** Identifiants dans leurs fiches, avec « Chargement : via GTM ». Libellé de conversion « Lead »
   pour Ads.
3. **Meta / TikTok / LinkedIn / UET / Clarity.**
   1. Identifiant public dans la fiche, via GTM de préférence.
   2. Jetons serveur dans `.env.production` du serveur (jamais dans Hooked OS), puis redémarrage.
4. **Staging.** Identifiants de test distincts, ou un environnement GTM de test. Sans eux, rien ne se charge sur le
   staging.
