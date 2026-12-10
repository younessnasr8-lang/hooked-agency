# Blocages et éléments en attente — 10 décembre 2026 (v0.8.0)

Liste détaillée des accès : **ACCESS-CHECKLIST.md**.

Statuts : **En attente d'informations** · **En attente de validation** · **Bloquée techniquement** · **En attente d'accès**

| # | Sujet | Statut | Ce qu'il faut | Impact |
| --- | --- | --- | --- | --- |
| 1 | Accès VPS Hostinger (IP, accès root SSH) + DNS `staging` | En attente d'accès | IP du VPS, accès SSH, enregistrement A `staging` | Staging, PSI/Lighthouse, tests réels |
| 2 | Validation juridique des pages légales (loi 09-08) | En attente de validation | Relecture par un juriste ; cocher « Validé par un juriste » sur les 4 pages légales | Publication en production bloquée par le CMS tant que non coché |
| 3 | Déclaration CNDP | En attente d'informations | Numéro de récépissé (ou confirmation que la déclaration est à faire) | Mention dans la politique de confidentialité |
| 4 | Exploitation de la marque par HOOKED DIGITAL SARL | ✔ Confirmé le 10/12 | — | — |
| 5 | Hébergeur (mentions légales) | En attente de validation | Confirmer l'entité de facturation Hostinger (Hostinger International Ltd, Chypre, d'après les CGV publiques) | Mentions légales |
| 6 | E-mails automatiques (accusé de réception, notification lead) | Bloquée techniquement | Accès SMTP (ou service d'envoi) — **service payant éventuel : à autoriser** | Notifications ; le webhook `LEADS_WEBHOOK_URL` reste disponible |
| 7 | IDs de tracking | En attente d'informations | GTM, GA4, Google Ads (ID + libellé de conversion), Meta Pixel, jeton CAPI (en variable d'environnement), codes de vérification GSC / Bing | Mesure ; tout est prêt côté code |
| 8 | Équipe (8 profils) | En attente de validation | Confirmation des prénoms, rôles, bios, photos et accord de chaque personne | Page Équipe en brouillon |
| 9 | Références (17) | En attente d'autorisation | Accord écrit de chaque client ; aucune référence Hooked Digital transférée sans justification | Pages Références / Réalisations / Études de cas en brouillon |
| 10 | Tarifs | En attente de validation | Grille validée (type de prix, montants HT, engagement) | Page Tarifs en brouillon, « Sur devis » partout |
| 11 | Avis clients | En attente d'informations | Liens des fiches Google / Clutch **de Hooked Agency** ; aucun avis Hooked Digital transféré | Bloc Avis vide |
| 12 | Lighthouse local | En attente de validation | Autoriser l'exécution de Lighthouse (refusée par la politique de sécurité de l'environnement) ou mesurer avec PSI sur le staging | Rapport de performance |
| 13 | « 268 nouveaux mots-clés » | En attente d'informations | Fichier à fournir | Analyse d'opportunités |
| 14 | Monitoring externe / stockage de sauvegardes hors serveur | En attente de validation | Choix du service (plans gratuits possibles) — aucune dépense sans accord | Résilience |
| 15 | Page nationale « Agence de communication » | En attente de validation | Relecture (radio et événementiel retirés de l'offre, réactivables) | Publiée en staging |
| 16 | 7 services, 8 secteurs, 2 articles | En attente de validation | Relecture puis publication (CMS) | Pages en brouillon / désactivées |
| 17 | Suivi GEO par API | En attente de validation | Clés API + autorisation de dépense (`GEO_API_ENABLED`) | Observations automatiques |
