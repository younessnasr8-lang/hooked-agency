# Avis Google — affichage automatique des avis de la fiche Hooked Digital

État au 16/12/2026 : **code prêt, non activé.** Demande d'accès API en attente chez Google (ticket 5-4454000042340,
projet `hooked-business-profile`, n° 318172324633). La connexion et la synchronisation restent coupées tant que
`GBP_SYNC_ENABLED=true` n'est pas posé sur le serveur, ce qui ne doit être fait qu'après l'approbation de Google.

## Objectif (périmètre volontairement réduit)
Afficher automatiquement sur hookeddigitalagency.com les avis Google authentiques de la fiche Hooked Digital :
note officielle et nombre total d'avis, avis d'origine, synchronisation quotidienne, accueil et pages services,
attribution et lien vers la fiche, réglages simples de visibilité et d'ordre dans Hooked OS.
**Strictement en lecture** : aucune réponse aux avis, aucune modification de fiche, aucune génération par IA.

## Fonctionnement
| Élément | Implémentation |
|---|---|
| Connexion (une fois) | Hooked OS → Autorité & Réputation → « Avis Google — connexion » → bouton « Connecter » (administrateur). OAuth Google, scope `business.manage` (seul scope Google pour ces API ; utilisé uniquement en lecture). Callback : `https://os.hookeddigitalagency.com/api/reviews/google/callback`. |
| Sécurité | `state` signé HMAC lié à l'administrateur (10 min) + cookie httpOnly ; jeton d'actualisation chiffré AES-256-GCM, illisible par l'API ; aucun secret affiché ni journalisé ; endpoints refusés en anonyme (403). |
| Fiche unique | Toutes les requêtes utilisent `GBP_LOCATION_ID` ; aucune liste des fiches du compte (qui gère aussi des clients) ; chaque avis reçu est contrôlé. |
| Synchronisation | Tâche quotidienne `googleReviewsDaily` (05:20) + bouton « Synchroniser maintenant ». Uniquement des requêtes GET. |
| Données | Note moyenne et nombre total (valeurs officielles de l'API), texte d'origine (traduction automatique retirée), note, auteur tel qu'affiché, date. Les notes sans texte ne sont pas stockées (comptées dans le total officiel). |
| Conservation (politique Google ≤ 30 jours) | Avis non rafraîchis depuis 29 jours supprimés ; avis retirés chez Google supprimés au passage suivant ; note officielle effacée après 29 jours ; purge exécutée même sans connexion. |
| Réglages dans Hooked OS | Sur chaque avis (Avis clients, filtre « API Google Business Profile ») : « Afficher sur le site » (désactivé par défaut), « Ordre d'affichage » (plus petit d'abord), « Services » liés. Texte, note et auteur non modifiables. |
| Affichage | Accueil : note officielle + avis choisis. Pages services : avis liés au service uniquement. Mention « Avis Google », date, lien vers la fiche, textes dans leur langue d'origine, libellés FR/EN/AR, présentation propre à Hooked. Aucun balisage `AggregateRating`/`Review`. |
| Déconnexion | Bouton « Déconnecter et révoquer l'accès » : révocation chez Google, suppression du jeton et des avis issus de l'API. |

## Variables du serveur (saisies par Youness, jamais dans Git)
`GBP_CLIENT_ID`, `GBP_CLIENT_SECRET` (JSON téléchargé dans Google Cloud), `GBP_REDIRECT_URI`, `GBP_LOCATION_ID`,
`GBP_ACCOUNT_ID` (facultatif), `GBP_SYNC_ENABLED` (**false** jusqu'à l'approbation).

## Étapes
1. Staging : `git pull`, `staging-quick.sh content` (migrations `gbp_reviews` puis `gbp_reviews_read_only`, ajouts et
   retraits de colonnes vides uniquement), `verify-release.sh staging`.
2. Politique de confidentialité : `npx tsx scripts/apply-privacy-gbp.ts` (brouillon) → relecture et publication par Youness.
3. Après l'e-mail d'approbation de Google : activer les API gratuites (Account Management, Business Information,
   Google My Business v4), relever l'identifiant de la fiche, saisir les variables, `GBP_SYNC_ENABLED=true`,
   connecter sur le staging, vérifier note/nombre/avis, puis publier l'application OAuth (en mode Test,
   l'autorisation expire après 7 jours).
4. Production après validation, puis choix des avis affichés dans Hooked OS.

## Fichiers
`src/lib/gbp/{config,state,client,sync,endpoints,public}.ts` · `src/globals/GoogleBusiness.ts` ·
`src/collections/Business.ts` (Reviews) · `src/components/admin/GoogleReviewsView.tsx`, `GoogleReviewsActions.tsx` ·
`src/components/sections/GoogleReviews.tsx` (accueil, ServiceTemplate) · `scripts/content-privacy-gbp.ts`,
`scripts/apply-privacy-gbp.ts` · `tests/unit/gbp.test.ts`.

## Sources vérifiées le 16/12/2026
- Politiques des API Business Profile : https://developers.google.com/my-business/content/policies
- `accounts.locations.reviews.list` (v4) : https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
- Règlement sur les données utilisateur : https://developers.google.com/terms/api-services-user-data-policy
- Validation des applications OAuth : https://support.google.com/cloud/answer/13463073
