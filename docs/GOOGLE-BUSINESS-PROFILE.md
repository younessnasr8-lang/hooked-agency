# Avis Google — intégration Google Business Profile dans Hooked OS

État au 16/12/2026 : **code prêt, non opérationnel.** La demande d'accès à l'API (ticket 5-4454000042340, projet
`hooked-business-profile`, n° 318172324633) est en attente d'approbation par Google. Tant qu'elle n'est pas approuvée
(quota 0), aucune lecture n'est possible : l'écran Hooked OS l'indique, rien n'est simulé.

## Ce qui est en place

| Besoin | Implémentation |
|---|---|
| OAuth sécurisé | `GET /api/reviews/google/connect` (administrateur) → Google (`scope=business.manage`, `access_type=offline`, `prompt=consent`) → `GET /api/reviews/google/callback` |
| Validation du state | Jeton signé HMAC (clé dérivée « gbp-oauth-state »), lié à l'administrateur, 10 min, comparé au cookie httpOnly `hooked_gbp_state` (Path `/api/reviews/google`, SameSite=Lax, Secure en HTTPS) — `src/lib/gbp/state.ts` |
| Jeton chiffré | Jeton d'actualisation chiffré AES-256-GCM (clé dérivée de `PAYLOAD_SECRET`, usage « gbp-refresh-token ») dans le global `google-business` ; champ illisible par l'API, même pour un administrateur. Jeton d'accès en mémoire uniquement. |
| Restriction à la fiche Hooked Digital | Toutes les URL sont construites avec `GBP_LOCATION_ID` ; la fiche est lue directement par identifiant (jamais de liste des fiches du compte, qui gère aussi des clients) ; chaque avis et chaque réponse est contrôlé (`belongsToLocation`) ; un changement de `GBP_LOCATION_ID` bloque l'accès jusqu'à reconnexion. |
| Synchronisation quotidienne | Tâche Payload `googleReviewsDaily` à 05:20 (après sauvegardes et indexation) |
| Synchronisation manuelle | Bouton « Synchroniser maintenant » (`POST /api/reviews/google/sync`, admin/SEO/rédacteur, 1 par minute) |
| Conservation / suppression | Avis issus de l'API supprimés s'ils ne sont pas rafraîchis depuis 29 jours (politique Google : 30 jours max) ; avis retirés chez Google supprimés au passage suivant ; note officielle effacée après 29 jours ; purge exécutée même sans connexion |
| Note et nombre officiels | `averageRating` et `totalReviewCount` de `reviews.list` (v4), jamais recalculés ; affichés avec la date de relève |
| Attribution | « Avis Google », auteur tel que fourni, date, lien vers la fiche, réponse de Hooked ; présentation propre à Hooked (pas de reprise de l'interface Google) ; texte d'origine (traduction automatique de Google retirée) |
| Avis mis en avant | Cases « Afficher sur le site » (choix humain, désactivée par défaut) et « Mettre en avant » ; liens vers services, secteurs, études de cas, client |
| Multilingue | Libellés FR/EN/AR, textes d'avis dans leur langue d'origine (`dir="auto"`) |
| Réponses approuvées | Brouillon dans la fiche de l'avis → « Approuver et publier sur Google » (administrateur, confirmation) → `PUT …/reviews/{id}/reply` ; suppression possible ; aucune réponse automatique |
| État et journaux | Écran `/admin/google-reviews` (état, note, compteurs, configuration sans valeurs secrètes, journal `integration-runs`) ; global `google-business` en lecture seule ; événements dans le journal de sécurité (connexion, réponses, déconnexion, state refusé) |
| Erreurs et renouvellement | Renouvellement automatique du jeton d'accès ; `invalid_grant` → « Reconnexion nécessaire » ; 429/5xx : 3 tentatives avec attente exponentielle ; 403 tant que l'accès API n'est pas approuvé |
| Déconnexion / révocation | `POST /api/reviews/google/disconnect` : révocation chez Google, suppression du jeton et de tous les avis issus de l'API |

### Affichage public
- Accueil : bloc « Avis Google » (note officielle + avis choisis, mis en avant d'abord).
- Pages services, secteurs, études de cas : uniquement les avis liés à la page (sinon rien).
- Bloc « Avis » du constructeur de pages : avis issus de l'API exclus s'ils sont périmés.
- Dès qu'un avis issu de l'API est à jour, les copies manuelles d'avis Google ne s'affichent plus (pas de doublons).
- **Aucun balisage Schema.org `AggregateRating`/`Review`** sur ces avis (avis sur sa propre entreprise).

## Variables du serveur (saisies par Youness, jamais dans Git)
`GBP_CLIENT_ID`, `GBP_CLIENT_SECRET` (fichier JSON téléchargé dans Google Cloud), `GBP_REDIRECT_URI`
(staging : `https://os-staging.hookeddigitalagency.com/api/reviews/google/callback` ; production :
`https://os.hookeddigitalagency.com/api/reviews/google/callback`), `GBP_LOCATION_ID` (fiche Hooked Digital),
`GBP_ACCOUNT_ID` facultatif. Variables passées au conteneur par `env_file: .env.production`.

## Déploiement (staging d'abord)
1. `git pull` sur le staging, `staging-quick.sh content` (migration `20261216_154743_gbp_reviews` : ajouts uniquement).
2. Youness saisit les variables `GBP_*` dans `.env.production` du staging, puis redémarrage de l'app.
3. `bash deploy/verify-release.sh staging` : contrôles avis Google (403 anonymes, pas de champ interne exposé, aucun avis > 30 jours).
4. Hooked OS → Autorité & Réputation → « Avis Google — connexion » : vérifier l'écran (« variables présentes », état « Non connecté »).
5. Politique de confidentialité : `npx tsx scripts/apply-privacy-gbp.ts` (brouillon) → relecture et publication par Youness.
6. Production seulement après validation (`prod-quick.sh update`), avec la même procédure.

## Après l'approbation de Google (e-mail sur nasryouness20@gmail.com ; quota Business Profile = 300/min)
1. Activer (gratuites) : My Business Account Management API, My Business Business Information API, Google My Business API (v4, avis). Business Profile Performance API seulement si les statistiques sont développées.
2. Relever l'identifiant de la fiche Hooked Digital et le saisir dans `GBP_LOCATION_ID`.
3. Staging : « Connecter Google Business Profile » avec nasryouness20@gmail.com (utilisateur de test).
4. Tests réels : état « Connecté », note et nombre identiques à la fiche, avis synchronisés, aucune requête vers une autre fiche (journal), réponse de test approuvée puis supprimée, déconnexion (jeton révoqué, avis supprimés), reconnexion.
5. Publier l'application OAuth (Google Auth Platform → Cible → « Publier l'application ») : en mode Test les autorisations expirent après 7 jours. Scope non sensible : pas de validation complète requise ; pas de logo pour éviter la validation de marque.
6. Production : mêmes étapes, puis choisir dans Hooked OS les avis à afficher.

## Fichiers
`src/lib/gbp/{config,state,client,sync,endpoints,public}.ts` · `src/globals/GoogleBusiness.ts` ·
`src/collections/Business.ts` (Reviews) · `src/components/admin/GoogleReviews*.tsx`, `GoogleReviewReplyActions.tsx` ·
`src/components/sections/GoogleReviews.tsx` · `scripts/content-privacy-gbp.ts`, `scripts/apply-privacy-gbp.ts` ·
`tests/unit/gbp.test.ts` · migration `20261216_154743_gbp_reviews`.

## Sources vérifiées le 16/12/2026
- Politiques des API Business Profile : https://developers.google.com/my-business/content/policies
- `accounts.locations.reviews.list` (v4) : https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
- Règlement sur les données utilisateur : https://developers.google.com/terms/api-services-user-data-policy
- Validation des applications OAuth (scopes non sensibles) : https://support.google.com/cloud/answer/13463073
- Note : Google annonce une nouvelle API Reviews (v1alpha) ; le client v4 est isolé dans `client.ts` pour une migration simple.
